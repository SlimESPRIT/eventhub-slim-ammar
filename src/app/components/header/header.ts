import { Component, inject } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { FavoritesService } from '../../services/favorites';

@Component({
  selector: 'app-header',
  imports: [RouterLink, RouterLinkActive],
  template: ` <header>
    <h1>
      <a routerLink="/events">Event<span>Hub</span></a>
    </h1>
    <nav>
      <a routerLink="/events" routerLinkActive="active">Événements</a>
      <a routerLink="/about" routerLinkActive="active">À propos</a>
      <span>★ Favoris : {{ favorites.count() }}</span>
    </nav>
  </header>`,
  styles: `
    header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 14px;
      flex-wrap: wrap;
      padding: 18px max(20px, calc(50% - 550px));
      background: white;
      border-bottom: 1px solid #e6e6f0;
    }
    h1 {
      margin: 0;
      font-size: 1.65rem;
      letter-spacing: -1.4px;
    }
    a {
      text-decoration: none;
      color: inherit;
    }
    h1 span,
    .active {
      color: var(--accent);
    }
    nav {
      display: flex;
      gap: clamp(10px, 3vw, 32px);
      align-items: center;
      font-size: clamp(0.78rem, 3.6vw, 0.94rem);
      font-weight: 600;
    }
    nav span {
      background: #fff4d6;
      color: #804800;
      padding: 9px 12px;
      border-radius: 24px;
    }
  `,
})
export class Header {
  readonly favorites = inject(FavoritesService);
}
