import { Component, inject, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SidebarComponent } from '../../components/sidebar/sidebar.component';
import { MovieCardComponent } from '../../components/movie-card/movie-card.component';
import { MovieService } from '../../services/movie.service';
import { Movie } from '../../interfaces/movie.interface';
import { CinemaService } from '../../services/cinema.service';
import { RESTNowPlaying, TMDBMovie } from '../../interfaces/tmdbMovies.interface';
import { RouterLink } from '@angular/router';

/**
 * Página principal que muestra las películas actualmente en cartelera
 *
 * Este componente implementa:
 * - Carga de datos desde la API externa (TMDB)
 * - Estados de loading, error y éxito
 * - Grid responsive de tarjetas de películas
 * - Navegación a páginas de detalle
 * - Manejo de errores de la API
 */
@Component({
  selector: 'cinema-new-releases-page',
  imports: [MovieCardComponent, RouterLink],
  templateUrl: './new-releases-page.component.html',
  styleUrls: ['./new-releases-page.component.css']
})
export class NewReleasesPageComponent implements OnInit {
  // Estados reactivos para manejar la UI
  movies = signal<Movie[]>([]);           // Lista de películas
  isLoading = signal<boolean>(true);      // Estado de carga
  hasError = signal<string>('');          // Mensaje de error

  // Inyección del servicio principal de cinema
  private cinemaService = inject(CinemaService);

  constructor() {}

  /**
   * Método del ciclo de vida que se ejecuta al inicializar el componente
   * Carga automáticamente las películas en cartelera
   */
  ngOnInit(): void {
    this.loadNowPlaying();
  }

  /**
   * Carga las películas actualmente en cartelera desde la API
   *
   * Maneja los estados de loading, éxito y error
   */
  loadNowPlaying(): void {
    this.isLoading.set(true);
    this.cinemaService.getNowPlaying().subscribe({
      next: (movies) => {
        this.movies.set(movies);
        this.isLoading.set(false);
      },
      error: (error) => {
        console.error(error);
        this.isLoading.set(false);
        this.hasError.set(error);
      }
    });
  }

  /**
   * Determina si se debe mostrar el botón de play en una película específica
   *
   * @param movie - Película a evaluar
   * @returns true si se debe mostrar el botón de play
   */
  shouldShowPlayButton(movie: Movie): boolean {
    return movie.title === 'The Space Between Us';
  }

  /**
   * Determina si se deben mostrar iconos adicionales en una película específica
   *
   * @param movie - Película a evaluar
   * @returns true si se deben mostrar iconos
   */
  shouldShowIcons(movie: Movie): boolean {
    return movie.title === 'Money Monster';
  }
}
