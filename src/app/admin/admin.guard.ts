import { inject } from "@angular/core";
import { CanActivateFn, CanDeactivateFn, Router } from "@angular/router";
import { AdminService } from "./admin.service";
import type { AdminTopicFormComponent } from "./topic-form/topic-form.component";

export const adminGuard: CanActivateFn = () =>
  inject(AdminService).isLoggedIn || inject(Router).parseUrl("/admin/login");

export const unsavedChangesGuard: CanDeactivateFn<AdminTopicFormComponent> = (
  form
) =>
  !form.hasUnsavedChanges ||
  window.confirm("You have unsaved changes. Leave without saving?");
