import { getFullnodeUrl, SuiClient } from "@mysten/sui/client";
import { SuinsClient } from "@mysten/suins";

const suihubClient = new SuiClient({
    url: getFullnodeUrl("testnet")
})


const suihubClientNSClient = new SuinsClient({
    client: suihubClient,
    network: "testnet"
})


const address = await suihubClientNSClient.getNameRecord("beta.sui")

// console.log("connveerted address", address)

const actualAddress = address.targetAddress;

const balance = await suihubClient.getBalance({
    owner: actualAddress,
    coinType: "0x2::sui::SUI"
})

// console.log("balance for ns", balance)


const actualBalance = balance.totalBalance;


const formattedBalance = actualBalance / 1000000000

console.log("ffinal balance", formattedBalance)