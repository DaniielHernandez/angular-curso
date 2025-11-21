import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  selector: 'app-couter-page',
  imports: [],
  templateUrl: './counter-page.html',
  styleUrl: './counter-page.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CounterPage {
  title: string = 'Counter Page';
  counter: number = 0;

  increment() {
    this.counter += 1;
    console.log('increment');
  }

  decrement() {
    this.counter -= 1;
    console.log('decrement');
  }
}

// TODO: Agregar botones para incrementar y decrementar el contador
// Suscribirse a los cambios del contador y mostrar el valor actual
// Agregar un límite máximo y mínimo para el contador
// Agregar estilos con Tailwind CSS

// Suscription al cambio del contador
// Definir un maximo y minimo
// // Deshabilitar botones cuando se llegue a esos valores