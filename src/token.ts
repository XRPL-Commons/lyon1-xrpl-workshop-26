import chalk from "chalk";
import { Client } from "xrpl";

export async function token() {
    const client = new Client("wss://s.altnet.rippletest.net:51233/");

    await client.connect();

    await client.disconnect();
}
