const FairRandom = require('./FairRandom');
const UserInput = require('./UserInput');
const StatsTracker = require('./StatsTracker');

class GameController {
    constructor(numBoxes, mortyInstance) {
        this.numBoxes = numBoxes;
        this.morty = mortyInstance;
        this.stats = new StatsTracker();
        this.fairRandom = new FairRandom();
    }

    async start() {
        let playAgain = true;
        while (playAgain) {
            await this.runRound();
            const answer = await UserInput.prompt("Morty: do you wanna play another round, Rick? (y/n): ");
            playAgain = answer.toLowerCase() === 'y';
        }
        
        console.log("Morty: Okay... uh, bye!");
        const theoreticalProbs = this.morty.calculateTheoreticalProbabilities();
        this.stats.display(theoreticalProbs);
        UserInput.close();
    }

    async runRound() {
        console.log(`\nMorty: Oh geez, Rick, I'm gonna hide your portal gun in one of the ${this.numBoxes} boxes, okay?`);
        

        this.fairRandom.generateHmac();
        const rickNumber1 = await UserInput.getNumber(`Rick, enter your number [0,${this.numBoxes}) so I can't cheat: `, this.numBoxes);
        const { fairNumber: prizeBox } = this.fairRandom.revealAndGetNumber(rickNumber1, this.numBoxes);
        console.log(`Morty:okay, I hid the gun in box #${prizeBox}. Shhh.`);


        const rickInitialChoice = await UserInput.getNumber(`Rick: What’s your guess [0,${this.numBoxes})? `, this.numBoxes);

        let rickFinalChoice = rickInitialChoice;
        let didSwitch = false;


        const { shouldOpen, boxesToOpen } = this.morty.decideAndOpen(rickInitialChoice, prizeBox);
        
        if (shouldOpen) {
            console.log(`Morty: Alright, Rick, I'll open ${boxesToOpen.length} box(es) for ya. I'm opening box(es): ${boxesToOpen.join(', ')}.`);
            const remainingBox = Array.from({ length: this.numBoxes }, (_, i) => i)
                .find(i => i !== rickInitialChoice && !boxesToOpen.includes(i));
            
            console.log(`Morty: The only other box is #${remainingBox}.`);
            const switchChoice = await UserInput.getNumber(`Morty: You can switch to box #${remainingBox} (enter 0), or stick with #${rickInitialChoice} (enter 1). `, 2);
            
            if (switchChoice === 0) {
                rickFinalChoice = remainingBox;
                didSwitch = true;
                console.log(`Rick: Fine, I'll switch to box #${rickFinalChoice}.`);
            } else {
                console.log(`Rick: I'm sticking with my gut, Morty. Box #${rickFinalChoice}.`);
            }
        } else {
             console.log("Morty: You know what, Rick? I'm not gonna open any boxes. Let's just see what you got.");
        }
        console.log(`\nMorty: The portal gun was in box #${prizeBox}. You chose box #${rickFinalChoice}.`);
        const didWin = rickFinalChoice === prizeBox;
        if (didWin) {
            console.log("Morty:You won");
        } else {
            console.log("Morty:you lost");
        }

        this.stats.recordGame(didWin, didSwitch);
    }
}

module.exports = GameController;