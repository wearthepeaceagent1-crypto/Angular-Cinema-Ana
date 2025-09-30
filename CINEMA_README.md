# Módulo Cinema - Documentación para Clase

## 📚 Descripción General

Este módulo implementa una aplicación de cine completa que consume la API de TMDB (The Movie Database) para mostrar información de películas. Es un excelente ejemplo para aprender Angular moderno con las mejores prácticas.

## 🏗️ Arquitectura del Módulo

### Estructura de Carpetas
```
cinema/
├── cinema.routes.ts              # Configuración de rutas
├── interfaces/                   # Definición de tipos TypeScript
│   ├── movie.interface.ts       # Modelo de dominio
│   ├── tmdbMovies.interface.ts  # Modelo de API externa
│   ├── genre.interface.ts       # Géneros cinematográficos
│   └── mappers/                 # Transformación de datos
│       └── movie.mapper.ts      # Patrón Mapper
├── services/                    # Lógica de negocio
│   ├── cinema.service.ts        # Comunicación con API
│   └── movie.service.ts         # Lógica local
├── components/                  # Componentes reutilizables
│   ├── movie-card/             # Tarjeta de película
│   └── sidebar/                # Navegación lateral
├── layout/                     # Estructura de página
│   └── cinema-layout/          # Layout principal
└── pages/                      # Páginas de la aplicación
    ├── new-releases-page/      # Películas en cartelera
    ├── trending-page/          # Tendencias (en desarrollo)
    └── movie-page/             # Detalle de película (en desarrollo)
```

## 🎯 Conceptos Clave que se Aprenden

### 1. **Arquitectura Limpia y Separación de Responsabilidades**
- **Interfaces**: Separación entre modelo de dominio y modelo de API
- **Mappers**: Transformación de datos sin acoplamiento
- **Servicios**: Lógica de negocio centralizada

### 2. **Angular Moderno (v17+)**
- **Signals**: Estado reactivo nativo de Angular
- **Inputs Reactivos**: Nueva sintaxis para inputs
- **Control Flow**: `@for`, `@if` en lugar de `*ngFor`, `*ngIf`
- **Standalone Components**: Componentes independientes

### 3. **Routing Avanzado**
- **Lazy Loading**: Carga bajo demanda de componentes
- **Child Routes**: Rutas anidadas con layout compartido
- **Route Parameters**: Parámetros dinámicos en URLs

### 4. **Patrones de Diseño**
- **Repository Pattern**: Abstracción de acceso a datos
- **Mapper Pattern**: Transformación de datos
- **Layout Pattern**: Estructura compartida
- **Component Composition**: Composición de componentes

### 5. **Manejo de Estado**
- **Signals**: Estado reactivo local
- **Observables**: Flujos de datos asíncronos
- **Error Handling**: Manejo centralizado de errores

## 🔧 Tecnologías y Herramientas

### Frontend
- **Angular 17+**: Framework principal
- **TypeScript**: Tipado estático
- **Tailwind CSS**: Framework de estilos
- **DaisyUI**: Componentes UI predefinidos

### APIs y Servicios
- **TMDB API**: Base de datos de películas
- **HTTP Client**: Comunicación con APIs
- **RxJS**: Programación reactiva

## 📖 Explicación por Secciones

### 1. **Interfaces y Modelos**
```typescript
// Modelo de dominio (limpio)
export interface Movie {
  id: number;
  title: string;
  rating: number;
  // ...
}

// Modelo de API (exacto a la respuesta externa)
export interface TMDBMovie {
  adult: boolean;
  backdrop_path: string;
  // ...
}
```

**¿Por qué esta separación?**
- Mantiene el dominio limpio de dependencias externas
- Facilita cambios en la API sin afectar el resto del código
- Permite evolucionar independientemente

### 2. **Patrón Mapper**
```typescript
export class MovieMapper {
  static mapTMDBMovieToMovie(TMDBmovie: TMDBMovie): Movie {
    return {
      id: TMDBmovie.id,
      posterUrl: `${environment.imageUrl}${TMDBmovie.poster_path}`,
      // Transformaciones...
    };
  }
}
```

**Beneficios:**
- Centraliza la lógica de transformación
- Facilita testing
- Mantiene la consistencia

### 3. **Servicios y Estado**
```typescript
export class CinemaService {
  // Estado reactivo con signals
  nowPlayingPage = signal<number>(1);
  genres = signal<Genre[]>([]);

  // Métodos que retornan Observables
  getNowPlaying(): Observable<Movie[]> {
    // Lógica de API con transformación
  }
}
```

**Características:**
- Signals para estado local
- Observables para flujos asíncronos
- Manejo de errores centralizado

### 4. **Componentes Reactivos**
```typescript
export class MovieCardComponent {
  // Inputs reactivos (nueva sintaxis)
  movie = input.required<Movie>();
  showPlayButton = input<boolean>(false);

  // Métodos de utilidad
  getRatingColor(rating: number): string {
    // Lógica de colores basada en rating
  }
}
```

**Innovaciones:**
- Inputs reactivos más eficientes
- Mejor tipado
- Menos boilerplate

### 5. **Control Flow Moderno**
```html
<!-- Nuevo control flow -->
@if (isLoading()) {
  <div>Loading...</div>
}

@for (movie of movies(); track movie.id) {
  <cinema-movie-card [movie]="movie" />
}
```

**Ventajas:**
- Más performante que *ngIf/*ngFor
- Mejor tree-shaking
- Sintaxis más limpia

## 🚀 Funcionalidades Implementadas

### ✅ Completadas
1. **Navegación con Sidebar**: Menú lateral con rutas
2. **Página de Estrenos**: Grid de películas en cartelera
3. **Tarjetas de Película**: Componente reutilizable
4. **Integración con TMDB**: API real de películas
5. **Estados de UI**: Loading, error, éxito
6. **Responsive Design**: Adaptable a diferentes pantallas

### 🚧 En Desarrollo
1. **Página de Tendencias**: Películas populares
2. **Página de Detalle**: Información completa de película
3. **Favoritos**: Sistema de películas favoritas
4. **Filtros**: Por género, año, rating

## 🎓 Aprendizajes para la Clase

### Conceptos Técnicos
- **Arquitectura de Software**: Separación de responsabilidades
- **Patrones de Diseño**: Mapper, Repository, Layout
- **Programación Reactiva**: Observables y Signals
- **TypeScript Avanzado**: Interfaces, tipos genéricos
- **Angular Moderno**: Nuevas características v17+

### Buenas Prácticas
- **Clean Code**: Código legible y mantenible
- **SOLID Principles**: Principios de diseño
- **Error Handling**: Manejo robusto de errores
- **Performance**: Lazy loading y optimizaciones
- **Testing**: Código testeable

### Herramientas Profesionales
- **APIs Externas**: Integración con servicios reales
- **Frameworks CSS**: Tailwind y DaisyUI
- **DevTools**: Herramientas de desarrollo
- **Version Control**: Git y GitHub

## 🔍 Puntos de Discusión para la Clase

1. **¿Por qué separar interfaces de dominio y API?**
2. **¿Cuándo usar Signals vs Observables?**
3. **¿Cómo funciona el Lazy Loading?**
4. **¿Qué ventajas tiene el nuevo Control Flow?**
5. **¿Cómo manejar errores en aplicaciones reales?**

## 📝 Ejercicios Sugeridos

1. **Implementar página de tendencias**
2. **Agregar filtros por género**
3. **Crear sistema de favoritos**
4. **Implementar búsqueda de películas**
5. **Agregar paginación infinite scroll**

## 🎯 Conclusión

Este módulo es un excelente ejemplo de cómo construir aplicaciones Angular modernas siguiendo las mejores prácticas. Combina conceptos fundamentales con las últimas innovaciones del framework, proporcionando una base sólida para el desarrollo profesional.

---

*Documentación creada para la clase de Angular - URBE*
