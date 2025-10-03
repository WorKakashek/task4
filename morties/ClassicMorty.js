const BaseMorty = require('./BaseMorty');

class ClassicMorty extends BaseMorty {
    decideAndOpen(rickChoice, prizeBox) {
        const boxesToOpen = [];
        let count = 0;
        
        for (let i = 0; i < this.numBoxes && count < this.numBoxes - 2; i++) {
            if (i !== rickChoice && i !== prizeBox) {
                boxesToOpen.push(i);
                count++;
            }
        }
        
        return { shouldOpen: true, boxesToOpen };
    }

    calculateTheoreticalProbabilities() {
        const probStay = 1 / this.numBoxes;
        const probSwitch = (this.numBoxes - 1) / this.numBoxes;
        return { stay: probStay, switch: probSwitch };
    }
}


module.exports = { ClassicMorty };