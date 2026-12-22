import { Component, computed, input } from '@angular/core';
import { CurrencyPipe, DatePipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { EVENTS } from '../../data/events';

@Component({
  selector: 'app-event-details',
  imports: [CurrencyPipe, DatePipe, RouterLink],
  template: `
    @if (event(); as e) {
      <h2>{{ e.title }}</h2>
      <img [src]="e.imageUrl" [alt]="e.title">
      <p><b>Catégorie :</b> {{ e.category }}</p>
      <p><b>Date :</b> {{ e.date | date: 'fullDate' }}</p>
      <p><b>Lieu :</b> {{ e.place }}</p>
      <p><b>Prix :</b> {{ e.price === 0 ? 'Gratuit' : (e.price | currency: 'TND' : 'symbol' : '1.2-2') }}</p>
      <p>{{ e.description }}</p>
    } @else {
      <h2>Événement introuvable</h2>
      <p>Aucun événement ne correspond à l'identifiant « {{ id() }} ».</p>
    }
    <a routerLink="/events">← Retour à la liste</a>`,
  styles: `img { width: 100%; max-width: 600px; border-radius: 12px; }`,
})
export class EventDetails {
  readonly id = input.required<string>(); // fourni par withComponentInputBinding()
  readonly event = computed(() => EVENTS.find(e => e.id === Number(this.id())));
}
