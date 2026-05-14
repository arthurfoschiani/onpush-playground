import {
  ChangeDetectionStrategy,
  ChangeDetectorRef,
  Component,
  Input,
  OnChanges,
  inject,
} from '@angular/core';
import { CommonModule } from '@angular/common';

export interface LogEntry {
  time: string;
  msg: string;
  type: 'onpush' | 'default' | 'info';
}

// ── Child: Default strategy ───────────────────────────────────────────────────
@Component({
  selector: 'app-counter-child-default',
  standalone: true,
  template: `
    <div class="child-box default-box">
      <div class="child-header">
        <span class="badge default">Default</span>
        <span class="child-check">Checagens: <strong>{{ checks }}</strong></span>
      </div>
      <div class="child-value">{{ value }}</div>
      <p class="child-hint">Roda em <em>cada</em> evento do Angular</p>
    </div>
  `,
  styles: [`
    .child-box { border-radius: 12px; padding: 20px; text-align: center; transition: background 0.2s; }
    .default-box { background: rgba(245,158,11,0.07); border: 1px solid rgba(245,158,11,0.25); }
    .child-header { display:flex; justify-content:space-between; align-items:center; margin-bottom:16px; }
    .child-check { font-size:12px; color:var(--text-muted); }
    .child-check strong { color:var(--warning); font-family:'JetBrains Mono',monospace; }
    .child-value { font-size:56px; font-weight:700; color:var(--warning); font-family:'JetBrains Mono',monospace; line-height:1; margin-bottom:12px; }
    .child-hint { font-size:12px; color:var(--text-muted); }
    em { color:var(--warning); font-style:normal; font-weight:600; }
  `],
})
export class CounterChildDefaultComponent implements OnChanges {
  @Input() value = 0;
  checks = 0;

  ngOnChanges() { this.checks++; }

  ngDoCheck() { this.checks++; }
}

// ── Child: OnPush strategy ────────────────────────────────────────────────────
@Component({
  selector: 'app-counter-child-onpush',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="child-box onpush-box">
      <div class="child-header">
        <span class="badge onpush">OnPush</span>
        <span class="child-check">Checagens: <strong>{{ checks }}</strong></span>
      </div>
      <div class="child-value">{{ value }}</div>
      <p class="child-hint">Roda apenas quando <em>input muda</em></p>
    </div>
  `,
  styles: [`
    .child-box { border-radius: 12px; padding: 20px; text-align: center; transition: background 0.2s; }
    .onpush-box { background: rgba(99,102,241,0.07); border: 1px solid rgba(99,102,241,0.25); }
    .child-header { display:flex; justify-content:space-between; align-items:center; margin-bottom:16px; }
    .child-check { font-size:12px; color:var(--text-muted); }
    .child-check strong { color:var(--primary-light); font-family:'JetBrains Mono',monospace; }
    .child-value { font-size:56px; font-weight:700; color:var(--primary-light); font-family:'JetBrains Mono',monospace; line-height:1; margin-bottom:12px; }
    .child-hint { font-size:12px; color:var(--text-muted); }
    em { color:var(--primary-light); font-style:normal; font-weight:600; }
  `],
})
export class CounterChildOnPushComponent implements OnChanges {
  @Input() value = 0;
  checks = 0;

  ngOnChanges() { this.checks++; }

  ngDoCheck() { this.checks++; }
}

// ── Parent (orchestrator) ─────────────────────────────────────────────────────
@Component({
  selector: 'app-counter-demo',
  standalone: true,
  imports: [CommonModule, CounterChildDefaultComponent, CounterChildOnPushComponent],
  templateUrl: './counter-demo.component.html',
  styleUrl: './counter-demo.component.scss',
})
export class CounterDemoComponent {
  counter = 0;
  internalNoise = 0;
  logs: LogEntry[] = [];

  private now() {
    return new Date().toLocaleTimeString('pt-BR', { hour12: false });
  }

  incrementCounter() {
    this.counter++;
    this.log(`counter mudou → ${this.counter}`, 'info');
  }

  triggerNoise() {
    this.internalNoise++;
    this.log(`evento sem mudança de input (noise #${this.internalNoise})`, 'default');
  }

  reset() {
    this.counter = 0;
    this.internalNoise = 0;
    this.logs = [];
  }

  private log(msg: string, type: LogEntry['type']) {
    this.logs.unshift({ time: this.now(), msg, type });
    if (this.logs.length > 20) this.logs.pop();
  }
}
