const greetings = require('./greetings');

test('greet Ana to return Olá, Ana!', () => {
    expect(greetings('Ana')).toBe('Olá, Ana!');
})
