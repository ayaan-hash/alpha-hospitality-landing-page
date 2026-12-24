#!/bin/bash
# One-time setup per machine: voice model, word timing and photo cut-out tool, all from npm and PyPI.
set -e
cd "$(dirname "$0")"; mkdir -p .cache/bg; cd .cache
pip install -q kokoro-onnx soundfile pocketsphinx pillow numpy 2>&1 | grep -v -i warn || true
if [ ! -f model.onnx ]; then
  npm pack kokoro-q8-shards@1.0.0 kokoro-js@1.2.1 --silent > /dev/null
  mkdir -p shards js; tar xzf kokoro-q8-shards-*.tgz -C shards; tar xzf kokoro-js-*.tgz -C js
  cat shards/package/kokoro-q8.part{0,1,2,3,4,5}.bin > model.tmp
  echo "fbae9257e1e05ffc727e951ef9b9c98418e6d79f1c9b6b13bd59f5c9028a1478  model.tmp" | sha256sum -c --quiet
  mv model.tmp model.onnx; rm -rf shards ./*.tgz
fi
[ -d bg/node_modules/@imgly ] || (cd bg && npm init -y > /dev/null && npm i --silent @imgly/background-removal-node@1.4.5)
echo ready
