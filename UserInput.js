const readline = require('readline');

class UserInput {
    static #rl = readline.createInterface({
        input: process.stdin,
        output: process.stdout
    });

    static prompt(query) {
        return new Promise(resolve => this.#rl.question(query, resolve));
    }

    static async getNumber(query, max) {
        while (true) {
            const input = await this.prompt(query);
            const number = parseInt(input, 10);
            if (!isNaN(number) && number >= 0 && number < max) {
                return number;
            }
            console.log(`Morty: Oh geez, Rick, that's not right. Enter a whole number from 0 to ${max - 1}.`);
        }
    }
    
    static close() {
        this.#rl.close();
    }
}

module.exports = UserInput;