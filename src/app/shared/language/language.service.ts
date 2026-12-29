import { Injectable } from "@angular/core";

export type Lang = "en" | "ta";

const TEXT: Record<string, { en: string; ta: string }> = {
  "nav.home": { en: "Home", ta: "முகப்பு" },
  "nav.studies": { en: "Studies", ta: "பாடங்கள்" },
  "nav.live": { en: "Live", ta: "நேரலை" },
  "nav.thoughts": { en: "Thoughts", ta: "சிந்தனைகள்" },
  "nav.about": { en: "About", ta: "எங்களைப் பற்றி" },
  "nav.contact": { en: "Contact", ta: "தொடர்பு" },

  "series.all": { en: "All", ta: "அனைத்தும்" },
  "series.books": { en: "Books of the Bible", ta: "வேதாகம புஸ்தகங்கள்" },
  "series.offerings": { en: "The Offerings", ta: "பலிகள்" },
  "series.tabernacle": { en: "Tabernacle & Priesthood", ta: "ஆசரிப்புக் கூடாரமும் ஆசாரியத்துவமும்" },
  "series.israel": { en: "Israel", ta: "இஸ்ரவேல்" },

  "common.parts": { en: "{n} parts", ta: "{n} பாகங்கள்" },
  "common.videoNotes": { en: "Video & notes", ta: "வீடியோ & குறிப்புகள்" },
  "common.watchedOf": { en: "{done} of {total} watched", ta: "{total} இல் {done} பார்த்தவை" },

  "home.thisWeek": { en: "This week", ta: "இந்த வாரம்" },
  "home.begin": { en: "Begin part 1", ta: "பாகம் 1 தொடங்குங்கள்" },
  "home.continue": { en: "Continue where you left off", ta: "தொடர்ந்து படியுங்கள்" },
  "home.resume": { en: "Resume part {n}", ta: "பாகம் {n} தொடருங்கள்" },
  "home.save": { en: "Save for later", ta: "பின்னர் பார்க்க சேமி" },
  "home.saved": { en: "Saved", ta: "சேமிக்கப்பட்டது" },
  "home.savedHere": { en: "Saved on this device", ta: "இந்த சாதனத்தில் சேமிக்கப்பட்டது" },
  "home.videoSeries": { en: "Video series", ta: "வீடியோ தொடர்" },
  "home.allParts": { en: "All {n} parts", ta: "அனைத்து {n} பாகங்கள்" },
  "home.library": { en: "Study library", ta: "பாட நூலகம்" },
  "home.browse": { en: "Browse by series", ta: "தொடர் வாரியாகப் பாருங்கள்" },
  "home.viewAll": { en: "View all studies", ta: "அனைத்து பாடங்களும்" },
  "home.thought": { en: "Thought of the day", ta: "இன்றைய சிந்தனை" },
  "home.moreThoughts": { en: "More thoughts", ta: "மேலும் சிந்தனைகள்" },
  "home.subTitle": { en: "Get each new study by email", ta: "புதிய பாடங்களை மின்னஞ்சலில் பெறுங்கள்" },
  "home.subBody": { en: "One email when a new part or live stream is published. No spam.", ta: "புதிய பாகம் அல்லது நேரலை வெளியாகும்போது ஒரு மின்னஞ்சல் மட்டும்." },
  "home.email": { en: "Email address", ta: "மின்னஞ்சல் முகவரி" },
  "home.subscribe": { en: "Subscribe", ta: "பதிவு செய்க" },
  "home.verse": { en: "You shall know the truth, and the truth shall set you free.", ta: "சத்தியத்தையும் அறிவீர்கள், சத்தியம் உங்களை விடுதலையாக்கும்." },
  "home.verseRef": { en: "John 8:32", ta: "யோவான் 8:32" },

  "studies.title": { en: "All studies", ta: "அனைத்து பாடங்கள்" },
  "studies.intro": { en: "Video teachings by Bro. Charles Paul, with notes in Tamil and English.", ta: "சகோ. சார்லஸ் பால் அவர்களின் வீடியோ போதனைகள், தமிழ் மற்றும் ஆங்கில குறிப்புகளுடன்." },
  "studies.search": { en: "Search studies", ta: "பாடங்களைத் தேடுங்கள்" },
  "studies.none": { en: "No studies match your search.", ta: "உங்கள் தேடலுக்குப் பொருந்தும் பாடம் இல்லை." },

  "study.part": { en: "Part {n} of {total}", ta: "பாகம் {n} / {total}" },
  "study.notesTa": { en: "Notes · Tamil", ta: "குறிப்புகள் · தமிழ்" },
  "study.notesEn": { en: "Notes · English", ta: "குறிப்புகள் · ஆங்கிலம்" },
  "study.notesSoon": { en: "Notes coming soon", ta: "குறிப்புகள் விரைவில்" },
  "study.noVideo": { en: "Video coming soon", ta: "வீடியோ விரைவில்" },
  "study.mark": { en: "Mark as watched", ta: "பார்த்ததாகக் குறி" },
  "study.watched": { en: "Watched", ta: "பார்த்தாயிற்று" },
  "study.share": { en: "Share this part", ta: "இந்த பாகத்தைப் பகிர்" },
  "study.copied": { en: "Link copied", ta: "இணைப்பு நகலெடுக்கப்பட்டது" },
  "study.prev": { en: "Previous part", ta: "முந்தைய பாகம்" },
  "study.next": { en: "Next part", ta: "அடுத்த பாகம்" },
  "study.allParts": { en: "All parts", ta: "அனைத்து பாகங்கள்" },
  "study.play": { en: "Play video", ta: "வீடியோவை இயக்கு" },
  "study.notFound": { en: "We couldn't find this study.", ta: "இந்த பாடம் கிடைக்கவில்லை." },
  "study.loadError": { en: "The studies could not be loaded. Please check your connection and try again.", ta: "பாடங்களை ஏற்ற முடியவில்லை. இணைய இணைப்பைச் சரிபார்த்து மீண்டும் முயற்சிக்கவும்." },
  "study.back": { en: "Back to all studies", ta: "அனைத்து பாடங்களுக்கும் திரும்பு" },

  "footer.rights": { en: "Spiritual Truth Bible Study", ta: "சத்திய ஆவிக்குரிய வேத ஆராய்ச்சி" },
};

/** Site language (English / Tamil), remembered on this device. */
@Injectable({ providedIn: "root" })
export class LanguageService {
  private readonly storageKey = "site-lang";
  lang: Lang = "en";

  constructor() {
    try {
      if (localStorage.getItem(this.storageKey) === "ta") this.lang = "ta";
    } catch {
      // Storage blocked: stay on English.
    }
    this.applyToDocument();
  }

  get isTamil(): boolean {
    return this.lang === "ta";
  }

  set(lang: Lang) {
    this.lang = lang;
    try {
      localStorage.setItem(this.storageKey, lang);
    } catch {
      // Storage blocked: the choice lasts for this visit.
    }
    this.applyToDocument();
  }

  /** Text for a key in the current language; {name} placeholders are filled from params. */
  t(key: string, params?: Record<string, string | number>): string {
    const entry = TEXT[key];
    let text = entry ? entry[this.lang] : key;
    if (params) {
      for (const [name, value] of Object.entries(params)) {
        text = text.split(`{${name}}`).join(String(value));
      }
    }
    return text;
  }

  /** Picks the Tamil or English half of a "தமிழ் / English" name. */
  pick(names: { ta: string; en: string }): string {
    return this.isTamil ? names.ta : names.en;
  }

  private applyToDocument() {
    document.documentElement.lang = this.lang;
  }
}
