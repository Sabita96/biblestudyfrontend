import { ChangeDetectionStrategy, Component, OnInit } from "@angular/core";
import { AdminService } from "../admin.service";

@Component({
  selector: "app-admin-topic-list",
  templateUrl: "./topic-list.component.html",
  styleUrls: ["../admin.scss"],
  changeDetection: ChangeDetectionStrategy.Eager,
  standalone: false,
})
export class AdminTopicListComponent implements OnInit {
  topics: any[] = [];
  isLoading = true;
  hasError = false;

  constructor(public admin: AdminService) {}

  ngOnInit() {
    this.load();
  }

  load() {
    this.isLoading = true;
    this.hasError = false;
    this.admin.getTopics().subscribe({
      next: (topics) => {
        this.topics = topics;
        this.isLoading = false;
      },
      error: () => {
        this.hasError = true;
        this.isLoading = false;
      },
    });
  }
}
