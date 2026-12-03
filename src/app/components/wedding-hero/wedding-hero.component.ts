import { Component, HostListener, Input } from '@angular/core';
import { WEDDING_CONFIG } from '../../data/wedding-config';
import { FloatingPetalsComponent } from '../cultural-decorations/floating-petals.component';
import { KolamOrnamentComponent } from '../cultural-decorations/kolam-ornament.component';
import { KuthuvilakkuComponent } from '../cultural-decorations/kuthuvilakku.component';

@Component({
  selector: 'app-wedding-hero',
  standalone: true,
  imports: [FloatingPetalsComponent, KolamOrnamentComponent, KuthuvilakkuComponent],
  templateUrl: './wedding-hero.component.html',
  styleUrl: './wedding-hero.component.scss',
})
export class WeddingHeroComponent {
  @Input() revealed = true;

  readonly config = WEDDING_CONFIG;
  readonly thoranamLeaves = Array.from({ length: 24 }, (_, i) => ({
    x: 18 + i * 33,
    isDark: i % 2 === 1,
    flowerFill: i % 2 === 0 ? '#e8cb84' : '#d98a3c',
    delay: `${(i % 6) * 0.28}s`,
  }));

  readonly jasmineStrands = [
    { beads: 8 },
    { beads: 5 },
    { beads: 3 },
    { beads: 2 },
    { beads: 3 },
    { beads: 5 },
    { beads: 8 },
  ];

  parallaxY = 0;

  @HostListener('window:scroll')
  onWindowScroll(): void {
    if (typeof window === 'undefined') {
      return;
    }
    const offset = Math.min(window.scrollY || 0, 700);
    this.parallaxY = Math.round(offset * 0.16);
  }

  scrollToInvitation(): void {
    if (typeof document === 'undefined') {
      return;
    }
    document.getElementById('union')?.scrollIntoView({ behavior: 'smooth' });
  }
}
