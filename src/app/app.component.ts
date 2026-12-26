import { Component, inject } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { IonApp } from '@ionic/angular';
import { SiteThemeService } from './core/theme/site-theme.service';
import { FestiveSnow } from './shared/festive/festive-snow.component';

@Component({
  imports: [IonApp, RouterOutlet, FestiveSnow],
  selector: 'app-root',
  templateUrl: './app.component.html',
})
export class App {
  // Khởi tạo sớm để theme chung áp dụng cho mọi trang.
  protected readonly siteTheme = inject(SiteThemeService);
}
