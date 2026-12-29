import { ChangeDetectionStrategy, Component, OnInit } from "@angular/core";
import { HttpErrorResponse } from "@angular/common/http";
import { FormControl, FormGroup, Validators } from "@angular/forms";
import { Router } from "@angular/router";
import { AdminService } from "../admin.service";

@Component({
  selector: "app-admin-login",
  templateUrl: "./login.component.html",
  styleUrls: ["../admin.scss"],
  changeDetection: ChangeDetectionStrategy.Eager,
  standalone: false,
})
export class AdminLoginComponent implements OnInit {
  form = new FormGroup({
    email: new FormControl("", [Validators.required, Validators.email]),
    password: new FormControl("", Validators.required),
  });
  isSubmitting = false;
  error = "";

  constructor(public admin: AdminService, private router: Router) {}

  ngOnInit() {
    if (this.admin.isLoggedIn) this.router.navigateByUrl("/admin");
  }

  submit() {
    this.form.markAllAsTouched();
    if (this.form.invalid || this.isSubmitting) return;
    this.isSubmitting = true;
    this.error = "";
    const { email, password } = this.form.getRawValue();
    this.admin.login(email.trim(), password).subscribe({
      next: () => this.router.navigateByUrl("/admin"),
      error: (err) => {
        this.isSubmitting = false;
        this.error =
          err instanceof HttpErrorResponse && err.status === 401
            ? "Wrong email or password."
            : "Could not reach the server. Please try again.";
      },
    });
  }
}
