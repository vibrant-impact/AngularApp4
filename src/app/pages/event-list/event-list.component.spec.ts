import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter, Router } from '@angular/router';
import { NoopAnimationsModule } from '@angular/platform-browser/animations';
import { EventListComponent } from './event-list.component';
import { routes } from '../../app.routes';

describe('EventListComponent (Routed Component)', () => {
  let component: EventListComponent;
  let fixture: ComponentFixture<EventListComponent>;
  let router: Router;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EventListComponent, NoopAnimationsModule],
      providers: [provideRouter(routes)],
    }).compileComponents();

    router = TestBed.inject(Router);
    fixture = TestBed.createComponent(EventListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('activates cleanly on the default root route and renders the 42-cell month grid', async () => {
    await router.navigateByUrl('/');
    expect(component.monthCalendarCells().length).toBe(42);
  });

  it('filters alignments when a category chip or calendar day is selected', () => {
    component.categoryFilter.set('retrograde');
    expect(component.matchingEvents().every((ev) => ev.category === 'retrograde')).toBeTrue();

    component.selectCalendarDate('2026-11-13');
    expect(component.selectedDate()).toBe('2026-11-13');
  });
});