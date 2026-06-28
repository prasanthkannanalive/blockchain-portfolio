const { expect } = require("chai");
const { ethers } = require("hardhat");

describe("Voting Contract", function () {
  let voting;
  let owner;
  let addr1;
  let addr2;

  beforeEach(async function () {
    [owner, addr1, addr2] = await ethers.getSigners();
    
    const Voting = await ethers.getContractFactory("Voting");
    voting = await Voting.deploy();
    await voting.waitForDeployment();
  });

  describe("Deployment", function () {
    it("Should set the right owner", async function () {
      expect(await voting.owner()).to.equal(owner.address);
    });

    it("Should authorize owner as voter", async function () {
      expect(await voting.isAuthorized(owner.address)).to.be.true;
    });
  });

  describe("Voter Authorization", function () {
    it("Should allow owner to authorize voters", async function () {
      await voting.authorizeVoter(addr1.address);
      expect(await voting.isAuthorized(addr1.address)).to.be.true;
    });

    it("Should not allow non-owner to authorize voters", async function () {
      await expect(
        voting.connect(addr1).authorizeVoter(addr2.address)
      ).to.be.revertedWith("Only owner can call this function");
    });

    it("Should allow owner to revoke voters", async function () {
      await voting.authorizeVoter(addr1.address);
      await voting.revokeVoter(addr1.address);
      expect(await voting.isAuthorized(addr1.address)).to.be.false;
    });
  });

  describe("Proposal Creation", function () {
    it("Should allow owner to create proposals", async function () {
      await voting.createProposal("Test Proposal");
      const proposal = await voting.getProposal(0);
      expect(proposal.description).to.equal("Test Proposal");
      expect(proposal.active).to.be.true;
    });

    it("Should not allow non-owner to create proposals", async function () {
      await expect(
        voting.connect(addr1).createProposal("Test Proposal")
      ).to.be.revertedWith("Only owner can call this function");
    });

    it("Should increment proposal count", async function () {
      await voting.createProposal("Proposal 1");
      await voting.createProposal("Proposal 2");
      expect(await voting.proposalCount()).to.equal(2);
    });
  });

  describe("Voting", function () {
    beforeEach(async function () {
      await voting.createProposal("Test Proposal");
      await voting.authorizeVoter(addr1.address);
    });

    it("Should allow authorized voters to vote", async function () {
      await voting.connect(addr1).vote(0, true);
      const proposal = await voting.getProposal(0);
      expect(proposal.forVotes).to.equal(1);
    });

    it("Should not allow unauthorized voters to vote", async function () {
      await expect(
        voting.connect(addr2).vote(0, true)
      ).to.be.revertedWith("Not authorized to vote");
    });

    it("Should not allow double voting", async function () {
      await voting.connect(addr1).vote(0, true);
      await expect(
        voting.connect(addr1).vote(0, false)
      ).to.be.revertedWith("Already voted on this proposal");
    });

    it("Should not allow voting on inactive proposals", async function () {
      await voting.endProposal(0);
      await expect(
        voting.connect(addr1).vote(0, true)
      ).to.be.revertedWith("Proposal is not active");
    });

    it("Should count against votes correctly", async function () {
      await voting.connect(addr1).vote(0, false);
      const proposal = await voting.getProposal(0);
      expect(proposal.againstVotes).to.equal(1);
    });
  });

  describe("Proposal Management", function () {
    beforeEach(async function () {
      await voting.createProposal("Test Proposal");
    });

    it("Should allow owner to end proposals", async function () {
      await voting.endProposal(0);
      const proposal = await voting.getProposal(0);
      expect(proposal.active).to.be.false;
    });

    it("Should not allow non-owner to end proposals", async function () {
      await expect(
        voting.connect(addr1).endProposal(0)
      ).to.be.revertedWith("Only owner can call this function");
    });
  });

  describe("Query Functions", function () {
    beforeEach(async function () {
      await voting.createProposal("Proposal 1");
      await voting.createProposal("Proposal 2");
      await voting.authorizeVoter(addr1.address);
    });

    it("Should return all proposals", async function () {
      const allProposals = await voting.getAllProposals();
      expect(allProposals.length).to.equal(2);
    });

    it("Should return only active proposals", async function () {
      await voting.endProposal(0);
      const activeProposals = await voting.getActiveProposals();
      expect(activeProposals.length).to.equal(1);
      expect(activeProposals[0].description).to.equal("Proposal 2");
    });

    it("Should check if voter has voted", async function () {
      expect(await voting.hasVotedOnProposal(0, addr1.address)).to.be.false;
      await voting.connect(addr1).vote(0, true);
      expect(await voting.hasVotedOnProposal(0, addr1.address)).to.be.true;
    });
  });

  describe("Ownership Transfer", function () {
    it("Should allow owner to transfer ownership", async function () {
      await voting.transferOwnership(addr1.address);
      expect(await voting.owner()).to.equal(addr1.address);
    });

    it("Should not allow transferring to zero address", async function () {
      await expect(
        voting.transferOwnership(ethers.ZeroAddress)
      ).to.be.revertedWith("Invalid address");
    });

    it("Should not allow non-owner to transfer ownership", async function () {
      await expect(
        voting.connect(addr1).transferOwnership(addr2.address)
      ).to.be.revertedWith("Only owner can call this function");
    });
  });
});
