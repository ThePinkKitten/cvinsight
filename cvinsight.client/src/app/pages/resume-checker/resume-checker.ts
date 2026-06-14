import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { ApiService, AnalyzeResult } from '../../services/api.service';
import { HistoryService } from '../../services/history.service';

type Step = 'upload' | 'jd' | 'result';

@Component({
  selector: 'app-resume-checker',
  imports: [FormsModule, CommonModule],
  template: `
    <div class="page-wrapper">
      <div class="container page-content">
        <div class="page-header">
          <div class="section-label">Resume Checker</div>
          <h1 class="page-title">Match your resume to any job.</h1>
          <p class="page-subtitle">Upload your CV, paste the job description, and get an AI-powered score with detailed feedback.</p>
        </div>

        <!-- Step indicator -->
        <div class="steps-indicator">
          <div class="step-dot" [class.active]="step() !== 'result'" [class.done]="extractedText()">
            <span class="step-num">1</span>
            <span class="step-label">Upload CV</span>
          </div>
          <div class="step-line" [class.done]="extractedText()"></div>
          <div class="step-dot" [class.active]="step() === 'jd'" [class.done]="result()">
            <span class="step-num">2</span>
            <span class="step-label">Job Description</span>
          </div>
          <div class="step-line" [class.done]="result()"></div>
          <div class="step-dot" [class.active]="step() === 'result'">
            <span class="step-num">3</span>
            <span class="step-label">Results</span>
          </div>
        </div>

        <!-- Step 1: Upload -->
        @if (step() === 'upload') {
          <div class="panel">
            <div class="upload-zone" [class.drag-over]="isDragging" [class.has-file]="uploadedFile()"
              (dragover)="onDragOver($event)" (dragleave)="isDragging = false" (drop)="onDrop($event)"
              (click)="fileInput.click()" id="upload-zone">
              <input #fileInput type="file" accept=".pdf,.doc,.docx" (change)="onFileSelected($event)" hidden>
              @if (uploadedFile()) {
                <div class="upload-success">
                  <span class="upload-icon">✓</span>
                  <div class="upload-filename">{{ uploadedFile()!.name }}</div>
                  <div class="upload-size">{{ formatSize(uploadedFile()!.size) }}</div>
                </div>
              } @else {
                <div class="upload-prompt">
                  <span class="upload-icon">↑</span>
                  <div class="upload-title">Drop your CV here</div>
                  <div class="upload-hint">or click to browse — PDF, DOC, DOCX (max 5MB)</div>
                </div>
              }
            </div>
            @if (extractError()) {
              <div class="error-msg">⚠ {{ extractError() }}</div>
            }
            <div class="panel-actions">
              <button class="btn btn-primary" [disabled]="!uploadedFile() || isExtracting()" (click)="extractResume()" id="btn-extract">
                @if (isExtracting()) {
                  <span class="spinner"></span>
                  <span>Extracting text...</span>
                } @else {
                  <span>Continue →</span>
                }
              </button>
            </div>
          </div>
        }

        <!-- Step 2: JD input -->
        @if (step() === 'jd') {
          <div class="panel">
            <div class="extracted-preview card">
              <div class="section-label">Extracted text preview</div>
              <div class="preview-text">{{ extractedText()!.substring(0, 300) }}{{ (extractedText()?.length ?? 0) > 300 ? '...' : '' }}</div>
            </div>
            <div class="form-group">
              <label class="form-label" for="jd-input">Job Description</label>
              <textarea class="textarea" id="jd-input" rows="12"
                placeholder="Paste the full job description here..."
                [(ngModel)]="jobDescription"></textarea>
              <div class="form-hint">The AI will detect the language automatically.</div>
            </div>
            @if (analyzeError()) {
              <div class="error-msg">⚠ {{ analyzeError() }}</div>
            }
            <div class="panel-actions">
              <button class="btn btn-ghost" (click)="step.set('upload')" id="btn-back">← Back</button>
              <button class="btn btn-primary" [disabled]="!jobDescription.trim() || isAnalyzing()" (click)="analyze()" id="btn-analyze">
                @if (isAnalyzing()) {
                  <span class="spinner"></span>
                  <span>Analyzing with AI...</span>
                } @else {
                  <span>Analyze →</span>
                }
              </button>
            </div>
          </div>
        }

        <!-- Step 3: Results -->
        @if (step() === 'result' && result()) {
          <div class="results-layout">
            <!-- Scores row -->
            <div class="scores-row">
              <div class="score-card card">
                <div class="score-label">Match Score</div>
                <div class="score-circle" [class]="getScoreClass(result()!.matching.matchScore)">
                  {{ result()!.matching.matchScore }}
                  <span class="score-pct">%</span>
                </div>
                <div class="score-desc">Keyword alignment</div>
              </div>
              <div class="score-card card">
                <div class="score-label">Feedback Score</div>
                <div class="score-circle" [class]="getScoreClass(result()!.feedback.feedbackScore)">
                  {{ result()!.feedback.feedbackScore }}
                  <span class="score-pct">%</span>
                </div>
                <div class="score-desc">Overall quality</div>
              </div>
            </div>

            <!-- Summary -->
            <div class="card result-summary">
              <div class="section-label">AI Summary</div>
              <p class="summary-text">{{ result()!.feedback.summary }}</p>
            </div>

            <!-- Keywords -->
            <div class="keywords-grid">
              <div class="card">
                <div class="section-label">✓ Matched Keywords ({{ result()!.matching.keywordsMatching.length }})</div>
                <div class="tag-list">
                  @for (kw of result()!.matching.keywordsMatching; track kw) {
                    <span class="tag match">{{ kw }}</span>
                  }
                  @if (result()!.matching.keywordsMatching.length === 0) {
                    <span class="text-muted">None detected</span>
                  }
                </div>
              </div>
              <div class="card">
                <div class="section-label">✗ Missing Keywords ({{ result()!.matching.keywordsMissing.length }})</div>
                <div class="tag-list">
                  @for (kw of result()!.matching.keywordsMissing; track kw) {
                    <span class="tag missing">{{ kw }}</span>
                  }
                  @if (result()!.matching.keywordsMissing.length === 0) {
                    <span class="text-muted" style="color:var(--score-high)">All keywords matched! 🎉</span>
                  }
                </div>
              </div>
            </div>

            <!-- Issues -->
            @if (result()!.feedback.issues.length > 0) {
              <div class="card">
                <div class="section-label">Issues Found ({{ result()!.feedback.issues.length }})</div>
                @for (issue of result()!.feedback.issues; track issue) {
                  <div class="issue-item" [class]="getIssueClass(issue)">{{ issue }}</div>
                }
              </div>
            }

            <!-- Suggestions -->
            @if (result()!.feedback.suggestions.length > 0) {
              <div class="card">
                <div class="section-label">Suggestions</div>
                @for (sug of result()!.feedback.suggestions; track sug) {
                  <div class="suggestion-item">
                    <span class="suggestion-icon">💡</span>
                    <div class="suggestion-body" [innerHTML]="parseSuggestion(sug)"></div>
                  </div>
                }
              </div>
            }

            <div class="panel-actions">
              <button class="btn btn-ghost" (click)="resetAll()" id="btn-reset">← Analyze another</button>
            </div>
          </div>
        }
      </div>
    </div>
  `,
  styles: [`
    .page-wrapper { padding: 48px 0 80px; }
    .page-header { margin-bottom: 40px; }
    .page-title { font-size: clamp(28px, 4vw, 40px); margin: 8px 0; }
    .page-subtitle { color: var(--text-secondary); font-size: 15px; }

    /* Step indicator */
    .steps-indicator {
      display: flex;
      align-items: center;
      gap: 0;
      margin-bottom: 40px;
      max-width: 480px;
    }
    .step-dot {
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 4px;
    }
    .step-num {
      width: 32px;
      height: 32px;
      border-radius: 50%;
      border: 2px solid var(--border-subtle);
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 13px;
      font-weight: 700;
      color: var(--text-muted);
      transition: all 0.3s ease;
    }
    .step-dot.active .step-num {
      border-color: var(--primary);
      background: rgba(244,63,94,0.08);
      color: var(--primary);
    }
    .step-dot.done .step-num {
      border-color: var(--score-high);
      background: rgba(16,185,129,0.08);
      color: var(--score-high);
    }
    .step-label { font-size: 11px; color: var(--text-muted); white-space: nowrap; }
    .step-dot.active .step-label { color: var(--primary); }
    .step-line {
      flex: 1;
      height: 2px;
      background: var(--border-subtle);
      margin: 0 8px;
      margin-bottom: 16px;
      transition: background 0.3s ease;
    }
    .step-line.done { background: var(--score-high); }

    /* Panel */
    .panel { max-width: 700px; display: flex; flex-direction: column; gap: 20px; }
    .panel-actions { display: flex; gap: 12px; align-items: center; }

    /* Upload zone */
    .upload-zone {
      border: 2px dashed var(--border-subtle);
      border-radius: var(--radius-lg);
      padding: 48px 24px;
      text-align: center;
      cursor: pointer;
      background: var(--bg-card);
      box-shadow: var(--shadow-card);
      transition: all 0.2s ease;
    }
    .upload-zone:hover, .upload-zone.drag-over {
      border-color: var(--primary);
      background: rgba(244,63,94,0.04);
    }
    .upload-zone.has-file { border-style: solid; border-color: var(--score-high); }
    .upload-icon {
      font-size: 40px;
      display: block;
      margin-bottom: 16px;
      color: var(--primary);
    }
    .upload-title { font-size: 18px; font-weight: 600; margin-bottom: 8px; }
    .upload-hint { font-size: 13px; color: var(--text-muted); }
    .upload-success .upload-icon { color: var(--score-high); }
    .upload-filename { font-weight: 600; font-size: 16px; margin-bottom: 4px; }
    .upload-size { font-size: 12px; color: var(--text-muted); }

    /* Extracted preview */
    .extracted-preview { margin-bottom: 4px; }
    .preview-text {
      font-size: 12px;
      color: var(--text-muted);
      font-family: monospace;
      max-height: 80px;
      overflow: hidden;
      line-height: 1.5;
      margin-top: 8px;
    }

    /* Form */
    .form-group { display: flex; flex-direction: column; gap: 8px; }
    .form-label { font-size: 14px; font-weight: 600; }
    .form-hint { font-size: 12px; color: var(--text-muted); }

    /* Error */
    .error-msg {
      padding: 12px 16px;
      background: rgba(239,68,68,0.08);
      border: 1px solid rgba(239,68,68,0.25);
      border-radius: var(--radius-sm);
      color: #ef4444;
      font-size: 13px;
    }

    /* Results */
    .results-layout { display: flex; flex-direction: column; gap: 24px; }
    .scores-row { display: flex; gap: 16px; flex-wrap: wrap; }
    .score-card {
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 12px;
      min-width: 160px;
      flex: 1;
    }
    .score-label { font-size: 13px; color: var(--text-secondary); font-weight: 600; }
    .score-circle { flex-direction: column; }
    .score-pct { font-size: 12px; font-weight: 400; margin-top: -4px; }
    .score-desc { font-size: 11px; color: var(--text-muted); }

    .result-summary { }
    .summary-text { color: var(--text-secondary); line-height: 1.8; font-size: 14px; margin-top: 8px; }

    .keywords-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; }
    @media (max-width: 600px) { .keywords-grid { grid-template-columns: 1fr; } }

    .text-muted { color: var(--text-muted); font-size: 13px; }

    .suggestion-item {
      display: flex;
      gap: 12px;
      align-items: flex-start;
      padding: 16px;
      border-radius: var(--radius-md);
      font-size: 14px;
      color: var(--text-secondary);
      border: 1px solid var(--border-subtle);
      margin-bottom: 12px;
      background: var(--bg-card);
      box-shadow: var(--shadow-card);
    }
    .suggestion-icon { font-size: 20px; flex-shrink: 0; margin-top: 2px; }
    .suggestion-body { flex: 1; line-height: 1.6; }

    /* Before vs After styling */
    .text-before, .text-after {
      display: block;
      margin-top: 8px;
      padding: 10px 14px;
      border-radius: var(--radius-md);
      width: 100%;
      font-family: var(--font-mono);
      font-size: 13px;
      box-sizing: border-box;
    }
    .text-before {
      background: rgba(244, 63, 94, 0.03);
      border-left: 3px solid var(--primary);
      color: #9f1239;
    }
    .text-after {
      background: rgba(16, 185, 129, 0.03);
      border-left: 3px solid #10b981;
      color: #065f46;
    }

    .badge-danger {
      background: rgba(244, 63, 94, 0.08);
      color: var(--primary);
      font-weight: 700;
      padding: 2px 6px;
      border-radius: 4px;
      font-size: 11px;
      margin-right: 6px;
      vertical-align: middle;
      display: inline-block;
    }
    .badge-warn {
      background: rgba(245, 158, 11, 0.08);
      color: #d97706;
      font-weight: 700;
      padding: 2px 6px;
      border-radius: 4px;
      font-size: 11px;
      margin-right: 6px;
      vertical-align: middle;
      display: inline-block;
    }
  `]
})
export class ResumeCheckerComponent {
  step = signal<Step>('upload');
  uploadedFile = signal<File | null>(null);
  extractedText = signal<string | null>(null);
  isExtracting = signal(false);
  isAnalyzing = signal(false);
  extractError = signal<string | null>(null);
  analyzeError = signal<string | null>(null);
  result = signal<AnalyzeResult | null>(null);
  isDragging = false;
  jobDescription = '';

  constructor(private api: ApiService, private history: HistoryService) {}

  onFileSelected(event: Event) {
    const input = event.target as HTMLInputElement;
    if (input.files?.[0]) this.setFile(input.files[0]);
  }
  onDragOver(e: DragEvent) { e.preventDefault(); this.isDragging = true; }
  onDrop(e: DragEvent) {
    e.preventDefault(); this.isDragging = false;
    const file = e.dataTransfer?.files[0];
    if (file) this.setFile(file);
  }
  setFile(file: File) {
    this.uploadedFile.set(file);
    this.extractError.set(null);
  }
  formatSize(bytes: number): string {
    return bytes > 1024 * 1024 ? `${(bytes / 1024 / 1024).toFixed(1)} MB` : `${Math.round(bytes / 1024)} KB`;
  }

  extractResume() {
    const file = this.uploadedFile();
    if (!file) return;
    this.isExtracting.set(true);
    this.extractError.set(null);
    this.api.extractResume(file).subscribe({
      next: text => {
        this.extractedText.set(text);
        this.isExtracting.set(false);
        this.step.set('jd');
      },
      error: err => {
        this.isExtracting.set(false);
        this.extractError.set('Failed to extract resume text. Please try again.');
        console.error(err);
      }
    });
  }

  analyze() {
    const text = this.extractedText();
    if (!text || !this.jobDescription.trim()) return;
    this.isAnalyzing.set(true);
    this.analyzeError.set(null);
    this.api.analyzeResume(text, this.jobDescription).subscribe({
      next: res => {
        this.result.set(res);
        this.isAnalyzing.set(false);
        this.step.set('result');
        this.history.addResumeEntry(this.uploadedFile()?.name ?? 'Resume', this.jobDescription, res);
      },
      error: err => {
        this.isAnalyzing.set(false);
        this.analyzeError.set('AI analysis failed. Please try again.');
        console.error(err);
      }
    });
  }

  resetAll() {
    this.step.set('upload');
    this.uploadedFile.set(null);
    this.extractedText.set(null);
    this.result.set(null);
    this.jobDescription = '';
    this.extractError.set(null);
    this.analyzeError.set(null);
  }

  getScoreClass(score: number): string {
    if (score >= 70) return 'high';
    if (score >= 40) return 'mid';
    return 'low';
  }

  getIssueClass(issue: string): string {
    const lower = issue.toLowerCase();
    if (lower.includes('[critical]') || lower.includes('[high]')) return 'critical';
    if (lower.includes('[major]') || lower.includes('[medium]')) return 'major';
    return 'minor';
  }

  parseSuggestion(text: string): string {
    if (!text) return '';

    // Bold replacement
    let html = text.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');
    // Italic replacement
    html = html.replace(/\*(.*?)\*/g, '<em>$1</em>');

    // Split by before/after markers. Example: " * **Trước:**", "Trước:", "Sau:", "Before:", "After:"
    const parts = html.split(/((?:\*\s*)?(?:<strong>)?\b(?:Trước|Sau|Before|After):(?:<\/strong>)?)/i);
    let result = '';
    let currentSpanOpen = false;

    for (const part of parts) {
      const trimmed = part.trim();
      const lower = trimmed.toLowerCase();

      if (lower.includes('trước:') || lower.includes('before:')) {
        if (currentSpanOpen) {
          result += '</span>';
        }
        result += '<span class="text-before"><strong>Trước:</strong> ';
        currentSpanOpen = true;
      } else if (lower.includes('sau:') || lower.includes('after:')) {
        if (currentSpanOpen) {
          result += '</span>';
        }
        result += '<span class="text-after"><strong>Sau:</strong> ';
        currentSpanOpen = true;
      } else {
        result += part;
      }
    }

    if (currentSpanOpen) {
      result += '</span>';
    }

    // Replace severity badges at the beginning
    result = result.replace(/^\[Critical\]/, '<span class="badge-danger">Critical</span>');
    result = result.replace(/^\[Optimization\]/, '<span class="badge-warn">Optimization</span>');

    return result;
  }
}
