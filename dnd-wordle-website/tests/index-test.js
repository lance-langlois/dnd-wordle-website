import test from 'node:test'
import assert from 'node:assert';
import { getDay } from '../backend/index.js';

test('gets today\'s date in UTC', () => {
    const day = getDay();
    assert.ok(day instanceof Date, true);
});

test('correct EPOCH time', () => {
    const outputEPOCH = getDay();
    console.log(outputEPOCH);
});
