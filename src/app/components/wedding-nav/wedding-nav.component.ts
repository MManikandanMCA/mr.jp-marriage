import { Component, EventEmitter, HostListener, Output } from '@angular/core';
import { WEDDING_CONFIG } from '../../data/wedding-config';

interface NavLinkItem {
  id: string;
  label: string;
}

@Component({
  selector: 'app-wedding-nav',
  standalone: true,
  templateUrl: './wedding-nav.component.html',
  styleUrl: './wedding-nav.component.scss',
})
export class WeddingNavComponent {
  @Output() shareRequested = new EventEmitter<void>();

  readonly couple = WEDDING_CONFIG.couple;
  readonly navItems: NavLinkItem[] = [
    { id: 'union', label: 'Sacred Union' },
    { id: 'countdown', label: 'Countdown' },
    { id: 'invitation', label: 'Invitation' },
    { id: 'events', label: 'Events' },
  ];

  scrolled = false;
  showBackToTop = false;
  mobileMenuOpen = false;
  scrollProgress = 0;

  @HostListener('window:scroll')
  onScroll(): void {
    if (typeof window === 'undefined' || typeof document === 'undefined') {
      return;
    }
    const y = window.scrollY || 0;
    const maxScroll = Math.max(
      1,
      document.documentElement.scrollHeight - window.innerHeight
    );
    this.scrollProgress = Math.min(1, Math.max(0, y / maxScroll));
    this.scrolled = y > 120;
    this.showBackToTop = y > 520;
  }

  scrollToSection(sectionId: string): void {
    this.mobileMenuOpen = false;
    if (typeof document === 'undefined') {
      return;
    }
    document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
  }

  scrollToTop(): void {
    if (typeof window === 'undefined') {
      return;
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
}
