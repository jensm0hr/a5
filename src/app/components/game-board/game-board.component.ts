import { Component, computed, effect, input, output, signal } from '@angular/core';
import { IngredientTileComponent } from '../ingredient-tile/ingredient-tile.component';
import { Round } from '../../services/cocktail.service';

@Component({
  selector: 'app-game-board',
  templateUrl: './game-board.component.html',
  styleUrls: ['./game-board.component.scss'],
  imports: [IngredientTileComponent],
})
export class GameBoardComponent {
  round = input.required<Round>();
  locked = input(false);
  message = input('');
  submitted = output<boolean>(); // emits whether the attempt was correct

  selected = signal<string[]>([]);
  left = computed(() => {
    const t = this.round().tiles;
    return t.slice(0, Math.ceil(t.length / 2));
  });
  right = computed(() => {
    const t = this.round().tiles;
    return t.slice(Math.ceil(t.length / 2));
  });

  constructor() {
    // New round -> clear the glass
    effect(() => {
      this.round();
      this.selected.set([]);
    });
  }

  toggle(name: string) {
    if (this.locked()) return;
    this.selected.update(s => (s.includes(name) ? s.filter(x => x !== name) : [...s, name]));
  }

  isSelected(name: string) {
    return this.selected().includes(name);
  }

  submit() {
    if (this.locked()) return;
    const norm = (a: string[]) => a.map(s => s.toLowerCase()).sort().join('|');
    this.submitted.emit(norm(this.selected()) === norm(this.round().answer));
  }

  // ---- drag to shake ----
  dragX = signal(0);
  dragY = signal(0);
  tilt = signal(0);
  isDragging = signal(false);
  private startX = 0;
  private startY = 0;
  private lastY = 0;
  private dir = 0;
  private reversals = 0;
  private tiltSign = 1;
  private readonly NEEDED = 6;

  onDown(e: PointerEvent) {
    if (this.locked()) return;
    (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
    this.isDragging.set(true);
    this.startX = e.clientX;
    this.startY = e.clientY;
    this.lastY = e.clientY;
    this.dir = 0;
    this.reversals = 0;
    this.tiltSign = 1;
  }

  onMove(e: PointerEvent) {
    if (!this.isDragging()) return;
    this.dragX.set(e.clientX - this.startX);
    this.dragY.set(e.clientY - this.startY);

    const dy = e.clientY - this.lastY;
    if (Math.abs(dy) < 12) return;
    const d = Math.sign(dy);
    if (this.dir !== 0 && d !== this.dir) {
      this.reversals++;
      this.tiltSign *= -1;
      this.tilt.set(this.tiltSign * 14);
    }
    this.dir = d;
    this.lastY = e.clientY;

    if (this.reversals >= this.NEEDED) {
      this.onUp();
      this.submit();
    }
  }

  onUp() {
    this.isDragging.set(false);
    this.dragX.set(0);
    this.dragY.set(0);
    this.tilt.set(0);
  }
}