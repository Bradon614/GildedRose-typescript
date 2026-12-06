import { describe, expect, it } from 'vitest';
import { Item } from '../app/gilded-rose';
import { afterDays } from './fixture/after-days';

const CONJURED_MANA_CAKE = 'Conjured Mana Cake';

/**
 * Characterisation of the Conjured items *before* the new rule was written.
 *
 * The kata fixture says "this conjured item does not work properly yet", and the
 * legacy implementation does exactly that: every unknown name, including
 * `Conjured ...`, is degraded like a standard item (one point per day, two once
 * the sell date has been reached).
 *
 * These tests record the legacy behaviour; they are replaced by the Conjured
 * business rules in the `test: cover conjured item business rules` commit.
 */
describe('Conjured items (legacy behaviour)', () => {
  it('are degraded like standard items today', () => {
    expect(afterDays(new Item(CONJURED_MANA_CAKE, 3, 6), 1)).toStrictEqual(new Item(CONJURED_MANA_CAKE, 2, 5));
    expect(afterDays(new Item(CONJURED_MANA_CAKE, 0, 6), 1)).toStrictEqual(new Item(CONJURED_MANA_CAKE, -1, 4));
  });
});
