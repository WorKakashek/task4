const fs = require('fs');
const path = require('path');

class ArgumentParser {
    static parse(argv) {
        const args = argv.slice(2);

        if (args.length !== 3) {
            this.throwError(
                "Incorrect number of arguments provided.",
                "You must provide exactly three arguments: number of boxes, path to Morty file, and Morty class name."
            );
        }

        const [numBoxesStr, mortyPath, mortyClassName] = args;
        const numBoxes = parseInt(numBoxesStr, 10);

        if (isNaN(numBoxes) || numBoxes <= 2) {
            this.throwError(
                "Invalid number of boxes.",
                "The first argument must be an integer greater than 2."
            );
        }

        const resolvedPath = path.resolve(mortyPath);
        if (!fs.existsSync(resolvedPath)) {
            this.throwError(
                `Morty file not found at '${mortyPath}'.`,
                "Please ensure the path to the Morty implementation is correct."
            );
        }
        
        return { numBoxes, mortyPath: resolvedPath, mortyClassName };
    }

    static throwError(message, hint) {
        const usage = "Example: node main.js 3 ./morties/ClassicMorty.js ClassicMorty";
        throw new Error(`${message}\nHint: ${hint}\nUsage: ${usage}`);
    }
}

module.exports = ArgumentParser;