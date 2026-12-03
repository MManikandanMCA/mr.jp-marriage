import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-kuthuvilakku',
  standalone: true,
  template: `
    <svg
      class="vilakku-svg"
      [style.width.px]="width"
      viewBox="0 0 110 184"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="brassGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#f5e6bf" />
          <stop offset="45%" stop-color="#c9a45c" />
          <stop offset="100%" stop-color="#8b6621" />
        </linearGradient>
        <radialGradient id="flameGlow" cx="50%" cy="55%" r="55%">
          <stop offset="0%" stop-color="#fff4b8" stop-opacity="0.95" />
          <stop offset="45%" stop-color="#ffae2b" stop-opacity="0.55" />
          <stop offset="100%" stop-color="#ff6b00" stop-opacity="0" />
        </radialGradient>
      </defs>

      <!-- Warm ambient glow behind flames -->
      <ellipse class="glow-aura" cx="55" cy="54" rx="46" ry="26" fill="url(#flameGlow)" />

      <!-- Traditional brass pedestal & stem -->
      <path d="M22 178h66l-9-13H31Z M45 165h20l-3.5-22q11-8 0-16l-1.5-55h-10l-1.5 55q-11 8 0 16Z" fill="url(#brassGrad)" />
      <path d="M18 72Q55 102 92 72Z" fill="#b8882e" />
      <rect x="14" y="67" width="82" height="7" rx="3.5" fill="url(#brassGrad)" />
      <path d="M51 67V38h8v29Z" fill="#997430" />
      <!-- Kalasam / Peacock crest -->
      <path d="M55 8q18 18 7 30H48q-11-12 7-30Z" fill="url(#brassGrad)" />

      <!-- Five-wick flames -->
      <g class="flame-group">
        <path class="flame" d="M20 45q11 14 0 22q-11-8 0-22Z" fill="#f26b0f" />
        <circle cx="20" cy="60" r="3.2" fill="#ffe07d" />

        <path class="flame flame--delay" d="M37 45q11 14 0 22q-11-8 0-22Z" fill="#f26b0f" />
        <circle cx="37" cy="60" r="3.2" fill="#ffe07d" />

        <path class="flame" d="M73 45q11 14 0 22q-11-8 0-22Z" fill="#f26b0f" />
        <circle cx="73" cy="60" r="3.2" fill="#ffe07d" />

        <path class="flame flame--delay" d="M90 45q11 14 0 22q-11-8 0-22Z" fill="#f26b0f" />
        <circle cx="90" cy="60" r="3.2" fill="#ffe07d" />
      </g>
    </svg>
  `,
  styles: [`
    :host {
      display: inline-block;
    }
    .vilakku-svg {
      display: block;
      height: auto;
      filter: drop-shadow(0 8px 16px rgba(70, 11, 20, 0.28));
    }
    .flame {
      transform-origin: center 64px;
      animation: flameFlicker 1.35s ease-in-out infinite alternate;
    }
    .flame--delay {
      animation-delay: 0.45s;
    }
    .glow-aura {
      animation: flameFlicker 2.2s ease-in-out infinite alternate;
    }
    @media (prefers-reduced-motion: reduce) {
      .flame, .glow-aura {
        animation: none;
      }
    }
  `],
})
export class KuthuvilakkuComponent {
  @Input() width = 88;
}
