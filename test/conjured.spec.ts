import { describe, expect, it } from 'vitest';
import { Item } from '../app/gilded-rose';
import { afterDays } from './fixture/after-days';

const CONJURED_MANA_CAKE = 'Conjured Mana Cake';

/**
 * Conjured items are the rule added on top of the historical behaviour: the
 * kata fixture itself says "this conjured item does not work properly yet".
 *
 * They degrade twice as fast as a standard item: two quality points per day,
 * four once the sell date has been reached.
 */
describe('Conjured items', () => {
  it('lose two quality points per day before the sell date', () => {
    expect(afterDays(new Item(CONJURED_MANA_CAKE, 3, 10), 1)).toStrictEqual(new Item(CONJURED_MANA_CAKE, 2, 8));
  });

  it('lose four quality points once the sell date has been reached', () => {
    expect(afterDays(new Item(CONJURED_MANA_CAKE, 0, 10), 1)).toStrictEqual(new Item(CONJURED_MANA_CAKE, -1, 6));
  });

  it('never drop below a quality of 0', () => {
    expect(afterDays(new Item(CONJURED_MANA_CAKE, 3, 0), 1)).toStrictEqual(new Item(CONJURED_MANA_CAKE, 2, 0));
    expect(afterDays(new Item(CONJURED_MANA_CAKE, 3, 1), 1)).toStrictEqual(new Item(CONJURED_MANA_CAKE, 2, 0));
    expect(afterDays(new Item(CONJURED_MANA_CAKE, 3, 2), 1)).toStrictEqual(new Item(CONJURED_MANA_CAKE, 2, 0));
    expect(afterDays(new Item(CONJURED_MANA_CAKE, 0, 2), 1)).toStrictEqual(new Item(CONJURED_MANA_CAKE, -1, 0));
  });

  it('is not normalised when its quality is already above 50', () => {
    expect(afterDays(new Item(CONJURED_MANA_CAKE, 3, 55), 1)).toStrictEqual(new Item(CONJURED_MANA_CAKE, 2, 53));
  });

  it('is recognised by its "Conjured" name prefix', () => {
    expect(afterDays(new Item('Conjured Sword', 3, 10), 1)).toStrictEqual(new Item('Conjured Sword', 2, 8));
  });
});
