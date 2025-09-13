#include <emscripten/bind.h>
#include "../robots.h"

#include <string>

using namespace emscripten;
using namespace googlebot;

// This C++ class is the thin wrapper that will be exposed to JavaScript.
class RobotsWasmMatcher {
public:
    RobotsWasmMatcher() : matcher_() {}

    // This method directly wraps the real 3-argument OneAgentAllowedByRobots method.
    bool isAllowed(const std::string& robots_content, const std::string& user_agent, const std::string& url) {
        return matcher_.OneAgentAllowedByRobots(robots_content, user_agent, url);
    }

    // This method wraps the matching_line method.
    int getMatchingLine() const {
        return matcher_.matching_line();
    }

private:
    RobotsMatcher matcher_;
};

// Using Embind to expose the C++ class and its methods to JavaScript.
EMSCRIPTEN_BINDINGS(my_module) {
    class_<RobotsWasmMatcher>("RobotsWasmMatcher")
        .constructor<>()
        .function("isAllowed", &RobotsWasmMatcher::isAllowed)
        .function("getMatchingLine", &RobotsWasmMatcher::getMatchingLine);
}
