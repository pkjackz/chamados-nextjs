const evenOdd = require('./evenOdd');

test('verifica se 4 é par', () => {
    expect(evenOdd(4)).toBe("par");
})

test('verifica se 7 é ímpar', () => {
    expect(evenOdd(7)).toBe("ímpar");
})
