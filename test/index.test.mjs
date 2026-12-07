import test from 'node:test';
import assert from 'node:assert/strict';
import * as mod from '../index.mjs';

test('datacloud-ts-healthcheck-rollup', async () => {
  assert.equal(mod.aggregateHealth({ db: 'healthy', cache: 'healthy' }).httpCode, 200);
});
