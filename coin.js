import { getFullnodeUrl, SuiClient } from "@mysten/sui/client";
import { SuinsClient } from "@mysten/suins";

const suihubClient = new SuiClient({
    url: getFullnodeUrl("testnet")
})
const suihubClientNSClient = new SuinsClient({
    client: suihubClient,
    network: "testnet"
})


const address = await suihubClientNSClient.getNameRecord("dotsie.sui")

// console.log("connveerted address", address)

const actualAddress = address.targetAddress;

const balance = await suihubClient.getBalance({
    owner: actualAddress,
    coinType: "0x2::sui::SUI"
})

// console.log("balance for ns", balance)


const actualBalance = balance.totalBalance;


const formattedBalance = actualBalance / 1000000000

// console.log("ffinal balance", formattedBalance)


const coinDetails = await suihubClient.getCoinMetadata({
    coinType: "0xdeeb7a4662eec9f2f3def03fb937a663dddaa2e215b8078a284d026b7946c270::deep::DEEP"
})

const allCoins = await suihubClient.getAllCoins({
    owner: actualAddress
})


const allBalance = await suihubClient.getAllBalances({
    owner: actualAddress
})


console.log("Coin Details", allBalance)