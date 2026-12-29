import { NgModule } from "@angular/core";
import { FormsModule, ReactiveFormsModule } from "@angular/forms";
import { NgbModule } from "@ng-bootstrap/ng-bootstrap";
import { RouterModule } from "@angular/router";
import { AppRoutingModule } from "./app.routing";

import { AppComponent } from "./app.component";
import { NavbarComponent } from "./shared/navbar/navbar.component";
import { FooterComponent } from "./shared/footer/footer.component";

// import { StudyContentComponent } from "./study-content/study-content.component";
// import { SliderComponent } from "./shared/slider/slider.component";
import { provideHttpClient, withInterceptorsFromDi, withXhr } from "@angular/common/http";
import { ContactPageComponent } from "./shared/contact-page/contact-page.component";
// import { LoaderComponent } from "./shared/loader/loader.component";
import { LandingComponent } from "./components/landing/landing.component";
import { ToastContainerComponent } from "./shared/toast/toast-container.component";
import { ProfileComponent } from "./components/profile/profile.component";
import { LandingPageBannerComponent } from "./components/landing-page-banner/landing-page-banner.component";
import { NgbdModalContent } from "./components/modal/modal.component";
import { TopicDetailComponent } from "./components/topic-detail/topic-detail.component";
import { NgxSkeletonLoaderModule } from "ngx-skeleton-loader";
import { BrowserAnimationsModule } from "@angular/platform-browser/animations";
import { SpiritualThoughtsComponent } from "./components/spiritual-thoughts/spiritual-thoughts.component";
// import { CreateTopicComponent } from "./create-topic/create-topic.component";
// import { NgSelectModule } from "@ng-select/ng-select";
import { NgxUiLoaderModule, NgxUiLoaderConfig, SPINNER } from "ngx-ui-loader";
import { EmailVerificationComponent } from './email-verification/email-verification.component';
import { SliderComponent } from './components/slider/slider.component';
import { LiveStreamComponent } from './components/live-stream/live-stream.component';
import { AdminLoginComponent } from "./admin/login/login.component";
import { AdminTopicListComponent } from "./admin/topic-list/topic-list.component";
import { AdminTopicFormComponent } from "./admin/topic-form/topic-form.component";
import { StudiesComponent } from "./components/studies/studies.component";
import { StudyLibraryComponent } from "./components/study-library/study-library.component";

const ngxUiLoaderConfig: NgxUiLoaderConfig = {
  // bgsColor: 'red',
  // bgsPosition: POSITION.bottomCenter,
  // bgsSize: 40,
  // bgsType: SPINNER.rectangleBounce, // background spinner type
  // fgsType: SPINNER.chasingDots, // foreground spinner type
  // pbDirection: PB_DIRECTION.leftToRight, // progress bar direction
  // pbThickness: 5 // progress bar thickness

  bgsType: SPINNER.threeStrings,
  fgsType: SPINNER.threeStrings,
  hasProgressBar: false,
  overlayColor: "#0c1227",
};
@NgModule({ declarations: [
        AppComponent,
        NavbarComponent,
        FooterComponent,
        LandingComponent,
        ProfileComponent,
        // SignupComponent
        // StudyContentComponent,
        // SliderComponent,
        ContactPageComponent,
        // LoaderComponent,
        NgbdModalContent,
        TopicDetailComponent,
        LandingPageBannerComponent,
        SpiritualThoughtsComponent,
        EmailVerificationComponent,
        SliderComponent,
        ToastContainerComponent,
        LiveStreamComponent,
        AdminLoginComponent,
        AdminTopicListComponent,
        AdminTopicFormComponent,
        StudiesComponent,
        StudyLibraryComponent,
        // CreateTopicComponent,
        // LoaderNgxComponent,
    ],
    bootstrap: [AppComponent], imports: [NgbModule,
        FormsModule,
        RouterModule,
        BrowserAnimationsModule,
        // ExamplesModule,
        AppRoutingModule,
        // InViewportModule,
        NgxSkeletonLoaderModule,
        // LazyLoadImageModule,
        ReactiveFormsModule,
        // NgSelectModule,
        NgxUiLoaderModule.forRoot(ngxUiLoaderConfig)], providers: [provideHttpClient(withXhr(), withInterceptorsFromDi())] })
export class AppModule {}
