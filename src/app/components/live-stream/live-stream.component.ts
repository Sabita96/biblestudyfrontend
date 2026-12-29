import {
  ChangeDetectionStrategy,
  ChangeDetectorRef,
  Component,
  DestroyRef,
  Input,
  OnInit,
  inject,
} from "@angular/core";
import { takeUntilDestroyed } from "@angular/core/rxjs-interop";
import { ActivatedRoute } from "@angular/router";
import { DomSanitizer, SafeResourceUrl } from "@angular/platform-browser";
import { LiveService, LiveStream } from "app/services/live-service/live.service";

@Component({
  selector: "app-live-stream",
  templateUrl: "./live-stream.component.html",
  styleUrls: ["./live-stream.component.scss"],
  changeDetection: ChangeDetectionStrategy.Eager,
  standalone: false,
})
export class LiveStreamComponent implements OnInit {
  /** true on the /live page: shows a message when nothing is scheduled. */
  @Input() fullPage = false;

  readonly channelUrl = "https://www.youtube.com/channel/UCnWZFuvkxsYQnedCvN4MzxA";
  live: LiveStream | null = null;
  embedUrl: SafeResourceUrl | null = null;
  loaded = false;

  private destroyRef = inject(DestroyRef);

  constructor(
    private liveService: LiveService,
    private sanitizer: DomSanitizer,
    private route: ActivatedRoute,
    private cd: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    if (this.route.snapshot.data?.["fullPage"]) this.fullPage = true;

    this.liveService.live$
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe((live) => {
        this.live = live;
        // videoId is validated to 11 safe characters in LiveService before it is trusted here.
        this.embedUrl = live
          ? this.sanitizer.bypassSecurityTrustResourceUrl(
              `https://www.youtube.com/embed/${live.videoId}?autoplay=1&mute=1&rel=0`
            )
          : null;
        this.loaded = true;
        this.cd.markForCheck();
      });
  }
}
