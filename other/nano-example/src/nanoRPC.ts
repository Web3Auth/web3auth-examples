import { block, tools, wallet } from "nanocurrency-web";

// Public Nano node RPC (keyless, CORS enabled). Point VITE_NANO_RPC_URL at your own node in production.
// RPC reference: https://docs.nano.org/commands/rpc-protocol/
export const NANO_RPC_URL: string = import.meta.env?.VITE_NANO_RPC_URL || "https://node.somenano.com/proxy";

export interface NanoAccount {
  address: string;
  publicKey: string;
  privateKey: string;
}

const rpc = async (body: Record<string, string>): Promise<any> => {
  const res = await fetch(NANO_RPC_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
  const json = await res.json();
  if (json.error) throw new Error(`${body.action}: ${json.error}`);
  return json;
};

// The Web3Auth private key (32 bytes, hex) is used as a Nano seed; the account is index 0 of that seed,
// derived the same way Nano wallets derive accounts from a 64-character hex seed.
export const getNanoAccount = (privateKey: string): NanoAccount => {
  const seed = privateKey.replace(/^0x/, "").padStart(64, "0").toUpperCase();
  const { address, publicKey, privateKey: accountKey } = wallet.fromLegacySeed(seed).accounts[0];
  return { address, publicKey, privateKey: accountKey };
};

export const getAccounts = async (privateKey: string): Promise<string> => getNanoAccount(privateKey).address;

export const getBalance = async (privateKey: string): Promise<{ balance: string; receivable: string }> => {
  const { address } = getNanoAccount(privateKey);
  const { balance, receivable } = await rpc({ action: "account_balance", account: address });
  // 1 XNO = 10^30 raw
  const toXno = (raw: string) => `${tools.convert(raw, "RAW", "NANO").replace(/(\.\d*?)0+$/, "$1").replace(/\.$/, "")} XNO`;
  return { balance: toXno(balance), receivable: toXno(receivable ?? "0") };
};

export const signMessage = async (
  privateKey: string,
  message = "Web3Auth says hello!"
): Promise<{ message: string; signature: string; verified: boolean }> => {
  const account = getNanoAccount(privateKey);
  const signature = tools.sign(account.privateKey, message);
  const verified = tools.verify(account.publicKey, signature, message);
  return { message, signature, verified };
};

// Builds and signs a send block of 1 raw to the account itself, from the account's current state on the network.
// Publishing it needs proof of work for the block (from your own node's work_generate or a work server),
// then the RPC "process" action: https://docs.nano.org/integration-guides/work-generation/
export const signSendBlock = async (privateKey: string, toAddress?: string, amountRaw = "1") => {
  const account = getNanoAccount(privateKey);
  let info;
  try {
    info = await rpc({ action: "account_info", account: account.address, representative: "true" });
  } catch (error) {
    throw new Error(`The account has no blocks yet: send some XNO to ${account.address} and receive it first (${error})`);
  }
  return block.send(
    {
      walletBalanceRaw: info.balance,
      fromAddress: account.address,
      toAddress: toAddress ?? account.address,
      representativeAddress: info.representative,
      frontier: info.frontier,
      amountRaw,
    },
    account.privateKey
  );
};
