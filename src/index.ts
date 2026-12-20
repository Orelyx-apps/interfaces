import type { Address } from "viem";
import launcherAbiJson from "../abi/OrelyxLauncher.json";
import tokenAbiJson from "../abi/OrelyxToken.json";
import mainnet from "../deployments/4663.json";
import development from "../deployments/46630.json";

export type ContractName = "poolManager" | "universalRouter" | "quoter" | "positionManager" | "stateView" | "permit2" | "multicall3" | "usdg";

export type Deployment = {
  chainId: number;
  name: string;
  rpc: string;
  explorer: string;
  /** Third party contracts the app uses. `usdg` is only listed where it exists. */
  contracts: Partial<Record<ContractName, Address>>;
  /** The Orelyx contracts on this network. Empty where the Launcher is not deployed. */
  orelyx: { launcher?: Address; treasury?: Address };
};

/** The OrelyxLauncher ABI: `launch`, `collect`, `withdraw`, the v4 hook callbacks and the fee constants. */
export const orelyxLauncherAbi = launcherAbiJson;
/** The OrelyxToken ABI: a plain ERC-20. */
export const orelyxTokenAbi = tokenAbiJson;

/** Robinhood Chain mainnet. */
export const robinhoodMainnet = mainnet as Deployment;
/** Robinhood Chain development network. The Launcher is not deployed there. */
export const robinhoodDevelopment = development as Deployment;

export const deployments: Record<4663 | 46630, Deployment> = { 4663: robinhoodMainnet, 46630: robinhoodDevelopment };

/** Uniswap v4 pool of every Orelyx coin: ETH and the coin, a dynamic fee set by the Launcher hook, tick spacing 160. */
export const LAUNCH_POOL = { currency0: "0x0000000000000000000000000000000000000000", fee: 0x800000, tickSpacing: 160 } as const;

/** Total supply of every Orelyx coin: 1,000,000,000 with 18 decimals. */
export const TOKEN_SUPPLY = 1_000_000_000n * 10n ** 18n;

/** The fee parameters of the Launcher, as in the contract. Fees are in hundredths of a basis point (9000 = 0.9%). */
export const LAUNCHER_PARAMS = {
  tradeFee: 9000,
  snipeFee: 990_000,
  snipeSeconds: 6,
  creatorBps: 8500,
  maxFirstBuyWei: 10n ** 18n,
} as const;

/** keccak256 of the runtime code that every OrelyxToken has. */
export const TOKEN_RUNTIME_KECCAK256 = "0xc13e2614ccd75fa31743325673fa6673fdcaadbb282e367876dc295875fc6111" as const;
