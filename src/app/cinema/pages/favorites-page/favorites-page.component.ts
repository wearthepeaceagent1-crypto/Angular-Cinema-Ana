import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CinemaService } from '../../services/cinema.service';
import { MovieCardComponent } from '../../components/movie-card/movie-card.component';
import { Movie } from '../../interfaces/movie.interface';

@Component({
  selector: 'app-favorites-page',
  standalone: true,
  imports: [CommonModule, MovieCardComponent],
  templateUrl: './favorites-page.component.html',
  styleUrls: ['./favorites-page.component.css']
})
export default class FavoritesPageComponent {
  // Inyectamos el servicio
  private cinemaService = inject(CinemaService);

  // Creamos una referencia directa al signal de favoritos del servicio
  public favorites = this.cinemaService.favorites;
}
