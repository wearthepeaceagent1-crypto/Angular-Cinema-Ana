// Importamos las dependencias necesarias de Angular
import { Component, OnInit, signal, ChangeDetectionStrategy } from '@angular/core';

// Decorador @Component que define las características del componente
@Component({
  templateUrl: './counter-page.component.html',  // Archivo HTML que contiene la vista
  styleUrl: './counter-page.component.css',      // Archivo CSS para los estilos
  changeDetection: ChangeDetectionStrategy.OnPush, // Cambio de detección de cambios
})

// Definimos la clase del componente que implementa OnInit (ciclo de vida)
export class CounterPageComponent implements OnInit {

  // Propiedad tradicional del contador - se inicia en 10
  // Esta es la forma "antigua" de manejar estado en Angular
  counter = 10;

  // Signal del contador - nueva característica de Angular 16+
  // Los signals son reactivos y más eficientes que las propiedades tradicionales
  // Se inicia en 10 y se actualiza automáticamente cuando cambia
  counterSignal = signal(10);

  // Constructor se ejecuta cuando se crea la instancia del componente
  constructor() {
    // setInterval ejecuta una función cada 1000ms (1 segundo)
    // Esto simula un contador que se incrementa automáticamente
    setInterval(() => {
      // Actualizamos el signal usando .update()
      // current es el valor actual del signal

      // Actualizamos la propiedad tradicional, zoneJs detecta el cambio y actualiza la vista
      // this.counter += 1;
    
      // Actualizamos el signal, pero zonejs no detecta., ahora lo detecta zoneless
      this.counterSignal.update((current) => current + 1);
    }, 1000);
  }

  // ngOnInit es un lifecycle hook que se ejecuta después del constructor
  // y después de que Angular haya inicializado todas las propiedades
  ngOnInit() {
    // Aquí podrías hacer llamadas a APIs, inicializar datos, etc.
  }

  // Método que incrementa o decrementa el contador
  // Recibe un parámetro 'value' que puede ser positivo o negativo
  increaseBy(value: number) {
    // Actualizamos la propiedad tradicional
    this.counter += value;

    // Actualizamos el signal usando .update()
    // Los signals son reactivos, por lo que la vista se actualiza automáticamente
    this.counterSignal.update((current) => current + value);
  }

  // Método para reiniciar ambos contadores a 0
  resetCounter() {
    // Reiniciamos la propiedad tradicional
    this.counter = 0;

    // Reiniciamos el signal usando .set()
    // .set() es para asignar un valor directamente
    // .update() es para modificar basándose en el valor actual
    this.counterSignal.set(0);
  }
}
