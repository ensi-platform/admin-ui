/** Pixels a row must travel so it still looks like it is in the previous place. */
export const slideOffset = (previousTop: number | undefined, nextTop: number) => {
    if (previousTop == null || previousTop === nextTop) {
        return 0;
    }

    return previousTop - nextTop;
};

/** Same ids in the same order. */
export const isSameOrder = (left: readonly string[], right: readonly string[]) =>
    left.length === right.length && left.every((id, index) => id === right[index]);

/** `200ms` / `0.2s` to milliseconds. Anything else is the normal duration. */
export const cssDurationMs = (value: string) => {
    const trimmed = value.trim();

    if (trimmed.endsWith('ms')) {
        return Number.parseFloat(trimmed);
    }

    if (trimmed.endsWith('s')) {
        return Number.parseFloat(trimmed) * 1000;
    }

    return 200;
};

/** Moves `keys` before or after `targetKey`. A drop onto the dragged id is a no-op. */
export const reorderItemIds = (
    order: readonly string[],
    keys: readonly string[],
    targetKey: string,
    position: 'before' | 'after' | 'on'
) => {
    if (position === 'on') {
        return [...order];
    }

    const moving = new Set(keys);
    const moved = order.filter(id => moving.has(id));
    const rest = order.filter(id => !moving.has(id));
    const index = rest.indexOf(targetKey);

    if (index < 0 || moved.length === 0) {
        return [...order];
    }

    const insertAt = position === 'before' ? index : index + 1;

    return [...rest.slice(0, insertAt), ...moved, ...rest.slice(insertAt)];
};
