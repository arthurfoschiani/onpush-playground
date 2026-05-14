import {
  ChangeDetectionStrategy,
  Component,
  OnDestroy,
  OnInit,
} from '@angular/core';
import { CommonModule } from '@angular/common';
import { Observable, Subject, interval, map, takeUntil } from 'rxjs';

export interface Notification {
  id: number;
  type: 'info' | 'success' | 'warning';
  msg: string;
  ts: string;
}

@Component({
  selector: 'app-async-demo',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [CommonModule],
  templateUrl: './async-demo.component.html',
  styleUrl: './async-demo.component.scss',
})
export class AsyncDemoComponent implements OnInit, OnDestroy {
  private destroy$ = new Subject<void>();

  ticker$!: Observable<string>;
  price$!: Observable<{ btc: number; eth: number }>;
  notifications$!: Observable<Notification[]>;

  private notifBuffer: Notification[] = [];
  private notifCounter = 0;

  ngOnInit() {
    this.ticker$ = interval(1000).pipe(
      takeUntil(this.destroy$),
      map(() => new Date().toLocaleTimeString('pt-BR'))
    );

    this.price$ = interval(2000).pipe(
      takeUntil(this.destroy$),
      map(() => ({
        btc: +(40000 + Math.random() * 5000).toFixed(2),
        eth: +(2000 + Math.random() * 500).toFixed(2),
      }))
    );

    const types: Notification['type'][] = ['info', 'success', 'warning'];
    const msgs = [
      'Novo usuário cadastrado',
      'Pedido #4821 confirmado',
      'Deploy concluído com sucesso',
      'Alerta de uso de memória',
      'Backup realizado',
      'API respondeu em 42ms',
    ];

    this.notifications$ = interval(3000).pipe(
      takeUntil(this.destroy$),
      map(() => {
        this.notifCounter++;
        const notif: Notification = {
          id: this.notifCounter,
          type: types[Math.floor(Math.random() * types.length)],
          msg: msgs[Math.floor(Math.random() * msgs.length)],
          ts: new Date().toLocaleTimeString('pt-BR'),
        };
        this.notifBuffer = [notif, ...this.notifBuffer].slice(0, 5);
        return [...this.notifBuffer];
      })
    );
  }

  ngOnDestroy() {
    this.destroy$.next();
    this.destroy$.complete();
  }
}
