const convertToCapitalCase = require('./convertToCapitalCase');

test('converts "ola" to "OLA"', () => {
    expect(convertToCapitalCase('ola')).toBe('OLA');
})
