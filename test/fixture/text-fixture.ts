import { GildedRose, Item } from '../../app/gilded-rose';

/** Number of days printed by the fixture when no argument is given (legacy default). */
export const DEFAULT_FIXTURE_DAYS = 2;

/**
 * Inventory of the kata fixture, kept as it was in the original skeleton.
 *
 * The golden master recorded from this inventory documents the behaviour of the
 * implementation over time. It must not be changed: it is the reference.
 */
export function createFixtureItems(): Item[] {
  return [
    new Item('+5 Dexterity Vest', 10, 20),
    new Item('Aged Brie', 2, 0),
    new Item('Elixir of the Mongoose', 5, 7),
    new Item('Sulfuras, Hand of Ragnaros', 0, 80),
    new Item('Sulfuras, Hand of Ragnaros', -1, 80),
    new Item('Backstage passes to a TAFKAL80ETC concert', 15, 20),
    new Item('Backstage passes to a TAFKAL80ETC concert', 10, 49),
    new Item('Backstage passes to a TAFKAL80ETC concert', 5, 49),
    new Item('Conjured Mana Cake', 3, 6),
  ];
}

/**
 * Renders what the TextTest fixture prints for a given number of days.
 *
 * Day 0 is the initial state, so the output contains `days + 1` blocks, exactly
 * like the original script. Printing and formatting are separated from the
 * calculation, which makes the result testable without capturing stdout.
 */
export function buildFixtureOutput(days: number, items: Item[] = createFixtureItems()): string {
  const gildedRose = new GildedRose(items);
  const lines: string[] = [];

  for (let day = 0; day <= days; day++) {
    lines.push(`-------- day ${day} --------`);
    lines.push('name, sellIn, quality');
    for (const item of items) {
      lines.push(`${item.name}, ${item.sellIn}, ${item.quality}`);
    }
    lines.push('');
    gildedRose.updateQuality();
  }

  return `${lines.join('\n')}\n`;
}
