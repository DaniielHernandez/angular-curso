import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  selector: 'app-couter-page',
  imports: [],
  templateUrl: './counter-page.html',
  styleUrl: './counter-page.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CounterPage {
  counter: number = 0;
  maxValue: number = 5;
  minValue: number = 0;
  title: string = 'Counter Page';

  decrement() {
    if (this.counter > this.minValue) {
      this.counter -= 1;
    }
  }

  increment() {
    if (this.counter < this.maxValue) {
      this.counter += 1;
    }
  }

  isMaxReached(): boolean {
    return this.counter >= this.maxValue;
  }

  isMinReached(): boolean {
    return this.counter <= this.minValue;
  }
}
