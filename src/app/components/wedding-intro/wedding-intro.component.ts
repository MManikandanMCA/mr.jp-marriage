import { Component, EventEmitter, HostListener, OnDestroy, OnInit, Output } from '@angular/core';
import { WEDDING_CONFIG } from '../../data/wedding-config';
import { FloatingPetalsComponent } from '../cultural-decorations/floating-petals.component';
import { KolamOrnamentComponent } from '../cultural-decorations/kolam-ornament.component';

@Component({
  selector: 'app-wedding-intro',
  standalone: true,
  imports: [FloatingPetalsComponent, KolamOrnamentComponent],
  templateUrl: './wedding-intro.component.html',
  styleUrl: './wedding-intro.component.scss',
})
export class WeddingIntroComponent implements OnInit, OnDestroy {
  @Output() completed = new EventEmitter<void>();
  @Output() skipped = new EventEmitter<void>();

  readonly config = WEDDING_CONFIG;
  doorsAjar = false;
  doorsOpening = false;
  exiting = false;

  readonly particles = Array.from({ length: 14 }, (_, idx) => ({
    left: `${7 + ((idx * 19) % 86)}%`,
    top: `${18 + ((idx * 23) % 68)}%`,
    delay: `${(idx * 0.35).toFixed(2)}s`,
    size: 4 + (idx % 4) * 2,
  }));

  private ajarTimer: ReturnType<typeof setTimeout> | null = null;
  private finishTimer: ReturnType<typeof setTimeout> | null = null;

  ngOnInit(): void {
    // Part the golden temple doors slightly after initial render so the welcome glows through
    this.ajarTimer = setTimeout(() => {
      this.doorsAjar = true;
    }, 350);
  }

  ngOnDestroy(): void {
    if (this.ajarTimer) {
      clearTimeout(this.ajarTimer);
    }
    if (this.finishTimer) {
      clearTimeout(this.finishTimer);
    }
  }

  @HostListener('document:keydown.escape')
  onEscapeKey(): void {
    this.skipIntro();
  }

  openInvitation(): void {
    if (this.doorsOpening || this.exiting) {
      return;
    }
    this.doorsOpening = true;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced) {
      this.completed.emit();
      return;
    }

    this.finishTimer = setTimeout(() => {
      this.exiting = true;
      this.finishTimer = setTimeout(() => {
        this.completed.emit();
      }, 650);
    }, 1050);
  }

  skipIntro(): void {
    if (this.exiting) {
      return;
    }
    if (this.finishTimer) {
      clearTimeout(this.finishTimer);
    }
    this.exiting = true;
    this.finishTimer = setTimeout(() => {
      this.skipped.emit();
    }, 280);
  }
}
