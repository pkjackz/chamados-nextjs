const average = require('./average');

test('calcula a média de 4 e 6 para igualar 7', () => {
    expect(average(6, 8)).toBe(7);
})
