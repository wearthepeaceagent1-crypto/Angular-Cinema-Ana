import { Component, inject, signal, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Movie } from '../../interfaces/movie.interface';
import { CinemaService } from '../../services/cinema.service';
import { MovieCardComponent } from '../../components/movie-card/movie-card.component';

@Component({
  selector: 'app-trending-page',
  standalone: true,
  imports: [CommonModule, MovieCardComponent], // Añadimos el MovieCardComponent
  templateUrl: './trending-page.component.html',
  styleUrls: ['./trending-page.component.css']
})
export default class TrendingPageComponent implements OnInit {
  // Inyectamos el servicio
  private cinemaService = inject(CinemaService);

  // Signals para manejar el estado
  public movies = signal<Movie[]>([]);
  public isLoading = signal<boolean>(true);

  // ngOnInit se ejecuta cuando el componente se inicia
  ngOnInit(): void {
    this.loadTrendingMovies();
  }

  loadTrendingMovies() {
    this.isLoading.set(true);
    this.cinemaService.getTrending().subscribe({
      next: (movies) => {
        this.movies.set(movies); // Guardamos las películas
        this.isLoading.set(false); // Terminamos de cargar
      },
      error: (err) => {
        console.error(err);
        this.isLoading.set(false);
      }
    });
  }
}
