/**
 * Gilded Rose — quality rules of the shop.
 *
 * The legacy `updateQuality` was a single 45-line loop of nested conditions
 * holding every rule at once. Here each rule is named once, business values are
 * constants, and the calculation is separated from the mutation of the
 * inventory: `qualityOfNextDay` only computes a value, `updateItem` is the only
 * function that writes to an item.
 *
 * The behaviour of the legacy implementation is preserved, including its
 * out-of-spec behaviours (see `decreaseQuality` and the `daysToSell` comment),
 * except for the Conjured items, which the kata asks to implement properly.
 */

const SULFURAS = 'Sulfuras, Hand of Ragnaros';
const AGED_BRIE = 'Aged Brie';
const BACKSTAGE_PASSES = 'Backstage passes to a TAFKAL80ETC concert';
const CONJURED_PREFIX = 'Conjured';

const MIN_QUALITY = 0;
const MAX_QUALITY = 50;

/** Quality lost by a standard item over one day. */
const STANDARD_DEGRADATION = 1;

/** Conjured items degrade twice as fast as standard items. */
const CONJURED_DEGRADATION = 2;

/** Once the sell date is reached, quality moves twice as fast. */
const EXPIRED_FACTOR = 2;

/** Quality a backstage pass gains, depending on how close the concert is. */
const BACKSTAGE_BONUS = 1;
const BACKSTAGE_DOUBLE_BONUS = 2;
const BACKSTAGE_TRIPLE_BONUS = 3;
const BACKSTAGE_MAX_DAYS_FOR_DOUBLE_BONUS = 10;
const BACKSTAGE_MAX_DAYS_FOR_TRIPLE_BONUS = 5;
const BACKSTAGE_QUALITY_AFTER_CONCERT = 0;

export class Item {
  constructor(
    readonly name: string,
    public sellIn: number,
    public quality: number,
  ) {}
}

export class GildedRose {
  constructor(readonly items: Item[] = []) {}

  /** Ages every item of the inventory by one day, and returns that inventory. */
  updateQuality(): Item[] {
    for (const item of this.items) {
      updateItem(item);
    }

    return this.items;
  }
}

/** Ages one item by one day. */
function updateItem(item: Item): void {
  if (item.name === SULFURAS) {
    return; // Sulfuras never changes: neither its quality nor its sell date.
  }

  // The rules of a day are evaluated from the sellIn value *before* the day
  // passes, exactly like the historical implementation did.
  const daysToSell = item.sellIn;

  item.sellIn = daysToSell - 1;
  item.quality = qualityOfNextDay(item.name, daysToSell, item.quality);
}

/** Quality the item will have one day later. It does not modify the item. */
function qualityOfNextDay(name: string, daysToSell: number, quality: number): number {
  if (name === BACKSTAGE_PASSES) {
    return hasReachedSellDate(daysToSell)
      ? BACKSTAGE_QUALITY_AFTER_CONCERT
      : increaseQuality(quality, backstagePassBonus(daysToSell));
  }

  if (name === AGED_BRIE) {
    return increaseQuality(quality, expiryMultiplier(daysToSell));
  }

  return decreaseQuality(quality, degradationPerDay(name) * expiryMultiplier(daysToSell));
}

/** Quality an item loses over one day, before taking its sell date into account. */
function degradationPerDay(name: string): number {
  return isConjured(name) ? CONJURED_DEGRADATION : STANDARD_DEGRADATION;
}

/** A Conjured item is recognised by the prefix of its name. */
function isConjured(name: string): boolean {
  return name.startsWith(CONJURED_PREFIX);
}

/** Backstage passes gain more quality as the concert gets closer. */
function backstagePassBonus(daysToSell: number): number {
  if (daysToSell <= BACKSTAGE_MAX_DAYS_FOR_TRIPLE_BONUS) {
    return BACKSTAGE_TRIPLE_BONUS;
  }

  if (daysToSell <= BACKSTAGE_MAX_DAYS_FOR_DOUBLE_BONUS) {
    return BACKSTAGE_DOUBLE_BONUS;
  }

  return BACKSTAGE_BONUS;
}

function hasReachedSellDate(daysToSell: number): boolean {
  return daysToSell <= 0;
}

/** One day moves quality twice as fast once the sell date has been reached. */
function expiryMultiplier(daysToSell: number): number {
  return hasReachedSellDate(daysToSell) ? EXPIRED_FACTOR : 1;
}

/**
 * Applies a loss without ever going below `MIN_QUALITY`.
 *
 * A quality that is already below `MIN_QUALITY` is left untouched: the kata
 * forbids normalising initial values artificially, and the legacy code behaved
 * that way.
 */
function decreaseQuality(quality: number, amount: number): number {
  return quality > MIN_QUALITY ? Math.max(MIN_QUALITY, quality - amount) : quality;
}

/**
 * Applies a gain without ever going above `MAX_QUALITY`, with the same rule for
 * a quality that is already above it.
 */
function increaseQuality(quality: number, amount: number): number {
  return quality < MAX_QUALITY ? Math.min(MAX_QUALITY, quality + amount) : quality;
}
