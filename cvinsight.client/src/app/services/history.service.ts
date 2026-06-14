import { Injectable } from '@angular/core';
import { AnalyzeResult, CompanyReviewResult } from './api.service';

export type HistoryType = 'resume' | 'company';

export interface HistoryEntry {
  id: string;
  type: HistoryType;
  timestamp: number;
  label: string;
  snippet: string;
  resumeResult?: AnalyzeResult;
  companyResult?: CompanyReviewResult;
}

const STORAGE_KEY = 'cvinsight_history';
const MAX_ENTRIES = 50;

@Injectable({ providedIn: 'root' })
export class HistoryService {

  private load(): HistoryEntry[] {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch { return []; }
  }

  private save(entries: HistoryEntry[]): void {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(entries));
    } catch { /* storage full, ignore */ }
  }

  getAll(): HistoryEntry[] {
    return this.load().sort((a, b) => b.timestamp - a.timestamp);
  }

  addResumeEntry(fileName: string, jdSnippet: string, result: AnalyzeResult): void {
    const entries = this.load();
    const entry: HistoryEntry = {
      id: crypto.randomUUID(),
      type: 'resume',
      timestamp: Date.now(),
      label: fileName || 'Resume Analysis',
      snippet: jdSnippet.substring(0, 100),
      resumeResult: result
    };
    entries.unshift(entry);
    if (entries.length > MAX_ENTRIES) entries.splice(MAX_ENTRIES);
    this.save(entries);
  }

  addCompanyEntry(companyName: string, result: CompanyReviewResult): void {
    const entries = this.load();
    const entry: HistoryEntry = {
      id: crypto.randomUUID(),
      type: 'company',
      timestamp: Date.now(),
      label: companyName,
      snippet: `Reviews from Note8, ReviewCongTy, Indeed, Glassdoor`,
      companyResult: result
    };
    entries.unshift(entry);
    if (entries.length > MAX_ENTRIES) entries.splice(MAX_ENTRIES);
    this.save(entries);
  }

  delete(id: string): void {
    const entries = this.load().filter(e => e.id !== id);
    this.save(entries);
  }

  clearAll(): void {
    localStorage.removeItem(STORAGE_KEY);
  }

  get count(): number {
    return this.load().length;
  }
}
