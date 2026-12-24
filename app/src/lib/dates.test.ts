import { describe, expect, it } from 'vitest';
import { comparablePeriod, manilaDate, periodPreset, twelveMonthsStart } from './dates';

const YEARLY = ['ytd', 'qtd', 'prev-year', 'prev-quarter'];
const cmp = (key: string, today: string) => { const p = periodPreset(key, today); return { p, c: comparablePeriod(p, YEARLY.includes(p.key) ? 'year' : 'month') }; };

describe('periods (figures check)', () => {
  it('shows the period before on the first day, when no night of the new one is over', () => {
    expect(periodPreset('mtd', '2027-01-01')).toMatchObject({ start: '2026-12-01', endExclusive: '2027-01-01', label: 'Previous month' });
    expect(periodPreset('qtd', '2027-01-01').key).toBe('prev-quarter');
    expect(periodPreset('ytd', '2027-01-01').key).toBe('prev-year');
    expect(periodPreset('ytd', '2026-12-01').key).toBe('ytd');
  });
  it('never compares a period with nights of its own, and never with an empty one', () => {
    for (const day of ['2026-03-31', '2026-05-31', '2026-12-24', '2027-01-01', '2027-01-15', '2026-10-01']) {
      for (const key of ['mtd', 'qtd', 'ytd', 'prev-month', 'prev-quarter', 'prev-year', 'last30', 'last90']) {
        const { p, c } = cmp(key, day);
        expect(p.start < p.endExclusive && c.start < c.endExclusive && c.endExclusive <= p.start, `${key} ${day}`).toBe(true);
      }
    }
  });
  it('compares a whole month with the whole month before, and 90 nights with the 90 before', () => {
    expect(cmp('prev-month', '2027-01-15').c).toMatchObject({ start: '2026-11-01', endExclusive: '2026-12-01' });
    expect(cmp('last90', '2026-12-24').c).toMatchObject({ start: '2026-06-27', endExclusive: '2026-09-25' });
    expect(cmp('mtd', '2026-12-24').c).toMatchObject({ start: '2026-11-01', endExclusive: '2026-11-24' });
  });
  it('the last twelve months are twelve, the running one included', () => {
    expect(twelveMonthsStart('2026-12-24')).toBe('2026-01-01');
    expect(twelveMonthsStart('2027-01-01')).toBe('2026-01-01');
  });
  it('a time belongs to its Manila day', () => { expect(manilaDate('2026-11-30T23:30:00Z')).toBe('2026-12-01'); });
});
