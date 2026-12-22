import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-not-found',
  imports: [RouterLink],
  template: `<h2>404 : page introuvable</h2><a routerLink="/events">Retour aux événements</a>`,
})
export class NotFound {}
