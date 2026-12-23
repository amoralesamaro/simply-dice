import assert from 'node:assert/strict';
import test from 'node:test';
import { useRoll } from '../src/composables/useRoll.ts';

test('tap and shake bursts start only one roll until the last die lands', () => {
    let starts = 0;
    const { isRolling, tryRoll, finishRoll } = useRoll(() => {
        starts += 1;
        return true;
    });
    assert.equal(tryRoll(), true);
    for (let i = 0; i < 20; i++) assert.equal(tryRoll(), false);
    assert.equal(isRolling.value, true);
    assert.equal(starts, 1);
    finishRoll();
    assert.equal(isRolling.value, false);
    assert.equal(tryRoll(), true);
    assert.equal(starts, 2);
});

test('a tap before the renderer is ready leaves the next roll available', () => {
    let ready = false;
    const { isRolling, tryRoll } = useRoll(() => ready);
    assert.equal(tryRoll(), false);
    assert.equal(isRolling.value, false);
    ready = true;
    assert.equal(tryRoll(), true);
});
