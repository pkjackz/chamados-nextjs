const firstLetter = require('./firstLetter');

test('retorna a primera letra de "casa"', () => {
    expect(firstLetter('casa')).toBe('c');
})
