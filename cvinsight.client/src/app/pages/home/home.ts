import { Component, OnInit, ElementRef, ViewChild } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-home',
  imports: [RouterLink],
  template: `
    <div class="home">
      <!-- Hero -->
      <section class="hero" #heroSection>
        <div class="hero-bg-grid"></div>
        <div class="hero-orb hero-orb-1"></div>
        <div class="hero-orb hero-orb-2"></div>
        <div class="container hero-content">
          <div class="hero-badge fade-in">
            <span class="badge badge-primary">✦ AI-Powered Analysis</span>
          </div>
          <h1 class="hero-title fade-in">
            Your career, <br>
            <span class="gradient-text">sharper than ever.</span>
          </h1>
          <p class="hero-subtitle fade-in">
            Upload your resume, match it against any job description, and research companies — all powered by Gemini AI.
            Get actionable feedback in seconds, not hours.
          </p>
          <div class="hero-ctas fade-in">
            <a routerLink="/resume-checker" class="btn btn-primary btn-lg" id="hero-cta-resume">
              <span>Analyze Resume</span>
              <span>→</span>
            </a>
            <a routerLink="/company-reviews" class="btn btn-secondary btn-lg" id="hero-cta-company">
              Research Company
            </a>
          </div>
          <div class="hero-stats fade-in">
            <div class="stat">
              <div class="stat-value gradient-text">PDF & DOCX</div>
              <div class="stat-label">Supported formats</div>
            </div>
            <div class="stat-divider"></div>
            <div class="stat">
              <div class="stat-value gradient-text">4 Sources</div>
              <div class="stat-label">Company review sites</div>
            </div>
            <div class="stat-divider"></div>
            <div class="stat">
              <div class="stat-value gradient-text">Gemini 2.5</div>
              <div class="stat-label">AI model</div>
            </div>
          </div>
        </div>
      </section>

      <!-- Features -->
      <section class="features container" #featuresSection>
        <div class="section-label">What CVInsight does</div>
        <h2 class="features-title">Everything you need, <span class="gradient-text">in one place.</span></h2>
        <div class="features-grid">
          <div class="feature-card card fade-in" id="feature-resume">
            <div class="feature-icon">📄</div>
            <h3>Resume Checker</h3>
            <p>Upload your CV (PDF or DOCX), paste a Job Description, and get an AI-powered match score with detailed feedback on what to improve.</p>
            <ul class="feature-list">
              <li>✓ Match score calculation</li>
              <li>✓ Missing & matched keywords</li>
              <li>✓ Severity-graded issues</li>
              <li>✓ Actionable suggestions</li>
            </ul>
            <a routerLink="/resume-checker" class="btn btn-primary" style="margin-top:auto">Try it →</a>
          </div>

          <div class="feature-card card fade-in" id="feature-company">
            <div class="feature-icon">🏢</div>
            <h3>Company Reviews</h3>
            <p>Research any company before applying. We aggregate reviews from multiple Vietnamese and international platforms and summarize them with AI.</p>
            <ul class="feature-list">
              <li>✓ Note8 & ReviewCongTy (VN)</li>
              <li>✓ Indeed & Glassdoor (Global)</li>
              <li>✓ AI-synthesized pros & cons</li>
              <li>✓ Salary & culture ratings</li>
            </ul>
            <a routerLink="/company-reviews" class="btn btn-primary" style="margin-top:auto">Research →</a>
          </div>

          <div class="feature-card card fade-in" id="feature-history">
            <div class="feature-icon">🕐</div>
            <h3>History</h3>
            <p>Every analysis is automatically saved to your browser. Revisit past results without re-running the AI — fast and private.</p>
            <ul class="feature-list">
              <li>✓ Auto-saved locally</li>
              <li>✓ Browse by type & date</li>
              <li>✓ No account needed</li>
              <li>✓ 100% private</li>
            </ul>
            <a routerLink="/history" class="btn btn-secondary" style="margin-top:auto">View history →</a>
          </div>
        </div>
      </section>

      <!-- How it works -->
      <section class="how-it-works" #stepsSection>
        <div class="container">
          <div class="section-label">How it works</div>
          <h2 class="features-title">Three steps to clarity.</h2>
          <div class="steps">
            <div class="step fade-in">
              <div class="step-number">01</div>
              <div class="step-content">
                <h4>Upload your CV</h4>
                <p>Drop your PDF or DOCX file. CVInsight extracts the text and automatically masks personal information before sending to AI.</p>
              </div>
            </div>
            <div class="step-arrow">→</div>
            <div class="step fade-in">
              <div class="step-number">02</div>
              <div class="step-content">
                <h4>Paste the Job Description</h4>
                <p>Copy the JD from any job board. The AI compares your skills and experience against the requirements.</p>
              </div>
            </div>
            <div class="step-arrow">→</div>
            <div class="step fade-in">
              <div class="step-number">03</div>
              <div class="step-content">
                <h4>Get your results</h4>
                <p>Receive a match score, keyword analysis, and prioritized feedback — all in the language of the JD.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- CTA Banner -->
      <section class="cta-banner container" #ctaSection>
        <div class="cta-inner">
          <div class="cta-orb"></div>
          <h2 class="fade-in">Ready to get started?</h2>
          <p class="fade-in">Your next job application just got a lot stronger.</p>
          <a routerLink="/resume-checker" class="btn btn-primary btn-lg fade-in" id="bottom-cta">
            Analyze my resume →
          </a>
        </div>
      </section>
    </div>
  `,
  styles: [`
    .home { overflow-x: hidden; }

    /* Hero */
    .hero {
      position: relative;
      padding: 100px 0 80px;
      overflow: hidden;
      min-height: 90vh;
      display: flex;
      align-items: center;
    }
    .hero-bg-grid {
      position: absolute;
      inset: 0;
      background-image:
        linear-gradient(rgba(244,63,94,0.04) 1px, transparent 1px),
        linear-gradient(90deg, rgba(244,63,94,0.04) 1px, transparent 1px);
      background-size: 60px 60px;
      mask-image: radial-gradient(ellipse 80% 60% at 50% 40%, black, transparent);
    }
    .hero-orb {
      position: absolute;
      border-radius: 50%;
      filter: blur(80px);
      opacity: 0.15;
      pointer-events: none;
    }
    .hero-orb-1 { width: 500px; height: 500px; background: var(--primary); top: -100px; left: -100px; }
    .hero-orb-2 { width: 400px; height: 400px; background: #FB7185; bottom: -100px; right: -100px; }
    .hero-content {
      position: relative;
      z-index: 1;
      text-align: center;
      max-width: 780px;
      margin: 0 auto;
    }
    .hero-badge { margin-bottom: 24px; }
    .hero-title {
      font-size: clamp(42px, 7vw, 76px);
      font-weight: 900;
      line-height: 1.05;
      margin-bottom: 24px;
      letter-spacing: -0.02em;
    }
    .hero-subtitle {
      font-size: clamp(16px, 2.5vw, 20px);
      color: var(--text-secondary);
      max-width: 580px;
      margin: 0 auto 40px;
      line-height: 1.7;
    }
    .hero-ctas {
      display: flex;
      gap: 16px;
      justify-content: center;
      flex-wrap: wrap;
      margin-bottom: 60px;
    }
    .hero-stats {
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 32px;
      flex-wrap: wrap;
    }
    .stat { text-align: center; }
    .stat-value { font-size: 20px; font-weight: 800; margin-bottom: 4px; }
    .stat-label { font-size: 12px; color: var(--text-muted); }
    .stat-divider { width: 1px; height: 40px; background: var(--border-subtle); }

    /* Features */
    .features {
      padding: 80px 0;
    }
    .features-title {
      font-size: clamp(28px, 4vw, 42px);
      margin-bottom: 48px;
      margin-top: 12px;
    }
    .features-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));
      gap: 32px;
    }
    .feature-card {
      display: flex;
      flex-direction: column;
      gap: 16px;
    }
    .feature-icon { font-size: 32px; }
    .feature-card h3 { font-size: 20px; font-weight: 700; }
    .feature-card p { color: var(--text-secondary); font-size: 14px; line-height: 1.7; }
    .feature-list { list-style: none; display: flex; flex-direction: column; gap: 6px; }
    .feature-list li { font-size: 13px; color: var(--text-secondary); }

    /* How it works */
    .how-it-works { padding: 80px 0; background: var(--bg-surface); }
    .steps {
      display: flex;
      align-items: flex-start;
      gap: 16px;
      margin-top: 48px;
      flex-wrap: wrap;
    }
    .step {
      flex: 1;
      min-width: 200px;
      background: var(--bg-card);
      border: 1px solid var(--border-subtle);
      border-radius: var(--radius-lg);
      padding: 24px;
      box-shadow: var(--shadow-card);
    }
    .step-number {
      font-size: 36px;
      font-weight: 900;
      color: var(--primary);
      opacity: 0.4;
      margin-bottom: 12px;
      font-variant-numeric: tabular-nums;
    }
    .step-content h4 { font-size: 16px; margin-bottom: 8px; }
    .step-content p { font-size: 13px; color: var(--text-secondary); line-height: 1.7; }
    .step-arrow {
      font-size: 24px;
      color: var(--text-muted);
      margin-top: 40px;
      flex-shrink: 0;
      opacity: 0.5;
    }

    /* CTA Banner */
    .cta-banner { padding: 80px 0; }
    .cta-inner {
      position: relative;
      background: var(--bg-card);
      border: 1px solid var(--border-subtle);
      border-radius: 16px;
      padding: 64px 32px;
      text-align: center;
      overflow: hidden;
      box-shadow: 0 4px 20px rgba(0,0,0,0.03);
    }
    .cta-orb {
      position: absolute;
      width: 300px;
      height: 300px;
      background: var(--primary);
      border-radius: 50%;
      filter: blur(100px);
      opacity: 0.1;
      top: 50%;
      left: 50%;
      transform: translate(-50%, -50%);
    }
    .cta-inner h2 { font-size: 36px; margin-bottom: 12px; position: relative; }
    .cta-inner p { color: var(--text-secondary); margin-bottom: 32px; position: relative; }
    .cta-inner .btn { position: relative; }

    @media (max-width: 768px) {
      .hero { padding: 60px 0 48px; min-height: auto; }
      .steps { flex-direction: column; }
      .step-arrow { transform: rotate(90deg); margin: 0 auto; }
    }
  `]
})
export class HomeComponent implements OnInit {
  @ViewChild('heroSection') heroSection!: ElementRef;

  async ngOnInit() {
    await this.animateIn();
  }

  private async animateIn() {
    try {
      const { gsap } = await import('gsap');
      gsap.fromTo('.fade-in', 
        { opacity: 0, y: 30 }, 
        { opacity: 1, y: 0, duration: 0.7, stagger: 0.1, ease: 'power2.out', delay: 0.1 }
      );
    } catch {
      document.querySelectorAll('.fade-in').forEach(el => (el as HTMLElement).style.opacity = '1');
    }
  }
}
