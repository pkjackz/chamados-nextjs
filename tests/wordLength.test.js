const wordLength = require('./wordLength');

test('verifica o tamanho da palavra "banana"', () => {
    expect(wordLength('banana')).toBe(6);
})

test('verifica o tamanho da palavra "teste"', () => {
    expect(wordLength('teste')).toBe(5);
})
