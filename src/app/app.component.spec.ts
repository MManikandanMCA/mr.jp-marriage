import { TestBed } from '@angular/core/testing';
import { AppComponent } from './app.component';
import { BackgroundMusicComponent } from './components/background-music/background-music.component';
import { WeddingCountdownComponent } from './components/wedding-countdown/wedding-countdown.component';
import { WeddingEventsComponent } from './components/wedding-events/wedding-events.component';
import { WeddingUnionComponent } from './components/wedding-union/wedding-union.component';
import { WEDDING_CONFIG } from './data/wedding-config';
import { CalendarService } from './services/calendar.service';

describe('Manjupriya & Jayaprakassh Wedding Application', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AppComponent],
    }).compileComponents();
  });

  it('should create the app and start with the cinematic intro active', () => {
    const fixture = TestBed.createComponent(AppComponent);
    const app = fixture.componentInstance;
    expect(app).toBeTruthy();
    expect(app.showIntro).toBeTrue();
  });

  it('should preserve verified couple names, dates, and venues and omit removed sections', () => {
    const fixture = TestBed.createComponent(AppComponent);
    fixture.detectChanges();
    const compiled = fixture.nativeElement as HTMLElement;

    expect(compiled.textContent).toContain(WEDDING_CONFIG.couple.bride);
    expect(compiled.textContent).toContain(WEDDING_CONFIG.couple.groom);
    expect(compiled.textContent).toContain('20 January 2027');
    expect(compiled.textContent).toContain('Arulmigu Vadapalani Andavar Thirukovil Community Hall');
    expect(compiled.textContent).toContain('Lakshmi Mahal, Purasawakam');
    expect(compiled.textContent).toContain('Chennai - 600007');
    expect(compiled.textContent).toContain('அன்புடன் வரவேற்கிறோம்');
    expect(compiled.textContent).toContain('திருமண அழைப்பிதழ்');
    expect(compiled.textContent).toContain('நன்றி! வருக! வாழ்த்துக!');

    expect(compiled.querySelector('app-wedding-gallery')).toBeNull();
    expect(compiled.querySelector('app-family-blessings')).toBeNull();
    expect(compiled.querySelector('app-wedding-union')).not.toBeNull();

    const templeBg = compiled.querySelector('.temple-bg-photo') as HTMLImageElement | null;
    expect(templeBg).not.toBeNull();
    expect(templeBg?.getAttribute('src')).toContain('images/vadapalani-temple.jpg');

    const heroNames = compiled.querySelector('.couple-names')?.textContent ?? '';
    expect(heroNames.indexOf('Jayaprakassh')).toBeGreaterThan(-1);
    expect(heroNames.indexOf('Manjupriya')).toBeGreaterThan(-1);
    expect(heroNames.indexOf('Jayaprakassh')).toBeLessThan(heroNames.indexOf('Manjupriya'));

    expect(compiled.textContent).toContain('M. Manikandan MCA');
    expect(compiled.textContent).toContain('mmanikandanmca2023@gmail.com');
    expect(compiled.textContent).toContain('6385501361');
  });

  it('should dismiss intro and reveal hero when onIntroCompleted fires', () => {
    const fixture = TestBed.createComponent(AppComponent);
    const app = fixture.componentInstance;
    fixture.detectChanges();

    app.onIntroCompleted(false);
    fixture.detectChanges();

    expect(app.showIntro).toBeFalse();
    expect(app.heroRevealed).toBeTrue();
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('app-wedding-intro')).toBeNull();
  });

  it('should handle scroll-joining two hands state cleanly', () => {
    const unionFixture = TestBed.createComponent(WeddingUnionComponent);
    const unionCmp = unionFixture.componentInstance;
    unionFixture.detectChanges();

    unionCmp.joinProgress = 0;
    expect(unionCmp.isJoined).toBeFalse();
    expect(unionCmp.leftOffsetPx).toBeLessThan(0);
    expect(unionCmp.rightOffsetPx).toBeGreaterThan(0);

    unionCmp.joinProgress = 1;
    expect(unionCmp.isJoined).toBeTrue();
    expect(unionCmp.leftOffsetPx).toBe(0);
    expect(unionCmp.rightOffsetPx).toBe(0);
    expect(unionCmp.fullOpacity).toBe(1);
  });

  it('should handle live and completed countdown states properly', () => {
    const countdownFixture = TestBed.createComponent(WeddingCountdownComponent);
    const countdown = countdownFixture.componentInstance;

    const weddingStart = Date.parse(WEDDING_CONFIG.countdown.targetStartIso);
    const weddingEnd = Date.parse(WEDDING_CONFIG.countdown.targetEndIso);

    spyOn(Date, 'now').and.returnValue(weddingStart - 90_000_000);
    countdown.ngOnInit();
    expect(countdown.status).toBe('counting');

    (Date.now as jasmine.Spy).and.returnValue(weddingStart + 60_000);
    (countdown as unknown as { updateCountdown(): void }).updateCountdown();
    expect(countdown.status).toBe('live');

    (Date.now as jasmine.Spy).and.returnValue(weddingEnd + 60_000);
    (countdown as unknown as { updateCountdown(): void }).updateCountdown();
    expect(countdown.status).toBe('completed');

    countdown.ngOnDestroy();
  });

  it('should build valid Google Calendar URLs and toggle event calendar dropdown', () => {
    const calendarService = TestBed.inject(CalendarService);
    const eventsFixture = TestBed.createComponent(WeddingEventsComponent);
    const eventsCmp = eventsFixture.componentInstance;

    const thirumanamUrl = calendarService.buildGoogleCalendarUrl(WEDDING_CONFIG.events[0]);
    expect(thirumanamUrl).toContain('https://calendar.google.com/calendar/render');
    expect(thirumanamUrl).toContain('Thirumanam');

    eventsCmp.toggleCalendarMenu('thirumanam');
    expect(eventsCmp.calendarMenuOpenId).toBe('thirumanam');
    eventsCmp.toggleCalendarMenu('thirumanam');
    expect(eventsCmp.calendarMenuOpenId).toBeNull();
  });

  it('should configure YouTube song ID, not autoplay before interaction, and clamp volume', () => {
    const musicFixture = TestBed.createComponent(BackgroundMusicComponent);
    const music = musicFixture.componentInstance;
    musicFixture.detectChanges();

    expect(music.audioConfig.youtubeVideoId).toBe('FHatUps0Tck');
    expect(music.audioConfig.youtubeUrl).toBe('https://youtu.be/FHatUps0Tck?si=Aj9dKA1WUqNX_GQl');
    expect(music.isPlaying).toBeFalse();
    music.toggleVolumePanel();
    expect(music.showVolume).toBeTrue();

    const fakeEvent = { target: { value: '0.8' } } as unknown as Event;
    music.onVolumeChange(fakeEvent);
    expect(music.volume).toBe(0.8);

    musicFixture.destroy();
  });
});
