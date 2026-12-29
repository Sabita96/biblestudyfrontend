import { extractYouTubeId } from "app/shared/youtube";

export type SeriesKey = "books" | "offerings" | "tabernacle" | "israel";

export const SERIES: { key: SeriesKey; color: string }[] = [
  { key: "books", color: "#1b1446" },
  { key: "offerings", color: "#9a3412" },
  { key: "tabernacle", color: "#0e6b5c" },
  { key: "israel", color: "#6d28d9" },
];

export interface StudyPart {
  id: string;
  n: number;
  ta: string;
  en: string;
  description: string;
  videoId: string | null;
  notesTa: string;
  notesEn: string;
  img?: string;
}

export interface Study {
  id: string;
  ta: string;
  en: string;
  description: string;
  series: SeriesKey;
  color: string;
  parts: StudyPart[];
  /** The raw topic object, for code that still expects it (e.g. ProgressService). */
  raw: any;
}

/** Splits "தமிழ் / English" into its two halves. Names without "/" use the same text for both. */
export function splitName(name: string): { ta: string; en: string } {
  const text = (name || "").trim();
  const slash = text.indexOf("/");
  if (slash < 0) return { ta: text, en: text };
  return { ta: text.slice(0, slash).trim(), en: text.slice(slash + 1).trim() };
}

/** Series by the study's English name; new studies fall into "Books of the Bible" until added here. */
export function seriesFor(englishName: string): SeriesKey {
  const name = englishName.toLowerCase();
  if (name.includes("offering")) return "offerings";
  if (/tabernacle|ark of|dress of|priest/.test(name)) return "tabernacle";
  if (name.includes("tribe") || name.includes("israel")) return "israel";
  return "books";
}

/** English names sometimes come in capitals ("TRESPASS OFFERINGS"); show them in title case. */
function tidy(text: string): string {
  return text === text.toUpperCase()
    ? text.toLowerCase().replace(/\b\w/g, (c) => c.toUpperCase())
    : text;
}

export function toStudy(topic: any): Study {
  const names = splitName(topic.name);
  const series = seriesFor(names.en);
  return {
    id: topic._id,
    ta: names.ta,
    en: tidy(names.en),
    description: topic.description || "",
    series,
    color: SERIES.find((s) => s.key === series)!.color,
    parts: (topic.subTopics || []).map((part: any, i: number) => {
      const partNames = splitName(part.name);
      return {
        id: part._id,
        n: i + 1,
        ta: partNames.ta,
        en: tidy(partNames.en),
        description: part.description || "",
        videoId: extractYouTubeId(part.youtubeLink),
        notesTa: part.notesLink?.tamil || "",
        notesEn: part.notesLink?.english || "",
        img: part.img,
      };
    }),
    raw: topic,
  };
}
