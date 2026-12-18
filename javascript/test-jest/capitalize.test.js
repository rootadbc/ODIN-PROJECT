import capitalize from './capitalize.js';

test('makes first letter big', () => {
    expect(capitalize('cave')).toBe('Cave');
});

test( 'empty text does not crash', () => {
    expect(capitalize('')).toBe('');
});