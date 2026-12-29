import { Injectable } from "@angular/core";
import { HttpClient, HttpErrorResponse, HttpHeaders } from "@angular/common/http";
import { Router } from "@angular/router";
import { Observable, catchError, map, tap, throwError, timeout } from "rxjs";
import { SharedEnvironment } from "environments/environment";

export interface SubTopicPayload {
  name: string;
  description: string;
  youtubeLink: string;
  notesLink: { tamil: string; english: string };
}

/** Admin login and topic editing against the tamilbiblestudybackend API. */
@Injectable({ providedIn: "root" })
export class AdminService {
  private readonly tokenKey = "admin-token";
  private readonly baseUrl = SharedEnvironment.backendUrl;

  constructor(private http: HttpClient, private router: Router) {}

  get isConfigured(): boolean {
    return !!this.baseUrl;
  }

  /** Decides which screens to show. Protecting the data is the backend's job. */
  get isLoggedIn(): boolean {
    const token = this.token;
    return !!token && this.expiresAt(token) > Date.now();
  }

  login(email: string, password: string): Observable<void> {
    return this.http
      .post<{ token: string }>(`${this.baseUrl}auth/login`, { email, password })
      .pipe(
        timeout(30000),
        tap((res) => sessionStorage.setItem(this.tokenKey, res.token)),
        map(() => undefined)
      );
  }

  logout() {
    sessionStorage.removeItem(this.tokenKey);
    this.router.navigateByUrl("/admin/login");
  }

  getTopics(): Observable<any[]> {
    return this.request<any>("GET", "topic").pipe(map((res) => res.data));
  }

  getTopic(id: string): Observable<any> {
    return this.request<any>("GET", `topic/${encodeURIComponent(id)}`).pipe(
      map((res) => res.data)
    );
  }

  createTopic(topic: {
    name: string;
    description: string;
    subTopics: SubTopicPayload[];
  }): Observable<unknown> {
    return this.request("POST", "topic", topic);
  }

  updateTopic(
    id: string,
    changes: { name: string; description: string }
  ): Observable<unknown> {
    return this.request("PUT", `topic/${id}`, changes);
  }

  /** Adds one part. The API links only the last part when several are sent. */
  addSubTopic(topicId: string, part: SubTopicPayload): Observable<unknown> {
    return this.request("PUT", `topic/${topicId}`, { subTopics: part });
  }

  updateSubTopic(id: string, part: SubTopicPayload): Observable<unknown> {
    return this.request("PUT", `subTopic/${id}`, part).pipe(
      tap((saved) => {
        if (!saved) throw new Error("This part no longer exists.");
      })
    );
  }

  private request<T>(method: string, path: string, body?: unknown): Observable<T> {
    return this.http
      .request<T>(method, this.baseUrl + path, {
        body,
        headers: new HttpHeaders({ Authorization: `Bearer ${this.token}` }),
      })
      .pipe(
        timeout(30000),
        catchError((err) => {
          if (err instanceof HttpErrorResponse && err.status === 401) this.logout();
          return throwError(() => err);
        })
      );
  }

  private get token(): string | null {
    return sessionStorage.getItem(this.tokenKey);
  }

  private expiresAt(token: string): number {
    try {
      const payload = token.split(".")[1].replace(/-/g, "+").replace(/_/g, "/");
      return JSON.parse(atob(payload)).exp * 1000;
    } catch {
      return 0;
    }
  }
}
