import {
  ChangeDetectionStrategy,
  ChangeDetectorRef,
  Component,
  NgZone,
  OnDestroy,
  inject,
} from '@angular/core';
import { CommonModule } from '@angular/common';

export interface Task {
  id: number;
  label: string;
  done: boolean;
  addedAt: string;
}

@Component({
  selector: 'app-manual-demo',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [CommonModule],
  templateUrl: './manual-demo.component.html',
  styleUrl: './manual-demo.component.scss',
})
export class ManualDemoComponent implements OnDestroy {
  private cdr = inject(ChangeDetectorRef);
  private zone = inject(NgZone);

  tasks: Task[] = [];
  outsideValue = 'Ainda não atualizado';
  outsideLog: string[] = [];
  detachLog: string[] = [];
  isDetached = false;
  detachCounter = 0;
  private taskCounter = 0;
  private timer: ReturnType<typeof setInterval> | null = null;

  // ── markForCheck ──────────────────────────────────────────────────────────

  addTask(label: string) {
    this.tasks = [
      ...this.tasks,
      {
        id: ++this.taskCounter,
        label: label || `Tarefa ${this.taskCounter}`,
        done: false,
        addedAt: new Date().toLocaleTimeString('pt-BR'),
      },
    ];
    this.cdr.markForCheck();
    this.addOutsideLog(`✅ markForCheck() após adicionar tarefa "${label || `Tarefa ${this.taskCounter}`}"`);
  }

  toggleTask(id: number) {
    this.tasks = this.tasks.map(t => t.id === id ? { ...t, done: !t.done } : t);
    this.cdr.markForCheck();
  }

  // ── runOutsideAngular ────────────────────────────────────────────────────

  startOutsideTimer() {
    this.addOutsideLog('⏱ Timer iniciado fora do NgZone (sem detecção)');
    this.zone.runOutsideAngular(() => {
      let count = 0;
      const id = setInterval(() => {
        count++;
        this.outsideValue = `Fora do NgZone: tick ${count}`;
        this.addOutsideLog(`  tick ${count} — UI congelada`);
        if (count >= 3) {
          clearInterval(id);
          this.addOutsideLog('🔁 Forçando re-entrada com zone.run()');
          this.zone.run(() => {
            this.outsideValue = `Zone.run() chamado após ${count} ticks!`;
            this.cdr.markForCheck();
            this.addOutsideLog('✅ zone.run() + markForCheck() — UI atualizada');
          });
        }
      }, 600);
    });
  }

  // ── detach / reattach ────────────────────────────────────────────────────

  toggleDetach() {
    if (this.isDetached) {
      this.cdr.reattach();
      this.isDetached = false;
      this.addDetachLog('✅ reattach() — detecção restaurada');
      if (this.timer) { clearInterval(this.timer); this.timer = null; }
    } else {
      this.cdr.detach();
      this.isDetached = true;
      this.addDetachLog('🔴 detach() — detecção desativada');
      this.timer = setInterval(() => {
        this.detachCounter++;
        this.addDetachLog(`  counter = ${this.detachCounter} (UI não atualiza)`);
        if (this.detachCounter % 5 === 0) {
          this.cdr.detectChanges();
          this.addDetachLog(`  detectChanges() forçado no tick ${this.detachCounter}`);
        }
      }, 800);
    }
  }

  forceDetect() {
    this.cdr.detectChanges();
    this.addDetachLog(`🔎 detectChanges() manual — counter=${this.detachCounter}`);
  }

  private addOutsideLog(msg: string) {
    this.outsideLog.unshift(msg);
    if (this.outsideLog.length > 8) this.outsideLog.pop();
  }

  private addDetachLog(msg: string) {
    this.detachLog.unshift(msg);
    if (this.detachLog.length > 8) this.detachLog.pop();
  }

  ngOnDestroy() {
    if (this.timer) clearInterval(this.timer);
  }
}
