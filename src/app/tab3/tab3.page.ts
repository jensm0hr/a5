import { Component, OnInit, computed, signal } from '@angular/core';
import { IonContent, IonButton } from '@ionic/angular';
import { Preferences } from '@capacitor/preferences';
import { GameBoardComponent } from '../components/game-board/game-board.component';
import { CocktailService, Round } from '../services/cocktail.service';
import { AppHeaderComponent } from '../components/app-header/app-header.component';

const MAX_TRIES = 3;

@Component({
  selector: 'app-tab3',
  templateUrl: 'tab3.page.html',
  styleUrls: ['tab3.page.scss'],
  imports: [AppHeaderComponent, IonContent, IonButton, GameBoardComponent],
})
export class Tab3Page implements OnInit {
  round = signal<Round | null>(null);
  message = signal('');
  loading = signal(true);
  error = signal(false);
  tries = signal(0);
  solved = signal(false);
  run = signal(0);
  best = signal(0);
  finished = computed(() => this.solved() || this.tries() >= MAX_TRIES);
  private lastDrink = '';

  constructor(private cocktails: CocktailService) {}

  async ngOnInit() {
    const b = await Preferences.get({ key: 'endlessBest' });
    if (b.value) this.best.set(Number(b.value));
    await this.next();
  }

  async next() {
    this.loading.set(true);
    this.error.set(false);
    try {
      let r = await this.cocktails.getRandomRound();
      for (let i = 0; i < 5 && r.drink === this.lastDrink; i++) {
        r = await this.cocktails.getRandomRound();
      }
      this.lastDrink = r.drink;
      this.round.set(r);
      this.tries.set(0);
      this.solved.set(false);
      this.message.set('');
    } catch (e) {
      console.error(e);
      this.error.set(true);
    }
    this.loading.set(false);
  }

  async onSubmitted(correct: boolean) {
    const r = this.round();
    if (!r) return;
    this.tries.update(t => t + 1);

    if (correct) {
      this.solved.set(true);
      this.run.update(n => n + 1);
      if (this.run() > this.best()) {
        this.best.set(this.run());
        await Preferences.set({ key: 'endlessBest', value: String(this.best()) });
      }
      this.message.set(`Perfect ${r.drink}!`);
    } else if (this.tries() >= MAX_TRIES) {
      this.run.set(0);
      this.message.set(`Out of tries. It was ${r.answer.join(', ')}.`);
    } else {
      const left = MAX_TRIES - this.tries();
      this.message.set(`Not quite. ${left} ${left === 1 ? 'try' : 'tries'} left.`);
    }
  }
}