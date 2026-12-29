import { Component, ChangeDetectionStrategy } from "@angular/core";
import { LanguageService } from "../language/language.service";

@Component({
  selector: "app-footer",
  templateUrl: "./footer.component.html",
  styleUrls: ["./footer.component.scss"],
  changeDetection: ChangeDetectionStrategy.Eager,
  standalone: false,
})
export class FooterComponent {
  readonly year = new Date().getFullYear();

  readonly social = [
    { label: "YouTube", href: "https://www.youtube.com/channel/UCnWZFuvkxsYQnedCvN4MzxA", icon: "fa-youtube-play" },
    { label: "WhatsApp", href: "https://wa.me/919022344136", icon: "fa-whatsapp" },
    { label: "Instagram", href: "https://www.instagram.com/spiritualtruthbs/", icon: "fa-instagram" },
    { label: "Facebook", href: "https://www.facebook.com/Spiritual-Truth-Bible-Study-108452248128739", icon: "fa-facebook" },
  ];

  constructor(public i18n: LanguageService) {}
}
