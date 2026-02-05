function canVote(age) {
    if (age >= 18) {
        return "pode votar";
    } else {
        return "não pode votar";
    }
}

module.exports = canVote;
