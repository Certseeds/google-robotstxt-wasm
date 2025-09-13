#!/usr/bin/env bash
set -euox pipefail
main(){
    mkdir -p dist
    mkdir -p dist/c-build
    cp ./robots_wasm_api.js ./dist/robots_wasm_api.js
    cp ./c-build/robots.js ./dist/c-build/robots.js
    cp ./c-build/robots.wasm ./dist/c-build/robots.wasm
}
main
