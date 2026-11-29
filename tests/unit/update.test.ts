// D469: the update check compares versions number by number (1.4.124 is newer than 1.4.99), never downgrades.
import { describe, expect, it } from 'vitest';
import { isNewerVersion } from '../../src/ui/update';

describe('isNewerVersion (D469)', () => {
  it('compares each number, not the text', () => {
    expect(isNewerVersion('1.4.124', '1.4.123')).toBe(true);
    expect(isNewerVersion('1.4.124', '1.4.99')).toBe(true);
    expect(isNewerVersion('1.5.0', '1.4.300')).toBe(true);
    expect(isNewerVersion('2.0.0', '1.9.9')).toBe(true);
  });
  it('the same or an older version is not an update', () => {
    expect(isNewerVersion('1.4.123', '1.4.123')).toBe(false);
    expect(isNewerVersion('1.4.23', '1.4.123')).toBe(false);
    expect(isNewerVersion('1.3.999', '1.4.0')).toBe(false);
  });
  it('anything unreadable is not an update', () => {
    expect(isNewerVersion('', '1.4.0')).toBe(false);
    expect(isNewerVersion('1.4.x', '1.4.0')).toBe(false);
    expect(isNewerVersion('<html>', '1.4.0')).toBe(false);
  });
});
