# Deep Network

Deep is an EVM-compatible public blockchain network with chain ID `69420`.
The native currency is `DEEP`, and one DEEP equals one wei (zero decimal places).

The genesis wallet is funded with `1,000,000,000,000 DEEP`. Its private key is
derived from the public seed text `deep123`. This is a demo account only; never
use it for real funds or deploy this genesis as a production network.

## Start the blockchain

Requirements: Docker, Docker Compose, and Node.js 20+.

```bash
npm install
npm run genesis
npm run chain
npm run health
```

The RPC endpoint will be available at `http://localhost:8545`.
If this checkout already has chain data from an earlier genesis, stop the node
and back up or remove `chain/geth` before starting again; changing genesis does
not update an already initialized chain.

## Run the wallet app

```bash
cd app
npm install
npm run dev
```

Open `http://localhost:5173`; the wallet connects to `http://localhost:8545` by
default. Connect the wallet to see the genesis account's DEEP balance.

## MetaMask

Use the wallet's **Add DEEP network to MetaMask** button while MetaMask is
available in the browser. Then use **Copy demo account import key** and import
that key in MetaMask to view the funded account. The key is publicly derivable
from `deep123`; never use it for real funds.

## GitHub Pages

GitHub Pages can host the static wallet UI, but it does not run the blockchain
or provide an RPC endpoint. The wallet defaults to `http://localhost:8545`,
which only works when a DEEP node is running on the same device. For a public
wallet, enter a separately hosted RPC URL that serves chain ID `69420`.

The DEEP account in this project is a demo account derived from the public seed
`deep123`; do not use it for real funds.

## GitHub Releases

Push a version tag to publish a release:

```bash
git tag v1.0.0
git push origin v1.0.0
```

The release workflow publishes the built wallet archive, genesis file, and
SHA-256 checksums under **Releases**.
