import { ChangeDetectionStrategy, ChangeDetectorRef, Component, DestroyRef, OnInit, inject } from "@angular/core";
import { takeUntilDestroyed } from "@angular/core/rxjs-interop";
import { TopicService } from "app/services/topic-service/topic.service";
import { Study, toStudy } from "app/services/topic-service/study.model";
import { LanguageService } from "app/shared/language/language.service";

/** /studies — the full library with series filter and search. */
@Component({
  selector: "app-studies",
  templateUrl: "./studies.component.html",
  styleUrls: ["./studies.component.scss"],
  changeDetection: ChangeDetectionStrategy.Eager,
  standalone: false,
})
export class StudiesComponent implements OnInit {
  studies: Study[] = [];
  state: "loading" | "ready" | "error" = "loading";
  private destroyRef = inject(DestroyRef);

  constructor(
    private topicService: TopicService,
    public i18n: LanguageService,
    private cd: ChangeDetectorRef
  ) {}

  ngOnInit() {
    this.topicService
      .getTopics()
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: (topics) => {
          this.studies = (topics || []).map(toStudy);
          this.state = "ready";
          this.cd.markForCheck();
        },
        error: () => {
          this.state = "error";
          this.cd.markForCheck();
        },
      });
  }
}
