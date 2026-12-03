import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-kolam-ornament',
  standalone: true,
  template: `
    <svg
      class="kolam-svg"
      [class.kolam-svg--animated]="animated"
      [style.width.px]="size"
      [style.height.px]="size"
      viewBox="-6 -6 212 212"
      aria-hidden="true"
    >
      <g fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
        <g transform="rotate(0 100 100)">
          <path class="kolam-stroke" d="M100 100C70 78 76 52 100 44C124 52 130 78 100 100M100 44C80 30 86 6 100 2C114 6 120 30 100 44M114 58C150 30 170 50 142 86" />
        </g>
        <g transform="rotate(90 100 100)">
          <path class="kolam-stroke" d="M100 100C70 78 76 52 100 44C124 52 130 78 100 100M100 44C80 30 86 6 100 2C114 6 120 30 100 44M114 58C150 30 170 50 142 86" />
        </g>
        <g transform="rotate(180 100 100)">
          <path class="kolam-stroke" d="M100 100C70 78 76 52 100 44C124 52 130 78 100 100M100 44C80 30 86 6 100 2C114 6 120 30 100 44M114 58C150 30 170 50 142 86" />
        </g>
        <g transform="rotate(270 100 100)">
          <path class="kolam-stroke" d="M100 100C70 78 76 52 100 44C124 52 130 78 100 100M100 44C80 30 86 6 100 2C114 6 120 30 100 44M114 58C150 30 170 50 142 86" />
        </g>
        <path d="M100 16L184 100L100 184L16 100Z" stroke-dasharray="2 7" opacity="0.7" />
      </g>
      @for (pt of dots; track $index) {
        <circle [attr.cx]="pt[0]" [attr.cy]="pt[1]" r="2.5" fill="currentColor" opacity="0.85" />
      }
    </svg>
  `,
  styles: [`
    :host {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      color: inherit;
    }
    .kolam-svg {
      display: block;
      max-width: 100%;
      height: auto;
    }
    .kolam-svg--animated .kolam-stroke {
      stroke-dasharray: 520;
      stroke-dashoffset: 520;
      animation: kolamDraw 3.6s ease-out forwards;
    }
    @media (prefers-reduced-motion: reduce) {
      .kolam-svg--animated .kolam-stroke {
        stroke-dasharray: none;
        stroke-dashoffset: 0;
        animation: none;
      }
    }
  `],
})
export class KolamOrnamentComponent {
  @Input() size = 140;
  @Input() animated = false;

  readonly dots: ReadonlyArray<[number, number]> = [
    [16, 100], [44, 72], [44, 100], [44, 128],
    [72, 44], [72, 72], [72, 100], [72, 128], [72, 156],
    [100, 16], [100, 44], [100, 72], [100, 100], [100, 128], [100, 156], [100, 184],
    [128, 44], [128, 72], [128, 100], [128, 128], [128, 156],
    [156, 72], [156, 100], [156, 128], [184, 100],
  ];
}
