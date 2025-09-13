// This is the high-level abstraction layer for the robots.txt WASM module.
// It hides the Emscripten-specific details and exposes a clean, modern API.

// The EXPORT_NAME we defined in CMakeLists.txt is 'createRobotsModule'.
// The EXPORT_ES6=1 flag makes the generated robots.js a standard ES6 module.
import createRobotsModule from './c-build/robots.js';

// We immediately start loading the WASM module.
const wasmModulePromise = createRobotsModule();

/**
 * A high-level, easy-to-use JavaScript wrapper for the C++ RobotsMatcher.
 */
export class RobotsMatcher {
    /**
     * @private
     * The low-level matcher instance from the WASM module.
     */
    _internalMatcher;

    /**
     * The constructor is private because initialization is asynchronous.
     * Use the static `create()` method instead.
     * @param {any} internalMatcher - The low-level matcher instance.
     */
    constructor(internalMatcher) {
        if (!internalMatcher) {
            throw new Error("RobotsMatcher cannot be instantiated directly. Use RobotsMatcher.create() instead.");
        }
        this._internalMatcher = internalMatcher;
    }

    /**
     * Asynchronously creates and initializes a new RobotsMatcher instance.
     * @returns {Promise<RobotsMatcher>}
     */
    static async create() {
        const Module = await wasmModulePromise;
        const internalMatcher = new Module.RobotsWasmMatcher();
        return new RobotsMatcher(internalMatcher);
    }

    /**
     * Checks if a user-agent is allowed to access a URL based on robots.txt content.
     * @param {string} robotsTxtContent - The full content of the robots.txt file.
     * @param {string} userAgent - The user-agent string of the bot.
     * @param {string} url - The full URL to check.
     * @returns {boolean} - True if access is allowed, false otherwise.
     */
    isAllowed(robotsTxtContent, userAgent, url) {
        return this._internalMatcher.isAllowed(robotsTxtContent, userAgent, url);
    }

    /**
     * After an `isAllowed` check, this returns the line number of the rule that made the decision.
     * @returns {number} - The line number of the deciding rule.
     */
    getMatchingLine() {
        return this._internalMatcher.getMatchingLine();
    }

    /**
     * Cleans up the underlying WASM object. Call this when you're done with the instance.
     */
    delete() {
        this._internalMatcher.delete();
    }
}
