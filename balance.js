import { getFullnodeUrl, SuiClient } from "@mysten/sui/client";

const suihubClient = new SuiClient({
    url: getFullnodeUrl("testnet")
})


const balance = await suihubClient.getBalance({
    owner: "0x40feb028bdea198f2fdde62098702150175d323287edb0885f53678241367490",
    coinType: "0x2::sui::SUI"
})

// console.log("balance", balance)


const allBalance = await suihubClient.getAllBalances({
    owner: "0x40feb028bdea198f2fdde62098702150175d323287edb0885f53678241367490"
})


console.log("all balances", allBalance)