#!/usr/bin/env bash
set -euox pipefail
main() {
    mkdir -p ./c-build
    podman run \
        --rm \
        -v $(pwd):/src \
        docker.io/emscripten/emsdk:4.0.14 \
        bash /src/cpp_wasm/build.sh
        # tail -f /dev/null
}
main