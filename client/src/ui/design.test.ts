import { describe, expect, it } from 'vitest';
import { isUiDesign, UI_DESIGNS } from './design';

describe('isUiDesign', () => {
  it.each(UI_DESIGNS)('accepts %s', (design) => {
    expect(isUiDesign(design)).toBe(true);
  });

  it.each([null, '', 'editorial ', 'EXPERIMENTAL'])('rejects %s', (value) => {
    expect(isUiDesign(value)).toBe(false);
  });
});
