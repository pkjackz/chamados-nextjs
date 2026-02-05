const isPositive = require('./isPositive');

test('verifica se o número é positivo', () => {
    expect(isPositive(5)).toBe("positivo");
})
