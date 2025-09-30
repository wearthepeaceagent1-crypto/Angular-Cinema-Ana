import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common'; // CommonModule no se usa, se puede quitar
import { RouterLink, RouterLinkActive } from '@angular/router';
import { DomSanitizer, SafeHtml } from '@angular/platform-browser';

interface MenuItem {
  label: string;
  icon: string;
  route: string;
}

@Component({
  selector: 'cinema-sidebar',
  standalone: true, // Asegúrate que el componente es standalone
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './sidebar.component.html',
  styleUrls: ['./sidebar.component.css']
})
export class SidebarComponent { // No es necesario implementar OnInit si ngOnInit está vacío

  constructor(private sanitizer: DomSanitizer) {}

  menuItems = signal<MenuItem[]>([
    {
      label: 'Ahora en cines',
      icon: 'video',
      route: 'now-playing'
    },
    {
      label: 'Próximamente',
      icon: 'calendar',
      route: 'upcoming'
    },
    {
      label: 'Tendencias',
      icon: 'trending',
      route: 'trending'
    },
    {
      label: 'Favoritos',
      icon: 'heart',
      route: 'favorites'
    },
  ]);

  getIcon(iconName: string): SafeHtml {
    const icons: { [key: string]: string } = {
      video: `<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z"></path></svg>`,
      calendar: `<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"></path></svg>`,
      trending: `<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6"></path></svg>`,
      heart: `<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"></path></svg>`
    };
    return this.sanitizer.bypassSecurityTrustHtml(icons[iconName] || '');
  }
}
