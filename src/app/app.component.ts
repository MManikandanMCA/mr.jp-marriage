import { Component, OnDestroy, ViewChild, inject } from '@angular/core';
import { BackgroundMusicComponent } from './components/background-music/background-music.component';
import { ZariDividerComponent } from './components/cultural-decorations/zari-divider.component';
import { WeddingCountdownComponent } from './components/wedding-countdown/wedding-countdown.component';
import { WeddingEventsComponent } from './components/wedding-events/wedding-events.component';
import { WeddingFooterComponent } from './components/wedding-footer/wedding-footer.component';
import { WeddingHeroComponent } from './components/wedding-hero/wedding-hero.component';
import { WeddingIntroComponent } from './components/wedding-intro/wedding-intro.component';
import { WeddingInvitationComponent } from './components/wedding-invitation/wedding-invitation.component';
import { WeddingNavComponent } from './components/wedding-nav/wedding-nav.component';
import { WeddingUnionComponent } from './components/wedding-union/wedding-union.component';
import { ShareService } from './services/share.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    WeddingIntroComponent,
    WeddingNavComponent,
    WeddingHeroComponent,
    ZariDividerComponent,
    WeddingUnionComponent,
    WeddingCountdownComponent,
    WeddingInvitationComponent,
    WeddingEventsComponent,
    WeddingFooterComponent,
    BackgroundMusicComponent,
  ],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss',
})
export class AppComponent implements OnDestroy {
  @ViewChild(BackgroundMusicComponent) backgroundMusic?: BackgroundMusicComponent;

  private readonly shareService = inject(ShareService);

  showIntro = true;
  heroRevealed = false;
  toastMessage: string | null = null;

  private toastTimer: ReturnType<typeof setTimeout> | null = null;

  ngOnDestroy(): void {
    if (this.toastTimer) {
      clearTimeout(this.toastTimer);
    }
  }

  onIntroCompleted(startMusic: boolean): void {
    this.showIntro = false;
    this.heroRevealed = true;
    if (startMusic) {
      void this.backgroundMusic?.startFromUserGesture();
    }
  }

  async onShareInvitation(): Promise<void> {
    const outcome = await this.shareService.shareInvitation();
    if (outcome === 'shared') {
      this.showToast('Invitation shared!');
    } else if (outcome === 'copied') {
      this.showToast('Invitation link & details copied to clipboard.');
    } else if (outcome === 'unsupported') {
      this.showToast('Please copy the URL from your browser address bar to share.');
    }
  }

  private showToast(message: string): void {
    this.toastMessage = message;
    if (this.toastTimer) {
      clearTimeout(this.toastTimer);
    }
    this.toastTimer = setTimeout(() => {
      this.toastMessage = null;
    }, 3400);
  }
}
