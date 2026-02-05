const canEnterInGame = require('./canEnterInGame');

test('permite entrada no jogo para idade 15', () => {
    expect(canEnterInGame(15)).toBe(true);
})

test('permite entrada no jogo para idade 12', () => {
    expect(canEnterInGame(12)).toBe(true);
})
