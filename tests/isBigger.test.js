const isBigger = require('./isBigger');

test('verifica se a idade é maior que 18', () => {
    expect(isBigger(20)).toBe("maior");
})

test('verifica se a idade é menor que 18', () => {
    expect(isBigger(16)).toBe("menor");
})
