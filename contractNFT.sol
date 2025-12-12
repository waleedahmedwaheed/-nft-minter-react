// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;


import "@openzeppelin/contracts/token/ERC721/extensions/ERC721Enumerable.sol";
import "@openzeppelin/contracts/access/Ownable.sol";


contract NFT is ERC721Enumerable, Ownable {
uint256 public tokenCounter;


constructor() ERC721("DemoNFT", "DNFT") {
tokenCounter = 0;
}


function mintNFT(address recipient) external onlyOwner returns (uint256) {
uint256 newTokenId = tokenCounter;
_safeMint(recipient, newTokenId);
tokenCounter++;
return newTokenId;
}
}