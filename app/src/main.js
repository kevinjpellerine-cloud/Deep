import { ethers } from "ethers";
import "./style.css";

const CHAIN_ID = 69420;
const DEEP_DECIMALS = 0;
const DEMO_PRIVATE_KEY = ethers.keccak256(ethers.toUtf8Bytes("deep123"));

const app = document.querySelector("#app");
app.innerHTML = `
  <main class="shell">
    <header>
      <div class="mark">D</div>
      <div>
        <p class="eyebrow">CHAIN 69420</p>
        <h1>Deep Wallet</h1>
      </div>
    </header>

    <section class="card download-card">
      <div>
        <p class="label">Deep Wallet app</p>
        <h3>Download the latest release</h3>
        <p class="download-copy">Get the packaged wallet app for Android or desktop.</p>
      </div>
      <a
        class="download-button"
        href="https://github.com/kevinjpellerine-cloud/Deep/releases/latest/download/deep-wallet.zip"
        download
      >
        Download .zip
      </a>
      <a
        class="releases-link"
        href="https://github.com/kevinjpellerine-cloud/Deep/releases"
        target="_blank"
        rel="noreferrer"
      >
        View all releases
      </a>
    </section>

    <section class="card">
      <label for="rpc">RPC URL</label>
      <input id="rpc" value="http://localhost:8545" />
      <button id="connect" type="button">Connect wallet</button>
      <p id="network" class="status">Not connected</p>
    </section>

    <section class="card">
      <h3>MetaMask</h3>
      <p class="wallet-help">
        Add the local DEEP network, then import the demo account using its copied private key.
      </p>
      <button id="add-network" type="button">Add DEEP network to MetaMask</button>
      <button id="copy-key" class="secondary-button" type="button">
        Copy demo account import key
      </button>
      <p id="metamask-status" class="status"></p>
      <p class="warning">
        Demo only: the account key is derived from the public seed "deep123".
        Never send real funds to it.
      </p>
    </section>

    <section class="card balance-card">
      <p class="label">Available balance</p>
      <h2 id="balance">-- DEEP</h2>
      <p id="address" class="address">Connect to show address</p>
    </section>

    <section class="card">
      <h3>Send DEEP</h3>
      <label for="recipient">Recipient</label>
      <input id="recipient" placeholder="0x..." />
      <label for="amount">Amount</label>
      <input id="amount" type="number" min="1" step="1" placeholder="1" />
      <button id="send" type="button" disabled>Send</button>
      <p id="tx" class="status"></p>
    </section>
  </main>
`;

let provider;
let signer;

document.querySelector("#connect").addEventListener("click", async () => {
  const rpc = document.querySelector("#rpc").value.trim();
  const status = document.querySelector("#network");
  signer = undefined;
  document.querySelector("#send").disabled = true;
  try {
    provider = new ethers.JsonRpcProvider(rpc);
    const network = await provider.getNetwork();
    if (Number(network.chainId) !== CHAIN_ID) {
      throw new Error(`Expected chain 69420, received ${network.chainId}`);
    }
    signer = new ethers.Wallet(DEMO_PRIVATE_KEY, provider);
    const balance = await provider.getBalance(signer.address);
    document.querySelector("#address").textContent = signer.address;
    document.querySelector("#balance").textContent = formatDeep(balance);
    document.querySelector("#send").disabled = false;
    status.textContent = `Connected to ${rpc}`;
  } catch (error) {
    status.textContent = error.message;
  }
});

document.querySelector("#add-network").addEventListener("click", async () => {
  const status = document.querySelector("#metamask-status");
  if (!window.ethereum) {
    status.textContent = "MetaMask was not found in this browser.";
    return;
  }

  const rpc = document.querySelector("#rpc").value.trim();
  try {
    await window.ethereum.request({
      method: "wallet_addEthereumChain",
      params: [{
        chainId: ethers.toQuantity(CHAIN_ID),
        chainName: "Deep Local",
        nativeCurrency: {
          name: "DEEP",
          symbol: "DEEP",
          decimals: DEEP_DECIMALS,
        },
        rpcUrls: [rpc],
      }],
    });
    status.textContent =
      "DEEP network added. Import the demo account key to see its balance in MetaMask.";
  } catch (error) {
    status.textContent = error.message;
  }
});

document.querySelector("#copy-key").addEventListener("click", async () => {
  const status = document.querySelector("#metamask-status");
  try {
    await navigator.clipboard.writeText(DEMO_PRIVATE_KEY);
    status.textContent =
      "Demo account import key copied. In MetaMask, import an account using the private key.";
  } catch (error) {
    status.textContent = `Could not copy the demo key: ${error.message}`;
  }
});

document.querySelector("#send").addEventListener("click", async () => {
  const recipient = document.querySelector("#recipient").value.trim();
  const amount = document.querySelector("#amount").value;
  const status = document.querySelector("#tx");
  if (!signer) {
    status.textContent = "Connect the wallet first";
    return;
  }
  try {
    const tx = await signer.sendTransaction({
      to: recipient,
      value: ethers.parseUnits(amount, DEEP_DECIMALS),
    });
    status.textContent = `Submitted ${tx.hash}`;
    await tx.wait();
    status.textContent = `Confirmed ${tx.hash}`;
    const balance = await provider.getBalance(signer.address);
    document.querySelector("#balance").textContent = formatDeep(balance);
  } catch (error) {
    status.textContent = error.shortMessage || error.message;
  }
});

function formatDeep(wei) {
  return `${BigInt(wei).toLocaleString("en-US")} DEEP`;
}
