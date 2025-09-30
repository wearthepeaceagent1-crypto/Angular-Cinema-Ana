import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { SidebarComponent } from "../../components/sidebar/sidebar.component";

/**
 * Componente de layout principal para el módulo Cinema
 *
 * Este componente implementa el patrón de layout compartido:
 * - Proporciona una estructura común para todas las páginas del módulo
 * - Incluye el sidebar de navegación
 * - Usa RouterOutlet para renderizar las rutas hijas
 * - Mantiene la consistencia visual en toda la aplicación
 */
@Component({
  selector: 'app-cinema-layout',
  standalone: true,
  imports: [RouterOutlet, SidebarComponent],
  templateUrl: './cinema-layout.component.html',
  styleUrls: ['./cinema-layout.component.css'],
})
export class CinemaLayoutComponent {
  // Este componente es principalmente estructural
  // No contiene lógica de negocio, solo organiza la interfaz
}
