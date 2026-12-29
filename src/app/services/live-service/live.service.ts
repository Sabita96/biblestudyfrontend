import { Injectable } from "@angular/core";
import { HttpClient } from "@angular/common/http";
import { Observable, of } from "rxjs";
import { catchError, map, shareReplay } from "rxjs/operators";
import { SharedEnvironment } from "environments/environment";
import { extractYouTubeId } from "app/shared/youtube";

export interface LiveStream {
  videoId: string;
  title: string;
}

@Injectable({ providedIn: "root" })
export class LiveService {
  // Loaded once per visit; the timestamp stops the browser/CDN serving an old copy.
  readonly live$: Observable<LiveStream | null> = this.http
    .get<any>(`${SharedEnvironment.apiUrl}/json/live.json`, {
      params: { t: Date.now().toString() },
    })
    .pipe(
      map((res) => {
        const videoId = LiveService.extractVideoId(res?.videoId);
        return videoId ? { videoId, title: res?.title || "Live Bible Study" } : null;
      }),
      catchError(() => of(null)),
      shareReplay(1)
    );

  constructor(private http: HttpClient) {}

  /** Accepts a plain video ID or any common YouTube link; returns null if invalid. */
  static extractVideoId(value: unknown): string | null {
    return extractYouTubeId(value);
  }
}
