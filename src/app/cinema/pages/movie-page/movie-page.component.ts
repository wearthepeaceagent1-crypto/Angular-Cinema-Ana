import { Component, computed, inject, signal } from '@angular/core'; // Importa 'computed'
import { CommonModule } from '@angular/common';
import { ActivatedRoute } from '@angular/router';
import { Movie } from '../../interfaces/movie.interface';
import { CinemaService } from '../../services/cinema.service';
import { Genre } from '../../interfaces/genre.interface';

@Component({
  selector: 'app-movie-page',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './movie-page.component.html',
  styleUrl: './movie-page.component.css',
})
export default class MoviePageComponent {
  private route = inject(ActivatedRoute);
  // Hacemos el servicio PÚBLICO para poder usarlo en el HTML
  public cinemaService = inject(CinemaService);

  public movie = signal<Movie | null>(null);
  public isLoading = signal<boolean>(true);
  public genres = this.cinemaService.genres;

  // --- NUEVA LÓGICA AÑADIDA AQUÍ ---
  /**
   * Signal computado que nos dice si la película actual es favorita.
   * Se actualiza automáticamente si 'movie' o la lista de favoritos cambian.
   */
  public isFavorite = computed(() => {
    const movie = this.movie();
    if (!movie) return false;
    return this.cinemaService.isFavorite(movie.id);
  });

  constructor() {
    const movieId = this.route.snapshot.params['id'];
    if (!movieId) {
      this.isLoading.set(false);
      return;
    }

    this.cinemaService.getMovieById(movieId).subscribe({
      next: (movieData) => {
        this.movie.set(movieData);
        this.isLoading.set(false);
      },
      error: (err) => {
        console.error(err);
        this.movie.set(null);
        this.isLoading.set(false);
      },
    });
  }

  getGenres(genreIds: number[]): Genre[] {
    if (!genreIds) return [];
    return this.genres().filter(genre => genreIds.includes(genre.id));
  }

  // --- NUEVO MÉTODO AÑADIDO AQUÍ ---
  /**
   * Se ejecuta cuando el usuario hace clic en el botón de favorito.
   * Llama al servicio para agregar/quitar la película de la lista.
   */
  public onToggleFavorite(): void {
    const movie = this.movie();
    if (movie) {
      this.cinemaService.toggleFavorite(movie);
    }
  }
}
