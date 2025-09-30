import { HttpClient, HttpHeaders, HttpParams } from '@angular/common/http';
import { inject, Injectable, signal, effect } from '@angular/core'; // Importa 'effect'
import { environment } from '../../../environments/environments';
import { RESTNowPlaying, TMDBMovie } from '../interfaces/tmdbMovies.interface';
import { catchError, delay, map, Observable, tap, throwError } from 'rxjs';
import { MovieMapper } from '../interfaces/mappers/movie.mapper';
import { Movie } from '../interfaces/movie.interface';
import { Genre, GenreResponse } from '../interfaces/genre.interface';

@Injectable({
  providedIn: 'root'
})
export class CinemaService {


  public favorites = signal<Movie[]>(this.loadFromLocalStorage());

  private saveFavorites = effect(() => {
    this.saveToLocalStorage(this.favorites());
  });

  public toggleFavorite(movie: Movie): void {
    const isFav = this.isFavorite(movie.id);

    if (isFav) {
      this.favorites.update(movies => movies.filter(m => m.id !== movie.id));
    } else {
      this.favorites.update(movies => [...movies, movie]);
    }
  }

  public isFavorite(movieId: number): boolean {
    return this.favorites().some(m => m.id === movieId);
  }

  private saveToLocalStorage(movies: Movie[]): void {
    localStorage.setItem('favoriteMovies', JSON.stringify(movies));
  }

  private loadFromLocalStorage(): Movie[] {
    const favoritesJson = localStorage.getItem('favoriteMovies');
    return favoritesJson ? JSON.parse(favoritesJson) : [];
  }



  private http = inject(HttpClient);
  nowPlayingPage = signal<number>(1);
  genres = signal<Genre[]>([]);

  constructor() {
    this.getGenres().subscribe();
  }

  getGenres(): Observable<Genre[]> {
    const url = `${environment.apiUrl}/genre/movie/list`;
    const headers = new HttpHeaders().set('Authorization', `Bearer ${environment.token}`);
    const params = new HttpParams().set('language', 'es');
    return this.http.get<GenreResponse>(url, { headers, params }).pipe(
      tap((response) => this.genres.set(response.genres)),
      map(() => this.genres()),
      catchError((error) => {
        console.error(error);
        return throwError(() => new Error('Error al obtener las géneros'));
      })
    );
  }

  getNowPlaying(page?: number): Observable<Movie[]> {
    const url = `${environment.apiUrl}/movie/now_playing`;
    const headers = new HttpHeaders().set('Authorization', `Bearer ${environment.token}`);
    const params = new HttpParams().set('page', page ?? this.nowPlayingPage()).set('language', 'es-MX');
    return this.http.get<RESTNowPlaying>(url, { headers, params }).pipe(
      tap((response) => this.nowPlayingPage.set(response.page)),
      delay(1000),
      map((response) => MovieMapper.mapTMDBMoviesToMovies(response.results)),
      catchError((error) => {
        console.error(error);
        return throwError(() => new Error('No se pudo obtener las películas'));
      })
    );
  }

  getMovieById(id: number): Observable<Movie> {
    const url = `${environment.apiUrl}/movie/${id}`;
    const headers = new HttpHeaders().set('Authorization', `Bearer ${environment.token}`);
    const params = new HttpParams().set('language', 'es-MX');
    return this.http.get<TMDBMovie>(url, { headers, params }).pipe(
      map((response) => MovieMapper.mapTMDBMovieToMovie(response)),
      catchError((error) => {
        console.error(error);
        return throwError(() => new Error('No se pudo obtener la película'));
      })
    );
  }

  getUpcoming(page: number = 1): Observable<Movie[]> {
    const url = `${environment.apiUrl}/movie/upcoming`;
    const headers = new HttpHeaders().set('Authorization', `Bearer ${environment.token}`);
    const params = new HttpParams().set('page', page).set('language', 'es-MX');
    return this.http.get<RESTNowPlaying>(url, { headers, params }).pipe(
      map((response) => MovieMapper.mapTMDBMoviesToMovies(response.results)),
      catchError((error) => {
        console.error(error);
        return throwError(() => new Error('No se pudo obtener los próximos estrenos'));
      })
    );
  }

  getTrending(): Observable<Movie[]> {
    const url = `${environment.apiUrl}/trending/movie/day`;
    const headers = new HttpHeaders().set('Authorization', `Bearer ${environment.token}`);
    const params = new HttpParams().set('language', 'es-MX');
    return this.http.get<RESTNowPlaying>(url, { headers, params }).pipe(
      map((response) => MovieMapper.mapTMDBMoviesToMovies(response.results)),
      catchError((error) => {
        console.error(error);
        return throwError(() => new Error('No se pudieron obtener las tendencias'));
      })
    );
  }
}
