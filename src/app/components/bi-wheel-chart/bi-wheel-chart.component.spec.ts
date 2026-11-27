import { ComponentFixture, TestBed } from '@angular/core/testing';
import { BiWheelChartComponent } from './bi-wheel-chart.component';
import { calculateNatalChart } from '../../engine/ephemeris.engine';
import { DEFAULT_BIRTH_PROFILE } from '../../data/astrology.presets';

describe('BiWheelChartComponent', () => {
  let component: BiWheelChartComponent;
  let fixture: ComponentFixture<BiWheelChartComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BiWheelChartComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(BiWheelChartComponent);
    component = fixture.componentInstance;
    component.natalChart = calculateNatalChart(DEFAULT_BIRTH_PROFILE);
    component.selectedDate = '2026-11-26';
    fixture.detectChanges();
  });

  it('renders all 12 zodiac sectors and 12 natal/transit planet nodes', () => {
    expect(component.zodiacSectors().length).toBe(12);
    expect(component.natalNodes().length).toBe(12);
    expect(component.transitNodes().length).toBe(12);
  });

  it('emits planetSelected when toggling a planet glyph', () => {
    spyOn(component.planetSelected, 'emit');
    component.togglePlanet('Chiron');
    expect(component.planetSelected.emit).toHaveBeenCalledWith('Chiron');
  });
});