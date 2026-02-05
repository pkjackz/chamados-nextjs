const minorNumber = require('./minorNumber');

test('retorna o menor número entre 3 e 7', () => {
    expect(minorNumber(3, 7)).toBe(3);
})
