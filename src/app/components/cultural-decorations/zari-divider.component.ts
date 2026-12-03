import { Component } from '@angular/core';
import { RevealOnScrollDirective } from '../../directives/reveal-on-scroll.directive';

@Component({
  selector: 'app-zari-divider',
  standalone: true,
  imports: [RevealOnScrollDirective],
  template: `
    <div class="zari-strip" appRevealOnScroll aria-hidden="true">
      <span class="zari-band"></span>

      <span class="zari-medallion">
        <svg viewBox="0 0 64 32" width="64" height="32" class="lotus-glyph">
          <path d="M2 16 L18 6 L32 16 L46 6 L62 16 L46 26 L32 16 L18 26 Z" fill="#c9a45c" opacity="0.95" />
          <circle cx="32" cy="16" r="5" fill="#fff8e9" stroke="#681522" stroke-width="1.5" />
        </svg>

        <!-- Gold particle bursts triggered as divider enters viewport -->
        @for (p of sparks; track $index) {
          <span
            class="transition-spark"
            [style.--px]="p.px"
            [style.--py]="p.py"
            [style.animation-delay]="p.delay"
          ></span>
        }
      </span>

      <span class="zari-band"></span>
    </div>
  `,
  styles: [`
    .zari-strip {
      position: relative;
      display: flex;
      align-items: center;
      height: 30px;
      background:
        linear-gradient(135deg, rgba(201, 164, 92, 0.32) 25%, transparent 25%) 0 0 / 20px 20px,
        linear-gradient(225deg, rgba(201, 164, 92, 0.32) 25%, transparent 25%) 0 0 / 20px 20px,
        #530e19;
      border-top: 2px solid #c9a45c;
      border-bottom: 2px solid #244c36;
      overflow: visible;
    }
    .zari-band {
      flex: 1;
      height: 1px;
      background: linear-gradient(90deg, transparent, rgba(245, 230, 191, 0.78), transparent);
    }
    .zari-medallion {
      position: relative;
      display: inline-flex;
      padding: 2px 14px;
      background: #460b14;
      border-radius: 999px;
      border: 1.5px solid rgba(232, 203, 132, 0.8);
      box-shadow: 0 4px 16px rgba(0, 0, 0, 0.3);
    }
    .transition-spark {
      position: absolute;
      left: 50%;
      top: 50%;
      width: 6px;
      height: 6px;
      border-radius: 50%;
      background: radial-gradient(circle, #fff8e9, #e8cb84);
      opacity: 0;
      pointer-events: none;
    }
    .zari-strip.is-visible .transition-spark {
      animation: sectionParticleBurst 1.6s ease-out forwards;
    }
    @media (prefers-reduced-motion: reduce) {
      .transition-spark {
        display: none;
      }
    }
  `],
})
export class ZariDividerComponent {
  readonly sparks = [
    { px: '-58px', py: '-38px', delay: '0.05s' },
    { px: '-28px', py: '-48px', delay: '0.15s' },
    { px: '0px', py: '-54px', delay: '0.1s' },
    { px: '32px', py: '-46px', delay: '0.2s' },
    { px: '62px', py: '-36px', delay: '0.08s' },
  ];
}
