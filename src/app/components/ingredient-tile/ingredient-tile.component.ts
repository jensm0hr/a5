import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-ingredient-tile',
  templateUrl: './ingredient-tile.component.html',
  styleUrls: ['./ingredient-tile.component.scss'],
})
export class IngredientTileComponent {
  @Input() name = '';
  @Input() selected = false;

  get imageUrl(): string {
    return `https://www.thecocktaildb.com/images/ingredients/${encodeURIComponent(this.name)}-Small.png`;
  }
}