import { Component, inject } from '@angular/core';
import { WEDDING_CONFIG, WeddingEventConfig } from '../../data/wedding-config';
import { RevealOnScrollDirective } from '../../directives/reveal-on-scroll.directive';
import { CalendarService } from '../../services/calendar.service';

@Component({
  selector: 'app-wedding-events',
  standalone: true,
  imports: [RevealOnScrollDirective],
  templateUrl: './wedding-events.component.html',
  styleUrl: './wedding-events.component.scss',
})
export class WeddingEventsComponent {
  private readonly calendarService = inject(CalendarService);

  readonly config = WEDDING_CONFIG;
  readonly events = WEDDING_CONFIG.events;
  calendarMenuOpenId: string | null = null;

  toggleCalendarMenu(eventId: string): void {
    this.calendarMenuOpenId = this.calendarMenuOpenId === eventId ? null : eventId;
  }

  downloadIcs(event: WeddingEventConfig): void {
    this.calendarService.downloadIcs(event);
    this.calendarMenuOpenId = null;
  }

  getGoogleCalendarUrl(event: WeddingEventConfig): string {
    return this.calendarService.buildGoogleCalendarUrl(event);
  }
}
