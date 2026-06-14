import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', loadComponent: () => import('./pages/home/home').then(m => m.HomeComponent) },
  { path: 'resume-checker', loadComponent: () => import('./pages/resume-checker/resume-checker').then(m => m.ResumeCheckerComponent) },
  { path: 'company-reviews', loadComponent: () => import('./pages/company-reviews/company-reviews').then(m => m.CompanyReviewsComponent) },
  { path: 'history', loadComponent: () => import('./pages/history/history').then(m => m.HistoryComponent) },
  { path: '**', redirectTo: '' }
];
