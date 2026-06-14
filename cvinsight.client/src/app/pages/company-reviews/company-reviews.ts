import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { ApiService, CompanyReviewResult, ReviewStats } from '../../services/api.service';
import { HistoryService } from '../../services/history.service';

@Component({
  selector: 'app-company-reviews',
  imports: [FormsModule, CommonModule],
  template: `
    <div class="page-wrapper">
      <div class="container page-content">
        <div class="page-header">
          <div class="section-label">Company Reviews</div>
          <h1 class="page-title">Research before you apply.</h1>
          <p class="page-subtitle">Get AI-summarized reviews from Note8, ReviewCongTy, Indeed, and Glassdoor — all in one place.</p>
        </div>

        <!-- Search bar -->
        <div class="search-panel">
          <div class="search-row">
            <input class="input search-input" id="company-search-input"
              type="text"
              placeholder="e.g. FPT Software, VNG Corporation, Vingroup..."
              [(ngModel)]="companyName"
              (keydown.enter)="search()"
              [disabled]="isLoading()">
            <div class="lang-select">
              <select class="input" [(ngModel)]="language" id="language-select">
                <option value="vi">🇻🇳 Tiếng Việt</option>
                <option value="en">🇺🇸 English</option>
              </select>
            </div>
            <button class="btn btn-primary" [disabled]="!companyName.trim() || isLoading()" (click)="search()" id="btn-search">
              @if (isLoading()) {
                <span class="spinner"></span>
                <span>Searching...</span>
              } @else {
                <span>Search</span>
              }
            </button>
          </div>
          @if (isLoading()) {
            <div class="loading-status">
              <div class="loading-dot"></div>
              <span>Scraping reviews from all sources — this may take 15–30 seconds...</span>
            </div>
          }
          @if (error()) {
            <div class="error-msg">⚠ {{ error() }}</div>
          }
        </div>

        <!-- Results -->
        @if (result()) {
          <div class="results">
            <div class="results-header">
              <h2 class="results-company">{{ result()!.companyName }}</h2>
              <div class="results-sources">
                <span class="badge" [class]="result()!.note8?.found ? 'badge-success' : 'badge-error'">Note8</span>
                <span class="badge" [class]="result()!.reviewCongTy?.found ? 'badge-success' : 'badge-error'">ReviewCongTy</span>
                <span class="badge" [class]="result()!.indeed?.found ? 'badge-success' : 'badge-error'">Indeed</span>
                <span class="badge" [class]="result()!.glassdoor?.found ? 'badge-success' : 'badge-error'">Glassdoor</span>
              </div>
            </div>

            <div class="sources-grid">
              @if (result()!.note8?.found) {
                <div class="source-card card" id="source-note8">
                  <ng-container *ngTemplateOutlet="reviewCard; context: { $implicit: result()!.note8!, source: 'Note8' }"></ng-container>
                </div>
              }
              @if (result()!.reviewCongTy?.found) {
                <div class="source-card card" id="source-reviewcongty">
                  <ng-container *ngTemplateOutlet="reviewCard; context: { $implicit: result()!.reviewCongTy!, source: 'ReviewCongTy' }"></ng-container>
                </div>
              }
              @if (result()!.indeed?.found) {
                <div class="source-card card" id="source-indeed">
                  <ng-container *ngTemplateOutlet="indeedCard; context: { $implicit: result()!.indeed! }"></ng-container>
                </div>
              }
              @if (result()!.glassdoor?.found) {
                <div class="source-card card" id="source-glassdoor">
                  <ng-container *ngTemplateOutlet="glassdoorCard; context: { $implicit: result()!.glassdoor! }"></ng-container>
                </div>
              }

              @if (!result()!.note8?.found && !result()!.reviewCongTy?.found && !result()!.indeed?.found && !result()!.glassdoor?.found) {
                <div class="not-found card">
                  <div class="not-found-icon">🔍</div>
                  <h3>No reviews found</h3>
                  <p>Try with the full company name or a known alias.</p>
                </div>
              }
            </div>
          </div>
        }

        <!-- Review card template -->
        <ng-template #reviewCard let-stats let-source="source">
          <div class="source-header">
            <div class="source-name">{{ source }}</div>
            @if (stats.rating) {
              <div class="source-rating">
                <span class="rating-star">★</span>
                <span>{{ stats.rating.toFixed(1) }}</span>
                @if (stats.reviewsCount) { <span class="rating-count">/ {{ stats.reviewsCount }} reviews</span> }
              </div>
            }
          </div>
          @if (stats.summary) {
            <p class="source-summary">{{ stats.summary }}</p>
          }
          @if (stats.pros.length > 0) {
            <div class="pros-cons">
              <div class="section-label">👍 Pros</div>
              <ul class="pc-list">@for (p of stats.pros; track p) { <li>{{ p }}</li> }</ul>
            </div>
          }
          @if (stats.cons.length > 0) {
            <div class="pros-cons">
              <div class="section-label">👎 Cons</div>
              <ul class="pc-list">@for (c of stats.cons; track c) { <li>{{ c }}</li> }</ul>
            </div>
          }
          @if (stats.recommendations.length > 0) {
            <div class="pros-cons">
              <div class="section-label">💡 Recommendations</div>
              <ul class="pc-list">@for (r of stats.recommendations; track r) { <li>{{ r }}</li> }</ul>
            </div>
          }
          @if (stats.reviewsUrl) {
            <a [href]="stats.reviewsUrl" target="_blank" class="btn btn-ghost btn-sm source-link">
              View on {{ source }} →
            </a>
          }
        </ng-template>

        <!-- Indeed card template -->
        <ng-template #indeedCard let-stats>
          <div class="source-header">
            <div class="source-name">Indeed</div>
            @if (stats.rating) {
              <div class="source-rating">
                <span class="rating-star">★</span>
                <span>{{ stats.rating.toFixed(1) }}</span>
                @if (stats.reviewsCount) { <span class="rating-count">/ {{ stats.reviewsCount }} reviews</span> }
              </div>
            }
          </div>
          @if (stats.summary) { <p class="source-summary">{{ stats.summary }}</p> }
          @if (stats.workLifeBalance || stats.payAndBenefits || stats.management) {
            <div class="rating-bars">
              @if (stats.workLifeBalance) { <div class="rating-row"><span>Work-Life Balance</span><div class="rating-bar"><div class="rating-fill" [style.width]="(stats.workLifeBalance/5*100) + '%'"></div></div><span>{{ stats.workLifeBalance.toFixed(1) }}</span></div> }
              @if (stats.payAndBenefits) { <div class="rating-row"><span>Pay & Benefits</span><div class="rating-bar"><div class="rating-fill" [style.width]="(stats.payAndBenefits/5*100) + '%'"></div></div><span>{{ stats.payAndBenefits.toFixed(1) }}</span></div> }
              @if (stats.jobSecurityAndAdvancement) { <div class="rating-row"><span>Job Security</span><div class="rating-bar"><div class="rating-fill" [style.width]="(stats.jobSecurityAndAdvancement/5*100) + '%'"></div></div><span>{{ stats.jobSecurityAndAdvancement.toFixed(1) }}</span></div> }
              @if (stats.management) { <div class="rating-row"><span>Management</span><div class="rating-bar"><div class="rating-fill" [style.width]="(stats.management/5*100) + '%'"></div></div><span>{{ stats.management.toFixed(1) }}</span></div> }
              @if (stats.culture) { <div class="rating-row"><span>Culture</span><div class="rating-bar"><div class="rating-fill" [style.width]="(stats.culture/5*100) + '%'"></div></div><span>{{ stats.culture.toFixed(1) }}</span></div> }
            </div>
          }
          @if (stats.pros.length > 0) { <div class="pros-cons"><div class="section-label">👍 Pros</div><ul class="pc-list">@for (p of stats.pros; track p) { <li>{{ p }}</li> }</ul></div> }
          @if (stats.cons.length > 0) { <div class="pros-cons"><div class="section-label">👎 Cons</div><ul class="pc-list">@for (c of stats.cons; track c) { <li>{{ c }}</li> }</ul></div> }
        </ng-template>

        <!-- Glassdoor card template -->
        <ng-template #glassdoorCard let-stats>
          <div class="source-header">
            <div class="source-name">Glassdoor</div>
            @if (stats.rating) {
              <div class="source-rating">
                <span class="rating-star">★</span>
                <span>{{ stats.rating.toFixed(1) }}</span>
                @if (stats.reviewsCount) { <span class="rating-count">/ {{ stats.reviewsCount }} reviews</span> }
              </div>
            }
          </div>
          @if (stats.summary) { <p class="source-summary">{{ stats.summary }}</p> }
          @if (stats.pros.length > 0) { <div class="pros-cons"><div class="section-label">👍 Pros</div><ul class="pc-list">@for (p of stats.pros; track p) { <li>{{ p }}</li> }</ul></div> }
          @if (stats.cons.length > 0) { <div class="pros-cons"><div class="section-label">👎 Cons</div><ul class="pc-list">@for (c of stats.cons; track c) { <li>{{ c }}</li> }</ul></div> }
          @if (stats.demographicRatings.length > 0) {
            <div class="pros-cons">
              <div class="section-label">Demographics</div>
              <div class="demo-list">
                @for (d of stats.demographicRatings; track d.group) {
                  <div class="demo-item"><span>{{ d.group }}</span>@if (d.rating) { <span class="demo-rating">★ {{ d.rating.toFixed(1) }}</span> }</div>
                }
              </div>
            </div>
          }
        </ng-template>
      </div>
    </div>
  `,
  styles: [`
    .page-wrapper { padding: 48px 0 80px; }
    .page-header { margin-bottom: 40px; }
    .page-title { font-size: clamp(28px, 4vw, 40px); margin: 8px 0; }
    .page-subtitle { color: var(--text-secondary); font-size: 15px; }

    .search-panel { display: flex; flex-direction: column; gap: 12px; margin-bottom: 48px; }
    .search-row { display: flex; gap: 12px; flex-wrap: wrap; }
    .search-input { flex: 1; min-width: 240px; font-size: 15px; }
    .lang-select { width: 160px; flex-shrink: 0; }
    .lang-select select { background: var(--bg-card); color: var(--text-primary); }
    .loading-status {
      display: flex;
      align-items: center;
      gap: 10px;
      font-size: 13px;
      color: var(--text-secondary);
    }
    .loading-dot {
      width: 8px; height: 8px; border-radius: 50%;
      background: var(--primary);
      animation: pulse 1s ease-in-out infinite;
    }
    @keyframes pulse { 0%,100% { opacity:1; } 50% { opacity:0.3; } }
    .error-msg { padding:12px 16px; background:rgba(239,68,68,0.08); border:1px solid rgba(239,68,68,0.25); border-radius:var(--radius-sm); color:#ef4444; font-size:13px; }

    .results { }
    .results-header { display:flex; align-items:center; gap:16px; flex-wrap:wrap; margin-bottom:24px; }
    .results-company { font-size:28px; }
    .results-sources { display:flex; gap:8px; flex-wrap:wrap; }

    .sources-grid { display:grid; grid-template-columns:repeat(auto-fit,minmax(320px,1fr)); gap:24px; }
    .source-card { display:flex; flex-direction:column; gap:16px; }

    .source-header { display:flex; justify-content:space-between; align-items:center; }
    .source-name { font-size:16px; font-weight:700; color:var(--primary); }
    .source-rating { display:flex; align-items:center; gap:4px; font-size:16px; font-weight:700; }
    .rating-star { color:#f59e0b; }
    .rating-count { font-size:12px; color:var(--text-muted); font-weight:400; }
    .source-summary { font-size:13px; color:var(--text-secondary); line-height:1.7; }

    .pros-cons { display:flex; flex-direction:column; gap:8px; }
    .pc-list { list-style:none; display:flex; flex-direction:column; gap:6px; }
    .pc-list li { font-size:13px; color:var(--text-secondary); padding-left:12px; position:relative; line-height:1.5; }
    .pc-list li::before { content:'•'; position:absolute; left:0; color:var(--primary); }

    .source-link { margin-top:auto; }

    /* Rating bars */
    .rating-bars { display:flex; flex-direction:column; gap:8px; }
    .rating-row { display:flex; align-items:center; gap:8px; font-size:12px; color:var(--text-secondary); }
    .rating-row span:first-child { width:130px; flex-shrink:0; }
    .rating-bar { flex:1; height:6px; background:var(--border-subtle); border-radius:99px; overflow:hidden; }
    .rating-fill { height:100%; background:var(--gradient-primary); border-radius:99px; transition:width 1s ease; }
    .rating-row span:last-child { width:28px; text-align:right; font-weight:600; color:var(--text-primary); }

    /* Demographics */
    .demo-list { display:flex; flex-direction:column; gap:6px; }
    .demo-item { display:flex; justify-content:space-between; font-size:12px; color:var(--text-secondary); }
    .demo-rating { color:var(--score-mid); font-weight:600; }

    /* Not found */
    .not-found { text-align:center; padding:48px; grid-column:1/-1; }
    .not-found-icon { font-size:48px; margin-bottom:16px; }
    .not-found h3 { margin-bottom:8px; }
    .not-found p { color:var(--text-secondary); font-size:14px; }

    @media (max-width:640px) { .search-row { flex-direction:column; } .lang-select { width:100%; } }
  `]
})
export class CompanyReviewsComponent {
  companyName = '';
  language = 'vi';
  isLoading = signal(false);
  error = signal<string | null>(null);
  result = signal<CompanyReviewResult | null>(null);

  constructor(private api: ApiService, private history: HistoryService) {}

  search() {
    if (!this.companyName.trim() || this.isLoading()) return;
    this.isLoading.set(true);
    this.error.set(null);
    this.result.set(null);
    this.api.getCompanyReviews(this.companyName.trim(), this.language).subscribe({
      next: res => {
        this.result.set(res);
        this.isLoading.set(false);
        this.history.addCompanyEntry(this.companyName.trim(), res);
        setTimeout(() => this.animateRatingBars(), 300);
      },
      error: err => {
        this.isLoading.set(false);
        this.error.set('Failed to fetch reviews. Please try again.');
        console.error(err);
      }
    });
  }

  private async animateRatingBars() {
    try {
      const { gsap } = await import('gsap');
      gsap.fromTo('.rating-fill', { width: '0%' }, { width: (i, el) => el.style.width, duration: 1, ease: 'power2.out', stagger: 0.05 });
      gsap.fromTo('.source-card', { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.5, stagger: 0.1, ease: 'power2.out' });
    } catch {}
  }
}
