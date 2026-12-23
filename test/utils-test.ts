import { getStampTime, stampTag } from '../lib/utils';

describe('utils', () => {
  const uuid = '10591359-7b29-44f1-99df-e2e2bbf53adc';

  it('reads back the time of a stamped tag', () => {
    const removedAt = new Date('2026-01-02T03:04:05.678Z');
    expect(getStampTime(stampTag(uuid, removedAt))).toBe(removedAt.getTime());
  });

  it('takes the timezone of a stamped tag into account', () => {
    expect(getStampTime(`${uuid}--2026-01-02T03:04:05+05:30`)).toBe(Date.UTC(2026, 0, 1, 21, 34, 5));
  });

  it('returns NaN for malformed stamps', () => {
    expect(getStampTime(uuid)).toBeNaN();
  });
});
