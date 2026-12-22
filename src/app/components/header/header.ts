import { Component, inject } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { FavoritesService } from '../../services/favorites';

@Component({
  selector: 'app-header',
  imports: [RouterLink, RouterLinkActive],
  template: `
    <header>
      <h1>EventHub</h1>
      <nav>
        <a routerLink="/events" routerLinkActive="active">Événements</a>
        <a routerLink="/about" routerLinkActive="active">À propos</a>
        <span>★ Favoris : {{ favorites.count() }}</span>
      </nav>
    </header>`,
  styles: `
    header { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 8px; padding: 12px 24px; background: #1e293b; color: #fff; }
    h1 { margin: 0; font-size: 1.5rem; }
    nav { display: flex; flex-wrap: wrap; gap: 12px; align-items: center; }
    a { color: #cbd5e1; text-decoration: none; padding: 6px 10px; border-radius: 6px; }
    a.active { background: #2563eb; color: #fff; }`,
})
export class Header {
  readonly favorites = inject(FavoritesService);
}
