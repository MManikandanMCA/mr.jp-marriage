import { Component, OnDestroy, OnInit } from '@angular/core';
import { WEDDING_CONFIG } from '../../data/wedding-config';

interface YtPlayer {
  playVideo(): void;
  pauseVideo(): void;
  setVolume(volume: number): void;
  destroy(): void;
}

interface YtNamespace {
  Player: new (
    elementId: string,
    options: {
      videoId: string;
      playerVars?: Record<string, string | number>;
      events?: {
        onReady?: () => void;
        onStateChange?: (event: { data: number }) => void;
        onError?: () => void;
      };
    }
  ) => YtPlayer;
}

declare global {
  interface Window {
    YT?: YtNamespace;
    onYouTubeIframeAPIReady?: () => void;
  }
}

@Component({
  selector: 'app-background-music',
  standalone: true,
  templateUrl: './background-music.component.html',
  styleUrl: './background-music.component.scss',
})
export class BackgroundMusicComponent implements OnInit, OnDestroy {
  readonly audioConfig = WEDDING_CONFIG.audio;

  isPlaying = false;
  volume = this.audioConfig.defaultVolume;
  showVolume = false;
  usingFallback = false;

  private ytPlayer: YtPlayer | null = null;
  private ytReady = false;
  private pendingPlay = false;
  private fallbackAudio: HTMLAudioElement | null = null;

  ngOnInit(): void {
    this.initFallbackAudio();
    this.loadYouTubeIframeApi();
  }

  ngOnDestroy(): void {
    if (this.ytPlayer) {
      try {
        this.ytPlayer.destroy();
      } catch {
        // Ignore teardown errors
      }
      this.ytPlayer = null;
    }

    if (this.fallbackAudio) {
      this.fallbackAudio.pause();
      this.fallbackAudio.src = '';
      this.fallbackAudio = null;
    }
  }

  /**
   * Called from a direct user gesture (e.g., clicking "Open Wedding Invitation" or Music ON).
   */
  async startFromUserGesture(): Promise<void> {
    if (this.isPlaying) {
      return;
    }
    await this.playMusic();
  }

  async toggleMusic(): Promise<void> {
    if (this.isPlaying) {
      this.pauseMusic();
      return;
    }
    await this.playMusic();
  }

  onVolumeChange(event: Event): void {
    const input = event.target as HTMLInputElement;
    const next = Number(input.value);
    this.volume = Number.isFinite(next) ? Math.min(1, Math.max(0, next)) : 0.65;

    if (this.ytPlayer && this.ytReady && !this.usingFallback) {
      this.ytPlayer.setVolume(Math.round(this.volume * 100));
    }
    if (this.fallbackAudio) {
      this.fallbackAudio.volume = this.volume;
    }
  }

  toggleVolumePanel(): void {
    this.showVolume = !this.showVolume;
  }

  private async playMusic(): Promise<void> {
    if (this.ytPlayer && this.ytReady && !this.usingFallback) {
      try {
        this.ytPlayer.setVolume(Math.round(this.volume * 100));
        this.ytPlayer.playVideo();
        this.isPlaying = true;
        return;
      } catch {
        this.usingFallback = true;
      }
    }

    if (!this.usingFallback && !this.ytReady) {
      // Queue YouTube play once API is ready, while starting local audio softly if needed
      this.pendingPlay = true;
    }

    await this.playFallback();
  }

  private pauseMusic(): void {
    this.pendingPlay = false;
    this.isPlaying = false;
    if (this.ytPlayer && this.ytReady) {
      try {
        this.ytPlayer.pauseVideo();
      } catch {
        // Ignore
      }
    }
    if (this.fallbackAudio) {
      this.fallbackAudio.pause();
    }
  }

  private initFallbackAudio(): void {
    if (typeof Audio === 'undefined') {
      return;
    }
    this.fallbackAudio = new Audio(this.audioConfig.fallbackSrc);
    this.fallbackAudio.loop = true;
    this.fallbackAudio.preload = 'none';
    this.fallbackAudio.volume = this.volume;
  }

  private async playFallback(): Promise<void> {
    if (!this.fallbackAudio) {
      return;
    }
    try {
      this.fallbackAudio.volume = this.volume;
      await this.fallbackAudio.play();
      this.isPlaying = true;
    } catch {
      this.isPlaying = false;
    }
  }

  private loadYouTubeIframeApi(): void {
    if (typeof window === 'undefined' || typeof document === 'undefined') {
      this.usingFallback = true;
      return;
    }

    if (window.YT?.Player) {
      this.createYouTubePlayer();
      return;
    }

    const prevReady = window.onYouTubeIframeAPIReady;
    window.onYouTubeIframeAPIReady = () => {
      prevReady?.();
      this.createYouTubePlayer();
    };

    if (!document.querySelector('script[src*="youtube.com/iframe_api"]')) {
      const script = document.createElement('script');
      script.src = 'https://www.youtube.com/iframe_api';
      script.async = true;
      script.onerror = () => {
        this.usingFallback = true;
      };
      document.head.appendChild(script);
    }
  }

  private createYouTubePlayer(): void {
    if (typeof window === 'undefined' || !window.YT?.Player || this.ytPlayer) {
      return;
    }
    try {
      this.ytPlayer = new window.YT.Player('yt-wedding-player', {
        videoId: this.audioConfig.youtubeVideoId,
        playerVars: {
          autoplay: 0,
          controls: 0,
          loop: 1,
          playlist: this.audioConfig.youtubeVideoId,
          playsinline: 1,
          rel: 0,
          modestbranding: 1,
          origin: window.location.origin,
        },
        events: {
          onReady: () => {
            this.ytReady = true;
            this.ytPlayer?.setVolume(Math.round(this.volume * 100));
            if (this.pendingPlay) {
              this.pendingPlay = false;
              this.fallbackAudio?.pause();
              this.ytPlayer?.playVideo();
              this.isPlaying = true;
            }
          },
          onStateChange: (ev: { data: number }) => {
            // 1 = playing, 0 = ended (loop fallback)
            if (ev.data === 0) {
              this.ytPlayer?.playVideo();
            } else if (ev.data === 1) {
              this.fallbackAudio?.pause();
              this.isPlaying = true;
            }
          },
          onError: () => {
            this.usingFallback = true;
            if (this.isPlaying) {
              void this.playFallback();
            }
          },
        },
      });
    } catch {
      this.usingFallback = true;
    }
  }
}
