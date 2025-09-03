import { Component } from '@angular/core';

@Component({
  selector: 'app-root',
  template: `
    <div class="app-container">
      <nav class="app-nav">
        <div class="nav-brand">
          <mat-icon class="brand-icon">local_hospital</mat-icon>
          <span class="brand-text">Healthcare Monitor</span>
        </div>
        <div class="nav-links">
          <button mat-button routerLink="/alerts" routerLinkActive="active">
            <mat-icon>notifications</mat-icon>
            Alerts
          </button>
        </div>
      </nav>
      <main class="app-main">
        <router-outlet></router-outlet>
      </main>
    </div>
  `,
  styles: [`
    .app-container {
      height: 100vh;
      display: flex;
      flex-direction: column;
    }
    
    .app-nav {
      background: #1976d2;
      color: white;
      padding: 0 24px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      height: 64px;
      box-shadow: 0 2px 4px rgba(0,0,0,0.2);
    }
    
    .nav-brand {
      display: flex;
      align-items: center;
      gap: 12px;
      font-size: 1.4rem;
      font-weight: 500;
    }
    
    .brand-icon {
      font-size: 1.8rem;
      width: 1.8rem;
      height: 1.8rem;
    }
    
    .nav-links button {
      color: white;
      margin-left: 16px;
    }
    
    .nav-links button.active {
      background: rgba(255,255,255,0.1);
    }
    
    .app-main {
      flex: 1;
      overflow-y: auto;
    }
  `]
})
export class AppComponent {}