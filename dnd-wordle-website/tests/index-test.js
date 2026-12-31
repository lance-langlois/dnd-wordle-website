import test from 'node:test'
import assert from 'node:assert';
import 'dotenv/config'
import { getDay } from '../backend/index.js';

test('sends out correct output', () => {
    const midnight = getDay();
    
    assert.equal(typeof midnight === 'number', true);
});

test('correct midnight time', () => {
    const outputMidnight = getDay();
    console.log(outputMidnight);
});
