import { Component } from '@angular/core';
import { IonHeader, IonToolbar, IonTitle, IonContent, IonButton } from '@ionic/angular';
import { IngredientTileComponent } from '../components/ingredient-tile/ingredient-tile.component';

@Component({
  selector: 'app-tab1',
  templateUrl: 'tab1.page.html',
  styleUrls: ['tab1.page.scss'],
  imports: [IonHeader, IonToolbar, IonTitle, IonContent, IonButton, IngredientTileComponent],
})
export class Tab1Page {
  drinkName = 'Negroni';
  answer = ['Gin', 'Campari', 'Sweet Vermouth'];

  left = ['Gin', 'Lemon', 'Sweet Vermouth'];
  right = ['Campari', 'Cola', 'Mint'];

  selected: string[] = [];
  result = '';

  toggle(name: string) {
    this.result = '';
    const i = this.selected.indexOf(name);
    if (i >= 0) this.selected.splice(i, 1);
    else this.selected.push(name);
  }

  isSelected(name: string) {
    return this.selected.includes(name);
  }

  shake() {
    const norm = (a: string[]) => a.map(s => s.toLowerCase()).sort().join('|');
    this.result = norm(this.selected) === norm(this.answer)
      ? `Perfect ${this.drinkName}!`
      : 'Not quite. Try again.';
  }
}