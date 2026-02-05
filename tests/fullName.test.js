const fullName = require('./fullName')

test('combina nome e sobrenome para formar nome completo', () => {
    expect(fullName('Ana', 'Silva')).toBe('Ana Silva');
})
