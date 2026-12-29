import { Component, OnInit, ChangeDetectorRef, ChangeDetectionStrategy } from "@angular/core";
import { LiveService } from "app/services/live-service/live.service";
import { LanguageService } from "../language/language.service";

interface NavItem {
  key: string;
  link: string;
  exact?: boolean;
  /** Stroke path for the phone tab bar icon. */
  icon: string;
}

@Component({
  selector: "app-navbar",
  templateUrl: "./navbar.component.html",
  styleUrls: ["./navbar.component.scss"],
  changeDetection: ChangeDetectionStrategy.Eager,
  standalone: false,
})
export class NavbarComponent implements OnInit {
  hasLive = false;

  readonly items: NavItem[] = [
    { key: "nav.home", link: "/", exact: true, icon: "M3 11l9-7 9 7v9a1 1 0 0 1-1 1h-5v-6h-6v6H4a1 1 0 0 1-1-1z" },
    { key: "nav.studies", link: "/studies", icon: "M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2zM4 19V5" },
    { key: "nav.live", link: "/live", icon: "M3 7h13v10H3zM16 10l5-3v10l-5-3" },
    { key: "nav.thoughts", link: "/spiritual-thoughts", icon: "M4 5h16v11H8l-4 4z" },
    { key: "nav.about", link: "/about-us", icon: "M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4 21a8 8 0 0 1 16 0" },
  ];

  constructor(
    private cd: ChangeDetectorRef,
    private liveService: LiveService,
    public i18n: LanguageService
  ) {}

  ngOnInit() {
    // live$ completes after one value, so no unsubscribe is needed.
    this.liveService.live$.subscribe((live) => {
      this.hasLive = !!live;
      this.cd.markForCheck();
    });
  }

  /** Kept for AppComponent, which calls it after each navigation; the new bar has no side menu. */
  sidebarClose() {}
}
