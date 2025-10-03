class MortyLoader {
    static load(path, className, numBoxes) {
        try {
            const MortyModule = require(path);
            const MortyClass = MortyModule[className];
            
            if (!MortyClass) {
                throw new Error(`Class '${className}' not found in file '${path}'.`);
            }

            return new MortyClass(numBoxes);
        } catch (error) {
            throw new Error(`Failed to load Morty: ${error.message}`);
        }
    }
}

module.exports = MortyLoader;