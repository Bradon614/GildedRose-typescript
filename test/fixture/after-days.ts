import { GildedRose, Item } from '../../app/gilded-rose';

/**
 * Runs the shop for `days` days on a single item and returns that item.
 *
 * Keeps the tests focused on the business rule under test instead of on the
 * mechanics of the `GildedRose` API.
 */
export function afterDays(item: Item, days: number): Item {
  const gildedRose = new GildedRose([item]);

  for (let day = 0; day < days; day++) {
    gildedRose.updateQuality();
  }

  return gildedRose.items[0];
}
