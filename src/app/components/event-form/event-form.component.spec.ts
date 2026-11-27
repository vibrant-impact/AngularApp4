import { ComponentFixture, TestBed, fakeAsync, tick } from '@angular/core/testing';
import { NoopAnimationsModule } from '@angular/platform-browser/animations';
import { of } from 'rxjs';
import { EventFormComponent } from './event-form.component';
import { EventService } from '../../services/event.service';

describe('EventFormComponent (Reactive Form)', () => {
  let component: EventFormComponent;
  let fixture: ComponentFixture<EventFormComponent>;
  let eventServiceSpy: jasmine.SpyObj<EventService>;

  beforeEach(async () => {
    eventServiceSpy = jasmine.createSpyObj('EventService', ['isTitleTaken', 'createCustomEvent']);
    eventServiceSpy.isTitleTaken.and.returnValue(of(false));

    await TestBed.configureTestingModule({
      imports: [EventFormComponent, NoopAnimationsModule],
      providers: [{ provide: EventService, useValue: eventServiceSpy }],
    }).compileComponents();

    fixture = TestBed.createComponent(EventFormComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('marks the form invalid when required fields are blank', () => {
    expect(component.alignmentForm.invalid).toBeTrue();
    expect(component.alignmentForm.controls.title.hasError('required')).toBeTrue();
  });

  it('triggers cross-field invalidDateRange error when endDate precedes startDate', () => {
    component.alignmentForm.patchValue({
      date: new Date(2026, 10, 26),
      endDate: new Date(2026, 10, 20),
    });
    expect(component.alignmentForm.hasError('invalidDateRange')).toBeTrue();
  });

  it('flags duplicateAlignmentTitle via async validator when title exists', fakeAsync(() => {
    eventServiceSpy.isTitleTaken.and.returnValue(of(true));
    const titleControl = component.alignmentForm.controls.title;
    titleControl.setValue('Saturn Enters Aries');
    titleControl.markAsTouched();
    tick(400);

    expect(titleControl.hasError('duplicateAlignmentTitle')).toBeTrue();
  }));
});