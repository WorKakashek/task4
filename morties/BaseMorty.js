class BaseMorty {
    constructor(numBoxes) {
        if (this.constructor === BaseMorty) {
            throw new Error("Abstract classes can't be instantiated.");
        }
        this.numBoxes = numBoxes;
    }

    /**
     * Decides if Morty should open N-2 boxes and which ones.
     * @param {number} rickChoice - The box Rick initially chose.
     * @param {number} prizeBox - The box with the portal gun.
     * @returns {{shouldOpen: boolean, boxesToOpen: number[]}}
     */
    decideAndOpen(rickChoice, prizeBox) {
        throw new Error("Method 'decideAndOpen()' must be implemented.");
    }

    /**
     * Calculates the theoretical probabilities of winning for this Morty's strategy.
     * @returns {{stay: number, switch: number}}
     */
    calculateTheoreticalProbabilities() {
        throw new Error("Method 'calculateTheoreticalProbabilities()' must be implemented.");
    }
}

module.exports = BaseMorty;