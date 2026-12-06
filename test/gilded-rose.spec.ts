import { describe, expect, it } from 'vitest';
import { GildedRose, Item } from '../app/gilded-rose';
import { afterDays } from './fixture/after-days';

const STANDARD_ITEM = '+5 Dexterity Vest';
const AGED_BRIE = 'Aged Brie';
const BACKSTAGE_PASS = 'Backstage passes to a TAFKAL80ETC concert';
const SULFURAS = 'Sulfuras, Hand of Ragnaros';

describe('standard items', () => {
  it('lose one quality point per day before the sell date', () => {
    expect(afterDays(new Item(STANDARD_ITEM, 10, 20), 1)).toStrictEqual(new Item(STANDARD_ITEM, 9, 19));
  });

  it('lose two quality points per day once the sell date has been reached', () => {
    expect(afterDays(new Item(STANDARD_ITEM, 0, 20), 1)).toStrictEqual(new Item(STANDARD_ITEM, -1, 18));
  });

  it('never drop below a quality of 0', () => {
    expect(afterDays(new Item(STANDARD_ITEM, 5, 0), 1)).toStrictEqual(new Item(STANDARD_ITEM, 4, 0));
    expect(afterDays(new Item(STANDARD_ITEM, 0, 1), 1)).toStrictEqual(new Item(STANDARD_ITEM, -1, 0));
  });
});

describe('Aged Brie', () => {
  it('gains one quality point per day before the sell date', () => {
    expect(afterDays(new Item(AGED_BRIE, 2, 0), 1)).toStrictEqual(new Item(AGED_BRIE, 1, 1));
  });

  it('gains two quality points per day once the sell date has been reached', () => {
    expect(afterDays(new Item(AGED_BRIE, 0, 0), 1)).toStrictEqual(new Item(AGED_BRIE, -1, 2));
  });

  it('never goes above a quality of 50', () => {
    expect(afterDays(new Item(AGED_BRIE, 5, 50), 1)).toStrictEqual(new Item(AGED_BRIE, 4, 50));
    expect(afterDays(new Item(AGED_BRIE, 0, 49), 1)).toStrictEqual(new Item(AGED_BRIE, -1, 50));
  });
});

describe('Backstage passes', () => {
  it('gain one quality point when more than 10 days are left', () => {
    expect(afterDays(new Item(BACKSTAGE_PASS, 11, 20), 1)).toStrictEqual(new Item(BACKSTAGE_PASS, 10, 21));
  });

  it('gain two quality points when 10 days or fewer are left', () => {
    expect(afterDays(new Item(BACKSTAGE_PASS, 10, 20), 1)).toStrictEqual(new Item(BACKSTAGE_PASS, 9, 22));
    expect(afterDays(new Item(BACKSTAGE_PASS, 6, 20), 1)).toStrictEqual(new Item(BACKSTAGE_PASS, 5, 22));
  });

  it('gain three quality points when 5 days or fewer are left', () => {
    expect(afterDays(new Item(BACKSTAGE_PASS, 5, 20), 1)).toStrictEqual(new Item(BACKSTAGE_PASS, 4, 23));
  });

  it('never go above a quality of 50', () => {
    expect(afterDays(new Item(BACKSTAGE_PASS, 10, 49), 1)).toStrictEqual(new Item(BACKSTAGE_PASS, 9, 50));
    expect(afterDays(new Item(BACKSTAGE_PASS, 5, 49), 1)).toStrictEqual(new Item(BACKSTAGE_PASS, 4, 50));
    expect(afterDays(new Item(BACKSTAGE_PASS, 5, 50), 1)).toStrictEqual(new Item(BACKSTAGE_PASS, 4, 50));
  });

  it('lose all their quality on the day of the concert', () => {
    expect(afterDays(new Item(BACKSTAGE_PASS, 0, 20), 1)).toStrictEqual(new Item(BACKSTAGE_PASS, -1, 0));
  });

  it('stay at a quality of 0 after the concert', () => {
    expect(afterDays(new Item(BACKSTAGE_PASS, 1, 20), 2)).toStrictEqual(new Item(BACKSTAGE_PASS, -1, 0));
  });
});

describe('Sulfuras', () => {
  it('never changes, not even its sell date', () => {
    expect(afterDays(new Item(SULFURAS, 0, 80), 1)).toStrictEqual(new Item(SULFURAS, 0, 80));
    expect(afterDays(new Item(SULFURAS, -1, 80), 10)).toStrictEqual(new Item(SULFURAS, -1, 80));
  });
});

describe('items with an unknown name', () => {
  it('behave like standard items', () => {
    expect(afterDays(new Item('Elixir of the Mongoose', 5, 7), 1)).toStrictEqual(
      new Item('Elixir of the Mongoose', 4, 6),
    );
    expect(afterDays(new Item('Elixir of the Mongoose', 0, 7), 1)).toStrictEqual(
      new Item('Elixir of the Mongoose', -1, 5),
    );
  });
});

/**
 * Historical behaviours kept from the legacy implementation. They are not part
 * of the business rules, but changing them would be a behaviour change.
 */
describe('legacy boundaries', () => {
  it('does not normalise a quality that is already above 50', () => {
    expect(afterDays(new Item(STANDARD_ITEM, 5, 55), 1)).toStrictEqual(new Item(STANDARD_ITEM, 4, 54));
    expect(afterDays(new Item(AGED_BRIE, 5, 55), 1)).toStrictEqual(new Item(AGED_BRIE, 4, 55));
    expect(afterDays(new Item(BACKSTAGE_PASS, 15, 55), 1)).toStrictEqual(new Item(BACKSTAGE_PASS, 14, 55));
  });

  it('leaves an out-of-spec negative quality untouched', () => {
    expect(afterDays(new Item(STANDARD_ITEM, 5, -3), 1)).toStrictEqual(new Item(STANDARD_ITEM, 4, -3));
  });
});

describe('updateQuality', () => {
  it('returns the updated inventory', () => {
    const items = [new Item(STANDARD_ITEM, 10, 20)];

    expect(new GildedRose(items).updateQuality()).toBe(items);
  });

  it('accepts an empty inventory', () => {
    expect(new GildedRose().updateQuality()).toStrictEqual([]);
  });
});
