import { Component, computed, inject, signal } from '@angular/core';
import { EventCard } from '../../components/event-card/event-card';
import { EVENTS } from '../../data/events';
import { FavoritesService } from '../../services/favorites';

@Component({
  selector: 'app-event-list',
  imports: [EventCard],
  template: ` <section>
      <small>AGENDA DU CAMPUS</small>
      <h2>Nos événements<span>.</span></h2>
      <p>Ateliers, rencontres et tournois à venir sur le campus.</p>
    </section>
    <div class="filters">
      @for (category of categories; track category) {
        <button
          type="button"
          [attr.aria-pressed]="selected() === category"
          [class.selected]="selected() === category"
          (click)="selected.set(category)"
        >
          {{ category }}
        </button>
      }
    </div>
    <div class="grid">
      @for (event of filtered(); track event.id) {
        <app-event-card
          [event]="event"
          [favorite]="favorites.isFavorite(event.id)"
          (toggleFavorite)="favorites.toggle($event)"
        />
      } @empty {
        <p>Aucun événement disponible</p>
      }
    </div>`,
  styles: `
    section {
      padding: 24px 0;
    }
    small,
    span {
      color: var(--accent);
    }
    small {
      font-weight: 800;
      letter-spacing: 0.15em;
    }
    h2 {
      margin: 6px 0;
      font-size: clamp(2rem, 5vw, 3.3rem);
      letter-spacing: -0.05em;
    }
    p {
      margin: 0;
      color: #555e77;
    }
    .filters {
      display: flex;
      flex-wrap: wrap;
      gap: 8px;
      margin-bottom: 20px;
    }
    button {
      padding: 10px 16px;
      border: 1px solid #dadbe9;
      border-radius: 20px;
      background: #fff;
      cursor: pointer;
    }
    button.selected {
      background: var(--accent);
      color: #fff;
      border-color: var(--accent);
    }
    button:hover {
      border-color: var(--accent);
    }
    .grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(min(100%, 285px), 1fr));
      gap: 20px;
    }
  `,
})
export class EventList {
  readonly favorites = inject(FavoritesService);
  readonly events = signal(EVENTS);
  // « Culture » n'a aucun événement : permet de tester la liste vide.
  readonly categories = [
    'Tous',
    'Atelier',
    'Conférence',
    'Sport',
    'Rencontre',
    'Compétition',
    'Culture',
  ];
  readonly selected = signal('Tous');
  readonly filtered = computed(() =>
    this.selected() === 'Tous'
      ? this.events()
      : this.events().filter((e) => e.category === this.selected()),
  );
}
