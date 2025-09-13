#!/usr/bin/env bash
set -euox pipefail
main(){
    pwd
    cd ./c-build
    ls -al
    emcmake cmake ..
    make
    ls -al
    cd ..
    pwd
}
main
