import { Component, signal } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';

interface MenuItem {
  label: string;
  path: string;
}

@Component({
  selector: 'app-navbar',
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './navbar.component.html',
  styleUrl: './navbar.component.css',
})
export class NavbarComponent {
  menuItems = signal<MenuItem[]>([
    {
      label: 'Contador (Bases)',
      path: '/counter'
    },
    {
      label: 'Tasks Manager',
      path: '/tasks'
    },
    {
      label: 'Cinema',
      path: '/cinema'
    }
  ]);


 }
