/**
 * ========================================
 * COMPONENTE DE GESTIÓN DE TAREAS
 * ========================================
 * Este componente maneja la lógica para gestionar tareas con:
 * - Contador de tareas completadas
 * - Temporizador en tiempo real
 * - Cálculo de progreso
 * - Gestión del ciclo de vida del componente
 */

// Importaciones necesarias de Angular
import { Component, OnInit, signal, ChangeDetectionStrategy } from '@angular/core';

/**
 * Decorador del componente que define:
 * - templateUrl: Ruta al archivo HTML del template
 * - styleUrl: Ruta al archivo CSS de estilos
 */
@Component({
  templateUrl: './task-manager.component.html',
  styleUrl: './task-manager.component.css',
})

/**
 * Clase principal del componente que implementa OnInit
 * para manejar la inicialización del componente
 */
export class TaskManagerComponent implements OnInit {

  /**
   * ========================================
   * PROPIEDADES DEL COMPONENTE
   * ========================================
   */

  /**
   * Contador tradicional de tareas completadas
   * - Tipo: number
   * - Inicialización: 0
   * - Uso: Para mostrar el número de tareas completadas
   */
  counter = 0;

  /**
   * Signal de Angular para el contador de tiempo
   * - Tipo: Signal<number>
   * - Inicialización: signal(0)
   * - Uso: Para mostrar el tiempo transcurrido en tiempo real
   * - Ventaja: Reactividad automática y mejor rendimiento
   */
  counterSignal = signal(0);

  /**
   * ID del intervalo para el temporizador
   * - Tipo: any (podría ser number en navegadores modernos)
   * - Uso: Para limpiar el intervalo cuando se destruye el componente
   * - Importante: Evita memory leaks
   */
  private intervalId: any;

  /**
   * ========================================
   * CONSTRUCTOR
   * ========================================
   * Se ejecuta cuando se instancia el componente
   * Inicializa el temporizador que incrementa cada segundo
   */
  constructor() {
    // Configuración del intervalo que se ejecuta cada 1000ms (1 segundo)
    this.intervalId = setInterval(() => {
      // Actualiza el signal incrementando el valor actual en 1
      // update() es el método de signals para modificar el valor
      this.counterSignal.update((current) => current + 1);
    }, 1000);
  }

  /**
   * ========================================
   * LIFECYCLE HOOKS
   * ========================================
   */

  /**
   * ngOnInit - Hook del ciclo de vida
   * Se ejecuta después de que el componente se inicializa
   * Actualmente vacío, pero disponible para lógica de inicialización adicional
   */
  ngOnInit() { }

  /**
   * ========================================
   * MÉTODOS PÚBLICOS
   * ========================================
   */

  /**
   * Incrementa o decrementa el contador de tareas
   * @param value - Número a sumar (positivo para incrementar, negativo para decrementar)
   *
   * Funcionalidad:
   * 1. Actualiza el contador tradicional
   * 2. Previene valores negativos (mínimo 0)
   * 3. Actualiza el signal de tiempo
   */
  increaseBy(value: number) {
    // Incrementa el contador de tareas
    this.counter += value;

    // Validación: No permite valores negativos
    if (this.counter < 0) this.counter = 0;

    // Actualiza el signal de tiempo con el mismo valor
    // Esto mantiene sincronizados ambos contadores
    this.counterSignal.update((current) => current + value);
  }

  /**
   * Reinicia ambos contadores a cero
   *
   * Funcionalidad:
   * 1. Resetea el contador tradicional
   * 2. Resetea el signal usando set() (método para asignar valor directo)
   */
  resetCounter() {
    // Reinicia el contador de tareas
    this.counter = 0;

    // Reinicia el signal de tiempo a 0
    // set() es el método para asignar un valor directo al signal
    this.counterSignal.set(0);
  }

  /**
   * Calcula el porcentaje de progreso basado en las tareas completadas
   * @returns number - Porcentaje de progreso (0-100)
   *
   * Lógica:
   * 1. Define una meta de tareas (20)
   * 2. Calcula el porcentaje: (tareas actuales / meta) * 100
   * 3. Usa Math.min() para limitar el máximo a 100%
   */
  getProgressPercentage(): number {
    // Meta de tareas para calcular el progreso
    const maxTasks = 20;

    // Cálculo del porcentaje con límite máximo de 100%
    // Math.min() asegura que nunca exceda el 100%
    return Math.min((this.counter / maxTasks) * 100, 100);
  }

  /**
   * ========================================
   * LIFECYCLE HOOK - DESTRUCCIÓN
   * ========================================
   */

  /**
   * ngOnDestroy - Hook del ciclo de vida
   * Se ejecuta cuando el componente se destruye
   *
   * Propósito:
   * - Limpia el intervalo para evitar memory leaks
   * - Es una buena práctica siempre limpiar recursos
   */
  ngOnDestroy() {
    // Verifica si existe el intervalo antes de limpiarlo
    if (this.intervalId) {
      // Detiene la ejecución del intervalo
      clearInterval(this.intervalId);
    }
  }
}
