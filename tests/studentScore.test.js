const studentScore = require('./studentScore');

test('verifica se a nota 6 é aprovado', () => {
    expect(studentScore(6)).toBe("reprovado");
})

test('verifica se a nota 8 é aprovado', () => {
    expect(studentScore(8)).toBe("aprovado");
})
