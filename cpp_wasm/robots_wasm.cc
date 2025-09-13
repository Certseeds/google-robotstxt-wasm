#include <emscripten/bind.h>
#include "../robots.h"

using namespace emscripten;
using namespace googlebot;

// This is a wrapper class to hold the RobotsMatcher instance.
class RobotsWasmMatcher {
public:
    RobotsWasmMatcher() : matcher_() {}

    // This method wraps the OneAgentAllowedByRobots method.
    bool isAgentAllowed(const std::string& robotstxt,
                        const std::string& useragent, const std::string& url) {
        return matcher_.OneAgentAllowedByRobots(robotstxt, useragent, url);
    }
    int matching_line() const{
        return matcher_.matching_line();
    }
private:
    RobotsMatcher matcher_;
};

// Using Embind to expose the RobotsWasmMatcher class and its methods to JavaScript.
EMSCRIPTEN_BINDINGS(my_module) {
    class_<RobotsWasmMatcher>("RobotsWasmMatcher")
        .constructor<>()
        .function("isAgentAllowed", &RobotsWasmMatcher::isAgentAllowed)
        .function("matching_line", &RobotsWasmMatcher::matching_line);
}