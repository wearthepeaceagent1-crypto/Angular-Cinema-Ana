import { Component, inject, signal, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Movie } from '../../interfaces/movie.interface';
import { CinemaService } from '../../services/cinema.service';
import { MovieCardComponent } from '../../components/movie-card/movie-card.component';

@Component({
  selector: 'app-upcoming-page',
  standalone: true,
  imports: [CommonModule, MovieCardComponent], // Importamos el movie-card
  templateUrl: './upcoming-page.component.html',
  styleUrls: ['./upcoming-page.component.css']
})
export default class UpcomingPageComponent implements OnInit {
  // Inyectamos el servicio
  private cinemaService = inject(CinemaService);

  // Signals para manejar el estado
  public movies = signal<Movie[]>([]);
  public isLoading = signal<boolean>(true);

  // ngOnInit se ejecuta cuando el componente se inicia
  ngOnInit(): void {
    this.loadUpcomingMovies();
  }

  loadUpcomingMovies() {
    this.isLoading.set(true);
    this.cinemaService.getUpcoming().subscribe({
      next: (movies) => {
        this.movies.set(movies); // Guardamos las películas
        this.isLoading.set(false); // Terminamos de cargar
      },
      error: (err) => {
        console.error(err);
        this.isLoading.set(false); // Terminamos de cargar incluso si hay error
      }
    });
  }
}
