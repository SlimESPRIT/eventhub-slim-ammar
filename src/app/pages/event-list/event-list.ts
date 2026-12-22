import { Component, computed, inject, signal } from '@angular/core';
import { EventCard } from '../../components/event-card/event-card';
import { EVENTS } from '../../data/events';
import { FavoritesService } from '../../services/favorites';

@Component({
  selector: 'app-event-list',
  imports: [EventCard],
  template: `
    <h2>Nos événements</h2>
    <div class="filters">
      @for (category of categories; track category) {
        <button type="button" [class.selected]="selected() === category" (click)="selected.set(category)">{{ category }}</button>
      }
    </div>
    <div class="grid">
      @for (event of filtered(); track event.id) {
        <app-event-card [event]="event" [favorite]="favorites.isFavorite(event.id)" (toggleFavorite)="favorites.toggle($event)" />
      } @empty {
        <p>Aucun événement disponible</p>
      }
    </div>`,
  styles: `
    .filters { display: flex; flex-wrap: wrap; gap: 8px; margin-bottom: 20px; }
    button { padding: 8px 14px; border: 1px solid #94a3b8; border-radius: 20px; background: #fff; cursor: pointer; }
    button.selected { background: #2563eb; color: #fff; border-color: #2563eb; }
    .grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(260px, 1fr)); gap: 20px; }`,
})
export class EventList {
  readonly favorites = inject(FavoritesService);
  readonly events = signal(EVENTS);
  // « Culture » n'a aucun événement : permet de tester la liste vide.
  readonly categories = ['Tous', 'Atelier', 'Conférence', 'Sport', 'Rencontre', 'Compétition', 'Culture'];
  readonly selected = signal('Tous');
  readonly filtered = computed(() =>
    this.selected() === 'Tous' ? this.events() : this.events().filter(e => e.category === this.selected()));
}
