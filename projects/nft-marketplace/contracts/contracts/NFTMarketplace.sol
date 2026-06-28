// SPDX-License-Identifier: MIT
pragma solidity ^0.8.19;

import "@openzeppelin/contracts/token/ERC721/IERC721.sol";
import "@openzeppelin/contracts/token/ERC721/utils/ERC721Holder.sol";
import "@openzeppelin/contracts/security/ReentrancyGuard.sol";
import "@openzeppelin/contracts/access/Ownable.sol";

contract NFTMarketplace is ERC721Holder, ReentrancyGuard, Ownable {
    struct Listing {
        uint256 tokenId;
        address seller;
        uint256 price;
        bool active;
        uint256 listedAt;
    }

    IERC721 public nftContract;
    mapping(uint256 => Listing) public listings;
    uint256[] public activeListings;
    mapping(uint256 => uint256) public listingIndex;

    uint256 public marketplaceFee = 250; // 2.5%
    uint256 private constant FEE_DENOMINATOR = 10000;

    event NFTListed(uint256 indexed tokenId, address indexed seller, uint256 price);
    event NFTSold(uint256 indexed tokenId, address indexed seller, address indexed buyer, uint256 price);
    event ListingCancelled(uint256 indexed tokenId, address indexed seller);
    event MarketplaceFeeUpdated(uint256 newFee);

    modifier onlyTokenOwner(uint256 tokenId) {
        require(nftContract.ownerOf(tokenId) == msg.sender, "Not the token owner");
        _;
    }

    modifier listingExists(uint256 tokenId) {
        require(listings[tokenId].seller != address(0), "Listing does not exist");
        _;
    }

    modifier listingActive(uint256 tokenId) {
        require(listings[tokenId].active, "Listing is not active");
        _;
    }

    constructor(address _nftContract) Ownable(msg.sender) {
        nftContract = IERC721(_nftContract);
    }

    function listNFT(uint256 tokenId, uint256 price) external nonReentrant {
        require(price > 0, "Price must be greater than 0");
        require(nftContract.ownerOf(tokenId) == msg.sender, "Not the token owner");
        require(nftContract.getApproved(tokenId) == address(this) || nftContract.isApprovedForAll(msg.sender, address(this)), "Marketplace not approved");
        
        require(listings[tokenId].seller == address(0), "Already listed");
        
        listings[tokenId] = Listing({
            tokenId: tokenId,
            seller: msg.sender,
            price: price,
            active: true,
            listedAt: block.timestamp
        });
        
        activeListings.push(tokenId);
        listingIndex[tokenId] = activeListings.length - 1;
        
        emit NFTListed(tokenId, msg.sender, price);
    }

    function buyNFT(uint256 tokenId) external payable nonReentrant listingExists(tokenId) listingActive(tokenId) {
        Listing storage listing = listings[tokenId];
        
        require(msg.value >= listing.price, "Insufficient payment");
        require(msg.sender != listing.seller, "Cannot buy your own NFT");
        
        listing.active = false;
        
        // Calculate marketplace fee
        uint256 fee = (msg.value * marketplaceFee) / FEE_DENOMINATOR;
        uint256 sellerAmount = msg.value - fee;
        
        // Transfer NFT
        nftContract.safeTransferFrom(listing.seller, msg.sender, tokenId);
        
        // Transfer payments
        payable(listing.seller).transfer(sellerAmount);
        payable(owner()).transfer(fee);
        
        // Remove from active listings
        _removeFromActiveListings(tokenId);
        
        emit NFTSold(tokenId, listing.seller, msg.sender, msg.value);
    }

    function cancelListing(uint256 tokenId) external listingExists(tokenId) listingActive(tokenId) {
        require(listings[tokenId].seller == msg.sender, "Not the seller");
        
        listings[tokenId].active = false;
        _removeFromActiveListings(tokenId);
        
        emit ListingCancelled(tokenId, msg.sender);
    }

    function updatePrice(uint256 tokenId, uint256 newPrice) external listingExists(tokenId) listingActive(tokenId) {
        require(listings[tokenId].seller == msg.sender, "Not the seller");
        require(newPrice > 0, "Price must be greater than 0");
        
        listings[tokenId].price = newPrice;
    }

    function getListing(uint256 tokenId) external view returns (
        uint256 tokenId_,
        address seller,
        uint256 price,
        bool active,
        uint256 listedAt
    ) {
        Listing memory listing = listings[tokenId];
        return (
            listing.tokenId,
            listing.seller,
            listing.price,
            listing.active,
            listing.listedAt
        );
    }

    function getAllListings() external view returns (Listing[] memory) {
        Listing[] memory allListings = new Listing[](activeListings.length);
        for (uint256 i = 0; i < activeListings.length; i++) {
            allListings[i] = listings[activeListings[i]];
        }
        return allListings;
    }

    function getListingsBySeller(address seller) external view returns (Listing[] memory) {
        uint256 count = 0;
        for (uint256 i = 0; i < activeListings.length; i++) {
            if (listings[activeListings[i]].seller == seller) {
                count++;
            }
        }
        
        Listing[] memory sellerListings = new Listing[](count);
        uint256 index = 0;
        for (uint256 i = 0; i < activeListings.length; i++) {
            if (listings[activeListings[i]].seller == seller) {
                sellerListings[index] = listings[activeListings[i]];
                index++;
            }
        }
        
        return sellerListings;
    }

    function setMarketplaceFee(uint256 newFee) external onlyOwner {
        require(newFee <= 1000, "Fee cannot exceed 10%"); // Max 10%
        marketplaceFee = newFee;
        emit MarketplaceFeeUpdated(newFee);
    }

    function _removeFromActiveListings(uint256 tokenId) internal {
        uint256 index = listingIndex[tokenId];
        uint256 lastIndex = activeListings.length - 1;
        
        if (index != lastIndex) {
            uint256 lastTokenId = activeListings[lastIndex];
            activeListings[index] = lastTokenId;
            listingIndex[lastTokenId] = index;
        }
        
        activeListings.pop();
        delete listingIndex[tokenId];
    }

    function getActiveListingsCount() external view returns (uint256) {
        return activeListings.length;
    }

    function withdraw() external onlyOwner {
        payable(owner()).transfer(address(this).balance);
    }
}
