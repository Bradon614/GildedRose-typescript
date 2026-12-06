import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { describe, expect, it } from 'vitest';
import { buildFixtureOutput } from './fixture/text-fixture';

const GOLDEN_MASTER_FILE = 'test/golden-master/expected-inventory.txt';
const GOLDEN_MASTER_DAYS = 30;

const goldenMasterPath = resolve(process.cwd(), GOLDEN_MASTER_FILE);

/**
 * Golden master: pins the full 30-day inventory of the kata fixture.
 *
 * It was first generated from the legacy implementation, then updated once, on
 * purpose, when the Conjured rule was implemented. Any other difference is a
 * regression.
 *
 * If the reference file is missing, it is written from the current output and
 * the test fails: the new file must be reviewed before being accepted.
 */
describe('Golden master', () => {
  it('matches the recorded 30-day inventory', () => {
    const actual = buildFixtureOutput(GOLDEN_MASTER_DAYS);

    if (!existsSync(goldenMasterPath)) {
      mkdirSync(dirname(goldenMasterPath), { recursive: true });
      writeFileSync(goldenMasterPath, actual, 'utf-8');
      throw new Error(
        `No golden master yet: "${GOLDEN_MASTER_FILE}" was generated. Review it, then run the tests again.`,
      );
    }

    expect(actual).toBe(readFileSync(goldenMasterPath, 'utf-8'));
  });
});
