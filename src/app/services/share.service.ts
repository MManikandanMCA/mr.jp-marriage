import { Injectable } from '@angular/core';
import { WEDDING_CONFIG } from '../data/wedding-config';

export type ShareOutcome = 'shared' | 'copied' | 'cancelled' | 'unsupported';

@Injectable({
  providedIn: 'root',
})
export class ShareService {
  async shareInvitation(): Promise<ShareOutcome> {
    const url = typeof window !== 'undefined' ? window.location.href : '';
    const { title, text } = WEDDING_CONFIG.share;

    if (typeof navigator !== 'undefined' && typeof navigator.share === 'function') {
      try {
        await navigator.share({ title, text, url });
        return 'shared';
      } catch (err) {
        if (err instanceof DOMException && err.name === 'AbortError') {
          return 'cancelled';
        }
      }
    }

    const clipboardPayload = `${title}\n${text}\n${url}`;
    if (typeof navigator !== 'undefined' && navigator.clipboard?.writeText) {
      try {
        await navigator.clipboard.writeText(clipboardPayload);
        return 'copied';
      } catch {
        // Fall through to execCommand fallback
      }
    }

    return this.fallbackCopy(clipboardPayload) ? 'copied' : 'unsupported';
  }

  private fallbackCopy(text: string): boolean {
    if (typeof document === 'undefined') {
      return false;
    }
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.setAttribute('readonly', '');
    textarea.style.position = 'fixed';
    textarea.style.opacity = '0';
    document.body.appendChild(textarea);
    textarea.select();
    let success = false;
    try {
      success = document.execCommand('copy');
    } catch {
      success = false;
    }
    document.body.removeChild(textarea);
    return success;
  }
}
