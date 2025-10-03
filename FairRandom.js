const crypto = require('crypto');

class FairRandom {
    constructor() {
        this.mortyKey = null;
    }

    /**
     * 
     * @returns {string} 
     */
    generateHmac() {
        this.mortyKey = crypto.randomBytes(32).toString('hex');
        const hmac = crypto.createHmac('sha256', this.mortyKey).update('').digest('hex');
        console.log(`Morty: My HMAC is ${hmac.toUpperCase()}`);
        return hmac;
    }

    /**
     * 
     * @param {number} rickNumber
     * @param {number} max
     * @returns {{key: string, fairNumber: number}} 
     */
    revealAndGetNumber(rickNumber, max) {
        if (!this.mortyKey) {
            throw new Error("HMAC must be generated before revealing the key.");
        }

        console.log(`Morty: Aww man, my random key is ${this.mortyKey.toUpperCase()}`);
        
    
        const mortyNumber = parseInt(this.mortyKey.substring(0, 8), 16);
        const fairNumber = (rickNumber + mortyNumber) % max;
        
        console.log(`Morty: So the fair number is (${rickNumber} + ${mortyNumber}) % ${max} = ${fairNumber}.`);
        
        const result = { key: this.mortyKey, fairNumber };
        this.mortyKey = null; 
        return result;
    }
}

module.exports = FairRandom;