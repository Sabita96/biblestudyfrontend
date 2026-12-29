import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { BrowserModule } from "@angular/platform-browser";
import { Routes, RouterModule, PreloadAllModules } from "@angular/router";

// import { ComponentsComponent } from "./components/components.component";
import { LandingComponent } from "./components/landing/landing.component";
import { TopicDetailComponent } from "./components/topic-detail/topic-detail.component";
import { ProfileComponent } from "./components/profile/profile.component";
import { SpiritualThoughtsComponent } from "./components/spiritual-thoughts/spiritual-thoughts.component";
import { EmailVerificationComponent } from "./email-verification/email-verification.component";
import { AdminLoginComponent } from "./admin/login/login.component";
import { AdminTopicListComponent } from "./admin/topic-list/topic-list.component";
import { AdminTopicFormComponent } from "./admin/topic-form/topic-form.component";
import { adminGuard, unsavedChangesGuard } from "./admin/admin.guard";
import { LiveStreamComponent } from "./components/live-stream/live-stream.component";
import { StudiesComponent } from "./components/studies/studies.component";
import { ContactPageComponent } from "./shared/contact-page/contact-page.component";
// import { SignupComponent } from "./components/signup/signup.component";
// import { CreateTopicComponent } from "./create-topic/create-topic.component";
const routes: Routes = [
  // { path: "home1", component: ComponentsComponent },
  { path: "about-us", component: ProfileComponent },
  // { path: "signup", component: SignupComponent },
  { path: "spiritual-thoughts", component: SpiritualThoughtsComponent },

  { path: "", component: LandingComponent },
  { path: "studies", component: StudiesComponent },
  { path: "studies/:id", component: TopicDetailComponent },
  { path: "studies/:id/:part", component: TopicDetailComponent },
  // Old links (shared before the redesign) keep working.
  { path: "topic-detail/:id", redirectTo: "studies/:id" },
  { path: "contact", component: ContactPageComponent },
  // { path: "add-topic", component: CreateTopicComponent },
  { path: "verifyEmail", component: EmailVerificationComponent },
  { path: "live", component: LiveStreamComponent, data: { fullPage: true } },

  { path: "admin/login", component: AdminLoginComponent },
  { path: "admin", component: AdminTopicListComponent, canActivate: [adminGuard] },
  {
    path: "admin/topics/new",
    component: AdminTopicFormComponent,
    canActivate: [adminGuard],
    canDeactivate: [unsavedChangesGuard],
  },
  {
    path: "admin/topics/:id",
    component: AdminTopicFormComponent,
    canActivate: [adminGuard],
    canDeactivate: [unsavedChangesGuard],
  },

  { path: "**", redirectTo: "" },
  // { path: "nucleoicons", component: NucleoiconsComponent },
];

@NgModule({
  imports: [
    CommonModule,
    BrowserModule,
    RouterModule.forRoot(routes, {
      useHash: true,
      scrollPositionRestoration: "enabled",
      preloadingStrategy: PreloadAllModules,
    }),
  ],
  exports: [],
})
export class AppRoutingModule {}
