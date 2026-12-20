// Read the Launcher and, optionally, one coin: npx tsx examples/read-launcher.ts [coin address]
import { createPublicClient, getAddress, http } from "viem";
import { deployments, orelyxLauncherAbi } from "../src/index.ts";

const deployment = deployments[4663];
const launcher = deployment.orelyx.launcher!;
const client = createPublicClient({ transport: http(deployment.rpc) });
const read = (functionName: string, args: unknown[] = []) =>
  client.readContract({ address: launcher, abi: orelyxLauncherAbi, functionName, args } as never);

const [treasury, creatorBps, tradeFee, snipeFee, snipeSeconds] = await Promise.all([
  read("treasury"),
  read("CREATOR_BPS"),
  read("TRADE_FEE"),
  read("SNIPE_FEE"),
  read("SNIPE_SECONDS"),
]);
console.log({ network: deployment.name, launcher, treasury, creatorBps, tradeFee, snipeFee, snipeSeconds });

const coin = process.argv[2];
if (coin) {
  const [creator, positionId, launchTime] = (await read("coins", [getAddress(coin)])) as readonly [string, bigint, bigint];
  console.log(creator === "0x0000000000000000000000000000000000000000" ? "Not launched by the Launcher" : { creator, positionId, launchTime });
}
