import { beforeEach, describe, expect, test, vi } from 'vitest';
import { patch, PatchTarget, unpatch } from './patchIINATransport';
import { RPCTransport } from './data/rpc';

describe('patch', () => {
    let original: PatchTarget;
    let target: PatchTarget;
    beforeEach(() => {
        original = {
            onMessage: vi.fn(),
            _emit: vi.fn(),
        };
        target = { ...original };
    });

    test('should assert valid patch target', () => {
        expect(() => patch(false)).toThrowError();
        expect(() => patch({})).toThrowError();
    });

    test('should no-op on second patch call', () => {
        patch(target);
        const onMessage = target.onMessage;
        patch(target);
        expect(target.onMessage).toBe(onMessage);
    });

    test('should throw if listeners registered', () => {
        target.listeners = { foo: 'bar' };
        expect(() => patch(target)).toThrowErrorMatchingInlineSnapshot(
            `[Error: patch: target object already has listeners registered]`
        );
    });

    test('patch should replace functions', () => {
        patch(target);
        expect(target.onMessage).not.toBe(original.onMessage);
        expect(target._emit).not.toBe(original._emit);

        const fooSpy = vi.fn();
        target.onMessage('foo', fooSpy);
        target._emit('foo');
        expect(fooSpy).toHaveBeenCalled();

        expect(original.onMessage).not.toHaveBeenCalled();
        expect(original._emit).not.toHaveBeenCalled();
    });

    test('should support multiple listeners', () => {
        patch(target);
        const listener1 = vi.fn();
        const listener2 = vi.fn();
        target.onMessage('foo', listener1);
        target.onMessage('foo', listener2);
        target._emit('foo');
        expect(listener1).toHaveBeenCalledExactlyOnceWith(undefined);
        expect(listener2).toHaveBeenCalledExactlyOnceWith(undefined);
    });

    test('should support unsubscribing', () => {
        patch(target);
        const listener1 = vi.fn();
        const listener2 = vi.fn();
        const unsub = (target as RPCTransport).onMessage('foo', listener1);
        target.onMessage('foo', listener2);
        unsub();
        target._emit('foo');
        expect(listener1).not.toHaveBeenCalled();
        expect(listener2).toHaveBeenCalledExactlyOnceWith(undefined);
    });

    test('should parse data as JSON', () => {
        patch(target);
        const listener = vi.fn();
        target.onMessage('foo', listener);
        target._emit('foo', `{"foo": 100}`);
        expect(listener).toHaveBeenCalledExactlyOnceWith({ foo: 100 });
    });
});

test('unpatch', () => {
    const original = {
        onMessage: vi.fn(),
        _emit: vi.fn(),
    };
    const target = { ...original };
    patch(target);
    const patchedOnMessage = vi.fn();
    target.onMessage = patchedOnMessage;
    unpatch(target);
    expect(target.onMessage).toBe(original.onMessage);
    expect(target._emit).toBe(original._emit);
    target.onMessage('foo');
    expect(patchedOnMessage).not.toHaveBeenCalled();
});
