import assert from "node:assert/strict";
import { test } from "node:test";
import { getAddress } from "viem";
import { deployments, LAUNCH_POOL, LAUNCHER_PARAMS, orelyxLauncherAbi, orelyxTokenAbi, TOKEN_RUNTIME_KECCAK256, TOKEN_SUPPLY } from "../src/index.ts";

test("every address is a checksummed address", () => {
  for (const d of Object.values(deployments)) {
    for (const [name, address] of [...Object.entries(d.contracts), ...Object.entries(d.orelyx)]) assert.equal(address, getAddress(address as string), `${d.chainId} ${name}`);
  }
});

test("the deployment files match their chain ids", () => {
  assert.equal(deployments[4663].chainId, 4663);
  assert.equal(deployments[46630].chainId, 46630);
});

test("the Uniswap v4, Permit2 and Multicall3 addresses are the same on both networks", () => {
  for (const k of ["poolManager", "universalRouter", "quoter", "positionManager", "stateView", "permit2", "multicall3"] as const) {
    assert.equal(deployments[4663].contracts[k], deployments[46630].contracts[k], k);
  }
});

test("the Launcher is deployed on mainnet only", () => {
  assert.ok(deployments[4663].orelyx.launcher);
  assert.ok(deployments[4663].orelyx.treasury);
  assert.equal(deployments[46630].orelyx.launcher, undefined);
});

test("USDG is listed on mainnet only", () => {
  assert.ok(deployments[4663].contracts.usdg);
  assert.equal(deployments[46630].contracts.usdg, undefined);
});

test("the Launcher ABI has launch, collect, coins and the Launched event", () => {
  const names = orelyxLauncherAbi.map((x) => ("name" in x ? x.name : x.type));
  for (const n of ["constructor", "launch", "collect", "coins", "withdraw", "Launched", "FeesCollected"]) assert.ok(names.includes(n), n);
});

test("the token ABI is plain ERC-20", () => {
  const fns = orelyxTokenAbi.filter((x) => x.type === "function").map((x) => x.name).sort();
  assert.deepEqual(fns, ["allowance", "approve", "balanceOf", "decimals", "name", "symbol", "totalSupply", "transfer", "transferFrom"]);
});

test("the constants", () => {
  assert.equal(LAUNCH_POOL.tickSpacing, 160);
  assert.equal(TOKEN_SUPPLY, 1_000_000_000_000_000_000_000_000_000n);
  assert.equal(LAUNCHER_PARAMS.tradeFee, 9000);
  assert.match(TOKEN_RUNTIME_KECCAK256, /^0x[0-9a-f]{64}$/);
});
