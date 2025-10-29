

import { SuiClient, getFullnodeUrl } from '@mysten/sui/client';
import { Transaction } from '@mysten/sui/transactions';
import { Ed25519Keypair } from '@mysten/sui/keypairs/ed25519';

const packageId = "0xd2c0a6128add85751876a4ee20a4c8e32d78a98086a379beb6c66b6ca0aeeac2";

const mnemonic = '';
const keypair = Ed25519Keypair.deriveKeypair(mnemonic);

const address = keypair.getPublicKey().toSuiAddress();
console.log('Address:', address);

const ourSuiClient = new SuiClient({
    url: getFullnodeUrl("testnet")
});

async function executeTransaction() {
    const tx = new Transaction();
    
    tx.setSender(address);
    
    tx.setGasBudget(100000000);
    
    tx.moveCall({
        target: `${packageId}::splita::split_number`,
        arguments: [
            tx.pure.u64(20000),
            tx.pure.u64(16)
        ],
    });
    
    try {
        const signedTx = await tx.sign({ 
            client: ourSuiClient, 
            signer: keypair 
        });
        
        const result = await ourSuiClient.executeTransactionBlock({
            transactionBlock: signedTx.bytes,
            signature: signedTx.signature,
            options: {
                showEffects: true,
                showObjectChanges: true,
                showEvents: true,
            },
        });
        
        console.log('Transaction successful!');
        console.log('Digest:', result.digest);
        console.log('Effects:', result.effects);
        
        return result;
    } catch (error) {
        console.error('Transaction failed:', error);
        throw error;
    }
}

executeTransaction();