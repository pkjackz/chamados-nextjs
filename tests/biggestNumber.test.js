const biggestNumber = require('./biggestNumber');

test('retorna o maior número entre 10 e 5', () => {
    expect(biggestNumber(10, 5)).toBe(10);
})
