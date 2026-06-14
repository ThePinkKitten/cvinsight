import { Component, signal, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { HistoryService, HistoryEntry } from '../../services/history.service';
import { AnalyzeResult, CompanyReviewResult } from '../../services/api.service';

type FilterType = 'all' | 'resume' | 'company';

@Component({
  selector: 'app-history',
  imports: [CommonModule, RouterLink],
  template: `
    <div class="page-wrapper">
      <div class="container page-content">
        <div class="page-header">
          <div class="section-label">History</div>
          <div class="header-row">
            <div>
              <h1 class="page-title">Your analysis history.</h1>
              <p class="page-subtitle">All past analyses are stored locally in your browser — private and instant.</p>
            </div>
            @if (entries().length > 0) {
              <button class="btn btn-danger btn-sm" (click)="clearAll()" id="btn-clear-all">🗑 Clear All</button>
            }
          </div>
        </div>

        <!-- Filter -->
        @if (entries().length > 0) {
          <div class="filter-row">
            <button class="filter-btn" [class.active]="filter() === 'all'" (click)="setFilter('all')" id="filter-all">All ({{ allCount() }})</button>
            <button class="filter-btn" [class.active]="filter() === 'resume'" (click)="setFilter('resume')" id="filter-resume">📄 Resume ({{ resumeCount() }})</button>
            <button class="filter-btn" [class.active]="filter() === 'company'" (click)="setFilter('company')" id="filter-company">🏢 Company ({{ companyCount() }})</button>
          </div>
        }

        <!-- Empty state -->
        @if (entries().length === 0) {
          <div class="empty-state">
            <div class="empty-icon">🕐</div>
            <h3>No history yet</h3>
            <p>Analyses will appear here automatically after you use Resume Checker or Company Reviews.</p>
            <div class="empty-actions">
              <a routerLink="/resume-checker" class="btn btn-primary" id="goto-resume">Analyze a resume →</a>
              <a routerLink="/company-reviews" class="btn btn-secondary" id="goto-company">Research a company</a>
            </div>
          </div>
        }

        <!-- History list -->
        @if (filtered().length > 0) {
          <div class="history-list">
            @for (entry of filtered(); track entry.id) {
              <div class="history-item card" [class.expanded]="selectedId() === entry.id">
                <div class="history-item-header" (click)="toggle(entry.id)">
                  <div class="history-icon">{{ entry.type === 'resume' ? '📄' : '🏢' }}</div>
                  <div class="history-meta">
                    <div class="history-label">{{ entry.label }}</div>
                    <div class="history-snippet">{{ entry.snippet }}</div>
                  </div>
                  <div class="history-right">
                    <div class="history-date">{{ formatDate(entry.timestamp) }}</div>
                    @if (entry.type === 'resume' && entry.resumeResult) {
                      <span class="badge" [class]="getScoreBadge(entry.resumeResult.matching.matchScore)">
                        {{ entry.resumeResult.matching.matchScore }}% match
                      </span>
                    }
                    @if (entry.type === 'company' && entry.companyResult) {
                      <span class="badge badge-primary">Company</span>
                    }
                    <button class="btn btn-ghost btn-sm expand-btn">{{ selectedId() === entry.id ? '▲' : '▼' }}</button>
                    <button class="btn btn-danger btn-sm" (click)="delete(entry.id, $event)" [id]="'btn-delete-'+entry.id">✕</button>
                  </div>
                </div>

                <!-- Expanded: Resume result -->
                @if (selectedId() === entry.id && entry.type === 'resume' && entry.resumeResult) {
                  <div class="history-detail">
                    <div class="divider"></div>
                    <div class="detail-scores">
                      <div class="detail-score">
                        <div class="score-circle" [class]="getScoreClass(entry.resumeResult.matching.matchScore)">
                          {{ entry.resumeResult.matching.matchScore }}<span style="font-size:11px">%</span>
                        </div>
                        <div class="detail-score-label">Match</div>
                      </div>
                      <div class="detail-score">
                        <div class="score-circle" [class]="getScoreClass(entry.resumeResult.feedback.feedbackScore)">
                          {{ entry.resumeResult.feedback.feedbackScore }}<span style="font-size:11px">%</span>
                        </div>
                        <div class="detail-score-label">Feedback</div>
                      </div>
                      <div class="detail-summary">
                        <div class="section-label">Summary</div>
                        <p>{{ entry.resumeResult.feedback.summary }}</p>
                      </div>
                    </div>
                    <div class="detail-keywords">
                      <div>
                        <div class="section-label">✓ Matched ({{ entry.resumeResult.matching.keywordsMatching.length }})</div>
                        <div class="tag-list">
                          @for (kw of entry.resumeResult.matching.keywordsMatching.slice(0,10); track kw) {
                            <span class="tag match">{{ kw }}</span>
                          }
                          @if (entry.resumeResult.matching.keywordsMatching.length > 10) {
                            <span class="tag">+{{ entry.resumeResult.matching.keywordsMatching.length - 10 }} more</span>
                          }
                        </div>
                      </div>
                      <div>
                        <div class="section-label">✗ Missing ({{ entry.resumeResult.matching.keywordsMissing.length }})</div>
                        <div class="tag-list">
                          @for (kw of entry.resumeResult.matching.keywordsMissing.slice(0,10); track kw) {
                            <span class="tag missing">{{ kw }}</span>
                          }
                        </div>
                      </div>
                    </div>
                  </div>
                }

                <!-- Expanded: Company result -->
                @if (selectedId() === entry.id && entry.type === 'company' && entry.companyResult) {
                  <div class="history-detail">
                    <div class="divider"></div>
                    <div class="company-summary-grid">
                      @if (entry.companyResult.note8?.found) {
                        <div class="mini-source">
                          <div class="mini-source-name">Note8</div>
                          @if (entry.companyResult.note8!.rating) { <div class="mini-rating">★ {{ entry.companyResult.note8!.rating!.toFixed(1) }}</div> }
                          <p class="mini-summary">{{ entry.companyResult.note8!.summary | slice:0:120 }}{{ (entry.companyResult.note8!.summary.length > 120) ? '...' : '' }}</p>
                        </div>
                      }
                      @if (entry.companyResult.reviewCongTy?.found) {
                        <div class="mini-source">
                          <div class="mini-source-name">ReviewCongTy</div>
                          @if (entry.companyResult.reviewCongTy!.rating) { <div class="mini-rating">★ {{ entry.companyResult.reviewCongTy!.rating!.toFixed(1) }}</div> }
                          <p class="mini-summary">{{ entry.companyResult.reviewCongTy!.summary | slice:0:120 }}...</p>
                        </div>
                      }
                      @if (entry.companyResult.indeed?.found) {
                        <div class="mini-source">
                          <div class="mini-source-name">Indeed</div>
                          @if (entry.companyResult.indeed!.rating) { <div class="mini-rating">★ {{ entry.companyResult.indeed!.rating!.toFixed(1) }}</div> }
                          <p class="mini-summary">{{ entry.companyResult.indeed!.summary | slice:0:120 }}...</p>
                        </div>
                      }
                      @if (entry.companyResult.glassdoor?.found) {
                        <div class="mini-source">
                          <div class="mini-source-name">Glassdoor</div>
                          @if (entry.companyResult.glassdoor!.rating) { <div class="mini-rating">★ {{ entry.companyResult.glassdoor!.rating!.toFixed(1) }}</div> }
                          <p class="mini-summary">{{ entry.companyResult.glassdoor!.summary | slice:0:120 }}...</p>
                        </div>
                      }
                    </div>
                  </div>
                }
              </div>
            }
          </div>
        }

        @if (filtered().length === 0 && entries().length > 0) {
          <div class="empty-state" style="padding:40px">
            <p style="color:var(--text-muted)">No entries match this filter.</p>
          </div>
        }
      </div>
    </div>
  `,
  styles: [`
    .page-wrapper { padding: 48px 0 80px; }
    .page-header { margin-bottom: 32px; }
    .page-title { font-size: clamp(28px, 4vw, 40px); margin: 8px 0; }
    .page-subtitle { color: var(--text-secondary); font-size: 15px; }
    .header-row { display:flex; justify-content:space-between; align-items:flex-start; gap:16px; flex-wrap:wrap; }

    .filter-row { display:flex; gap:8px; margin-bottom:24px; flex-wrap:wrap; }
    .filter-btn {
      padding: 6px 16px;
      border-radius: 99px;
      border: 1px solid var(--border-subtle);
      background: var(--bg-card);
      color: var(--text-secondary);
      font-size: 13px;
      font-weight: 500;
      cursor: pointer;
      font-family: inherit;
      transition: all 0.2s ease;
    }
    .filter-btn:hover { border-color: var(--border-active); color: var(--text-primary); }
    .filter-btn.active { background: rgba(244,63,94,0.08); border-color: rgba(244,63,94,0.3); color: var(--primary); }

    .empty-state { text-align:center; padding:80px 24px; }
    .empty-icon { font-size:48px; margin-bottom:16px; }
    .empty-state h3 { font-size:20px; margin-bottom:8px; }
    .empty-state p { color:var(--text-secondary); font-size:14px; margin-bottom:24px; }
    .empty-actions { display:flex; gap:12px; justify-content:center; flex-wrap:wrap; }

    .history-list { display:flex; flex-direction:column; gap:12px; }
    .history-item { cursor:pointer; transition: all 0.2s ease; }
    .history-item-header { display:flex; align-items:center; gap:12px; }
    .history-icon { font-size:24px; flex-shrink:0; }
    .history-meta { flex:1; min-width:0; }
    .history-label { font-size:15px; font-weight:600; white-space:nowrap; overflow:hidden; text-overflow:ellipsis; }
    .history-snippet { font-size:12px; color:var(--text-muted); white-space:nowrap; overflow:hidden; text-overflow:ellipsis; margin-top:2px; }
    .history-right { display:flex; align-items:center; gap:8px; flex-shrink:0; flex-wrap:wrap; justify-content:flex-end; }
    .history-date { font-size:11px; color:var(--text-muted); }
    .expand-btn { font-size:10px; padding:4px 8px; }

    .history-detail { margin-top:4px; }
    .detail-scores { display:flex; gap:16px; align-items:flex-start; flex-wrap:wrap; }
    .detail-score { display:flex; flex-direction:column; align-items:center; gap:8px; }
    .detail-score-label { font-size:11px; color:var(--text-muted); }
    .detail-summary { flex:1; min-width:200px; }
    .detail-summary p { font-size:13px; color:var(--text-secondary); line-height:1.6; margin-top:8px; }
    .detail-keywords { display:grid; grid-template-columns:1fr 1fr; gap:16px; margin-top:16px; }

    .company-summary-grid { display:grid; grid-template-columns:repeat(auto-fit,minmax(200px,1fr)); gap:16px; }
    .mini-source { padding:12px; background:var(--bg-surface); border-radius:var(--radius-sm); }
    .mini-source-name { font-size:13px; font-weight:700; color:var(--primary); margin-bottom:4px; }
    .mini-rating { font-size:13px; color:var(--score-mid); font-weight:600; margin-bottom:6px; }
    .mini-summary { font-size:12px; color:var(--text-muted); line-height:1.5; }

    @media (max-width:600px) { .detail-keywords { grid-template-columns:1fr; } .history-right { gap:4px; } }
  `]
})
export class HistoryComponent implements OnInit {
  entries = signal<HistoryEntry[]>([]);
  filter = signal<FilterType>('all');
  selectedId = signal<string | null>(null);

  constructor(private historyService: HistoryService) {}

  ngOnInit() {
    this.reload();
  }

  reload() { this.entries.set(this.historyService.getAll()); }

  filtered(): HistoryEntry[] {
    const f = this.filter();
    if (f === 'all') return this.entries();
    return this.entries().filter(e => e.type === f);
  }

  allCount() { return this.entries().length; }
  resumeCount() { return this.entries().filter(e => e.type === 'resume').length; }
  companyCount() { return this.entries().filter(e => e.type === 'company').length; }

  setFilter(f: FilterType) { this.filter.set(f); this.selectedId.set(null); }

  toggle(id: string) {
    this.selectedId.set(this.selectedId() === id ? null : id);
  }

  delete(id: string, e: Event) {
    e.stopPropagation();
    this.historyService.delete(id);
    this.reload();
    if (this.selectedId() === id) this.selectedId.set(null);
  }

  clearAll() {
    if (confirm('Clear all history? This cannot be undone.')) {
      this.historyService.clearAll();
      this.reload();
      this.selectedId.set(null);
    }
  }

  formatDate(ts: number): string {
    const d = new Date(ts);
    return d.toLocaleDateString('vi-VN', { day: '2-digit', month: '2-digit', year: 'numeric' })
      + ' ' + d.toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' });
  }

  getScoreClass(score: number): string {
    if (score >= 70) return 'high';
    if (score >= 40) return 'mid';
    return 'low';
  }

  getScoreBadge(score: number): string {
    if (score >= 70) return 'badge badge-success';
    if (score >= 40) return 'badge badge-warn';
    return 'badge badge-error';
  }
}
