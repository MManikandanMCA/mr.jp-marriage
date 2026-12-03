import { Component, EventEmitter, Output } from '@angular/core';
import { WEDDING_CONFIG } from '../../data/wedding-config';
import { RevealOnScrollDirective } from '../../directives/reveal-on-scroll.directive';
import { KolamOrnamentComponent } from '../cultural-decorations/kolam-ornament.component';

@Component({
  selector: 'app-wedding-footer',
  standalone: true,
  imports: [RevealOnScrollDirective, KolamOrnamentComponent],
  templateUrl: './wedding-footer.component.html',
  styleUrl: './wedding-footer.component.scss',
})
export class WeddingFooterComponent {
  @Output() shareRequested = new EventEmitter<void>();

  readonly config = WEDDING_CONFIG;

  scrollToTop(): void {
    if (typeof window === 'undefined') {
      return;
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
}
