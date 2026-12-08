import { Component, OnInit, signal } from '@angular/core';
import { IonContent, IonButton } from '@ionic/angular';
import { GameBoardComponent } from '../components/game-board/game-board.component';
import { CocktailService, Round } from '../services/cocktail.service';
import { StatsService } from '../services/stats.service';
import { AppHeaderComponent } from '../components/app-header/app-header.component';

@Component({
  selector: 'app-tab1',
  templateUrl: 'tab1.page.html',
  styleUrls: ['tab1.page.scss'],
  imports: [AppHeaderComponent, IonContent, IonButton, GameBoardComponent],
})
export class Tab1Page implements OnInit {
  round = signal<Round | null>(null);
  message = signal('');
  loading = signal(true);
  error = signal(false);

  constructor(private cocktails: CocktailService, public statsSvc: StatsService) {}

  ngOnInit() {
    this.load();
  }

  async load() {
    this.loading.set(true);
    this.error.set(false);
    try {
      await this.statsSvc.load();
      const r = await this.cocktails.getDailyRound();
      this.round.set(r);
      this.message.set('');
      if (this.statsSvc.finished) {
        this.message.set(
          this.statsSvc.today().solved
            ? `You already made today's ${r.drink}! Come back tomorrow.`
            : `Out of tries today. It was ${r.answer.join(', ')}.`
        );
      }
    } catch (e) {
      console.error(e);
      this.error.set(true);
    }
    this.loading.set(false);
  }

  async onSubmitted(correct: boolean) {
    const r = this.round();
    if (!r) return;
    await this.statsSvc.recordAttempt(correct);
    const left = this.statsSvc.maxAttempts - this.statsSvc.today().attempts;
    this.message.set(
      correct ? `Perfect ${r.drink}!`
      : left > 0 ? `Not quite. ${left} ${left === 1 ? 'try' : 'tries'} left.`
      : `Out of tries. It was ${r.answer.join(', ')}.`
    );
  }
}