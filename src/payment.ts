import chalk from "chalk";
import { Client, convertStringToHex, Payment, xrpToDrops } from "xrpl";

export async function payment() {
    const client = new Client("wss://s.altnet.rippletest.net:51233");

    await client.connect();

    const { wallet: sender, balance: senderBalance } = await client.fundWallet();
    const { wallet: receiver, balance: receiverBalance } = await client.fundWallet();

    // Sender
    console.log(chalk.green(`Sender: ${sender.address}`));
    console.log(chalk.green(`Sender balance: ${senderBalance} XRP`));

    // Receiver
    console.log(chalk.green(`Receiver: ${receiver.address}`));
    console.log(chalk.green(`Receiver Balance: ${receiverBalance} XRP`));

    const paymentTx: Payment = {
        Account: sender.address,
        TransactionType: "Payment",
        Destination: receiver.address,
        Amount: xrpToDrops(10)
    }

    const paymentResult = await client.submitAndWait(paymentTx, { wallet: sender, autofill: true });

    if(paymentResult.result.validated) {
        console.log(chalk.green(`✅ Payment transaction validated successfully: ${paymentResult.result.hash}`));
    } else {
        console.log(chalk.red("❌ Payment transaction failed to validate."));
    }

    await client.disconnect();
}
