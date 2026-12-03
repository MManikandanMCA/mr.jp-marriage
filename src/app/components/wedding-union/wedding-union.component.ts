import { AfterViewInit, Component, ElementRef, HostListener, ViewChild, inject } from '@angular/core';
import { WEDDING_CONFIG } from '../../data/wedding-config';
import { RevealOnScrollDirective } from '../../directives/reveal-on-scroll.directive';
import { KolamOrnamentComponent } from '../cultural-decorations/kolam-ornament.component';

@Component({
  selector: 'app-wedding-union',
  standalone: true,
  imports: [RevealOnScrollDirective, KolamOrnamentComponent],
  templateUrl: './wedding-union.component.html',
  styleUrl: './wedding-union.component.scss',
})
export class WeddingUnionComponent implements AfterViewInit {
  @ViewChild('unionStage') unionStage?: ElementRef<HTMLElement>;

  readonly config = WEDDING_CONFIG;
  readonly union = WEDDING_CONFIG.sacredUnion;
  readonly rituals = WEDDING_CONFIG.rituals;

  /** Scroll-driven progress from 0 (hands apart) to 1 (hands joined at center) */
  joinProgress = 0;
  private isCompactViewport = false;

  ngAfterViewInit(): void {
    this.updateViewportFlag();
    this.updateJoinProgress();
  }

  @HostListener('window:resize')
  onResize(): void {
    this.updateViewportFlag();
    this.updateJoinProgress();
  }

  @HostListener('window:scroll')
  onScroll(): void {
    this.updateJoinProgress();
  }

  get leftOffsetPx(): number {
    const travel = this.isCompactViewport ? 64 : 138;
    return -Math.round((1 - this.joinProgress) * travel);
  }

  get rightOffsetPx(): number {
    const travel = this.isCompactViewport ? 64 : 138;
    return Math.round((1 - this.joinProgress) * travel);
  }

  get isJoined(): boolean {
    return this.joinProgress >= 0.88;
  }

  get fullOpacity(): number {
    if (this.joinProgress < 0.72) {
      return 0;
    }
    return Math.min(1, (this.joinProgress - 0.72) / 0.24);
  }

  get splitOpacity(): number {
    if (this.joinProgress <= 0.78) {
      return 1;
    }
    return Math.max(0, 1 - (this.joinProgress - 0.78) / 0.22);
  }

  private updateViewportFlag(): void {
    if (typeof window === 'undefined') {
      return;
    }
    this.isCompactViewport = window.innerWidth <= 640;
  }

  private updateJoinProgress(): void {
    if (typeof window === 'undefined') {
      this.joinProgress = 1;
      return;
    }

    const prefersReduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      this.joinProgress = 1;
      return;
    }

    const stageEl = this.unionStage?.nativeElement;
    if (!stageEl) {
      return;
    }

    const rect = stageEl.getBoundingClientRect();
    const vh = window.innerHeight || 800;

    // Begin bringing hands together as soon as stage enters bottom 92% of viewport;
    // finish joining cleanly when stage center reaches middle ~48% of viewport.
    const startPoint = vh * 0.94;
    const endPoint = vh * 0.44;
    const stageMid = rect.top + rect.height * 0.42;
    const raw = (startPoint - stageMid) / Math.max(120, startPoint - endPoint);
    this.joinProgress = Math.min(1, Math.max(0, raw));
  }
}
