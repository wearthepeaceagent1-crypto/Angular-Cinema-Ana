import { Routes } from "@angular/router";
import { CinemaLayoutComponent } from "./layout/cinema-layout/cinema-layout.component";
import { NewReleasesPageComponent } from "./pages/new-releases-page/new-releases-page.component";

export const cinemaRoutes: Routes = [
  {
    path: '',
    component: CinemaLayoutComponent,
    children: [
      {
        path: 'now-playing',
        component: NewReleasesPageComponent
      },
      {
        path: 'upcoming',
        loadComponent: () => import('./pages/upcoming-page/upcoming-page.component')
      },
      {
        path: 'trending',
        loadComponent: () => import('./pages/trending-page/trending-page.component')
      },

      {
        path: 'favorites', // /cinema/favorites
        loadComponent: () => import('./pages/favorites-page/favorites-page.component')
      },
      {
        path: 'movie/:id',
        loadComponent: () => import('./pages/movie-page/movie-page.component')
      },
      {
        path: '**',
        redirectTo: 'now-playing'
      }
    ]
  },
]

export default cinemaRoutes;
