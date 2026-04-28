import { Component, Input } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';

// Componente que se utiliza para mostrar el header del componente 
@Component({
  selector: 'app-header',
  standalone: true,
  imports: [RouterLink, RouterLinkActive],
  template: `
  <header class="bg-gradient-to-r from-blue-700 to-blue-600 text-white py-12 px-4 text-center shadow-lg mb-8">
    <h1 class="text-4xl font-bold tracking-tight mb-4">{{ title }}</h1>
    <nav class="flex justify-center gap-6">
      <a routerLink="/" 
         routerLinkActive="underline underline-offset-4" 
         [routerLinkActiveOptions]="{exact: true}"
         class="font-medium hover:text-blue-200 transition-colors">Inicio</a>
      <a href="#" class="font-medium hover:text-blue-200 transition-colors">Servicios</a>
      <a routerLink="/citas" 
         routerLinkActive="underline underline-offset-4"
         class="font-medium hover:text-blue-200 transition-colors">Citas Realizadas</a>
    </nav>
  </header>
  `
})
export class HeaderComponent {
  @Input() title = 'Hospital El Poli';
}
