import { Component, Input } from '@angular/core';

interface PetalSpec {
  left: string;
  delay: string;
  duration: string;
  drift: string;
  size: number;
  kind: 'jasmine' | 'rose' | 'gold' | 'blossom';
}

@Component({
  selector: 'app-floating-petals',
  standalone: true,
  template: `
    <div class="petal-stage" aria-hidden="true">
      @for (p of activePetals; track $index) {
        @if (p.kind === 'blossom') {
          <svg
            class="petal petal--blossom"
            viewBox="0 0 24 24"
            [style.left]="p.left"
            [style.animation-delay]="p.delay"
            [style.animation-duration]="p.duration"
            [style.--drift]="p.drift"
            [style.width.px]="p.size"
            [style.height.px]="p.size"
          >
            <path
              d="M12 2 C14 7 14 9 12 11 C10 9 10 7 12 2 Z M22 12 C17 14 15 14 13 12 C15 10 17 10 22 12 Z M12 22 C10 17 10 15 12 13 C14 15 14 17 12 22 Z M2 12 C7 10 9 10 11 12 C9 14 7 14 2 12 Z"
              fill="#fffdf7"
            />
            <circle cx="12" cy="12" r="2" fill="#e8cb84" />
          </svg>
        } @else {
          <span
            class="petal"
            [class]="'petal petal--' + p.kind"
            [style.left]="p.left"
            [style.animation-delay]="p.delay"
            [style.animation-duration]="p.duration"
            [style.--drift]="p.drift"
            [style.width.px]="p.size"
            [style.height.px]="p.size"
          ></span>
        }
      }
    </div>
  `,
  styles: [`
    .petal-stage {
      position: absolute;
      inset: 0;
      overflow: hidden;
      pointer-events: none;
      z-index: 2;
    }
    .petal {
      position: absolute;
      top: -8%;
      border-radius: 75% 15% 75% 15%;
      opacity: 0;
      animation: petalFall linear infinite;
      will-change: transform, opacity;
    }
    .petal--blossom {
      border-radius: 0;
      filter: drop-shadow(0 2px 6px rgba(255, 248, 233, 0.45));
    }
    .petal--jasmine {
      background: radial-gradient(circle at 35% 35%, #ffffff, #f8edd6);
      box-shadow: 0 0 8px rgba(255, 248, 233, 0.55);
    }
    .petal--rose {
      background: radial-gradient(circle at 35% 35%, #e59d8d, #b98272);
    }
    .petal--gold {
      background: radial-gradient(circle at 35% 35%, #f5e6bf, #c9a45c);
      border-radius: 50%;
    }
    @media (max-width: 640px) {
      .petal:nth-child(n + 8) {
        display: none;
      }
    }
    @media (prefers-reduced-motion: reduce) {
      .petal-stage {
        display: none;
      }
    }
  `],
})
export class FloatingPetalsComponent {
  @Input() variant: 'intro' | 'hero' = 'hero';

  private readonly petals: PetalSpec[] = [
    { left: '5%', delay: '0s', duration: '11s', drift: '42px', size: 18, kind: 'blossom' },
    { left: '12%', delay: '2.1s', duration: '13s', drift: '-32px', size: 8, kind: 'gold' },
    { left: '21%', delay: '3.8s', duration: '12s', drift: '48px', size: 12, kind: 'rose' },
    { left: '30%', delay: '1.1s', duration: '14s', drift: '-28px', size: 16, kind: 'blossom' },
    { left: '42%', delay: '5.2s', duration: '11.5s', drift: '36px', size: 7, kind: 'gold' },
    { left: '53%', delay: '0.6s', duration: '13.5s', drift: '-44px', size: 12, kind: 'jasmine' },
    { left: '64%', delay: '2.9s', duration: '12.5s', drift: '30px', size: 18, kind: 'blossom' },
    { left: '75%', delay: '4.7s', duration: '14.5s', drift: '-38px', size: 10, kind: 'rose' },
    { left: '85%', delay: '1.7s', duration: '12s', drift: '-26px', size: 8, kind: 'gold' },
    { left: '93%', delay: '3.4s', duration: '13s', drift: '-34px', size: 16, kind: 'blossom' },
  ];

  get activePetals(): PetalSpec[] {
    return this.variant === 'intro' ? this.petals : this.petals.slice(0, 9);
  }
}
