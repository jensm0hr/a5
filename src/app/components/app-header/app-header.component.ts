import { Component, input } from '@angular/core';
import { IonHeader, IonToolbar, IonTitle } from '@ionic/angular';

@Component({
  selector: 'app-header',
  templateUrl: './app-header.component.html',
  styleUrls: ['./app-header.component.scss'],
  imports: [IonHeader, IonToolbar, IonTitle],
})
export class AppHeaderComponent {
  page = input('');
}