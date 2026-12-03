import { Injectable } from '@angular/core';
import { WeddingEventConfig, WEDDING_CONFIG } from '../data/wedding-config';

@Injectable({
  providedIn: 'root',
})
export class CalendarService {
  /**
   * Formats an ISO timestamp into UTC YYYYMMDDTHHMMSSZ for standard iCalendar (.ics) files.
   */
  private toIcsUtc(isoDate: string): string {
    const date = new Date(isoDate);
    const pad = (n: number): string => String(n).padStart(2, '0');
    return (
      `${date.getUTCFullYear()}` +
      `${pad(date.getUTCMonth() + 1)}` +
      `${pad(date.getUTCDate())}T` +
      `${pad(date.getUTCHours())}` +
      `${pad(date.getUTCMinutes())}` +
      `${pad(date.getUTCSeconds())}Z`
    );
  }

  private escapeIcsText(value: string): string {
    return value
      .replace(/\\/g, '\\\\')
      .replace(/;/g, '\\;')
      .replace(/,/g, '\\,')
      .replace(/\n/g, '\\n');
  }

  downloadIcs(event: WeddingEventConfig): void {
    const summary = `${WEDDING_CONFIG.couple.groom} & ${WEDDING_CONFIG.couple.bride} — ${event.title} (${event.subtitle})`;
    const uid = `${event.id}-${event.startIso}@jayaprakassh-manjupriya-wedding`;
    const nowStamp = this.toIcsUtc(new Date().toISOString());

    const icsLines = [
      'BEGIN:VCALENDAR',
      'VERSION:2.0',
      'PRODID:-//Jayaprakassh & Manjupriya Wedding//Invitation//EN',
      'CALSCALE:GREGORIAN',
      'METHOD:PUBLISH',
      'BEGIN:VEVENT',
      `UID:${uid}`,
      `DTSTAMP:${nowStamp}`,
      `DTSTART:${this.toIcsUtc(event.startIso)}`,
      `DTEND:${this.toIcsUtc(event.endIso)}`,
      `SUMMARY:${this.escapeIcsText(summary)}`,
      `DESCRIPTION:${this.escapeIcsText(event.calendarDescription)}`,
      `LOCATION:${this.escapeIcsText(event.fullAddress)}`,
      'STATUS:CONFIRMED',
      'END:VEVENT',
      'END:VCALENDAR',
    ];

    const blob = new Blob([icsLines.join('\r\n')], { type: 'text/calendar;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `jayaprakassh-manjupriya-${event.id}.ics`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  buildGoogleCalendarUrl(event: WeddingEventConfig): string {
    const summary = `${WEDDING_CONFIG.couple.groom} & ${WEDDING_CONFIG.couple.bride} — ${event.title} (${event.subtitle})`;
    const dates = `${this.toIcsUtc(event.startIso)}/${this.toIcsUtc(event.endIso)}`;
    const params = new URLSearchParams({
      action: 'TEMPLATE',
      text: summary,
      dates,
      details: event.calendarDescription,
      location: event.fullAddress,
    });
    return `https://calendar.google.com/calendar/render?${params.toString()}`;
  }
}
