import { TestBed, fakeAsync, tick } from '@angular/core/testing';
import { EventService } from './event.service';

describe('EventService', () => {
  let service: EventService;

  beforeEach(() => {
    localStorage.clear();
    TestBed.configureTestingModule({});
    service = TestBed.inject(EventService);
  });

  it('calculates default Red Deer natal chart placements accurately', () => {
    const chart = service.natalChart();
    expect(chart.sunSign).toBe('Aries');
    expect(chart.moonSign).toBe('Aquarius');
    expect(chart.ascendantSign).toBe('Capricorn');
    expect(chart.chironSign).toBe('Taurus');
  });

  it('creates and persists a custom cosmic alignment event', fakeAsync(() => {
    const initialCount = service.allEvents().length;
    let createdTitle = '';

    service
      .createCustomEvent({
        title: 'Solstice Grounding Ceremony',
        date: '2026-12-21',
        timeWindow: 'Dusk',
        category: 'custom',
        sign: 'Capricorn',
        ritualTitle: 'Lantern Reflection',
        ritualSteps: ['Light a candle', 'Write intentions'],
        summary: 'Marking the winter solstice turning point.',
      })
      .subscribe((event) => {
        createdTitle = event.title;
      });

    tick(500);
    expect(createdTitle).toBe('Solstice Grounding Ceremony');
    expect(service.allEvents().length).toBe(initialCount + 1);
  }));

  it('emits an RxJS error when simulateServerFailure is enabled', fakeAsync(() => {
    service.simulateServerFailure.set(true);
    let capturedError = '';

    service
      .createCustomEvent({
        title: 'Failing Alignment',
        date: '2026-11-26',
        timeWindow: 'Night',
        category: 'custom',
        sign: 'Sagittarius',
        ritualTitle: 'Test Ritual',
        ritualSteps: [],
        summary: 'Testing simulated HTTP 503 failure.',
      })
      .subscribe({
        error: (err: Error) => {
          capturedError = err.message;
        },
      });

    tick(500);
    expect(capturedError).toContain('503');
  }));

  it('auto-completes ritual commitment when all checklist steps are checked', () => {
    const targetEvent = service.allEvents()[0];
    targetEvent.ritualSteps.forEach((_, idx) => service.toggleRitualStep(targetEvent, idx));

    const commitment = service.commitments()[targetEvent.id];
    expect(commitment.status).toBe('completed');
    expect(commitment.completedSteps.length).toBe(targetEvent.ritualSteps.length);
  });
});