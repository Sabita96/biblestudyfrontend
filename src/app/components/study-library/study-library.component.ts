import { ChangeDetectionStrategy, Component, Input } from "@angular/core";
import { SERIES, SeriesKey, Study } from "app/services/topic-service/study.model";
import { LanguageService } from "app/shared/language/language.service";
import { ProgressService } from "app/services/progress-service/progress.service";

/** Series filter + study cards. Used on the home page and the Studies page. */
@Component({
  selector: "app-study-library",
  templateUrl: "./study-library.component.html",
  styleUrls: ["./study-library.component.scss"],
  changeDetection: ChangeDetectionStrategy.Eager,
  standalone: false,
})
export class StudyLibraryComponent {
  @Input() studies: Study[] = [];
  /** Shows a search box (Studies page). */
  @Input() searchable = false;

  readonly series = SERIES;
  selected: SeriesKey | "all" = "all";
  query = "";

  constructor(public i18n: LanguageService, public progress: ProgressService) {}

  get filtered(): Study[] {
    const q = this.query.trim().toLowerCase();
    return this.studies.filter(
      (s) =>
        (this.selected === "all" || s.series === this.selected) &&
        (!q || s.en.toLowerCase().includes(q) || s.ta.includes(q))
    );
  }

  count(key: SeriesKey | "all"): number {
    return key === "all"
      ? this.studies.length
      : this.studies.filter((s) => s.series === key).length;
  }

  watched(study: Study): number {
    return this.progress.completedPartCount(study.raw);
  }

  onSearch(event: Event) {
    this.query = (event.target as HTMLInputElement).value;
  }
}
