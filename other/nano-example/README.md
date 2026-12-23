# MetaMask Embedded Wallets — Nano (XNO)

React + Vite example using MetaMask Embedded Wallets (powered by Web3Auth) on the **Nano** (XNO) network, a feeless block-lattice cryptocurrency. After social login, the app exports the private key, uses it as a Nano seed with [nanocurrency-web](https://github.com/numsu/nanocurrency-web-js) and talks to a Nano node over its [RPC](https://docs.nano.org/commands/rpc-protocol/).

What the example does:

- **Get Nano Account**: derives the account (index 0 of the seed) and shows its `nano_` address and public key.
- **Get Balance**: `account_balance` over RPC, converted from raw (1 XNO = 10^30 raw).
- **Sign Message**: signs a message with the account key and verifies the signature locally.
- **Sign Send Block**: reads the account's frontier, balance and representative with `account_info`, then signs a send block (1 raw to itself). Nano blocks also need proof of work before a node accepts them; public RPC endpoints usually don't generate it, so the example stops at the signed block. Add `work` from your own node or a work server, then publish with the RPC `process` action (see [Work generation](https://docs.nano.org/integration-guides/work-generation/)).

By default the example uses the public, keyless node `https://node.somenano.com/proxy`; set `VITE_NANO_RPC_URL` in `.env` to use your own node.

## Prerequisites

- Node.js 22.12+
- npm
- A Client ID from the [Dashboard](https://dashboard.web3auth.io)

## Setup

### 1. Clone the repository

```bash
git clone https://github.com/Web3Auth/web3auth-examples.git
cd web3auth-examples/other/nano-example
```

### 2. Install dependencies

```bash
npm install
```

### 3. Configure environment variables

```bash
cp .env.example .env
```

Edit `.env`:

```
VITE_WEB3AUTH_CLIENT_ID=YOUR_CLIENT_ID
```

### 4. Run the application

```bash
npm run dev
```

Visit `http://localhost:5173` in your browser.

## Resources

- [MetaMask Embedded Wallets Documentation](https://docs.metamask.io/embedded-wallets/)
- [Build with AI](https://docs.metamask.io/embedded-wallets/build-with-ai/) — set up the MCP server and skill for AI-assisted integration
- [Dashboard](https://dashboard.web3auth.io)
- [Nano documentation](https://docs.nano.org)
- [Nanexplorer](https://nanexplorer.com) (Nano block explorer)
- [Community — Builder Hub](https://builder.metamask.io/c/embedded-wallets/5)

## License

MIT
