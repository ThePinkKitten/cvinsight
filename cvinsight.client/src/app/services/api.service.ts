import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface MatchingResult {
  matchScore: number;
  keywordsMatching: string[];
  keywordsMissing: string[];
}

export interface FeedbackResult {
  feedbackScore: number;
  summary: string;
  issues: string[];
  suggestions: string[];
}

export interface AnalyzeResult {
  matching: MatchingResult;
  feedback: FeedbackResult;
}

export interface ReviewStats {
  found: boolean;
  rating?: number;
  logoUrl: string;
  website: string;
  reviewsUrl: string;
  summary: string;
  pros: string[];
  cons: string[];
  recommendations: string[];
  reviewsCount: string;
  workLifeBalance?: number;
  payAndBenefits?: number;
  jobSecurityAndAdvancement?: number;
  management?: number;
  culture?: number;
  diversityAndInclusion?: number;
  demographicRatings: { group: string; rating?: number }[];
  reviewTitles: string[];
}

export interface CompanyReviewResult {
  companyName: string;
  note8?: ReviewStats;
  reviewCongTy?: ReviewStats;
  indeed?: ReviewStats;
  glassdoor?: ReviewStats;
}

@Injectable({ providedIn: 'root' })
export class ApiService {
  private readonly base = '/api';

  constructor(private http: HttpClient) {}

  extractResume(file: File): Observable<string> {
    const form = new FormData();
    form.append('file', file);
    return this.http.post(`${this.base}/ResumeExtractor/extract`, form, { responseType: 'text' });
  }

  analyzeResume(resume: string, jobDescription: string, language = 'auto'): Observable<AnalyzeResult> {
    return this.http.post<AnalyzeResult>(`${this.base}/ResumeAnalysis/analyze`, { resume, jobDescription, language });
  }

  getCompanyReviews(companyName: string, language = 'vi'): Observable<CompanyReviewResult> {
    return this.http.post<CompanyReviewResult>(`${this.base}/company-reviews`, { companyName, language });
  }
}
