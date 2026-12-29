import { ChangeDetectionStrategy, Component, OnInit } from "@angular/core";
import {
  AbstractControl,
  FormArray,
  FormControl,
  FormGroup,
  ValidationErrors,
  Validators,
} from "@angular/forms";
import { ActivatedRoute, Router } from "@angular/router";
import { firstValueFrom } from "rxjs";
import { LiveService } from "app/services/live-service/live.service";
import { ToastService } from "app/shared/toast/toast.service";
import { AdminService, SubTopicPayload } from "../admin.service";

function notBlank(control: AbstractControl): ValidationErrors | null {
  return control.value?.trim() ? null : { required: true };
}

function youtubeLink(control: AbstractControl): ValidationErrors | null {
  const value = control.value?.trim();
  return !value || LiveService.extractVideoId(value) ? null : { youtube: true };
}

@Component({
  selector: "app-admin-topic-form",
  templateUrl: "./topic-form.component.html",
  styleUrls: ["../admin.scss"],
  changeDetection: ChangeDetectionStrategy.Eager,
  standalone: false,
})
export class AdminTopicFormComponent implements OnInit {
  topicId: string | null = this.route.snapshot.paramMap.get("id");
  details = new FormGroup({
    name: new FormControl("", notBlank),
    description: new FormControl("", notBlank),
  });
  parts = new FormArray<FormGroup>([]);
  openParts = new Set<AbstractControl>();
  isLoading = false;
  isSaving = false;
  error = "";

  constructor(
    private admin: AdminService,
    private route: ActivatedRoute,
    private router: Router,
    private toastr: ToastService
  ) {}

  get hasUnsavedChanges(): boolean {
    return this.details.dirty || this.parts.dirty;
  }

  async ngOnInit() {
    if (!this.topicId) {
      this.addPart();
      this.parts.markAsPristine();
      return;
    }
    this.isLoading = true;
    try {
      const topic = await firstValueFrom(this.admin.getTopic(this.topicId));
      if (!topic) throw new Error("Topic not found");
      this.details.reset({ name: topic.name, description: topic.description });
      topic.subTopics.forEach((part) => this.parts.push(this.createPart(part)));
    } catch {
      this.error = "Could not load this topic. Go back and try again.";
      this.details.disable();
    }
    this.isLoading = false;
  }

  addPart() {
    const part = this.createPart();
    this.parts.push(part);
    this.parts.markAsDirty();
    this.openParts.add(part);
  }

  /** Only for parts that have not been saved yet. */
  removePart(index: number) {
    this.openParts.delete(this.parts.at(index));
    this.parts.removeAt(index);
  }

  togglePart(part: AbstractControl) {
    if (!this.openParts.delete(part)) this.openParts.add(part);
  }

  async save() {
    if (this.isSaving || this.isLoading || this.details.disabled) return;
    this.error = "";
    this.details.markAllAsTouched();
    this.parts.markAllAsTouched();
    const invalidParts = this.parts.controls.filter((part) => part.invalid);
    if (this.details.invalid || invalidParts.length) {
      invalidParts.forEach((part) => this.openParts.add(part));
      this.error = "Please fix the highlighted fields.";
      return;
    }

    this.isSaving = true;
    try {
      if (this.topicId) await this.saveChanges();
      else await this.createTopic();
      this.details.markAsPristine();
      this.parts.markAsPristine();
      this.toastr.success("Topic saved", "Success");
      this.router.navigateByUrl("/admin");
    } catch (err) {
      console.error("Saving the topic failed", err);
      this.error = !this.admin.isLoggedIn
        ? "Your login has expired, so not everything was saved. Copy any text you need, then log in again."
        : "Not everything could be saved. Check your connection. Before trying again, open the topic list in a new tab to see what was saved.";
    }
    this.isSaving = false;
  }

  private createTopic() {
    return firstValueFrom(
      this.admin.createTopic({
        ...this.topicDetails(),
        subTopics: this.parts.controls.map((part) => this.toPayload(part)),
      })
    );
  }

  // Each step is marked as saved, so saving again after an error only sends what is left.
  private async saveChanges() {
    if (this.details.dirty) {
      const details = this.topicDetails();
      await firstValueFrom(this.admin.updateTopic(this.topicId, details));
      await this.confirmSaved(
        (topic) =>
          topic.name === details.name && topic.description === details.description
      );
      this.details.markAsPristine();
    }
    for (const part of this.parts.controls) {
      const id = part.value._id;
      if (id && !part.dirty) continue;
      if (id) {
        await firstValueFrom(this.admin.updateSubTopic(id, this.toPayload(part)));
      } else {
        const known = new Set(this.parts.controls.map((p) => p.value._id));
        await firstValueFrom(
          this.admin.addSubTopic(this.topicId, this.toPayload(part))
        );
        const isNew = (saved) => !known.has(saved._id);
        const topic = await this.confirmSaved((t) => t.subTopics.some(isNew));
        part.patchValue({ _id: topic.subTopics.find(isNew)._id });
      }
      part.markAsPristine();
    }
  }

  /**
   * PUT /topic/:id answers "updated successfully" before the database has
   * finished, even if it then fails, so read the topic back to be sure.
   */
  private async confirmSaved(isSaved: (topic) => boolean) {
    for (let attempt = 0; attempt < 6; attempt++) {
      const topic = await firstValueFrom(this.admin.getTopic(this.topicId));
      if (topic && isSaved(topic)) return topic;
      await new Promise((resolve) => setTimeout(resolve, 500));
    }
    throw new Error("The server did not save the change.");
  }

  private createPart(part?): FormGroup {
    return new FormGroup({
      _id: new FormControl(part?._id ?? null),
      name: new FormControl(part?.name ?? "", notBlank),
      description: new FormControl(part?.description ?? ""),
      youtubeLink: new FormControl(part?.youtubeLink ?? "", youtubeLink),
      notesTamil: new FormControl(
        part?.notesLink?.tamil ?? "",
        Validators.pattern(/^\s*https?:\/\/\S+\s*$/i)
      ),
      notesEnglish: new FormControl(
        part?.notesLink?.english ?? "",
        Validators.pattern(/^\s*https?:\/\/\S+\s*$/i)
      ),
    });
  }

  private topicDetails() {
    const { name, description } = this.details.getRawValue();
    return { name: name.trim(), description: description.trim() };
  }

  private toPayload(part: FormGroup): SubTopicPayload {
    const value = part.value;
    // The website plays videos in an iframe, which needs the embed form of the link.
    const videoId = LiveService.extractVideoId(value.youtubeLink);
    return {
      name: value.name.trim(),
      description: value.description.trim(),
      youtubeLink: videoId ? `https://www.youtube.com/embed/${videoId}` : "",
      notesLink: {
        tamil: value.notesTamil.trim(),
        english: value.notesEnglish.trim(),
      },
    };
  }
}
