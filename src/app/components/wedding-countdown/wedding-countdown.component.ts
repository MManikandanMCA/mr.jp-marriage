import { Component, OnDestroy, OnInit } from '@angular/core';
import { WEDDING_CONFIG } from '../../data/wedding-config';
import { RevealOnScrollDirective } from '../../directives/reveal-on-scroll.directive';

type CountdownStatus = 'counting' | 'live' | 'completed';

interface TimeRemaining {
  days: string;
  hours: string;
  minutes: string;
  seconds: string;
}

@Component({
  selector: 'app-wedding-countdown',
  standalone: true,
  imports: [RevealOnScrollDirective],
  templateUrl: './wedding-countdown.component.html',
  styleUrl: './wedding-countdown.component.scss',
})
export class WeddingCountdownComponent implements OnInit, OnDestroy {
  readonly config = WEDDING_CONFIG;

  status: CountdownStatus = 'counting';
  tickParity = false;
  time: TimeRemaining = {
    days: '00',
    hours: '00',
    minutes: '00',
    seconds: '00',
  };

  private readonly targetStartMs = Date.parse(this.config.countdown.targetStartIso);
  private readonly targetEndMs = Date.parse(this.config.countdown.targetEndIso);
  private timerId: ReturnType<typeof setInterval> | null = null;

  ngOnInit(): void {
    this.updateCountdown();
    this.timerId = setInterval(() => this.updateCountdown(), 1000);
  }

  ngOnDestroy(): void {
    if (this.timerId !== null) {
      clearInterval(this.timerId);
      this.timerId = null;
    }
  }

  private updateCountdown(): void {
    const now = Date.now();

    if (now >= this.targetEndMs) {
      this.status = 'completed';
      this.stopTimer();
      return;
    }

    if (now >= this.targetStartMs) {
      this.status = 'live';
      return;
    }

    this.status = 'counting';
    const diff = Math.max(0, this.targetStartMs - now);
    const days = Math.floor(diff / 86_400_000);
    const hours = Math.floor(diff / 3_600_000) % 24;
    const minutes = Math.floor(diff / 60_000) % 60;
    const seconds = Math.floor(diff / 1_000) % 60;

    this.time = {
      days: String(days).padStart(2, '0'),
      hours: String(hours).padStart(2, '0'),
      minutes: String(minutes).padStart(2, '0'),
      seconds: String(seconds).padStart(2, '0'),
    };
    this.tickParity = !this.tickParity;
  }

  private stopTimer(): void {
    if (this.timerId !== null) {
      clearInterval(this.timerId);
      this.timerId = null;
    }
  }
}
