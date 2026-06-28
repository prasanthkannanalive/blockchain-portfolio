const { expect } = require("chai");
const { ethers } = require("hardhat");

describe("NFT Marketplace", function () {
  let myNFT, marketplace;
  let owner, addr1, addr2;
  let tokenId;

  beforeEach(async function () {
    [owner, addr1, addr2] = await ethers.getSigners();
    
    const MyNFT = await ethers.getContractFactory("MyNFT");
    myNFT = await MyNFT.deploy();
    await myNFT.waitForDeployment();
    
    const NFTMarketplace = await ethers.getContractFactory("NFTMarketplace");
    marketplace = await NFTMarketplace.deploy(await myNFT.getAddress());
    await marketplace.waitForDeployment();
    
    // Mint an NFT
    tokenId = await myNFT.publicMint("ipfs://QmTest");
  });

  describe("NFT Contract", function () {
    it("Should mint NFT successfully", async function () {
      const ownerOf = await myNFT.ownerOf(tokenId);
      expect(ownerOf).to.equal(owner.address);
    });

    it("Should return correct token URI", async function () {
      const uri = await myNFT.tokenURI(tokenId);
      expect(uri).to.equal("ipfs://QmTest");
    });

    it("Should increment token counter", async function () {
      const supply = await myNFT.getTotalSupply();
      expect(supply).to.equal(1);
    });
  });

  describe("Marketplace Listing", function () {
    it("Should list NFT for sale", async function () {
      await myNFT.setApprovalForAll(await marketplace.getAddress(), true);
      await marketplace.listNFT(tokenId, ethers.parseEther("1"));
      
      const listing = await marketplace.getListing(tokenId);
      expect(listing.seller).to.equal(owner.address);
      expect(listing.price).to.equal(ethers.parseEther("1"));
      expect(listing.active).to.be.true;
    });

    it("Should not list without approval", async function () {
      await expect(
        marketplace.listNFT(tokenId, ethers.parseEther("1"))
      ).to.be.revertedWith("Marketplace not approved");
    });

    it("Should not list with zero price", async function () {
      await myNFT.setApprovalForAll(await marketplace.getAddress(), true);
      await expect(
        marketplace.listNFT(tokenId, 0)
      ).to.be.revertedWith("Price must be greater than 0");
    });

    it("Should not allow non-owner to list", async function () {
      await myNFT.connect(addr1).setApprovalForAll(await marketplace.getAddress(), true);
      await expect(
        marketplace.connect(addr1).listNFT(tokenId, ethers.parseEther("1"))
      ).to.be.revertedWith("Not the token owner");
    });
  });

  describe("Buying NFTs", function () {
    beforeEach(async function () {
      await myNFT.setApprovalForAll(await marketplace.getAddress(), true);
      await marketplace.listNFT(tokenId, ethers.parseEther("1"));
    });

    it("Should buy NFT successfully", async function () {
      const initialBalance = await ethers.provider.getBalance(owner.address);
      
      await marketplace.connect(addr1).buyNFT(tokenId, { value: ethers.parseEther("1") });
      
      const newOwner = await myNFT.ownerOf(tokenId);
      expect(newOwner).to.equal(addr1.address);
      
      const listing = await marketplace.getListing(tokenId);
      expect(listing.active).to.be.false;
    });

    it("Should not buy with insufficient funds", async function () {
      await expect(
        marketplace.connect(addr1).buyNFT(tokenId, { value: ethers.parseEther("0.5") })
      ).to.be.revertedWith("Insufficient payment");
    });

    it("Should not allow seller to buy own NFT", async function () {
      await expect(
        marketplace.buyNFT(tokenId, { value: ethers.parseEther("1") })
      ).to.be.revertedWith("Cannot buy your own NFT");
    });

    it("Should not buy inactive listing", async function () {
      await marketplace.cancelListing(tokenId);
      await expect(
        marketplace.connect(addr1).buyNFT(tokenId, { value: ethers.parseEther("1") })
      ).to.be.revertedWith("Listing is not active");
    });
  });

  describe("Cancelling Listings", function () {
    beforeEach(async function () {
      await myNFT.setApprovalForAll(await marketplace.getAddress(), true);
      await marketplace.listNFT(tokenId, ethers.parseEther("1"));
    });

    it("Should cancel listing successfully", async function () {
      await marketplace.cancelListing(tokenId);
      
      const listing = await marketplace.getListing(tokenId);
      expect(listing.active).to.be.false;
    });

    it("Should not allow non-seller to cancel", async function () {
      await expect(
        marketplace.connect(addr1).cancelListing(tokenId)
      ).to.be.revertedWith("Not the seller");
    });
  });

  describe("Updating Price", function () {
    beforeEach(async function () {
      await myNFT.setApprovalForAll(await marketplace.getAddress(), true);
      await marketplace.listNFT(tokenId, ethers.parseEther("1"));
    });

    it("Should update price successfully", async function () {
      await marketplace.updatePrice(tokenId, ethers.parseEther("2"));
      
      const listing = await marketplace.getListing(tokenId);
      expect(listing.price).to.equal(ethers.parseEther("2"));
    });

    it("Should not allow non-seller to update", async function () {
      await expect(
        marketplace.connect(addr1).updatePrice(tokenId, ethers.parseEther("2"))
      ).to.be.revertedWith("Not the seller");
    });
  });

  describe("Query Functions", function () {
    beforeEach(async function () {
      await myNFT.setApprovalForAll(await marketplace.getAddress(), true);
      await marketplace.listNFT(tokenId, ethers.parseEther("1"));
    });

    it("Should return all listings", async function () {
      const allListings = await marketplace.getAllListings();
      expect(allListings.length).to.equal(1);
      expect(allListings[0].tokenId).to.equal(tokenId);
    });

    it("Should return listings by seller", async function () {
      const sellerListings = await marketplace.getListingsBySeller(owner.address);
      expect(sellerListings.length).to.equal(1);
    });
  });

  describe("Marketplace Fee", function () {
    it("Should allow owner to set fee", async function () {
      await marketplace.setMarketplaceFee(500); // 5%
      expect(await marketplace.marketplaceFee()).to.equal(500);
    });

    it("Should not allow fee above 10%", async function () {
      await expect(
        marketplace.setMarketplaceFee(1500)
      ).to.be.revertedWith("Fee cannot exceed 10%");
    });

    it("Should not allow non-owner to set fee", async function () {
      await expect(
        marketplace.connect(addr1).setMarketplaceFee(500)
      ).to.be.reverted;
    });
  });
});
