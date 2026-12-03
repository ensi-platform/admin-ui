import { describe, expect, it } from 'vitest';

import { cssDurationMs, isSameOrder, reorderItemIds, slideOffset } from '../utils';

describe('slideOffset', () => {
    it('keeps a row that did not move', () => {
        expect(slideOffset(12, 12)).toBe(0);
    });

    it('shifts a row up by the distance it jumped down', () => {
        expect(slideOffset(0, 40)).toBe(-40);
    });

    it('does not shift a row that was not on screen yet', () => {
        expect(slideOffset(undefined, 40)).toBe(0);
    });
});

describe('isSameOrder', () => {
    it('is true only for the same ids in the same order', () => {
        expect(isSameOrder(['a', 'b'], ['a', 'b'])).toBe(true);
        expect(isSameOrder(['a', 'b'], ['b', 'a'])).toBe(false);
        expect(isSameOrder(['a'], ['a', 'b'])).toBe(false);
    });
});

describe('cssDurationMs', () => {
    it('reads milliseconds and seconds', () => {
        expect(cssDurationMs('200ms')).toBe(200);
        expect(cssDurationMs('0.2s')).toBe(200);
    });
});

describe('reorderItemIds', () => {
    it('moves an item before the drop target', () => {
        expect(reorderItemIds(['name', 'date', 'price'], ['price'], 'name', 'before')).toEqual([
            'price',
            'name',
            'date',
        ]);
    });

    it('moves an item after the drop target', () => {
        expect(reorderItemIds(['name', 'date', 'price'], ['name'], 'price', 'after')).toEqual([
            'date',
            'price',
            'name',
        ]);
    });

    it('leaves the order unchanged when the drop is on the dragged item', () => {
        expect(reorderItemIds(['name', 'date'], ['name'], 'name', 'on')).toEqual(['name', 'date']);
    });

    it('leaves the order unchanged when the target is unknown', () => {
        expect(reorderItemIds(['name', 'date'], ['name'], 'missing', 'before')).toEqual(['name', 'date']);
    });
});
