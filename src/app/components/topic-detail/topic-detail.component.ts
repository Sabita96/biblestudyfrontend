import {
  ChangeDetectionStrategy,
  ChangeDetectorRef,
  Component,
  DestroyRef,
  OnInit,
  inject,
} from "@angular/core";
import { takeUntilDestroyed } from "@angular/core/rxjs-interop";
import { ActivatedRoute, Router } from "@angular/router";
import { DomSanitizer, SafeResourceUrl, Title } from "@angular/platform-browser";
import { distinctUntilChanged, map, switchMap } from "rxjs/operators";
import { TopicService } from "app/services/topic-service/topic.service";
import { Study, StudyPart, toStudy } from "app/services/topic-service/study.model";
import { partImages } from "app/services/topic-service/topic-images";
import { ProgressService } from "app/services/progress-service/progress.service";
import { LanguageService } from "app/shared/language/language.service";
import { ToastService } from "app/shared/toast/toast.service";
import { useFallbackImage } from "app/shared/image-fallback";

/** One study: inline video, part list with progress, notes, previous/next. */
@Component({
  selector: "app-topic-detail",
  templateUrl: "./topic-detail.component.html",
  styleUrls: ["./topic-detail.component.scss"],
  changeDetection: ChangeDetectionStrategy.Eager,
  standalone: false,
})
export class TopicDetailComponent implements OnInit {
  readonly useFallbackImage = useFallbackImage;

  state: "loading" | "ready" | "notFound" | "error" = "loading";
  study: Study | null = null;
  part: StudyPart | null = null;
  playing = false;
  embedUrl: SafeResourceUrl | null = null;

  private studyId = "";
  private destroyRef = inject(DestroyRef);

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private topicService: TopicService,
    private sanitizer: DomSanitizer,
    private title: Title,
    private toast: ToastService,
    private cd: ChangeDetectorRef,
    public progress: ProgressService,
    public i18n: LanguageService
  ) {}

  ngOnInit(): void {
    // Re-runs when the URL changes, so moving between studies or parts updates the page.
    this.route.paramMap
      .pipe(
        map((params) => ({ id: params.get("id") || "", part: Number(params.get("part")) || 1 })),
        distinctUntilChanged((a, b) => a.id === b.id && a.part === b.part),
        switchMap((p) => {
          const partNo = p.part;
          if (this.study && p.id === this.studyId) {
            return [{ topic: null, partNo }];
          }
          this.studyId = p.id;
          this.state = "loading";
          return this.topicService.getTopicById(p.id).pipe(map((topic) => ({ topic, partNo })));
        }),
        takeUntilDestroyed(this.destroyRef)
      )
      .subscribe({
        next: ({ topic, partNo }) => {
          if (topic !== null) this.loadStudy(topic);
          if (this.study) this.showPart(partNo);
          this.cd.markForCheck();
        },
        error: () => {
          this.state = "error";
          this.cd.markForCheck();
        },
      });
  }

  private loadStudy(topic: any) {
    if (!topic) {
      this.study = null;
      this.state = "notFound";
      return;
    }
    const images = partImages(topic);
    topic.subTopics?.forEach((part: any, i: number) => (part.img = images[i]));
    this.study = toStudy(topic);
    this.state = "ready";
    this.progress.setLastTopic(this.study.id);
  }

  private showPart(n: number) {
    const parts = this.study!.parts;
    this.part = parts[Math.min(Math.max(n, 1), parts.length) - 1] || null;
    this.playing = false;
    this.embedUrl = null;
    this.title.setTitle(
      `${this.study!.en}${this.part ? " · Part " + this.part.n : ""} — Spiritual Truth Bible Study`
    );
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  play() {
    if (!this.part?.videoId) return;
    // videoId is checked to be 11 safe characters by extractYouTubeId before it is trusted here.
    this.embedUrl = this.sanitizer.bypassSecurityTrustResourceUrl(
      `https://www.youtube.com/embed/${this.part.videoId}?autoplay=1&rel=0`
    );
    this.playing = true;
  }

  partLink(n: number): any[] {
    return ["/studies", this.studyId, n];
  }

  /** Part picture; parts added through the admin have none, so use the video's thumbnail. */
  get posterSrc(): string {
    if (this.part?.img) return this.part.img;
    if (this.part?.videoId) return `https://img.youtube.com/vi/${this.part.videoId}/hqdefault.jpg`;
    return "assets/img/logo/spiritual-truth-logo.png";
  }

  get posterLink(): string {
    return this.part?.videoId ? `https://www.youtube.com/embed/${this.part.videoId}` : "";
  }

  isWatched(part: StudyPart): boolean {
    return this.progress.isPartCompleted(part.id);
  }

  get watchedCount(): number {
    return this.study ? this.progress.completedPartCount(this.study.raw) : 0;
  }

  /** Part text, unless it only repeats the study's own description. */
  get partSummary(): string {
    const text = this.part?.description?.trim() || "";
    return text && text !== this.study?.description.trim() ? text : "";
  }

  toggleWatched() {
    if (this.part) this.progress.togglePartCompleted(this.part.id);
  }

  async share() {
    if (!this.part || !this.study) return;
    const url = window.location.href;
    const text = `${this.study.en} · Part ${this.part.n}`;
    try {
      if (navigator.share) {
        await navigator.share({ title: text, url });
      } else {
        await navigator.clipboard.writeText(url);
        this.toast.success(this.i18n.t("study.copied"));
      }
    } catch {
      // Share sheet closed, or clipboard blocked: nothing to do.
    }
  }

  goTo(n: number) {
    this.router.navigate(this.partLink(n));
  }
}
