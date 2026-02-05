const sub = require('./sub');

test('subtracts 10 - 4 to equal 6', () => {
    expect(sub(10, 4)).toBe(6);
})
