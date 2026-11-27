import { Pipe, PipeTransform } from '@angular/core';
import { formatDegree } from '../engine/ephemeris.engine';

@Pipe({
  name: 'zodiacDegree',
  standalone: true,
  pure: true,
})
export class ZodiacDegreePipe implements PipeTransform {
  transform(value: number | undefined | null): string {
    if (value === null || value === undefined || Number.isNaN(value)) {
      return "0°00'";
    }
    return formatDegree(value);
  }
}