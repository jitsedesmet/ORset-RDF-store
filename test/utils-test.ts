import { parseRemoveTag, stampTag } from '../lib/utils';
import { addTag } from './data';

describe('utils', () => {
  it('parses a stamped tag', () => {
    const removedAt = new Date('2026-01-02T03:04:05.678Z');
    expect(parseRemoveTag(stampTag(addTag.value, removedAt)))
      .toEqual({ addTag: addTag.value, removedAt: removedAt.getTime() });
  });

  it('takes the timezone of a stamped tag into account', () => {
    expect(parseRemoveTag(`${addTag.value}--2026-01-02T03:04:05+05:30`).removedAt)
      .toBe(Date.UTC(2026, 0, 1, 21, 34, 5));
  });

  it('parses a tag without stamp', () => {
    expect(parseRemoveTag(addTag.value)).toEqual({ addTag: addTag.value, removedAt: Number.NaN });
  });
});
