import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { IonApp } from '@ionic/angular';
import { FestiveSnow } from './shared/festive/festive-snow.component';

@Component({
  imports: [IonApp, RouterOutlet, FestiveSnow],
  selector: 'app-root',
  templateUrl: './app.component.html',
})
export class App {}
