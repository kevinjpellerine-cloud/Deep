import { ethers } from "ethers";

const seed = process.argv[2] || "deep123";
const privateKey = ethers.keccak256(ethers.toUtf8Bytes(seed));
const wallet = new ethers.Wallet(privateKey);

console.log(JSON.stringify({
  address: wallet.address,
  privateKey,
  seed,
}, null, 2));
