import { ZodiacDegreePipe } from './zodiac-degree.pipe';

describe('ZodiacDegreePipe', () => {
  const pipe = new ZodiacDegreePipe();

  it('formats whole and fractional ecliptic degrees into arcminutes', () => {
    expect(pipe.transform(0)).toBe("0°00'");
    expect(pipe.transform(23.34)).toBe("23°20'");
    expect(pipe.transform(16.533)).toBe("16°32'");
  });

  it('handles nullish or NaN inputs safely', () => {
    expect(pipe.transform(null)).toBe("0°00'");
    expect(pipe.transform(undefined)).toBe("0°00'");
  });
});