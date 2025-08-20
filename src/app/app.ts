import { Component, linkedSignal, signal } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule],
  template: `
    <h2>Shipping</h2>

    <select
      [value]="selectedOption()"
      (change)="selectedOption.set(($any($event.target).value))">
      @for (opt of shippingOptions(); track opt) {
        <option [value]="opt">{{ opt }}</option>
      }
    </select>

    <div class="mt">
      <button (click)="replaceOptions()">Replace options</button>
      <button (click)="shuffle()">Shuffle options</button>
    </div>

    <p class="mt">All: {{ shippingOptions().join(', ') }}</p>
    <p>Selected: {{ selectedOption() }}</p>
  `,
  styles: [`.mt{margin-top:1rem}`]
})
export class App {
  // Source state
  shippingOptions = signal(['Ground', 'Air', 'Sea']);

  // Writable derived state (smart default = first option)
  // Resets to first item every time shippingOptions changes.
  selectedOption = linkedSignal(() => this.shippingOptions()[0]);

  replaceOptions() {
    // Simulate the backend sending a new list (old selection may be invalid)
    this.shippingOptions.set(['Express', 'Economy']);
    // selectedOption will auto-reset to "Express"

  }

  shuffle() {
    // Reordering also triggers recomputation -> resets to the new first item
    this.shippingOptions.update(arr => [...arr].sort(() => Math.random() - 0.5));
  }
}
