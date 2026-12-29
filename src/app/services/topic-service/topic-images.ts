const IMG = "assets/img/topics/";

/** Fixed image lists, for studies whose part images have their own names. */
const FIXED: { match: string; images: string[] }[] = [
  {
    match: "பலிகள்",
    images: ["topic4/Offering.jpg", ...[1, 2, 3, 4, 5, 6, 7].map((n) => `topic4/Burnt Offering 0${n}.jpg`)],
  },
  {
    match: "ஆசாரியனின் உடை",
    images: ["Ephod 01", "Ephod 02", "Breastplate", "Robe", "Turban", "Undergarments"].map((f) => `topic3/${f}.jpg`),
  },
  {
    match: "உடன்படிக்கைப்பெட்டி",
    images: ["Ark Of Covenant 01", "Cherubim", "Covenant Life", "Manna", "Rod", "Stone Tablets"].map((f) => `topic2/${f}.jpg`),
  },
  {
    match: "ஆசரிப்பு கூடாரம்",
    images: ["Lampstand", "Showbread", "Incense Altar", "Incenses", "Incense"].map((f) => `topic1/${f}.jpg`),
  },
];

/** Numbered image files: part n → name(n). */
const NUMBERED: { match: string; name: (n: number) => string }[] = [
  { match: "போஜனபலி", name: (n) => `${IMG}topic5/Grain Offering 0${n}.jpg` },
  { match: "சமாதான பலி", name: (n) => `${IMG}topic6/Peace Offering 0${n}.jpg` },
  { match: "பாவநிவாரண பலி", name: (n) => `${IMG}topic7/Sin Offering 0${n}.jpg` },
  { match: "குற்றநிவாரண பலி", name: (n) => `${IMG}topic8/Trespass Offering 0${n}.jpg` },
  { match: "இஸ்ரவேல் கோத்திரங்கள்", name: (n) => `${IMG}topic9/Tribes 0${n}.jpg` },
  { match: "உன்னதப்பாட்டு", name: (n) => `${IMG}topic10/SongsOfSolomon ${n}.jpg` },
  { match: "ரோமர்", name: (n) => `${IMG}topic11/Romans ${n}.jpg` },
  { match: "யோவான் எழுதின சுவிசேஷம்", name: (n) => `${IMG}topic12/GospelOfJohn${n}.jpg` },
  { match: "வெளிப்படுத்துதல்", name: (n) => `assets/img/revelation/Revelation 0${n}.jpg` },
];

/** Picture for each part of a study, matched by the study's Tamil name (same rules as before). */
export function partImages(topic: any): string[] {
  const name: string = topic?.name || "";
  const count: number = topic?.subTopics?.length || 0;
  const fixed = FIXED.find((f) => name.includes(f.match));
  if (fixed) return fixed.images.map((f) => IMG + f);
  const numbered = NUMBERED.find((f) => name.includes(f.match));
  return numbered ? Array.from({ length: count }, (_, i) => numbered.name(i + 1)) : [];
}
