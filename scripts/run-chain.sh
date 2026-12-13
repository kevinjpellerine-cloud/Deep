#!/usr/bin/env bash
set -euo pipefail

cd "$(dirname "$0")/.."
npm run genesis >/dev/null

docker rm -f deep-node >/dev/null 2>&1 || true
docker run --rm \
  -v "$PWD/chain:/chain" \
  -v "$PWD/chain/geth:/root/.ethereum" \
  ethereum/client-go:v1.10.26 \
  init --datadir=/root/.ethereum /chain/genesis.json >/dev/null

docker run -d --name deep-node --restart unless-stopped \
  -p 8545:8545 \
  -p 30303:30303 \
  -p 30303:30303/udp \
  -v "$PWD/chain:/chain" \
  -v "$PWD/chain/geth:/root/.ethereum" \
  ethereum/client-go:v1.10.26 \
  --datadir=/root/.ethereum \
  --networkid=69420 \
  --http \
  --http.addr=0.0.0.0 \
  --http.port=8545 \
  '--http.api=eth,net,web3,miner' \
  '--http.corsdomain=*' \
  '--http.vhosts=*' \
  --nodiscover \
  --mine \
  --miner.etherbase=0x6AbF959F14adE958d7d8F93b1fAb30C90ed7a88e \
  --miner.threads=1

echo "Deep node started at http://127.0.0.1:8545"
