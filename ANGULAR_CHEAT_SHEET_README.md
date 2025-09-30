# 📚 Angular Cheat Sheet - Guía de Referencia Rápida

## 🎯 Descripción
Esta es una guía completa de referencia rápida para Angular, que incluye comandos básicos, sintaxis de templates, directivas, servicios, routing y las nuevas características de Angular 17+.

---

## 🚀 Comandos Básicos

### Instalación e Inicialización
```bash
# Instalar Angular CLI globalmente
npm install -g @angular/cli

# Crear nuevo proyecto (dos formas)
npm init @angular myApp
ng new my-app
```

### Comandos de Ayuda
```bash
# Ayuda general
ng --help
ng generate --help
ng build --help
```

### Generación de Componentes y Elementos
| Comando | Descripción |
|---------|-------------|
| `ng g component [name]` o `ng g c [name]` | Genera un nuevo componente |
| `ng g directive [name]` o `ng g d [name]` | Crea una nueva directiva |
| `ng g guard [name]` o `ng g g [name]` | Crea un nuevo guard para protección de rutas |
| `ng g interceptor [name]` | Crea un interceptor para observables |
| `ng g module [name]` o `ng g m [name]` | Crea un módulo (agrupador de componentes) |
| `ng g pipe [name]` o `ng g p [name]` | Crea un pipe (transformador visual de datos) |
| `ng g service [name]` o `ng g s [name]` | Crea un servicio (compartir información) |

### Banderas Útiles
```bash
# Ver ayuda de generación
ng g c --help

# Ejecutar sin modificar archivos (dry run)
ng g c [name] --dry-run

# Crear en nivel específico sin nuevo directorio
ng g c [name] --flat

# Incluir estilos en el mismo archivo
ng g c [name] --inline-style
```

---

## 🎨 Template Syntax

### Property Binding
```html
<!-- Enlazar propiedad -->
<input [value]="firstName">

<!-- Enlazar atributo -->
<div [attr.role]="myAriaRole">

<!-- Enlazar clase -->
<div [class.extra-sparkle]="isDelightful">

<!-- Enlazar estilo -->
<div [style.width.px]="mySize">
```

### Event Binding
```html
<!-- Evento click -->
<button (click)="readRainbow($event)">
```

### Interpolación
```html
<!-- Mostrar valor de expresión -->
<p>Hello {{ponyName}}</p>
```

### Two-Way Binding
```html
<!-- Enlace bidireccional -->
<my-cmp [(title)]="name">

<!-- Equivalente a: -->
<my-cmp [title]="name" (titleChange)="name=$event">
```

### Pipes
```html
<!-- Transformar texto -->
<p>Nombre: {{ 'fernando' | uppercase }}</p>
```

### Operador de Navegación Segura
```html
<p>Employer: {{employer?.companyName}}</p>
```

### Referencias Locales
```html
<input #search type="text" />
<video #movieplayer></video>
<button (click)="movieplayer.play()">Play</button>
```

---

## 🎭 Directivas Incluidas (CommonModule)

### Estructurales
```html
<!-- *ngIf - Remover/crear elemento del DOM -->
<section *ngIf="showSection">

<!-- *ngFor - Iterar sobre lista -->
<li *ngFor="let item of list">

<!-- ngSwitch - Cambio condicional -->
<div [ngSwitch]="conditionExpression">
  <ng-template [ngSwitchCase]="case1Exp">...</ng-template>
  <ng-template ngSwitchCase="case2LiteralString">...</ng-template>
  <ng-template ngSwitchDefault>...</ng-template>
</div>
```

### Atributo
```html
<!-- ngClass - Enlazar clases CSS -->
<div [ngClass]="{'active': isActive, 'disabled': isDisabled}">

<!-- ngStyle - Asignar estilos CSS -->
<div [ngStyle]="{'property': 'value'}">
<div [ngStyle]="dynamicStyles()">
```

---

## 🏗️ Decoradores de Clase

### @Input y @Output
```typescript
// @Input - Propiedad que puede ser enviada desde el padre
@Input() myProperty;

// @Output - Salida del componente para el padre
@Output() myEvent = new EventEmitter();
```

### @HostBinding y @HostListener
```typescript
// @HostBinding - Enlazar elemento host a propiedad
@HostBinding('class.valid') isValid;

// @HostListener - Suscribirse a eventos del host
@HostListener('click', ['$event'])
onClick(e) { ... }
```

### @ViewChild y @ViewChildren
```typescript
// @ViewChild - Enlazar resultado de vista del componente
@ViewChild(myPredicate) myChildComponent;

// @ViewChildren - Múltiples elementos
@ViewChildren(myPredicate) myChildComponent;
```

---

## 🔄 Ciclo de Vida - Lifecycle Hooks

| Hook / Método | Descripción |
|---------------|-------------|
| `constructor` | Se llama antes de cualquier ciclo de vida |
| `ngOnChanges` | Antes de cualquier cambio a una propiedad |
| `ngOnInit` | Justo después del constructor |
| `ngDoCheck` | Cada vez que una propiedad es revisada |
| `ngAfterContentInit` | Después de ngOnInit, cuando el componente se inicializa |
| `ngAfterContentChecked` | Después de cada revisión del componente |
| `ngAfterViewInit` | Después del ngAfterContentInit |
| `ngAfterViewChecked` | Después de cada revisión de las vistas |
| `ngOnDestroy` | Justo antes de que el componente sea destruido |

---

## 🛣️ Configuración de Rutas y Router

### Configuración Básica
```typescript
const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'path/:routeParam', component: ... },
  { path: 'staticPath', component: ... },
  { path: '**', component: ... },
  { path: 'oldPath', redirectTo: '/staticPath' },
  { path: ..., component: ..., data: { message: 'Custom' } }
];

const routing = RouterModule.forRoot(routes);
```

### En el HTML
```html
<router-outlet></router-outlet>
```

### Lazy Loading
```typescript
const routes: Routes = [
  {
    path: 'items',
    loadChildren: () => import('./items/items.module').then(m => m.ItemsModule)
  }
];
```

### RouterLink y RouterLinkActive
```html
<!-- Navegación básica -->
<a routerLink="/path">

<!-- Con parámetros -->
<a [routerLink]="['/path', routeParam]">

<!-- Con parámetros de matriz -->
<a [routerLink]="['/path', { matrixParam: 'value' }]">

<!-- Con query params -->
<a [routerLink]="['/path']" [queryParams]="{ page: 1 }">

<!-- Con fragmento -->
<a [routerLink]="['/path']" fragment="anchor">

<!-- Con clase activa -->
<a [routerLink]="['/path']" routerLinkActive="active">
```

---

## 🛡️ Protección de Rutas

### Guards Funcionales (Angular 14+)
```typescript
// CanActivateFn
import { CanActivateFn, ActivatedRouteSnapshot, RouterStateSnapshot } from "@angular/router"

function canActivateGuard: CanActivateFn = (
  route: ActivatedRouteSnapshot,
  state: RouterStateSnapshot
) => { ... }

// Definición de la ruta
{ path: ..., canActivate: [canActivateGuard] }

// CanDeactivateFn
import { CanDeactivateFn, ActivatedRouteSnapshot, RouterStateSnapshot } from "@angular/router"

function canDeactivateGuard: CanDeactivateFn<T> = (
  component: T,
  route: ActivatedRouteSnapshot,
  state: RouterStateSnapshot
) => { ... }
```

### Guards con Clases
```typescript
@Injectable()
class CanActivateTeam implements CanActivate {
  constructor(
    private permissions: Permissions,
    private currentUser: UserToken
  ) {}

  canActivate(
    route: ActivatedRouteSnapshot,
    state: RouterStateSnapshot
  ): Observable<boolean|UrlTree>|Promise<boolean|UrlTree>|boolean|UrlTree {
    return this.permissions.canActivate(this.currentUser, route.params.id);
  }
}

// Uso en rutas
@NgModule({
  imports: [
    RouterModule.forRoot([
      {
        path: 'team/:id',
        component: TeamComponent,
        canActivate: [CanActivateTeam]
      }
    ])
  ],
  providers: [CanActivateTeam, UserToken, Permissions]
})
class AppModule {}
```

---

## 🔧 Pipes

| Pipe | Descripción |
|------|-------------|
| `DatePipe` | Formateo de fechas |
| `UpperCasePipe` | Capitalizar todo el texto |
| `LowerCasePipe` | Colocar en minúscula |
| `CurrencyPipe` | Formato de moneda |
| `DecimalPipe` | Número con formato específico |
| `PercentPipe` | Número como porcentaje |
| `AsyncPipe` | Esperar resultado asíncrono (Promise/Observable) |
| `I18nPluralPipe` | Mapa de valores para localización |
| `I18nSelectPipe` | Similar al anterior, para singulares |
| `JsonPipe` | Representación JSON formateada |
| `KeyValuePipe` | Transformar objeto/mapa en array de pares |
| `SlicePipe` | Crear subset de array/string |
| `TitleCasePipe` | Capitalizar cada palabra |

---

## ⚡ Signals (Angular 17+)

### Writable Signals
```typescript
import { signal } from '@angular/core';

// Como variable simple
const count = signal(0);
console.log('Count es: ' + count());

// Como propiedad de clase (preferido)
export class AppComponent {
  public count = signal(0);
}
```

### Computed Signals
```typescript
const count = signal<number>(0);
const doubleCount = computed(() => count() * 2);

// Con múltiples señales
const showCount = signal(false);
const count = signal(0);

const conditionalCount = computed(() => {
  if (showCount()) {
    return `The count is ${count()}.`;
  } else {
    return 'Nothing to see here!';
  }
});
```

### Actualización de Signals
```typescript
// Set - Establecer valor sin importar el anterior
public count = signal(0);
changeSignal() {
  this.count.set(10);
}

// Update - Cambiar basado en valor anterior
public count = signal(0);
changeSignal() {
  this.count.update(value => value + 1);
}

// Mutar estado (cuidado)
const todos = signal([
  {title: 'Learn signals', done: false}
]);

todos.update(value => {
  value[0].done = true;
  return value;
});
```

### Effects
```typescript
// Efecto básico
effect(() => {
  console.log(`The current count is: ${count()}`);
});

// Con función de limpieza
effect((onCleanup) => {
  const user = currentUser();
  const timer = setTimeout(() => {
    console.log(`1 second ago, the user became ${user}`);
  }, 1000);
  
  onCleanup(() => {
    clearTimeout(timer);
  });
});

// En constructor
@Component({...})
export class EffectiveCounterCmp {
  readonly count = signal(0);
  
  constructor() {
    effect(() => {
      console.log(`The count is: ${this.count()})`);
    });
  }
}

// Como propiedad de clase
@Component({...})
export class EffectiveCounterCmp {
  readonly count = signal(0);
  
  private loggingEffect = effect(() => {
    console.log(`The count is: ${this.count()})`);
  });
}
```

---

## 🎛️ Nuevo Control Flow (Angular 17+)

### @if
```typescript
@Component({
  standalone: true,
  selector: 'user-controls',
  template: `
    @if (isAdmin) {
      <button>Erase database</button>
    }
  `,
})
export class UserControls {
  isAdmin = true;
}
```

### @else
```typescript
template: `
  @if (isAdmin) {
    <button>Erase database</button>
  } @else {
    <p>You are not authorized.</p>
  }
`
```

### @for
```html
<ul>
  @for (ingredient of ingredientList; track ingredient.name) {
    <li>{{ ingredient.quantity }} {{ ingredient.name }}</li>
  }
</ul>
```

### Variables disponibles en @for
| Variable | Descripción |
|----------|-------------|
| `$count` | Número total de elementos |
| `$index` | Posición index del elemento actual |
| `$first` | Boolean si es el primer elemento |
| `$last` | Boolean si es el último elemento |
| `$even` | Boolean si el índice es par |
| `$odd` | Boolean si el índice es impar |

```html
@for (item of items; track item.id; let idx = $index, e = $even) {
  Item #{{ idx }}: {{ item.name }}
}
```

### @empty
```html
@for (item of items; track item.name) {
  <li>{{ item.name }}</li>
} @empty {
  <li>There are no items.</li>
}
```

### @switch
```html
@switch (condition) {
  @case (caseA) {
    Case A.
  }
  @case (caseB) {
    Case B.
  }
  @default {
    Default case.
  }
}
```

---

## ⏳ Vistas Aplazables - Deferrable Views

### @defer básico
```html
@defer {
  <large-component />
} @placeholder (minimum 500ms) {
  <p>Placeholder content</p>
}
```

### @loading
```html
@defer {
  <large-component />
} @loading (after 100ms; minimum 1s) {
  <img alt="loading..." src="loading.gif" />
}
```

### @error
```html
@defer {
  <calendar-cmp />
} @error {
  <p>Failed to load the calendar</p>
}
```

### Triggers - Opciones "on"
| Trigger | Descripción |
|---------|-------------|
| `on idle` | Cuando el navegador llega a estado inactivo |
| `on viewport` | Cuando el bloque entra al punto de vista |
| `on interaction` | Cuando el usuario interactúa con click/keydown |
| `on hover` | Cuando el mouse pasa sobre el elemento |
| `on immediate` | Tan pronto el cliente termina de renderizar |
| `on timer` | Después de cierta duración en milisegundos |

### Ejemplos de Triggers
```html
<!-- Interacción -->
@defer (on interaction) {
  <calendar-cmp />
} @placeholder {
  <div>Calendar placeholder</div>
}

<!-- Múltiples triggers -->
@defer (on interaction; on timer(5s)) {
  <calendar-cmp />
} @placeholder {
  <img src="placeholder.png" />
}

<!-- Interacción específica -->
<button type="button" #greeting>Hello!</button>
@defer (on interaction(greeting)) {
  <calendar-cmp />
} @placeholder {
  <div>Calendar placeholder</div>
}

<!-- Con condición -->
@defer (when cond) {
  <calendar-cmp />
}

<!-- Combinando triggers -->
@defer (on viewport; when cond) {
  <calendar-cmp />
} @placeholder {
  <img src="placeholder.png" />
}
```

### Prefetching
```html
@defer (on interaction; prefetch on idle) {
  <calendar-cmp />
} @placeholder {
  <img src="placeholder.png" />
}
```

---

## 📚 Glosario de Términos

### Conceptos Fundamentales
- **Angular**: Framework de Google, sucesor de AngularJS
- **AngularJS**: Librería obsoleta, diferente de Angular
- **Component**: Archivo con clase TypeScript, template HTML y CSS opcional
- **Directive**: Cambia comportamiento de elementos HTML o componentes
- **Module**: Contenedor para agrupar código con funcionamiento común
- **Pipe**: Transforma visualmente la información sin mutar datos
- **Service**: Clase para compartir lógica entre componentes

### Patrones y Conceptos
- **Inyección de Dependencias (DI)**: Patrón donde una clase requiere dependencias
- **Observable**: Objeto que emite valores a lo largo del tiempo
- **Guard**: Middleware que controla acceso a rutas
- **Interceptor**: Mecanismo para interceptar solicitudes/respuestas HTTP
- **Change Detection**: Mecanismo que sincroniza UI con estado de la aplicación
- **Decorator**: Función que modifica una clase o propiedad
- **Polyfill**: Expandir soporte a plataformas que no cuentan con funcionalidad

### Convenciones de Nomenclatura
- **camelCase**: Variables, métodos, propiedades
- **UpperCamelCase**: Clases e interfaces
- **dash-case/kebab-case**: Nombres de archivos y selectores
- **UPPER_UNDERSCORE_CASE**: Constantes de compilación

---

## 🔗 RxJS
RxJS es una librería incluida en Angular para trabajar con programación reactiva. Todo lo relacionado con Observables es de RxJS. Es fundamental estudiar RxJS para reducir código y simplificar el trabajo con observables.

---

## 📖 Referencias Adicionales
- [Signals - Advanced Topics](https://angular.io/guide/signals)
- [Angular Official Documentation](https://angular.io/docs)
- [RxJS Official Documentation](https://rxjs.dev/)

---

*Esta guía sirve como referencia rápida para el desarrollo con Angular. Para información más detallada, consulta la documentación oficial.* 
