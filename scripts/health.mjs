import { ethers } from "ethers";

const rpc = process.env.DEEP_RPC || "http://127.0.0.1:8545";

try {
  const provider = new ethers.JsonRpcProvider(rpc);
  const network = await provider.getNetwork();
  const blockNumber = await provider.getBlockNumber();
  console.log(JSON.stringify({
    rpc,
    chainId: Number(network.chainId),
    blockNumber,
  }, null, 2));
} catch (error) {
  console.error(`Deep RPC unavailable at ${rpc}`);
  process.exit(1);
}
