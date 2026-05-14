import {
  ChangeDetectionStrategy,
  Component,
  computed,
  signal,
} from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-signals-demo',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [CommonModule],
  templateUrl: './signals-demo.component.html',
  styleUrl: './signals-demo.component.scss',
})
export class SignalsDemoComponent {
  count = signal(0);
  name  = signal('Angular');
  items = signal<string[]>([]);

  doubled  = computed(() => this.count() * 2);
  greeting = computed(() => `Olá, ${this.name()}! Você clicou ${this.count()}x.`);
  total    = computed(() => this.items().length);

  increment() { this.count.update(v => v + 1); }
  decrement() { this.count.update(v => Math.max(0, v - 1)); }
  reset()     { this.count.set(0); this.name.set('Angular'); this.items.set([]); }

  updateName(value: string) { this.name.set(value); }

  addItem() {
    const item = `Item ${this.items().length + 1}`;
    this.items.update(arr => [...arr, item]);
  }

  removeItem(i: number) {
    this.items.update(arr => arr.filter((_, idx) => idx !== i));
  }
}
