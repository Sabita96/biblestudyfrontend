import {
  ChangeDetectionStrategy,
  ChangeDetectorRef,
  Component,
  DestroyRef,
  OnInit,
  inject,
} from "@angular/core";
import { HttpClient } from "@angular/common/http";
import { takeUntilDestroyed } from "@angular/core/rxjs-interop";
import { SharedEnvironment } from "environments/environment";
import { TopicService } from "app/services/topic-service/topic.service";
import { Study, StudyPart, toStudy } from "app/services/topic-service/study.model";
import { partImages } from "app/services/topic-service/topic-images";
import { ProgressService } from "app/services/progress-service/progress.service";
import { LanguageService } from "app/shared/language/language.service";
import { ToastService } from "app/shared/toast/toast.service";
import { useFallbackImage } from "app/shared/image-fallback";

@Component({
  selector: "app-landing",
  templateUrl: "./landing.component.html",
  styleUrls: ["./landing.component.scss"],
  changeDetection: ChangeDetectionStrategy.Eager,
  standalone: false,
})
export class LandingComponent implements OnInit {
  readonly useFallbackImage = useFallbackImage;

  state: "loading" | "ready" | "error" = "loading";
  studies: Study[] = [];
  /** "This week": the newest study that is not the Revelation video series. */
  featured: Study | null = null;
  /** The Revelation video series; topics can come from the database, so it may be missing. */
  revelation: Study | null = null;

  email = "";
  subscribing = false;

  private destroyRef = inject(DestroyRef);

  constructor(
    private topicService: TopicService,
    private http: HttpClient,
    private toast: ToastService,
    private cd: ChangeDetectorRef,
    public progress: ProgressService,
    public i18n: LanguageService
  ) {}

  ngOnInit() {
    this.topicService
      .getTopics()
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: (topics: any[]) => {
          this.studies = (topics || []).map(toStudy);
          this.revelation = this.studies.find((s) => /revelation/i.test(s.en)) || null;
          if (this.revelation) {
            const images = partImages(this.revelation.raw);
            this.revelation.parts.forEach((p, i) => (p.img = images[i]));
          }
          this.featured = this.studies.find((s) => s !== this.revelation) || this.studies[0] || null;
          this.state = "ready";
          this.cd.markForCheck();
        },
        error: () => {
          this.state = "error";
          this.cd.markForCheck();
        },
      });
  }

  /** The study the visitor opened last, if any. */
  get continueStudy(): Study | null {
    if (!this.progress.hasStarted) return null;
    return this.studies.find((s) => s.id === this.progress.lastTopicId) || null;
  }

  watched(study: Study): number {
    return this.progress.completedPartCount(study.raw);
  }

  percent(study: Study): number {
    return study.parts.length ? Math.round((this.watched(study) / study.parts.length) * 100) : 0;
  }

  /** First part not yet watched (or the last part when all are). */
  resumePart(study: Study): number {
    const next = study.parts.find((p) => !this.progress.isPartCompleted(p.id));
    return next ? next.n : study.parts.length;
  }

  revelationParts(): StudyPart[] {
    return this.revelation ? this.revelation.parts.slice(0, 6) : [];
  }

  thumbFallback(part: StudyPart): string {
    return part.videoId ? `https://www.youtube.com/embed/${part.videoId}` : "";
  }

  /** Short intro for the hero; descriptions are written in Tamil. */
  intro(study: Study): string {
    const text = study.description.trim();
    return text.length > 240 ? text.slice(0, 240).trimEnd() + "…" : text;
  }

  isSaved(study: Study): boolean {
    return this.progress.isTopicSaved(study.id);
  }

  toggleSaved(study: Study) {
    this.progress.toggleTopicSaved(study.id);
  }

  subscribe(event: Event) {
    event.preventDefault();
    const email = this.email.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      this.toast.error("Please enter a valid email address.");
      return;
    }
    const backend = (SharedEnvironment as any).backendUrl;
    if (!backend) {
      // No backend is configured for this site yet (see CODE_ISSUES.txt #2).
      this.toast.info("Email updates are not available yet. Please follow us on YouTube for new studies.");
      return;
    }
    this.subscribing = true;
    this.http.post<any>(`${backend}subscriber/subscribeUser`, { email }).subscribe({
      next: (res) => {
        this.subscribing = false;
        this.email = "";
        if (res?.message === "Email Already Subscribed") this.toast.info("This email is already subscribed.");
        else this.toast.success("Please check your inbox to confirm your email.", "Subscribed");
        this.cd.markForCheck();
      },
      error: () => {
        this.subscribing = false;
        this.toast.error("Sorry, we could not subscribe you right now. Please try again later.");
        this.cd.markForCheck();
      },
    });
  }
}
