import { Component, computed, signal } from '@angular/core';
import { COMPANIES } from './companies.data';

@Component({
  selector: 'app-root',
  standalone: true,
  template: `
    <header class="hero">
      <h1>Job Finder</h1>
      <p>ஊர் பெயரை போடுங்க — அங்க இருக்கும் companies & openings பாருங்க</p>
      <input
        type="text"
        placeholder="Chennai, Madurai, Coimbatore, Bengaluru..."
        [value]="city()"
        (input)="city.set($any($event.target).value)"
      />
      <div class="chips">
        @for (c of cities; track c) {
          <button (click)="city.set(c)">{{ c }}</button>
        }
      </div>
      <div class="tabs">
        @for (d of depts; track d) {
          <button [class.active]="dept() === d" (click)="dept.set(d)">{{ d }}</button>
        }
      </div>
    </header>

    <main>
      @if (!city().trim()) {
        <p class="msg">மேலே ஒரு ஊர் பெயர் type பண்ணுங்க.</p>
      } @else if (results().length === 0) {
        <p class="msg">"{{ city() }}" க்கு listings இல்லை. வேற ஊர் try பண்ணுங்க.</p>
      } @else {
        <p class="msg">{{ results().length }} companies — {{ city() }}</p>
        <section class="grid">
          @for (co of results(); track co.name + co.city) {
            <article class="card">
              <span class="badge" [class.bpo]="co.dept === 'BPO'">{{ co.dept }}</span>
              <h3>{{ co.name }}</h3>
              <small>{{ co.city }}</small>
              <ul>
                @for (o of co.openings; track o) {
                  <li>{{ o }}</li>
                }
              </ul>
              <a [href]="careersLink(co)" target="_blank" rel="noopener">Apply / Careers ↗</a>
            </article>
          }
        </section>
      }
    </main>
  `,
  styles: [`
    :host { display:block; font-family: system-ui, sans-serif; background:#f4f6fb; min-height:100vh; color:#1b1f2a; }
    .hero { background:linear-gradient(135deg,#4f46e5,#7c3aed); color:#fff; padding:48px 20px; text-align:center; }
    .hero h1 { margin:0 0 8px; font-size:2.2rem; }
    .hero p { margin:0 0 20px; opacity:.9; }
    input { width:min(520px,90%); padding:14px 18px; border-radius:999px; border:none; font-size:1rem; outline:none; }
    .chips, .tabs { margin-top:14px; display:flex; gap:8px; justify-content:center; flex-wrap:wrap; }
    button { cursor:pointer; border:1px solid rgba(255,255,255,.5); background:transparent; color:#fff; padding:6px 14px; border-radius:999px; }
    button.active { background:#fff; color:#4f46e5; }
    main { max-width:1000px; margin:0 auto; padding:24px 16px; }
    .msg { color:#555; text-align:center; }
    .grid { display:grid; grid-template-columns:repeat(auto-fill,minmax(260px,1fr)); gap:16px; }
    .card { background:#fff; border-radius:14px; padding:18px; box-shadow:0 2px 10px rgba(0,0,0,.06); }
    .card h3 { margin:8px 0 2px; }
    .card small { color:#777; }
    .card ul { padding-left:18px; margin:12px 0; }
    .card a { color:#4f46e5; font-weight:600; text-decoration:none; }
    .badge { font-size:.7rem; background:#e0e7ff; color:#4338ca; padding:3px 10px; border-radius:999px; }
    .badge.bpo { background:#fce7f3; color:#be185d; }
  `],
})
export class AppComponent {
  cities = ['Chennai', 'Coimbatore', 'Madurai', 'Bengaluru'];
  depts: ('All' | 'IT' | 'BPO')[] = ['All', 'IT', 'BPO'];

  city = signal('');
  dept = signal<'All' | 'IT' | 'BPO'>('All');

  results = computed(() => {
    const q = this.city().trim().toLowerCase();
    if (!q) return [];
    return COMPANIES.filter(
      (c) => c.city.toLowerCase().includes(q) && (this.dept() === 'All' || c.dept === this.dept())
    );
  });

  careersLink(c: { name: string; city: string }) {
    return 'https://www.google.com/search?q=' + encodeURIComponent(`${c.name} careers ${c.city}`);
  }
}
