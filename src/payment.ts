import chalk from "chalk";
import { Client, convertStringToHex, Payment, xrpToDrops } from "xrpl";

export async function payment() {
    const client = new Client("wss://s.altnet.rippletest.net:51233");

    await client.connect();

    await client.disconnect();
}
