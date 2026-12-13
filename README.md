# Deep Network

Deep is an EVM-compatible public blockchain network with chain ID `69420`.
The native currency is `DEEP`, and one DEEP is `10^18` wei.

The genesis wallet is funded with `1,000,000,000,000 DEEP` (one trillion DEEP).
Its private key is derived from the seed text `deep123` for demonstration and
testing. Replace this key before any real public deployment.

## Start the blockchain

Requirements: Docker, Docker Compose, and Node.js 20+.

```bash
npm install
npm run genesis
npm run chain
npm run health
```

The RPC endpoint will be available at `http://localhost:8545`.

## Run the wallet app

```bash
cd app
npm install
npm run dev
```

Open `http://localhost:5173` and enter the RPC URL
`http://localhost:8545`.

## Android

The app is a Progressive Web App and can be wrapped for Google Play with
Android Trusted Web Activity (TWA). A public HTTPS RPC and app URL are required
for a Play Store release.
