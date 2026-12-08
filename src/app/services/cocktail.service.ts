import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { firstValueFrom } from 'rxjs';

export interface Drink {
  name: string;
  ingredients: string[]; // required ingredients, normalized
}

export interface Round {
  drink: string;
  answer: string[];
  tiles: string[]; // answer + decoys, shuffled
}

const BASE = 'https://www.thecocktaildb.com/api/json/v1/1/search.php?s=';

// Curated list: drinks to ask the API for
const DRINK_NAMES = [
  'Negroni', 'Margarita', 'Daiquiri', 'Moscow Mule', 'Gin Fizz',
  'Cosmopolitan', 'Paloma', 'Dark and Stormy', 'Espresso Martini',
  'Boulevardier', 'Old Fashioned',
];

// Ingredients that are garnishes or not worth mentioning
const SKIP = new Set([
  'ice', 'salt', 'olive', 'water', 'orange peel', 'lemon peel',
  'maraschino cherry', 'cherry',
]);

const TOTAL_TILES = 8;

// Small seeded random number generator
function seededRandom(seed: number): () => number {
  let a = seed;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

@Injectable({ providedIn: 'root' })
export class CocktailService {
  private cache: Drink[] | null = null;

  constructor(private http: HttpClient) {}

  private normalize(s: string): string {
    const t = s.trim().toLowerCase();
    return t.charAt(0).toUpperCase() + t.slice(1);
  }

  private async fetchDrink(name: string): Promise<Drink | null> {
    const res: any = await firstValueFrom(this.http.get(BASE + encodeURIComponent(name)));
    const d = res?.drinks?.[0];
    if (!d) return null;
    const ingredients = Object.keys(d)
      .filter(k => k.startsWith('strIngredient') && d[k])
      .map(k => this.normalize(d[k]))
      .filter(i => !SKIP.has(i.toLowerCase()));
    return { name: d.strDrink, ingredients: [...new Set(ingredients)] };
  }

  async getDrinks(): Promise<Drink[]> {
    if (this.cache) return this.cache;
    const results = await Promise.all(DRINK_NAMES.map(n => this.fetchDrink(n)));
    this.cache = results.filter((d): d is Drink => d !== null);
    return this.cache;
  }

  // Same drink for everyone on a given day
  async getDailyRound(): Promise<Round> {
    const drinks = await this.getDrinks();
    const today = new Date();
    const seed = today.getFullYear() * 10000 + (today.getMonth() + 1) * 100 + today.getDate();
    const rng = seededRandom(seed);
    return this.buildRound(drinks, drinks[seed % drinks.length], rng);
  }

  async getRandomRound(): Promise<Round> {
    const drinks = await this.getDrinks();
    return this.buildRound(drinks, drinks[Math.floor(Math.random() * drinks.length)], Math.random);
  }

  private buildRound(drinks: Drink[], drink: Drink, rng: () => number): Round {
    const pool = new Set<string>();
    drinks.forEach(d => d.ingredients.forEach(i => pool.add(i)));
    drink.ingredients.forEach(i => pool.delete(i));

    const decoyCount = TOTAL_TILES - drink.ingredients.length;
    const decoys = this.shuffle([...pool].sort(), rng).slice(0, decoyCount);
    return {
        drink: drink.name,
        answer: drink.ingredients,
        tiles: this.shuffle([...drink.ingredients, ...decoys], rng),
    };
  }

    private shuffle<T>(a: T[], rng: () => number): T[] {
    const r = [...a];
    for (let i = r.length - 1; i > 0; i--) {
        const j = Math.floor(rng() * (i + 1));
        [r[i], r[j]] = [r[j], r[i]];
    }
    return r;
  }
}