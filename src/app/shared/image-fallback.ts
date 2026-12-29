import { LiveService } from "app/services/live-service/live.service";

const LOGO = "./assets/img/logo/spiritual-truth-logo.png";

/** For images that fail to load: show the video's thumbnail, or else the logo. */
export function useFallbackImage(event: Event, youtubeLink: unknown) {
  const img = event.target as HTMLImageElement;
  const videoId = LiveService.extractVideoId(youtubeLink);
  const step = Number(img.dataset.fallback || 0) + 1;
  img.dataset.fallback = String(step);
  if (step === 1 && videoId) {
    img.src = `https://img.youtube.com/vi/${videoId}/hqdefault.jpg`;
  } else if (step <= 2) {
    img.dataset.fallback = "2";
    img.style.objectFit = "contain";
    img.src = LOGO;
  }
}
