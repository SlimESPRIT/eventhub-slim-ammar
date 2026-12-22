import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Header } from './components/header/header';

@Component({
  selector: 'app-root',
  imports: [Header, RouterOutlet],
  template: `<app-header /><main><router-outlet /></main>`,
  styles: `main { display: block; max-width: 1100px; margin: auto; padding: 20px; }`,
})
export class App {}
