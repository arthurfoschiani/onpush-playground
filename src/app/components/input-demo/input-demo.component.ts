import {
  ChangeDetectionStrategy,
  Component,
  Input,
  OnChanges,
  SimpleChanges,
} from '@angular/core';
import { CommonModule } from '@angular/common';

export interface User {
  name: string;
  score: number;
  level: string;
}

// ── Child with OnPush ─────────────────────────────────────────────────────────
@Component({
  selector: 'app-user-card',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="user-card" [class.updated]="justUpdated">
      <div class="card-header">
        <span class="badge onpush">OnPush</span>
        <span class="update-count">{{ updateCount }} atualiz.</span>
      </div>
      <div class="avatar">{{ user.name[0] }}</div>
      <h3 class="user-name">{{ user.name }}</h3>
      <div class="user-stats">
        <div class="stat">
          <span class="stat-label">Score</span>
          <span class="stat-value primary">{{ user.score }}</span>
        </div>
        <div class="stat">
          <span class="stat-label">Level</span>
          <span class="stat-value success">{{ user.level }}</span>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .user-card {
      background: var(--bg-card);
      border: 1px solid var(--border);
      border-radius: 14px;
      padding: 24px;
      text-align: center;
      transition: border-color 0.3s, box-shadow 0.3s;
    }
    .user-card.updated {
      border-color: rgba(99,102,241,0.6);
      box-shadow: 0 0 20px rgba(99,102,241,0.15);
    }
    .card-header { display:flex; justify-content:space-between; align-items:center; margin-bottom:20px; }
    .update-count { font-size:11px; color:var(--text-muted); font-family:'JetBrains Mono',monospace; }
    .avatar {
      width:56px; height:56px; border-radius:50%;
      background: linear-gradient(135deg, var(--primary), var(--primary-light));
      color:white; font-size:24px; font-weight:700;
      display:flex; align-items:center; justify-content:center;
      margin: 0 auto 12px;
    }
    .user-name { font-size:16px; font-weight:600; margin-bottom:16px; }
    .user-stats { display:flex; gap:12px; justify-content:center; }
    .stat { background:rgba(255,255,255,0.04); border:1px solid var(--border); border-radius:8px; padding:8px 16px; }
    .stat-label { font-size:11px; color:var(--text-muted); display:block; }
    .stat-value { font-size:18px; font-weight:700; font-family:'JetBrains Mono',monospace; display:block; margin-top:2px; }
    .primary { color:var(--primary-light); }
    .success { color:var(--success); }
  `],
})
export class UserCardComponent implements OnChanges {
  @Input({ required: true }) user!: User;
  updateCount = 0;
  justUpdated = false;

  ngOnChanges(changes: SimpleChanges) {
    if (changes['user']) {
      this.updateCount++;
      this.justUpdated = true;
      setTimeout(() => (this.justUpdated = false), 600);
    }
  }
}

// ── Parent ────────────────────────────────────────────────────────────────────
@Component({
  selector: 'app-input-demo',
  standalone: true,
  imports: [CommonModule, UserCardComponent],
  templateUrl: './input-demo.component.html',
  styleUrl: './input-demo.component.scss',
})
export class InputDemoComponent {
  mutUser: User = { name: 'Alice', score: 100, level: 'Gold' };
  immUser: User = { name: 'Bob', score: 200, level: 'Diamond' };

  logs: string[] = [];

  mutateDirect() {
    this.mutUser.score += 10;
    this.mutUser.level = this.getLevel(this.mutUser.score);
    this.addLog('❌ Mutação direta: objeto é o mesmo — OnPush NÃO detecta');
  }

  mutateSpread() {
    this.mutUser = { ...this.mutUser, score: this.mutUser.score + 10 };
    this.mutUser.level = this.getLevel(this.mutUser.score);
    this.mutUser = { ...this.mutUser };
    this.addLog('✅ Spread operator: nova referência — OnPush detecta');
  }

  updateImmutable() {
    this.immUser = { ...this.immUser, score: this.immUser.score + 10 };
    this.immUser.level = this.getLevel(this.immUser.score);
    this.addLog('✅ Novo objeto: referência mudou — OnPush detecta');
  }

  reset() {
    this.mutUser = { name: 'Alice', score: 100, level: 'Gold' };
    this.immUser = { name: 'Bob', score: 200, level: 'Diamond' };
    this.logs = [];
  }

  private getLevel(score: number) {
    if (score >= 400) return 'Legend';
    if (score >= 300) return 'Master';
    if (score >= 200) return 'Diamond';
    if (score >= 150) return 'Platinum';
    return 'Gold';
  }

  private addLog(msg: string) {
    this.logs.unshift(msg);
    if (this.logs.length > 10) this.logs.pop();
  }
}
