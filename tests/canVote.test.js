const canVote = require('./canVote');

test('verifica se a idade permite votar', () => {
    expect(canVote(20)).toBe("pode votar");
})

test('verifica se a idade não permite votar', () => {
    expect(canVote(16)).toBe("não pode votar");
})
