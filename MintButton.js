import React, { useState } from 'react';
import Web3 from 'web3';
import NFTContractABI from '../../contract/NFT.json'; // compiled ABI


const CONTRACT_ADDRESS = 'YOUR_DEPLOYED_CONTRACT_ADDRESS';


const MintButton = () => {
const [minting, setMinting] = useState(false);
const [message, setMessage] = useState('');


const handleMint = async () => {
if (!window.ethereum) {
setMessage('MetaMask not detected');
return;
}


const web3 = new Web3(window.ethereum);
await window.ethereum.request({ method: 'eth_requestAccounts' });
const accounts = await web3.eth.getAccounts();
const nftContract = new web3.eth.Contract(NFTContractABI.abi, CONTRACT_ADDRESS);


try {
setMinting(true);
setMessage('Minting NFT...');


const tx = await nftContract.methods.mintNFT(accounts[0]).send({ from: accounts[0] });
console.log(tx);
setMessage(`NFT minted! Token ID: ${tx.events.Transfer.returnValues.tokenId}`);
} catch (err) {
console.error(err);
setMessage('Mint failed.');
} finally {
setMinting(false);
}
};


return (
<button onClick={handleMint} disabled={minting}>
{minting ? 'Minting...' : 'Mint NFT'}
<p>{message}</p>
</button>
);
};


export default MintButton;