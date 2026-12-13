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

## Android / F-Droid

The app is a Progressive Web App intended for Android distribution through
F-Droid and direct APK releases from GitHub.

Distribution is limited to F-Droid and GitHub. F-Droid and GitHub builds
require a public HTTPS RPC and app URL.

## GitHub Releases

Push a version tag to publish a release:

```bash
git tag v1.0.0
git push origin v1.0.0
```

The release workflow publishes the built wallet archive, genesis file, and
SHA-256 checksums under **Releases**.
