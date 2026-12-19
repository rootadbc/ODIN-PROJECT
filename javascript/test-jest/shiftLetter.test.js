import caesarCipher from './shiftLetter';

test ('wraps z to a ', () => {
    expect(caesarCipher('xyz', 3)).toBe('abc');
});

test ('keeps capital letters', () => {
    expect(caesarCipher('HeLLo', 3)).toBe('KhOOr');
});

test ('leaves punctuation', () => {
    expect(caesarCipher('Hello, World!', 3)).toBe('Khoor, Zruog!');
});