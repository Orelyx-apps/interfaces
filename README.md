# Orelyx interfaces

The ABIs and the contract addresses that [Orelyx](https://orelyx.vercel.app) uses on Robinhood Chain, as plain JSON and
as typed constants for [viem](https://viem.sh).

Orelyx has one contract of its own, the Launcher, and the token that the Launcher deploys for every coin. Everything else
is public infrastructure, and this repository lists where it lives.

## Files

| Path | Contents |
| :--- | :--- |
| `abi/OrelyxLauncher.json` | The ABI of the Launcher. Source in [Orelyx-apps/contracts](https://github.com/Orelyx-apps/contracts) |
| `abi/OrelyxToken.json` | The ABI of a coin: a plain ERC-20 |
| `deployments/4663.json` | Robinhood Chain mainnet: RPC, explorer, contract addresses, the Launcher and the treasury |
| `deployments/46630.json` | Robinhood Chain development network. The Launcher is not deployed there |
| `src/index.ts` | The same data as typed constants |
| `examples/read-launcher.ts` | Reads the Launcher and, optionally, one coin with viem |

## Addresses

The Uniswap v4, Permit2 and Multicall3 addresses are the same on both networks. Each one has contract code on both
networks. USDG exists on mainnet only and is used to read the ETH price in dollars.

| Contract | 4663 | 46630 |
| :--- | :--- | :--- |
| `OrelyxLauncher` | `0xc443BE67e2DAfCf19b9Cdbbf41B65e9C5930A080` | not deployed |
| Treasury (15% of the fees) | `0x979B295977ee405b58870b401a47EF66C5e79F29` | none |
| Uniswap v4 `PoolManager` | `0x8366a39CC670B4001A1121B8F6A443A643e40951` | same |
| Universal Router | `0x8876789976dEcBfCbBbe364623C63652db8C0904` | same |
| `V4Quoter` | `0x8Dc178eFB8111BB0973Dd9d722ebeFF267c98F94` | same |
| `PositionManager` | `0x58daec3116aae6D93017bAAea7749052E8a04fA7` | same |
| `StateView` | `0xF3334192D15450CdD385c8B70e03f9A6bD9E673b` | same |
| Permit2 | `0x000000000022D473030F116dDEE9F6B43aC78BA3` | same |
| Multicall3 | `0xcA11bde05977b3631167028862bE2a173976CA11` | same |
| USDG | `0x5fc5360D0400a0Fd4f2af552ADD042D716F1d168` | none |

## Use

```bash
npm ci
npm run typecheck
npm test
npx tsx examples/read-launcher.ts [coin address]
```

```ts
import { deployments, orelyxLauncherAbi } from "./src/index.ts";

const { launcher } = deployments[4663].orelyx;
```

| Constant | Value |
| :--- | :--- |
| `LAUNCH_POOL` | The pool of every coin: ETH as `currency0`, dynamic fee flag `0x800000`, tick spacing 160 |
| `TOKEN_SUPPLY` | 1,000,000,000 with 18 decimals |
| `LAUNCHER_PARAMS` | Trade fee 9000 (0.9%), launch fee 990000 (99%) for 6 seconds, creator share 8500 (85%), first buy at most 1 ETH |
| `TOKEN_RUNTIME_KECCAK256` | keccak256 of the runtime code that every coin has |

## Related

| Repository | What it holds |
| :--- | :--- |
| [contracts](https://github.com/Orelyx-apps/contracts) | The Launcher and token sources and a script that rebuilds their bytecode |
| [verify](https://github.com/Orelyx-apps/verify) | Checks that an address is an Orelyx coin |
| [api](https://github.com/Orelyx-apps/api) | The public read API |

## License

[MIT](LICENSE)
