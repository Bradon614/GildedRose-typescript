/**
 * TextTest fixture, kept runnable from the command line:
 *
 *   npm run golden-master -- 30
 *
 * All the rendering lives in `test/fixture/text-fixture.ts`; this file only
 * wires it to the command line, so importing it has no side effect.
 */
import { buildFixtureOutput, DEFAULT_FIXTURE_DAYS } from './fixture/text-fixture';

const days = process.argv.length > 2 ? Number(process.argv[2]) : DEFAULT_FIXTURE_DAYS;

console.log('OMGHAI!');
process.stdout.write(buildFixtureOutput(days));
