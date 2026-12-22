import { Injectable, computed, signal } from '@angular/core';

// Service partagé : les favoris restent conservés quand on change de page.
@Injectable({ providedIn: 'root' })
export class FavoritesService {
  private readonly ids = signal<number[]>([]);
  readonly count = computed(() => this.ids().length);

  isFavorite(id: number): boolean {
    return this.ids().includes(id);
  }

  toggle(id: number): void {
    this.ids.update(list => list.includes(id) ? list.filter(x => x !== id) : [...list, id]);
  }
}
