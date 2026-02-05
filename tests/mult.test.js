const mult = require('./mult');

test('multiplies 5 * 2 to equal 10', () => {
    expect(mult(5, 2)).toBe(10);
})
