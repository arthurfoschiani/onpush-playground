import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CounterDemoComponent } from './components/counter-demo/counter-demo.component';
import { InputDemoComponent } from './components/input-demo/input-demo.component';
import { AsyncDemoComponent } from './components/async-demo/async-demo.component';
import { SignalsDemoComponent } from './components/signals-demo/signals-demo.component';
import { ManualDemoComponent } from './components/manual-demo/manual-demo.component';

type Tab = 'counter' | 'input' | 'async' | 'signals' | 'manual';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    CommonModule,
    CounterDemoComponent,
    InputDemoComponent,
    AsyncDemoComponent,
    SignalsDemoComponent,
    ManualDemoComponent,
  ],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss',
})
export class AppComponent {
  activeTab: Tab = 'counter';

  tabs: { id: Tab; label: string; icon: string; description: string }[] = [
    { id: 'counter', label: 'Contador', icon: '⚡', description: 'Default vs OnPush' },
    { id: 'input', label: 'Inputs', icon: '📦', description: 'Mutável vs Imutável' },
    { id: 'async', label: 'Async Pipe', icon: '🔄', description: 'Observables' },
    { id: 'signals', label: 'Signals', icon: '📡', description: 'Angular Signals' },
    { id: 'manual', label: 'Manual', icon: '🎛️', description: 'ChangeDetectorRef' },
  ];

  setTab(tab: Tab) {
    this.activeTab = tab;
  }
}
