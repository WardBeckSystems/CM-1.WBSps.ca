# Test: CM-1 CHORDS

This module has no test of its own. It is drawn by the SCANALYZERS bucket, and the bucket's test checks it.

## Automated test

Run this command in the XTM ([XTM.WBSps.ca](https://github.com/WardBeckSystems/XTM.WBSps.ca)):

```sh
node tools/module-test.mjs Scanalyzers.WBSps.ca
```

The test of [Scanalyzers.WBSps.ca](https://github.com/WardBeckSystems/CM-1-Scanalyzers.WBSps.ca) (its `TEST.md`) opens the
rack headless and checks that CM-1 shows, with no part out of its module and no script error.

`npx tsc --noEmit -p .` in the XTM checks the types of `web/CM-1.ts`.

## Test by hand

See the steps in the `TEST.md` of Scanalyzers.WBSps.ca.

Last test by hand: no record.
