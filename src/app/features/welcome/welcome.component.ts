import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ThemeService } from '../../core/services/theme.service';

@Component({
  selector: 'app-welcome',
  standalone: true,
  imports: [RouterLink],
  template: `
    <main class="welcome-page" id="home">
      <header class="site-header">
        <a class="brand" routerLink="/welcome" aria-label="SPMS home">
          <img src="/spms-emblem.png" alt="" />
          <strong>SPMS</strong>
        </a>
        <nav class="site-nav" aria-label="Primary navigation">
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#features">Projects</a>
          <a href="#contact">Contact</a>
        </nav>
        <div class="nav-actions">
          <button type="button" class="theme-button" (click)="theme.toggle()"
            [attr.aria-label]="theme.isDark() ? 'Use light mode' : 'Use dark mode'">
            {{ theme.isDark() ? '☀' : '☾' }}
          </button>
          <a class="sign-in" routerLink="/login">Sign in</a>
        </div>
      </header>

      <section class="hero" id="about">
        <div class="hero-copy">
          <p class="kicker"><span aria-hidden="true"></span> A better way to work together</p>
          <h1>Student Project<br /><em>Management System</em></h1>
          <p class="hero-promise">Plan, assign, monitor, and contribute.</p>
          <p class="intro">
            A centralized platform for managing academic projects efficiently at USTP Villanueva.
          </p>
          <div class="hero-actions">
            <a class="primary" routerLink="/login">Sign in <span aria-hidden="true">→</span></a>
            <a class="secondary" routerLink="/login" [queryParams]="{ mode: 'register' }">Create account</a>
          </div>
        </div>

        <div class="hero-art">
          <div class="art-orbit orbit-large"></div>
          <div class="art-orbit orbit-small"></div>
          <div class="art-paper">
            <span class="paper-cap"></span>
            <span class="paper-line line-long"></span>
            <span class="paper-line"></span>
            <span class="paper-check">✓</span>
            <span class="paper-line line-last"></span>
          </div>
          <svg class="laptop-art" viewBox="0 0 520 360" role="img" aria-labelledby="laptop-title">
            <title id="laptop-title">Laptop displaying a project checklist</title>
            <defs>
              <linearGradient id="laptop-screen" x1="0" x2="1" y1="0" y2="1">
                <stop offset="0" stop-color="#ffffff" />
                <stop offset="1" stop-color="#eaf2fc" />
              </linearGradient>
              <linearGradient id="laptop-base" x1="0" x2="1">
                <stop offset="0" stop-color="#102d4c" />
                <stop offset="1" stop-color="#2b74b3" />
              </linearGradient>
            </defs>
            <ellipse cx="260" cy="320" rx="206" ry="18" fill="#153c65" opacity=".12" />
            <path d="M92 57Q92 45 105 45h252q13 0 13 12v190H92z" fill="#102d4c" />
            <path d="M105 59h244v174H105z" fill="url(#laptop-screen)" />
            <rect x="122" y="77" width="210" height="22" rx="5" fill="#d9e8f8" />
            <circle cx="137" cy="88" r="4" fill="#6ba1e2" />
            <path d="M150 88h82" stroke="#6b86a3" stroke-width="5" stroke-linecap="round" />
            <g fill="#4688d3">
              <rect x="126" y="117" width="16" height="16" rx="3" />
              <rect x="126" y="150" width="16" height="16" rx="3" />
              <rect x="126" y="183" width="16" height="16" rx="3" />
            </g>
            <g fill="none" stroke="#fff" stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5">
              <path d="m130 125 4 4 7-8" />
              <path d="m130 158 4 4 7-8" />
              <path d="m130 191 4 4 7-8" />
            </g>
            <g stroke="#9bb5d1" stroke-linecap="round" stroke-width="6">
              <path d="M155 125h137" />
              <path d="M155 158h112" />
              <path d="M155 191h128" />
            </g>
            <path d="M72 250h298l38 35q4 5-6 7H45q-9-2-5-7z" fill="url(#laptop-base)" />
            <path d="M215 256h58l12 15h-82z" fill="#a7c6ed" opacity=".75" />
            <path d="m222 44 31-20 31 20-31 16z" fill="#1b5e9b" />
            <path d="M233 50v17q20 13 40 0V50" fill="#4688d3" />
            <path d="M284 44v18" stroke="#153c65" stroke-width="3" stroke-linecap="round" />
            <circle cx="284" cy="65" r="4" fill="#153c65" />
          </svg>
          <div class="art-badge"><span>✓</span><div><strong>Work in sync</strong><small>One shared workspace</small></div></div>
        </div>
      </section>

      <section class="features" id="features" aria-labelledby="features-title">
        <header>
          <p>Built for academic accountability</p>
          <h2 id="features-title">The essentials that keep work visible</h2>
        </header>
        <div class="feature-grid">
          <article>
            <span class="feature-index">01</span>
            <h3>Fair workload</h3>
            <p>See open assignments and compare member workload at a glance.</p>
          </article>
          <article>
            <span class="feature-index">02</span>
            <h3>Transparent contribution</h3>
            <p>Track completed tasks, submissions, and recorded project activity.</p>
          </article>
          <article>
            <span class="feature-index">03</span>
            <h3>Adviser monitoring</h3>
            <p>Review project progress, documents, deadlines, and student feedback.</p>
          </article>
        </div>
      </section>

      <footer class="landing-footer" id="contact">
        <svg class="footer-wave" viewBox="0 0 1440 140" preserveAspectRatio="none" aria-hidden="true">
          <path d="M0 70C245 12 390 20 605 62s364 65 535 29 202-82 300-67v116H0z" />
        </svg>
        <div class="footer-content">
          <div class="university-mark">USTP</div>
          <div>
            <strong>University of Science and Technology of Southern Philippines</strong>
            <span>Villanueva Campus · Student Project Management System</span>
          </div>
          <a routerLink="/login">Enter workspace <span aria-hidden="true">→</span></a>
        </div>
      </footer>
    </main>
  `,
  styles: [`
    :host { display:block; min-height:100vh; background:var(--bg); color:var(--text); }
    @keyframes welcome-rise { from { opacity:0; transform:translateY(16px); } to { opacity:1; transform:translateY(0); } }
    @keyframes welcome-float { 0%,100% { transform:translateY(0); } 50% { transform:translateY(-7px); } }
    @keyframes welcome-drift { 0%,100% { transform:translate(0,0); } 50% { transform:translate(0,-8px); } }
    .welcome-page { min-height:100vh; overflow:hidden; background:
      radial-gradient(70% 55% at 82% 12%, var(--accent-soft), transparent 58%), var(--bg); }
    .site-header { display:grid; grid-template-columns:1fr auto 1fr; align-items:center; gap:1.4rem; max-width:1180px; height:70px; margin:auto; padding:0 1.25rem; border-bottom:1px solid var(--border); animation:welcome-rise .5s ease both; }
    .brand { display:inline-flex; align-items:center; justify-self:start; gap:.48rem; color:var(--text); }
    .brand img { width:27px; height:27px; object-fit:contain; }
    .brand strong { font-size:.8rem; letter-spacing:.04em; }
    .site-nav { display:flex; align-items:center; gap:clamp(.8rem,2.4vw,1.8rem); }
    .site-nav a { color:var(--ink-soft); font-size:.68rem; font-weight:650; transition:color .16s ease; }
    .site-nav a:hover,.site-nav a:focus-visible { color:var(--accent); }
    .nav-actions { display:flex; align-items:center; justify-self:end; gap:.55rem; }
    .theme-button { width:32px; height:32px; border:1px solid var(--border); border-radius:4px; background:var(--surface); color:var(--text); cursor:pointer; }
    .sign-in,.primary { display:inline-flex; align-items:center; justify-content:center; gap:.5rem; min-height:34px; padding:0 .9rem; border-radius:4px; background:var(--btn); color:#fff; font-size:.7rem; font-weight:700; }
    .sign-in:hover,.primary:hover { background:var(--btn-hover); }
    .hero { display:grid; grid-template-columns:minmax(0,1fr) minmax(280px,.88fr); align-items:center; gap:clamp(1.5rem,5vw,4.5rem); max-width:1180px; min-height:min(600px,calc(100svh - 95px)); margin:auto; padding:3.5rem 1.25rem 4.2rem; }
    .hero-copy { position:relative; z-index:1; animation:welcome-rise .68s .08s cubic-bezier(.22,.8,.28,1) both; }
    .kicker { display:flex; align-items:center; gap:.55rem; margin:0 0 1rem; color:var(--accent); font:700 .57rem var(--font-mono); letter-spacing:.15em; text-transform:uppercase; }
    .kicker span { width:7px; height:7px; border-radius:50%; background:var(--accent-2); box-shadow:0 0 0 4px var(--accent-soft); }
    h1 { margin:0; color:var(--text); font-family:var(--font-body); font-size:clamp(2.4rem,5.3vw,4.3rem); font-weight:800; line-height:.99; letter-spacing:-.055em; }
    h1 em { color:var(--accent); font-style:normal; }
    .hero-promise { margin:1.05rem 0 0; color:var(--ink-soft); font-size:.92rem; font-weight:750; }
    .intro { max-width:450px; margin:.6rem 0 0; color:var(--muted); font-size:.8rem; line-height:1.65; }
    .hero-actions { display:flex; align-items:center; gap:.65rem; margin-top:1.25rem; }
    .primary { min-height:38px; padding:0 1rem; }
    .secondary { display:inline-flex; align-items:center; min-height:36px; padding:0 .95rem; border:1px solid var(--accent); border-radius:4px; color:var(--accent); font-size:.7rem; font-weight:700; transition:background .16s ease,color .16s ease; }
    .secondary:hover { background:var(--accent); color:#fff; }
    .hero-art { position:relative; display:grid; min-height:340px; place-items:center; isolation:isolate; }
    .art-orbit { position:absolute; z-index:-1; border-radius:50%; background:var(--accent-soft); }
    .orbit-large { width:min(88%,390px); aspect-ratio:1; right:3%; top:8%; }
    .orbit-small { width:72px; aspect-ratio:1; left:5%; bottom:13%; background:color-mix(in srgb,var(--accent-2) 28%,var(--surface)); }
    .laptop-art { position:relative; z-index:1; width:min(100%,480px); filter:drop-shadow(0 22px 18px rgba(16,45,76,.14)); animation:welcome-drift 5s ease-in-out infinite; }
    .art-paper { position:absolute; z-index:0; top:8%; right:13%; display:grid; grid-template-columns:12px 1fr; align-content:center; gap:9px; width:116px; height:137px; padding:18px 15px; border:1px solid color-mix(in srgb,var(--accent) 18%,var(--border)); border-radius:8px; background:var(--surface); box-shadow:var(--shadow); transform:rotate(8deg); }
    .paper-cap { grid-column:1/-1; width:50px; height:7px; margin-bottom:5px; border-radius:8px; background:var(--accent-2); }
    .paper-line { height:4px; align-self:center; border-radius:8px; background:var(--border); }
    .paper-line.line-long { width:64px; }
    .paper-line.line-last { width:50px; }
    .paper-check { display:grid; width:12px; height:12px; place-items:center; border-radius:3px; background:var(--accent); color:#fff; font-size:9px; line-height:1; }
    .art-badge { position:absolute; z-index:2; right:0; bottom:11%; display:flex; align-items:center; gap:.6rem; padding:.65rem .8rem; border:1px solid var(--border); border-radius:8px; background:var(--surface); box-shadow:var(--shadow-lift); animation:welcome-rise .55s .35s both; }
    .art-badge > span { display:grid; width:26px; height:26px; place-items:center; border-radius:50%; background:var(--accent-soft); color:var(--accent); font-size:.8rem; font-weight:800; }
    .art-badge div { display:grid; gap:.12rem; }
    .art-badge strong { color:var(--ink-soft); font-size:.67rem; }
    .art-badge small { color:var(--muted); font-size:.58rem; }
    .features { max-width:1180px; margin:auto; padding:2.1rem 1.25rem 3.2rem; border-top:1px solid var(--border); }
    .features header { display:flex; align-items:end; justify-content:space-between; gap:2rem; margin-bottom:1.2rem; }
    .features header p { margin:0; color:var(--accent); font:600 .55rem var(--font-mono); letter-spacing:.13em; text-transform:uppercase; }
    .features h2 { max-width:520px; margin:0; font-family:var(--font-display); font-size:clamp(1.5rem,2.7vw,2.2rem); line-height:1.05; }
    .feature-grid { display:grid; grid-template-columns:repeat(3,1fr); border-top:1px solid var(--border); border-bottom:1px solid var(--border); }
    .feature-grid article { min-height:155px; padding:1rem 1.1rem 1rem 0; border-right:1px solid var(--border); transition:background .18s ease,transform .18s ease; }
    .feature-grid article:not(:first-child) { padding-left:1.1rem; }
    .feature-grid article:last-child { border-right:0; }
    .feature-grid article:hover { background:var(--surface-2); transform:translateY(-3px); }
    .feature-index { color:var(--accent); font:600 .57rem var(--font-mono); letter-spacing:.1em; }
    .feature-grid h3 { margin:1.55rem 0 .4rem; font-size:.92rem; }
    .feature-grid p { margin:0; color:var(--muted); font-size:.72rem; line-height:1.55; }
    .landing-footer { position:relative; min-height:132px; padding:36px max(calc((100vw - 1180px)/2 + 1.25rem), 1.25rem) 1.25rem; background:var(--rail-deep); color:var(--rail-ink); }
    .footer-wave { position:absolute; right:0; bottom:100%; left:0; display:block; width:100%; height:58px; fill:var(--rail-deep); }
    .footer-content { display:flex; align-items:center; gap:.8rem; max-width:1180px; margin:auto; }
    .university-mark { display:grid; flex:0 0 38px; width:38px; height:38px; place-items:center; border:1px solid rgba(255,255,255,.48); border-radius:50%; color:#fff; font:700 .56rem var(--font-mono); }
    .footer-content > div:nth-child(2) { display:grid; gap:.25rem; }
    .footer-content strong { font-size:.65rem; font-weight:650; }
    .footer-content span { color:var(--rail-muted); font-size:.58rem; }
    .footer-content > a { display:inline-flex; align-items:center; gap:.4rem; margin-left:auto; color:var(--rail-ink); font-size:.65rem; font-weight:700; }
    .footer-content > a:hover { color:var(--accent-2); }
    a:focus-visible,button:focus-visible { outline:2px solid var(--accent-2); outline-offset:3px; }
    @media (prefers-reduced-motion: reduce) {
      .site-header,.hero-copy,.laptop-art,.art-badge { animation:none !important; }
      .feature-grid article,.primary,.secondary { transition:none !important; }
    }
    @media(max-width:800px) {
      .site-header { grid-template-columns:1fr auto; }
      .site-nav { grid-column:1/-1; grid-row:2; justify-content:center; padding-bottom:.6rem; }
      .site-header { height:auto; min-height:66px; padding-top:.55rem; }
      .hero { grid-template-columns:1fr; gap:.3rem; min-height:0; padding-top:3rem; padding-bottom:3.2rem; }
      .hero-copy { max-width:620px; }
      .hero-art { width:min(100%,550px); min-height:300px; margin:auto; }
      .features { padding-top:1.6rem; }
    }
    @media(max-width:560px) {
      .site-header { grid-template-columns:1fr auto; gap:.6rem; padding:0 1rem; }
      .site-nav { grid-row:2; grid-column:1/-1; justify-content:space-between; gap:.5rem; width:100%; padding:.1rem 0 .65rem; }
      .site-nav a { font-size:.62rem; }
      .theme-button { width:30px; height:30px; }
      .hero { padding:2.5rem 1rem 2.3rem; }
      h1 { font-size:clamp(2.15rem,10vw,3rem); }
      .hero-promise { font-size:.82rem; }
      .hero-actions { flex-wrap:wrap; }
      .hero-art { min-height:240px; }
      .art-badge { right:0; bottom:4%; }
      .art-paper { right:7%; transform:scale(.82) rotate(8deg); transform-origin:top right; }
      .features { padding:1.6rem 1rem 2.5rem; }
      .features header { align-items:flex-start; flex-direction:column; gap:.5rem; }
      .feature-grid { grid-template-columns:1fr; }
      .feature-grid article,.feature-grid article:not(:first-child) { min-height:auto; padding:1rem 0; border-right:0; border-bottom:1px solid var(--border); }
      .feature-grid article:last-child { border-bottom:0; }
      .feature-grid h3 { margin:1rem 0 .35rem; }
      .footer-content { align-items:flex-start; gap:.6rem; }
      .university-mark { flex-basis:32px; width:32px; height:32px; font-size:.48rem; }
      .footer-content strong { max-width:235px; line-height:1.4; }
      .footer-content span { line-height:1.4; }
      .footer-content > a { align-self:center; font-size:.58rem; white-space:nowrap; }
    }
  `]
})
export class WelcomeComponent {
  readonly theme = inject(ThemeService);
}
