#!/bin/bash
export NODE_OPTIONS=--openssl-legacy-provider

if [ "$1" == "--analyze" ]; then
  export ANALYZE=1
fi

umi build
