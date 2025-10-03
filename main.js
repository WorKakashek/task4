const ArgumentParser = require('./ArgumentParser');
const MortyLoader = require('./MortyLoader');
const GameController = require('./GameController');

class App {
    static async main() {
        try {

            const config = ArgumentParser.parse(process.argv);


            const mortyInstance = MortyLoader.load(config.mortyPath, config.mortyClassName, config.numBoxes);


            const game = new GameController(config.numBoxes, mortyInstance);
            await game.start();

        } catch (error) {
            console.error(`\nError: ${error.message}\n`);
            process.exit(1);
        }
    }
}

App.main();