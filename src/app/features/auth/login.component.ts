import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { AuthService, isAllowedEmail } from '../../core/services/auth.service';
import { ThemeService } from '../../core/services/theme.service';
import { ProgramCatalogService } from '../../core/services/program-catalog.service';
import { UserRole } from '../../core/models/models';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  template: `
    <div class="login-page">
      <button class="theme-toggle" type="button" (click)="theme.toggle()" [attr.aria-label]="theme.isDark() ? 'Use light mode' : 'Use dark mode'">
        {{ theme.isDark() ? '☀' : '☾' }}
      </button>

      <div class="login-card">
        <a class="brand" routerLink="/welcome" aria-label="Return to the SPMS welcome page">
          <img class="logo" src="/spms-emblem.png" alt="SPMS emblem" />
          <div class="brand-text">
            <span class="eyebrow">SPMS · Project register</span>
            <h1>{{ isRegistering() ? 'Student Project Management' : 'Welcome Back!' }}</h1>
            @if (!isRegistering()) {
              <p class="login-subtitle">Sign in to access your SPMS account.</p>
            }
          </div>
        </a>

        <form (ngSubmit)="onSubmit()" class="form" [class.role-selected]="!!registrationRole()">
          @if (isRegistering()) {
            @if (!registrationRole()) {
              <div class="role-chooser">
                <p class="role-question">Are you registering as an instructor or a student?</p>
                <div class="role-options">
                  <button type="button" class="role-card" (click)="chooseRegistrationRole('adviser')">
                    <span class="role-card-head"><strong>Instructor</strong><b aria-hidden="true">›</b></span>
                    <span class="role-icon adviser-icon" aria-hidden="true">
                      <svg viewBox="0 0 48 48" role="img">
                        <rect x="7" y="11" width="34" height="24" rx="2"></rect>
                        <path d="M24 35v5M17 40h14"></path>
                        <path d="M18 29l6-6 6 6"></path>
                      </svg>
                    </span>
                  </button>
                  <button type="button" class="role-card" (click)="chooseRegistrationRole('student')">
                    <span class="role-card-head"><strong>Student</strong><b aria-hidden="true">›</b></span>
                    <span class="role-icon student-icon" aria-hidden="true">
                      <svg viewBox="0 0 48 48" role="img">
                        <path d="M4 18l20-9 20 9-20 9z"></path>
                        <path d="M12 22v9c6 5 18 5 24 0v-9"></path>
                        <path d="M44 18v12"></path>
                      </svg>
                    </span>
                  </button>
                </div>
                <button type="button" class="role-back" (click)="toggleMode()">← Back to sign in</button>
              </div>
            } @else {
            @if (registrationRole() === 'student') {
             <div class="student-form">
               <div class="account-title">
                 <h2>Create Account</h2>
                 <p>Register to access SPMS.</p>
               </div>
               <div class="field-row">
                 <label>
                   <span>First Name</span>
                   <div class="input-wrap">
                     <input [(ngModel)]="firstName" name="firstName" placeholder="First name" autocomplete="given-name" required />
                   </div>
                 </label>
                 <label>
                   <span>Last Name</span>
                   <div class="input-wrap">
                     <input [(ngModel)]="lastName" name="lastName" placeholder="Last name" autocomplete="family-name" required />
                   </div>
                 </label>
               </div>
               <label>
                 <span>Student ID</span>
                 <div class="input-wrap">
                   <input [(ngModel)]="studentId" name="studentId" placeholder="Enter student ID" autocomplete="off" required />
                 </div>
               </label>
               <div class="field-row">
                 <label>
                   <span>Program</span>
                   <div class="input-wrap">
                     <select [(ngModel)]="program" name="program" autocomplete="organization">
                       <option value="">Select program</option>
                       @for (p of programCatalog.programs(); track p) {
                         <option [value]="p">{{ p }}</option>
                       }
                     </select>
                   </div>
                 </label>
                 <label>
                   <span>Year Level</span>
                   <div class="input-wrap">
                     <select [(ngModel)]="yearLevel" name="yearLevel">
                       <option value="">Select year</option>
                       <option value="1st Year">1st Year</option>
                       <option value="2nd Year">2nd Year</option>
                       <option value="3rd Year">3rd Year</option>
                       <option value="4th Year">4th Year</option>
                       <option value="5th Year">5th Year</option>
                     </select>
                   </div>
                 </label>
               </div>
             </div>
            } @else {
             <div class="account-title">
               <h2>Create Adviser Account</h2>
               <p>Register as an adviser or instructor.</p>
             </div>
             <div class="student-form">
               <div class="field-row">
                 <label>
                   <span>First Name</span>
                   <div class="input-wrap">
                     <input [(ngModel)]="firstName" name="adviserFirstName" placeholder="First name" autocomplete="given-name" required />
                   </div>
                 </label>
                 <label>
                   <span>Last Name</span>
                   <div class="input-wrap">
                     <input [(ngModel)]="lastName" name="adviserLastName" placeholder="Last name" autocomplete="family-name" required />
                   </div>
                 </label>
               </div>
               <label>
                 <span>Employee ID</span>
                 <div class="input-wrap">
                   <input [(ngModel)]="employeeId" name="employeeId" placeholder="Enter employee ID" autocomplete="off" required />
                 </div>
               </label>
               <label>
                 <span>College / Department</span>
                 <div class="input-wrap">
                   <select [(ngModel)]="department" name="department">
                     <option value="">Select department</option>
                     @for (p of departments; track p) {
                       <option [value]="p">{{ p }}</option>
                     }
                   </select>
                 </div>
               </label>
               <label>
                 <span>Specialization <small>(Optional)</small></span>
                 <div class="input-wrap">
                   <input [(ngModel)]="specialization" name="specialization" placeholder="Enter your specialization" />
                 </div>
               </label>
             </div>
            }
          }
          }
          @if (!isRegistering() || registrationRole()) {
          <label>
            <span>Email address</span>
            <div class="input-wrap">
              <span class="field-icon">✉</span>
              <input type="email" [(ngModel)]="email" name="email"
                placeholder="name@gmail.com"
                autocomplete="username" required />
            </div>
            <small class="email-hint">Use your &#64;gmail.com email address.</small>
          </label>
          @if (isRegistering()) {
          <label>
            <span>Confirm Password</span>
            <div class="input-wrap">
              <span class="field-icon">◇</span>
              <input [type]="showPassword() ? 'text' : 'password'" [(ngModel)]="confirmPassword" name="confirmPassword" placeholder="Confirm password" autocomplete="new-password" required />
            </div>
          </label>
          }
          <label>
            <span>Password</span>
            <div class="input-wrap">
              <span class="field-icon">◇</span>
              <input [type]="showPassword() ? 'text' : 'password'" [(ngModel)]="password" name="password" placeholder="Enter your password" autocomplete="current-password" required />
              <button class="password-toggle" type="button" (click)="showPassword.set(!showPassword())" [attr.aria-label]="showPassword() ? 'Hide password' : 'Show password'">
                {{ showPassword() ? 'Hide' : 'Show' }}
              </button>
            </div>
          </label>

          @if (error()) {
            <div class="error">{{ error() }}</div>
          }
          @if (registrationNotice()) {
            <div class="success" role="status">{{ registrationNotice() }}</div>
          }

          <button type="submit" class="btn-primary" [disabled]="loading()">
            <span>{{ loading() ? 'Please wait…' : isRegistering() ? 'Create account' : 'Sign In' }}</span>
            @if (!loading()) { <span class="arrow">→</span> }
          </button>
          }
        </form>

        <div class="demo-hint auth-switch">
          <span>{{ isRegistering() ? 'Already have an account?' : "Don't have an account?" }}</span>
          <button type="button" (click)="toggleMode()">{{ isRegistering() ? 'Sign in' : 'Create account' }}</button>
          @if (!isRegistering()) {
            <button type="button" class="reset-button" (click)="resetPassword()">FORGOT PASSWORD?</button>
          }
        </div>

      </div>

      <div class="side-art">
        <div class="side-copy">
          <span class="side-kicker">SPMS · Project register</span>
          <h2>Good work,<br /><em>well documented.</em></h2>
        </div>
      </div>
    </div>
  `,
  styles: [`
    @keyframes login-rise { from { opacity:0; transform:translateY(16px); } to { opacity:1; transform:translateY(0); } }
    @keyframes role-form-reveal {
      0% { opacity:.35; transform:translateY(28px); }
      72% { opacity:1; transform:translateY(-2px); }
      100% { opacity:1; transform:translateY(0); }
    }
    @keyframes login-side { from { opacity:0; transform:translateX(28px); } to { opacity:1; transform:translateX(0); } }
    @keyframes login-ring { 0%,100% { transform:translate(0,0); } 50% { transform:translate(-8px,-12px); } }
    @keyframes role-float { 0%,100% { transform:translateY(0) rotate(0deg); } 50% { transform:translateY(-6px) rotate(2deg); } }
    .login-page {
      position: relative;
      display: grid;
      grid-template-columns: minmax(0, 1fr) minmax(0, 1.02fr);
      grid-template-rows: minmax(0, 1fr);
      height: 100vh;
      min-height: 100vh;
      overflow: hidden;
      background:
        radial-gradient(ellipse at 12% 18%, var(--accent-soft), transparent 34%),
        radial-gradient(ellipse at 78% 88%, rgba(70, 136, 211, .08), transparent 30%),
        var(--surface);
    }

    /* ------------------------------------------------------------ toggle */
    .theme-toggle {
      position: absolute;
      top: 1.35rem;
      right: 1.35rem;
      z-index: 20;
      width: 36px;
      height: 36px;
      display: grid;
      place-items: center;
      border: 1px solid var(--rail-muted);
      border-radius: 2px;
      background: var(--rail);
      color: var(--rail-ink);
      font-size: 1rem;
      cursor: pointer;
      transition:transform .16s ease, border-color .16s ease, background .16s ease;
    }

    .theme-toggle:hover {
      border-color: var(--rail-ink);
      background: var(--rail-deep);
      transform:translateY(-1px);
    }

    /* -------------------------------------------------------------- form */
    .login-card {
      display: flex;
      flex-direction: column;
      justify-content: safe center;
      width: calc(100% - 2rem);
      max-width: 500px;
      height: 100vh;
      margin: 0 auto;
      padding: 2.75rem clamp(1.5rem, 4vw, 3rem);
      overflow-y: auto;
      overscroll-behavior: contain;
      border: 1px solid var(--line-strong);
      border-radius: 22px;
      background: var(--surface);
      box-shadow: var(--shadow-lift);
      min-width: 0;
      animation:login-rise .62s cubic-bezier(.22,.8,.28,1) both;
    }

    .brand {
      display: flex;
      align-items: flex-start;
      gap: .95rem;
      margin-bottom: 2rem;
      padding-bottom: 1.4rem;
      border-bottom: 1px solid var(--border);
    }

    .logo {
      flex: 0 0 46px;
      width: 46px;
      height: 46px;
      object-fit: contain;
    }

    .brand-text { min-width: 0; }

    .eyebrow {
      display: block;
      font-family: var(--font-mono);
      font-size: .56rem;
      font-weight: 500;
      letter-spacing: .2em;
      text-transform: uppercase;
      color: var(--accent);
      margin-bottom: .45rem;
    }

    h1 {
      margin: 0 0 .45rem;
      font-family: var(--font-display);
      font-size: clamp(1.65rem, 2.6vw, 2.1rem);
      font-weight: 400;
      line-height: 1.03;
      letter-spacing: -.04em;
      color: var(--text);
    }

    .brand p {
      font-size: .82rem;
      color: var(--muted);
    }
    .brand .login-subtitle { margin:0; line-height:1.45; }

    .form {
      display: flex;
      flex-direction: column;
      gap: .95rem;
      max-width: 460px;
    }
    .form.role-selected { animation:role-form-reveal .62s cubic-bezier(.22,.8,.28,1) both; }

    .role-question,
    .role-back,
    .student-form,
    .account-title,
    .form > label,
    .btn-primary {
      animation:login-rise .42s cubic-bezier(.22,.8,.28,1) both;
    }

    .role-chooser { display:grid; gap:.85rem; width:100%; }
    .student-form { display:grid; gap:.95rem; width:100%; }
    .account-title { display:grid; gap:.25rem; margin-bottom:.15rem; }
    .account-title h2 { margin:0; font-size:1.35rem; }
    .account-title p { margin:0; color:var(--muted); font-size:.82rem; }
    .field-row { display:grid; grid-template-columns:repeat(2,minmax(0,1fr)); gap:.75rem; }
    .role-question { margin:0 0 .15rem; color:var(--text); font-size:1.05rem; line-height:1.45; }
    .role-options { display:grid; grid-template-columns:repeat(2,minmax(0,1fr)); gap:.75rem; }
    .role-card {
      min-width:0;
      min-height:230px;
      display:flex;
      flex-direction:column;
      align-items:flex-start;
      gap:.55rem;
      padding:1rem;
      border:1px solid var(--border);
      border-radius:12px;
      background:var(--surface);
      color:var(--text);
      text-align:left;
      cursor:pointer;
      box-shadow:var(--shadow);
      transition:border-color .16s ease, transform .16s ease, box-shadow .16s ease;
      animation:login-rise .52s cubic-bezier(.22,.8,.28,1) both;
    }
    .role-card:nth-child(2) { animation-delay:.08s; }
    .role-card:hover { border-color:var(--accent); transform:translateY(-2px); box-shadow:var(--shadow-lift); }
    .role-card-head { width:100%; display:flex; align-items:center; justify-content:space-between; }
    .role-card-head strong { font-size:.95rem; }
    .role-card-head b { font-size:1.35rem; line-height:1; }
    .role-icon { display:grid; width:80px; height:80px; margin:auto; align-self:center; place-items:center; border-radius:50%; background:var(--accent-soft); color:var(--accent); box-shadow:0 10px 24px rgba(16,45,76,.10); animation:role-float 3.2s ease-in-out infinite; }
    .role-icon svg { width:38px; height:38px; fill:none; stroke:currentColor; stroke-width:2.5; stroke-linecap:round; stroke-linejoin:round; }
    .student-icon { color:var(--accent); }
    .role-back { width:fit-content; border:0; background:transparent; color:var(--accent); padding:.25rem 0; font-size:.78rem; font-weight:700; cursor:pointer; }

    .inline-row {
      flex-direction: row;
      align-items: flex-start;
      gap: .75rem;
    }

    .inline-row > span {
      flex: 0 0 auto;
      width: 5rem;
      padding-top: .3rem;
    }

    .inline-row .input-wrap {
      flex: 1 1 auto;
      min-width: 0;
    }

    .input-wrap select {
      width: 100%;
      height: 46px;
      padding: 0 2.2rem 0 2.5rem;
      appearance: none;
      background-image: url('data:image/svg+xml;utf8,<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 20 20\"><path fill=\"%2352635c\" d=\"M5 7l5 5 5-5z\"/></svg>');
      background-repeat: no-repeat;
      background-position: right .7rem center;
      background-size: 1.1rem;
      border: 1px solid var(--border);
      border-radius: 3px;
      background: var(--field);
      color: var(--text);
      font-size: .86rem;
      font-family: var(--body);
      font-weight: 400;
      cursor: pointer;
    }

    .input-wrap select option {
      font-weight: 400;
    }

    .input-wrap select:focus {
      outline: none;
      border-color: var(--accent);
      box-shadow: 0 0 0 3px var(--accent-soft);
    }

    label {
      display: flex;
      flex-direction: column;
      gap: .4rem;
    }

    label > span {
      font-family: var(--font-mono);
      font-size: .56rem;
      font-weight: 500;
      letter-spacing: .18em;
      text-transform: uppercase;
      color: var(--muted);
    }

    .email-hint { color: var(--muted); font-size: .72rem; }

    .input-wrap { position: relative; }

    input {
      width: 100%;
      height: 46px;
      padding: 0 4.4rem 0 2.5rem;
      border: 1px solid var(--border);
      border-radius: 3px;
      background: var(--field);
      color: var(--text);
      font-size: .86rem;
    }

    input::placeholder { color: var(--muted); opacity: .7; }

    input:focus {
      outline: none;
      border-color: var(--accent);
      box-shadow: 0 0 0 3px var(--accent-soft);
    }

    .field-icon {
      position: absolute;
      left: .85rem;
      top: 50%;
      transform: translateY(-50%);
      color: var(--muted);
      font-size: .8rem;
      pointer-events: none;
    }

    .password-toggle {
      position: absolute;
      right: .55rem;
      top: 50%;
      transform: translateY(-50%);
      padding: .2rem .35rem;
      border: 0;
      border-radius: 2px;
      background: transparent;
      color: var(--accent);
      font-family: var(--font-mono);
      font-size: .55rem;
      font-weight: 500;
      letter-spacing: .12em;
      text-transform: uppercase;
      cursor: pointer;
    }

    .password-toggle:hover { background: var(--hover); }

    .btn-primary {
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 1rem;
      height: 46px;
      margin-top: .35rem;
      padding: 0 1.15rem;
      border: 0;
      border-radius: 3px;
      background: var(--btn);
      color: var(--rail-ink);
      font-family: var(--font-body);
      font-size: .82rem;
      font-weight: 600;
      letter-spacing: .03em;
      cursor: pointer;
      transition: background .16s ease, transform .16s ease, box-shadow .16s ease;
    }

    .btn-primary:hover:not(:disabled) {
      background: var(--btn-hover);
      transform: translateY(-1px);
      box-shadow: 0 12px 24px -18px rgba(16, 45, 76, .95);
    }

    .btn-primary:disabled { opacity: .55; cursor: not-allowed; }

    .arrow { font-size: 1rem; transition: transform .16s ease; }
    .btn-primary:hover:not(:disabled) .arrow { transform: translateX(3px); }

    .error {
      padding: .6rem .75rem;
      border: 1px solid rgba(161, 58, 44, .4);
      border-radius: 3px;
      background: var(--danger-soft);
      color: var(--danger);
      font-size: .78rem;
      line-height: 1.4;
    }

    .demo-hint {
      max-width: 460px;
      margin-top: 1.4rem;
      padding-top: 1.1rem;
      border-top: 1px solid var(--border);
      color: var(--muted);
      font-size: .78rem;
    }

    .auth-switch {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: .4rem;
    }

    .auth-switch button {
      padding: 0;
      border: 0;
      background: transparent;
      color: var(--accent);
      font-size: inherit;
      font-weight: 600;
      cursor: pointer;
    }

    .auth-switch button:hover { text-decoration: underline; text-underline-offset: 3px; }

    .auth-switch small {
      flex-basis: 100%;
      color: var(--muted);
      font-size: .72rem;
      line-height: 1.45;
    }
    .success {
      padding: .6rem .75rem;
      border: 1px solid var(--accent);
      border-radius: 3px;
      background: var(--accent-soft);
      color: var(--accent);
      font-size: .78rem;
      line-height: 1.45;
    }

    .auth-switch .reset-button {
      flex-basis: 100%;
      margin-top: .3rem;
      text-align: left;
      font-family: var(--font-mono);
      font-size: .58rem;
      font-weight: 500;
      letter-spacing: .1em;
      text-transform: uppercase;
    }

    /* -------------------------------------------------------- side panel */
    .side-art {
      position: sticky;
      top: 0;
      align-self: start;
      display: flex;
      align-items: center;
      overflow: hidden;
      height: 100vh;
      padding: clamp(2.5rem, 6vw, 6rem);
      background:
        radial-gradient(90% 70% at 80% 18%, rgba(70, 136, 211, .28), transparent 58%),
        radial-gradient(70% 65% at 8% 92%, rgba(255, 255, 255, .08), transparent 60%),
        linear-gradient(140deg, var(--rail) 0%, var(--rail-deep) 100%);
      color: var(--rail-ink);
      animation:login-side .7s .08s cubic-bezier(.22,.8,.28,1) both;
    }

    .side-art::before {
      content: '';
      position: absolute;
      top: 14%;
      right: 12%;
      width: 300px;
      height: 385px;
      border: 1px solid rgba(233, 225, 205, .14);
      border-radius: 46% 46% 18px 18px;
      background: linear-gradient(145deg, rgba(233, 225, 205, .08), rgba(233, 225, 205, .015));
      box-shadow: inset 0 1px rgba(255, 255, 255, .08), 0 24px 70px rgba(0, 0, 0, .12);
      transform: rotate(9deg);
      pointer-events: none;
      animation:login-ring 10s ease-in-out infinite;
    }

    .side-art::after {
      content: '';
      position: absolute;
      right: -140px;
      bottom: -180px;
      width: 460px;
      height: 460px;
      border-radius: 50%;
      border: 1px solid var(--rail-muted);
      box-shadow: 0 0 0 60px rgba(167,198,237,.04), 0 0 0 120px rgba(167,198,237,.02);
      pointer-events: none;
      animation:login-ring 8s ease-in-out infinite;
    }

    .side-copy {
      position: relative;
      z-index: 2;
      max-width: 520px;
      animation:login-rise .72s .18s cubic-bezier(.22,.8,.28,1) both;
    }

    .side-kicker {
      display: inline-block;
      margin-bottom: 1.3rem;
      font-family: var(--font-mono);
      font-size: .58rem;
      font-weight: 500;
      letter-spacing: .2em;
      text-transform: uppercase;
      color: var(--accent-2);
    }

    .side-copy h2 {
      margin: 0 0 1.2rem;
      font-family: var(--font-display);
      font-size: clamp(2.4rem, 4.4vw, 4.2rem);
      font-weight: 400;
      line-height: .94;
      letter-spacing: -.05em;
      color: var(--rail-ink);
    }

    .side-copy h2 em {
      font-style: italic;
      color: var(--accent-2);
    }

    .side-copy p {
      max-width: 42ch;
      color: var(--rail-muted);
      font-size: .9rem;
      line-height: 1.6;
    }

    .register-list {
      list-style: none;
      margin: 2.25rem 0 0;
      padding: 0;
      max-width: 440px;
      border-top: 1px solid var(--rail-muted);
    }

    .register-list li {
      display: grid;
      grid-template-columns: 2rem auto 1fr;
      align-items: baseline;
      gap: .75rem;
      padding: .72rem 0;
      border-bottom: 1px solid var(--rail-muted);
    }

    .register-list .num {
      font-family: var(--font-mono);
      font-size: .55rem;
      letter-spacing: .06em;
      color: var(--rail-muted);
    }

    .register-list strong {
      font-size: .82rem;
      font-weight: 600;
      letter-spacing: .01em;
      color: var(--rail-ink);
    }

    .register-list .desc {
      justify-self: end;
      text-align: right;
      font-family: var(--font-mono);
      font-size: .55rem;
      letter-spacing: .08em;
      text-transform: uppercase;
      color: var(--rail-muted);
    }

    /* --------------------------------------------------------- responsive */
    @media (prefers-reduced-motion: reduce) {
      .login-card,.side-art,.side-copy,.role-card,.role-icon,.role-question,.role-back,.student-form,.account-title,.form > label,.form.role-selected,.btn-primary,.side-art::before,.side-art::after { animation:none !important; transition:none !important; }
    }
    @media (max-width: 520px) {
      .role-options { grid-template-columns:1fr; }
      .field-row { grid-template-columns:1fr; }
      .role-card { min-height:190px; }
      .role-icon { width:80px; height:80px; }
    }
    @media (max-width: 900px) {
      .login-page { height:auto; grid-template-columns:1fr; grid-template-rows:auto; overflow:visible; }
      .side-art { display: none; }
      .login-card {
        width: 100%;
        max-width: none;
        height: auto;
        min-height: 100vh;
        overflow: visible;
        overscroll-behavior: auto;
        justify-content: center;
        padding: 2.25rem 1.25rem;
        border: 0;
        border-radius: 0;
        box-shadow: none;
        background: transparent;
      }
      .theme-toggle {
        border-color: var(--border);
        background: var(--field);
        color: var(--text);
      }
      .brand { margin-bottom: 1.6rem; }
    }
  `]
})
export class LoginComponent {
  readonly theme = inject(ThemeService);
  readonly programCatalog = inject(ProgramCatalogService);
  displayName = '';
  email = '';
  password = '';
  error = signal('');
  registrationNotice = signal('');
  loading = signal(false);
  showPassword = signal(false);
  isRegistering = signal(false);
  registrationRole = signal<'student' | 'adviser' | null>(null);

  readonly departments = [
    'Information Technology',
    'Technology Communication Management',
    'Electro Mechanical Technology'
  ];
  program = '';
  department = '';
  firstName = '';
  lastName = '';
  studentId = '';
  yearLevel = '';
  confirmPassword = '';
  employeeId = '';
  specialization = '';

  constructor(
    private auth: AuthService,
    private router: Router,
    route: ActivatedRoute
  ) {
    if (route.snapshot.queryParamMap.get('mode') === 'register') {
      this.isRegistering.set(true);
    }
    void this.auth.ready.then(() => {
      if (this.auth.isLoggedIn()) void this.router.navigate(['/dashboard']);
    });
  }

  toggleMode(): void {
    this.error.set('');
    this.registrationNotice.set('');
    this.isRegistering.update(registering => !registering);
    if (!this.isRegistering()) this.registrationRole.set(null);
  }

  chooseRegistrationRole(role: 'student' | 'adviser'): void {
    this.error.set('');
    this.registrationNotice.set('');
    this.registrationRole.set(role);
  }

  async onSubmit(): Promise<void> {
    this.error.set('');
    this.registrationNotice.set('');
    if (this.isRegistering() && this.registrationRole() === 'student'
      && (!this.firstName.trim() || !this.lastName.trim())) {
      this.error.set('Enter your first and last name.');
      return;
    }
    if (this.isRegistering() && this.registrationRole() === 'adviser'
      && (!this.firstName.trim() || !this.lastName.trim())) {
      this.error.set('Enter your first and last name.');
      return;
    }
    if (this.isRegistering() && !this.registrationRole()) {
      this.error.set('Choose whether you are registering as an instructor or student.');
      return;
    }
    if (this.isRegistering() && this.registrationRole() === 'student' && !this.program) {
      this.error.set('Choose your program.');
      return;
    }
    if (this.isRegistering() && this.registrationRole() === 'adviser' && !this.department.trim()) {
      this.error.set('Enter your department.');
      return;
    }
    if (this.isRegistering() && this.registrationRole() === 'adviser' && !this.employeeId.trim()) {
      this.error.set('Enter your employee ID.');
      return;
    }
    if (this.isRegistering() && this.registrationRole() === 'student' && !this.studentId.trim()) {
      this.error.set('Enter your student ID.');
      return;
    }
    if (this.isRegistering() && this.registrationRole() === 'student' && !this.yearLevel) {
      this.error.set('Choose your year level.');
      return;
    }
    if (!this.email.trim() || !this.password) {
      this.error.set('Enter your email and password.');
      return;
    }
    if (!isAllowedEmail(this.email)) {
      this.error.set('Use your @gmail.com email address.');
      return;
    }
    if (this.isRegistering() && this.password.length < 6) {
      this.error.set('Use a password with at least 6 characters.');
      return;
    }
    if (this.isRegistering() && this.password !== this.confirmPassword) {
      this.error.set('Passwords do not match.');
      return;
    }

    this.loading.set(true);
    try {
      if (this.isRegistering()) {
        const accountName = `${this.firstName.trim()} ${this.lastName.trim()}`.trim()
          || this.displayName;
        const registrationResult = await this.auth.register(
          accountName,
          this.email,
          this.password,
          this.registrationRole() === 'adviser' ? undefined : this.program,
          this.registrationRole() as 'student' | 'adviser',
          this.registrationRole() === 'adviser' ? this.department : undefined,
          this.registrationRole() === 'student' ? this.studentId : undefined,
          this.registrationRole() === 'student' ? this.yearLevel : undefined,
          this.registrationRole() === 'adviser' ? this.employeeId : undefined,
          undefined,
          this.registrationRole() === 'adviser' ? this.specialization : undefined
        );
        if (registrationResult === 'pending') {
          this.registrationNotice.set(
            'Your adviser application was submitted. You can sign in after an administrator approves your account.'
          );
          return;
        }
      } else {
        await this.auth.login(this.email, this.password);
      }
      await this.router.navigate(['/dashboard']);
    } catch (error) {
      this.error.set(this.firebaseErrorMessage(error));
    } finally {
      this.loading.set(false);
    }
  }

  async resetPassword(): Promise<void> {
    if (!this.email.trim()) {
      this.error.set('Enter your email first, then choose Forgot password.');
      return;
    }
    if (!isAllowedEmail(this.email)) {
      this.error.set('Use your @gmail.com email address.');
      return;
    }
    this.loading.set(true);
    try {
      await this.auth.resetPassword(this.email);
      this.error.set('Password reset email sent. Check your inbox.');
    } catch (error) {
      this.error.set(this.firebaseErrorMessage(error));
    } finally {
      this.loading.set(false);
    }
  }

  private firebaseErrorMessage(error: unknown): string {
    const code = (error as { code?: string })?.code;
    if (code === 'spms/email-domain-not-allowed') return 'Use your @gmail.com email address.';
    if (code === 'spms/account-pending') return 'Your adviser account is awaiting administrator approval.';
    if (code === 'spms/account-rejected') return 'Your adviser account request was not approved. Contact an administrator for assistance.';
    if (code === 'spms/account-disabled') return 'This account has been disabled. Contact an administrator.';
    if (code === 'spms/registration-closed') return 'Student registration is currently closed. Contact an administrator.';
    if (code === 'auth/invalid-credential' || code === 'auth/wrong-password' || code === 'auth/user-not-found') {
      return 'Email or password is incorrect.';
    }
    if (code === 'auth/email-already-in-use') return 'An account already uses this email.';
    if (code === 'auth/weak-password') return 'Use a stronger password with at least 6 characters.';
    if (code === 'auth/invalid-email') return 'Enter a valid email address.';
    if (code === 'auth/operation-not-allowed') return 'Enable Email/Password sign-in in Firebase Authentication.';
    if (code === 'permission-denied' || code === 'firestore/permission-denied') {
      return 'Firebase access was denied. Check Firestore Security Rules.';
    }
    return 'Firebase could not complete the request. Check the Firebase project setup and try again.';
  }
}
