const BaseMorty = require('./BaseMorty');

class EvilMorty extends BaseMorty {
    decideAndOpen(rickChoice, prizeBox) {
        if (rickChoice === prizeBox) {
            const boxesToOpen = [];
            let count = 0;
            for (let i = 0; i < this.numBoxes && count < this.numBoxes - 2; i++) {
                if (i !== rickChoice) {
                    boxesToOpen.push(i);
                    count++;
                }
            }
            return { shouldOpen: true, boxesToOpen };
        }
        
        return { shouldOpen: false, boxesToOpen: [] };
    }

    calculateTheoreticalProbabilities() {
        const probStay = 1 / this.numBoxes;
        const probSwitch = 0;
        return { stay: probStay, switch: probSwitch };
    }
}

module.exports = { EvilMorty };