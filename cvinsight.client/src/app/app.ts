import { Component } from '@angular/core';
import { RouterOutlet, RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  template: `
    <nav class="navbar">
      <div class="container navbar-inner">
        <a routerLink="/" class="nav-logo">
          <span class="nav-logo-icon">◈</span>
          <span class="gradient-text">CVInsight</span>
        </a>
        <div class="nav-links">
          <a routerLink="/" routerLinkActive="active" [routerLinkActiveOptions]="{exact:true}" class="nav-link">Home</a>
          <a routerLink="/resume-checker" routerLinkActive="active" class="nav-link">Resume Checker</a>
          <a routerLink="/company-reviews" routerLinkActive="active" class="nav-link">Company Reviews</a>
          <a routerLink="/history" routerLinkActive="active" class="nav-link nav-link-history">
            <span>History</span>
          </a>
        </div>
        <button class="nav-mobile-toggle" (click)="toggleMobile()" [attr.aria-expanded]="mobileOpen">☰</button>
      </div>
      <div class="nav-mobile-menu" [class.open]="mobileOpen">
        <a routerLink="/" routerLinkActive="active" [routerLinkActiveOptions]="{exact:true}" class="nav-mobile-link" (click)="mobileOpen=false">Home</a>
        <a routerLink="/resume-checker" routerLinkActive="active" class="nav-mobile-link" (click)="mobileOpen=false">Resume Checker</a>
        <a routerLink="/company-reviews" routerLinkActive="active" class="nav-mobile-link" (click)="mobileOpen=false">Company Reviews</a>
        <a routerLink="/history" routerLinkActive="active" class="nav-mobile-link" (click)="mobileOpen=false">History</a>
      </div>
    </nav>
    <main>
      <router-outlet />
    </main>
    <footer class="site-footer">
      <div class="container footer-inner">
        <span class="footer-brand">◈ CVInsight</span>
        <span class="footer-copy">Built with .NET 9 & Angular 21 · AI-powered by Gemini</span>
      </div>
    </footer>
  `,
  styles: [`
    .navbar {
      position: sticky;
      top: 0;
      z-index: 100;
      background: rgba(255, 255, 255, 0.85);
      backdrop-filter: blur(12px);
      -webkit-backdrop-filter: blur(12px);
      border-bottom: 1px solid var(--border-subtle);
    }
    .navbar-inner {
      display: flex;
      align-items: center;
      height: 64px;
      gap: 32px;
    }
    .nav-logo {
      display: flex;
      align-items: center;
      gap: 8px;
      font-size: 18px;
      font-weight: 800;
      flex-shrink: 0;
    }
    .nav-logo-icon { font-size: 22px; color: var(--primary); }
    .nav-links {
      display: flex;
      gap: 4px;
      margin-left: auto;
      align-items: center;
    }
    .nav-link {
      padding: 6px 14px;
      border-radius: var(--radius-sm);
      font-size: 14px;
      font-weight: 500;
      color: var(--text-secondary);
      transition: all 0.2s ease;
    }
    .nav-link:hover, .nav-link.active {
      color: var(--text-primary);
      background: var(--bg-surface);
    }
    .nav-link.active { color: var(--primary); }
    .nav-link-history { border: 1px solid var(--border-subtle); }
    .nav-mobile-toggle {
      display: none;
      background: none;
      border: 1px solid var(--border-subtle);
      color: var(--text-primary);
      padding: 6px 12px;
      border-radius: var(--radius-sm);
      cursor: pointer;
      margin-left: auto;
      font-size: 16px;
    }
    .nav-mobile-menu {
      display: none;
      flex-direction: column;
      padding: 8px 16px 16px;
      border-top: 1px solid var(--border-subtle);
    }
    .nav-mobile-menu.open { display: flex; }
    .nav-mobile-link {
      padding: 12px 8px;
      color: var(--text-secondary);
      font-weight: 500;
      border-bottom: 1px solid var(--border-subtle);
      transition: color 0.15s ease;
    }
    .nav-mobile-link:last-child { border-bottom: none; }
    .nav-mobile-link:hover, .nav-mobile-link.active { color: var(--primary); }

    main { min-height: calc(100vh - 64px - 60px); }

    .site-footer {
      border-top: 1px solid var(--border-subtle);
      padding: 16px 0;
      background: var(--bg-base);
    }
    .footer-inner {
      display: flex;
      align-items: center;
      justify-content: space-between;
      flex-wrap: wrap;
      gap: 8px;
    }
    .footer-brand { font-weight: 700; color: var(--primary); font-size: 14px; }
    .footer-copy { font-size: 12px; color: var(--text-muted); }

    @media (max-width: 768px) {
      .nav-links { display: none; }
      .nav-mobile-toggle { display: block; }
    }
  `]
})
export class App {
  mobileOpen = false;
  toggleMobile() { this.mobileOpen = !this.mobileOpen; }
}
