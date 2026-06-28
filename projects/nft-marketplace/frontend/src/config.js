export const NFT_CONTRACT_ADDRESS = process.env.REACT_APP_NFT_CONTRACT_ADDRESS || "";
export const MARKETPLACE_CONTRACT_ADDRESS = process.env.REACT_APP_MARKETPLACE_CONTRACT_ADDRESS || "";

export const NFT_ABI = [
  "function publicMint(string memory tokenURI) returns (uint256)",
  "function tokenURI(uint256 tokenId) view returns (string memory)",
  "function ownerOf(uint256 tokenId) view returns (address)",
  "function getTotalSupply() view returns (uint256)",
  "function setApprovalForAll(address operator, bool approved)",
  "function getApproved(uint256 tokenId) view returns (address)",
  "function isApprovedForAll(address owner, address operator) view returns (bool)",
  "event NFTMinted(uint256 indexed tokenId, address indexed to, string tokenURI)"
];

export const MARKETPLACE_ABI = [
  "function listNFT(uint256 tokenId, uint256 price)",
  "function buyNFT(uint256 tokenId) payable",
  "function cancelListing(uint256 tokenId)",
  "function updatePrice(uint256 tokenId, uint256 newPrice)",
  "function getListing(uint256 tokenId) view returns (uint256 tokenId, address seller, uint256 price, bool active, uint256 listedAt)",
  "function getAllListings() view returns (tuple(uint256 tokenId, address seller, uint256 price, bool active, uint256 listedAt)[])",
  "function getListingsBySeller(address seller) view returns (tuple(uint256 tokenId, address seller, uint256 price, bool active, uint256 listedAt)[])",
  "function getActiveListingsCount() view returns (uint256)",
  "event NFTListed(uint256 indexed tokenId, address indexed seller, uint256 price)",
  "event NFTSold(uint256 indexed tokenId, address indexed seller, address indexed buyer, uint256 price)",
  "event ListingCancelled(uint256 indexed tokenId, address indexed seller)"
];

export const SEPOLIA_CHAIN_ID = "0xaa36a7";
