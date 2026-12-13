import { mkdir, writeFile } from "node:fs/promises";
import { ethers } from "ethers";

const seed = "deep123";
const privateKey = ethers.keccak256(ethers.toUtf8Bytes(seed));
const wallet = new ethers.Wallet(privateKey);
const trillion = 10n ** 12n;
const weiPerDeep = 10n ** 18n;
const balance = trillion * weiPerDeep;

const genesis = {
  config: {
    chainId: 69420,
    homesteadBlock: 0,
    eip150Block: 0,
    eip155Block: 0,
    eip158Block: 0,
    byzantiumBlock: 0,
    constantinopleBlock: 0,
    petersburgBlock: 0,
    istanbulBlock: 0,
    berlinBlock: 0,
    londonBlock: 0,
    ethash: {},
  },
  difficulty: "0x1",
  gasLimit: "0x1C9C380",
  extraData: "0x",
  alloc: {
    [wallet.address.slice(2).toLowerCase()]: {
      balance: "0x" + balance.toString(16),
    },
  },
};

await mkdir("chain", { recursive: true });
await writeFile("chain/genesis.json", JSON.stringify(genesis, null, 2) + "\n");
await writeFile(
  "chain/wallet.json",
  JSON.stringify({ address: wallet.address, privateKey }, null, 2) + "\n",
);
await mkdir("chain/geth/keystore", { recursive: true });
await writeFile("chain/password.txt", "deep123\n");
const encrypted = await wallet.encrypt("deep123");
await writeFile(
  `chain/geth/keystore/deep-${wallet.address.slice(2).toLowerCase()}.json`,
  encrypted,
);

console.log(`Chain ID: 69420`);
console.log(`Genesis address: ${wallet.address}`);
console.log(`Genesis balance: ${trillion} DEEP`);
