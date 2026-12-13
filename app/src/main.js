import { ethers } from "ethers";
import "./style.css";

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
      <input id="rpc" value="http://127.0.0.1:8545" />
      <button id="connect" type="button">Connect wallet</button>
      <p id="network" class="status">Not connected</p>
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
      <input id="amount" type="number" min="0" step="0.000001" placeholder="0.0" />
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
  try {
    provider = new ethers.JsonRpcProvider(rpc);
    const network = await provider.getNetwork();
    if (Number(network.chainId) !== 69420) {
      throw new Error(`Expected chain 69420, received ${network.chainId}`);
    }
    const privateKey = ethers.keccak256(ethers.toUtf8Bytes("deep123"));
    signer = new ethers.Wallet(privateKey, provider);
    const balance = await provider.getBalance(signer.address);
    document.querySelector("#address").textContent = signer.address;
    document.querySelector("#balance").textContent =
      `${ethers.formatEther(balance)} DEEP`;
    document.querySelector("#send").disabled = false;
    status.textContent = `Connected to ${rpc}`;
  } catch (error) {
    status.textContent = error.message;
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
      value: ethers.parseEther(amount),
    });
    status.textContent = `Submitted ${tx.hash}`;
    await tx.wait();
    status.textContent = `Confirmed ${tx.hash}`;
  } catch (error) {
    status.textContent = error.shortMessage || error.message;
  }
});
