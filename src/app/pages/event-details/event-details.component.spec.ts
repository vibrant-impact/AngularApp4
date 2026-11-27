import { ComponentFixture, TestBed } from '@angular/core/testing';
import { NoopAnimationsModule } from '@angular/platform-browser/animations';
import { of } from 'rxjs';
import { EventDetailsComponent } from './event-details.component';
import { EventService } from '../../services/event.service';
import { TransitEvent } from '../../models/astrology.model';

describe('EventDetailsComponent (Template-Driven Form)', () => {
  let component: EventDetailsComponent;
  let fixture: ComponentFixture<EventDetailsComponent>;
  let mockEventService: jasmine.SpyObj<EventService>;

  const mockTransit: TransitEvent = {
    id: 'test-transit-1',
    title: 'Chiron Enters Taurus',
    subtitle: 'Major Healing Ingress',
    date: '2026-06-19',
    timeWindow: 'All Day',
    category: 'transit',
    userTags: ['healing'],
    intensity: 'high',
    transitingPlanet: 'Chiron',
    transitingSign: 'Taurus',
    transitingDegree: 0,
    houseActivated: 4,
    summary: 'Initiates somatic healing and grounded worth.',
    ritualTitle: 'Earth Grounding',
    ritualSteps: ['Breathe', 'Journal', 'Rest'],
    ritualDuration: '20 min',
  };

  beforeEach(async () => {
    mockEventService = jasmine.createSpyObj(
      'EventService',
      ['saveRitualAndReflection', 'toggleRitualStep'],
      {
        commitments: () => ({}),
        reflectionNotes: () => [],
      }
    );
    mockEventService.saveRitualAndReflection.and.returnValue(of(true));

    await TestBed.configureTestingModule({
      imports: [EventDetailsComponent, NoopAnimationsModule],
      providers: [{ provide: EventService, useValue: mockEventService }],
    }).compileComponents();

    fixture = TestBed.createComponent(EventDetailsComponent);
    component = fixture.componentInstance;
    component.event = mockTransit;
    fixture.detectChanges();
  });

  it('renders the 3 actionable ritual checklist steps', () => {
    const stepBoxes = fixture.nativeElement.querySelectorAll('.ritual-step-box');
    expect(stepBoxes.length).toBe(3);
  });

  it('calls saveRitualAndReflection when valid RSVP intention is submitted', async () => {
    await fixture.whenStable();
    const hostEl = fixture.nativeElement as HTMLElement;

    const emailInput = hostEl.querySelector('input[name="reminderEmail"]') as HTMLInputElement;
    emailInput.value = 'steph@example.com';
    emailInput.dispatchEvent(new Event('input'));

    const intentionInput = hostEl.querySelector('input[name="intention"]') as HTMLInputElement;
    intentionInput.value = 'Honor somatic pacing and steady focus';
    intentionInput.dispatchEvent(new Event('input'));

    fixture.detectChanges();
    await fixture.whenStable();

    const formEl = hostEl.querySelector('form') as HTMLFormElement;
    formEl.dispatchEvent(new Event('submit'));

    expect(mockEventService.saveRitualAndReflection).toHaveBeenCalled();
  });
});