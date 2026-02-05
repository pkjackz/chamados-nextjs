const sum = require('./sum');

test('adds 2 + 3 to equal 5', () => {
    expect(sum(2, 3)).toBe(5);
})

test('adds 10 + 5 to equal 15', () => {
    expect(sum(10, 5)).toBe(15);
})
