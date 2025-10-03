const Table = require('cli-table3');

class StatsTracker {
    constructor() {
        this.stayed = { rounds: 0, wins: 0 };
        this.switched = { rounds: 0, wins: 0 };
    }

    recordGame(didWin, didSwitch) {
        if (didSwitch) {
            this.switched.rounds++;
            if (didWin) this.switched.wins++;
        } else {
            this.stayed.rounds++;
            if (didWin) this.stayed.wins++;
        }
    }

    display(theoreticalProbs) {
        const table = new Table({
            head: ['Game results', 'Rick switched', 'Rick stayed'],
            colWidths: [15, 15, 15],
            style: { head: ['cyan'] }
        });

        const pEstimateSwitched = this.switched.rounds > 0 ? (this.switched.wins / this.switched.rounds).toFixed(3) : '?';
        const pEstimateStayed = this.stayed.rounds > 0 ? (this.stayed.wins / this.stayed.rounds).toFixed(3) : '?';

        table.push(
            ['Rounds', this.switched.rounds, this.stayed.rounds],
            ['Wins', this.switched.wins, this.stayed.wins],
            ['P (estimate)', pEstimateSwitched, pEstimateStayed],
            ['P (exact)', theoreticalProbs.switch.toFixed(3), theoreticalProbs.stay.toFixed(3)]
        );

        console.log("\n           GAME STATS");
        console.log(table.toString());
    }
}

module.exports = StatsTracker;