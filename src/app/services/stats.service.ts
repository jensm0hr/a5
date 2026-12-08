import { Injectable, signal } from '@angular/core';
import { Preferences } from '@capacitor/preferences';

export interface Stats {
  streak: number;
  best: number;
  played: number;
  won: number;
  lastWinDate: string;
}
export interface DayState {
  date: string;
  attempts: number;
  solved: boolean;
}

const MAX_ATTEMPTS = 3;

function dateKey(offsetDays = 0): string {
  const d = new Date();
  d.setDate(d.getDate() + offsetDays);
  return `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`;
}

@Injectable({ providedIn: 'root' })
export class StatsService {
  readonly maxAttempts = MAX_ATTEMPTS;
  stats = signal<Stats>({ streak: 0, best: 0, played: 0, won: 0, lastWinDate: '' });
  today = signal<DayState>({ date: dateKey(), attempts: 0, solved: false });

  async load() {
    const s = await Preferences.get({ key: 'stats' });
    if (s.value) this.stats.set(JSON.parse(s.value));

    const d = await Preferences.get({ key: 'today' });
    const saved: DayState | null = d.value ? JSON.parse(d.value) : null;
    // Only reuse the saved state if it's from today
    this.today.set(saved && saved.date === dateKey() ? saved : { date: dateKey(), attempts: 0, solved: false });

    // Streak breaks if you missed yesterday
    const st = this.stats();
    if (st.streak > 0 && st.lastWinDate !== dateKey() && st.lastWinDate !== dateKey(-1)) {
      this.stats.set({ ...st, streak: 0 });
      await this.saveStats();
    }
  }

  get finished(): boolean {
    const t = this.today();
    return t.solved || t.attempts >= MAX_ATTEMPTS;
  }

  async recordAttempt(correct: boolean) {
    const t = this.today();
    const next = { ...t, attempts: t.attempts + 1, solved: correct };
    this.today.set(next);
    await Preferences.set({ key: 'today', value: JSON.stringify(next) });

    if (correct || next.attempts >= MAX_ATTEMPTS) {
      const s = this.stats();
      const streak = correct ? s.streak + 1 : 0;
      this.stats.set({
        streak,
        best: Math.max(s.best, streak),
        played: s.played + 1,
        won: s.won + (correct ? 1 : 0),
        lastWinDate: correct ? dateKey() : s.lastWinDate,
      });
      await this.saveStats();
    }
  }

  private saveStats() {
    return Preferences.set({ key: 'stats', value: JSON.stringify(this.stats()) });
  }
}