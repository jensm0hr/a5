import { Component } from '@angular/core';
import { IonContent } from '@ionic/angular';
import { StatsService } from '../services/stats.service';
import { AppHeaderComponent } from '../components/app-header/app-header.component';

@Component({
  selector: 'app-tab2',
  templateUrl: 'tab2.page.html',
  styleUrls: ['tab2.page.scss'],
  imports: [AppHeaderComponent, IonContent],
})
export class Tab2Page {
  constructor(public statsSvc: StatsService) {}

  // Runs every time the tab is shown, so stats are fresh after playing
  ionViewWillEnter() {
    this.statsSvc.load();
  }

  get winRate(): number {
    const s = this.statsSvc.stats();
    return s.played ? Math.round((s.won / s.played) * 100) : 0;
  }
}