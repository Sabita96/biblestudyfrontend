import { Injectable } from "@angular/core";

interface ProgressData {
  lastTopicId: string | null;
  completedPartIds: string[];
  savedTopicIds: string[];
}

/**
 * Remembers the visitor's study progress in this browser only (localStorage).
 * If storage is blocked or full, progress still works until the page is closed.
 */
@Injectable({ providedIn: "root" })
export class ProgressService {
  private readonly storageKey = "bible-study-progress";

  private lastTopic: string | null = null;
  private completedParts = new Set<string>();
  private savedTopics = new Set<string>();

  constructor() {
    this.load();
  }

  get lastTopicId(): string | null {
    return this.lastTopic;
  }

  get hasStarted(): boolean {
    return this.lastTopic !== null || this.completedParts.size > 0;
  }

  setLastTopic(topicId: string) {
    this.load();
    this.lastTopic = topicId;
    this.save();
  }

  isPartCompleted(partId: string): boolean {
    return this.completedParts.has(partId);
  }

  togglePartCompleted(partId: string) {
    this.load();
    this.toggle(this.completedParts, partId);
    this.save();
  }

  completedPartCount(topic): number {
    return topic.subTopics.filter((part) => this.completedParts.has(part._id))
      .length;
  }

  /** A topic is completed once every one of its parts is. */
  isTopicCompleted(topic): boolean {
    return (
      topic.subTopics.length > 0 &&
      this.completedPartCount(topic) === topic.subTopics.length
    );
  }

  isTopicSaved(topicId: string): boolean {
    return this.savedTopics.has(topicId);
  }

  toggleTopicSaved(topicId: string) {
    this.load();
    this.toggle(this.savedTopics, topicId);
    this.save();
  }

  private toggle(ids: Set<string>, id: string) {
    if (!ids.delete(id)) ids.add(id);
  }

  // Also called before each change, so another open tab's progress isn't overwritten.
  private load() {
    try {
      const raw = localStorage.getItem(this.storageKey);
      if (!raw) return;
      const data = JSON.parse(raw);
      this.lastTopic =
        typeof data?.lastTopicId === "string" ? data.lastTopicId : null;
      this.completedParts = this.toIdSet(data?.completedPartIds);
      this.savedTopics = this.toIdSet(data?.savedTopicIds);
    } catch {
      // Storage blocked or data unreadable: keep what is in memory.
    }
  }

  private save() {
    const data: ProgressData = {
      lastTopicId: this.lastTopic,
      completedPartIds: [...this.completedParts],
      savedTopicIds: [...this.savedTopics],
    };
    try {
      localStorage.setItem(this.storageKey, JSON.stringify(data));
    } catch {
      // Storage blocked or full: progress lasts for this visit only.
    }
  }

  private toIdSet(value: unknown): Set<string> {
    return new Set(
      Array.isArray(value) ? value.filter((id) => typeof id === "string") : []
    );
  }
}
