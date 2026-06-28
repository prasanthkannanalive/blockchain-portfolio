// SPDX-License-Identifier: MIT
pragma solidity ^0.8.19;

contract Voting {
    struct Proposal {
        uint256 id;
        string description;
        uint256 forVotes;
        uint256 againstVotes;
        bool active;
        address creator;
        uint256 createdAt;
    }

    mapping(uint256 => Proposal) public proposals;
    mapping(uint256 => mapping(address => bool)) public hasVoted;
    mapping(address => bool) public authorizedVoters;
    
    uint256 public proposalCount;
    address public owner;
    
    event ProposalCreated(uint256 indexed proposalId, string description, address creator);
    event Voted(uint256 indexed proposalId, address voter, bool support);
    event ProposalEnded(uint256 indexed proposalId);
    event VoterAuthorized(address voter);
    event VoterRevoked(address voter);

    modifier onlyOwner() {
        require(msg.sender == owner, "Only owner can call this function");
        _;
    }

    modifier onlyAuthorized() {
        require(authorizedVoters[msg.sender], "Not authorized to vote");
        _;
    }

    modifier proposalExists(uint256 proposalId) {
        require(proposalId < proposalCount, "Proposal does not exist");
        _;
    }

    modifier proposalActive(uint256 proposalId) {
        require(proposals[proposalId].active, "Proposal is not active");
        _;
    }

    constructor() {
        owner = msg.sender;
        authorizedVoters[msg.sender] = true;
    }

    function authorizeVoter(address voter) external onlyOwner {
        authorizedVoters[voter] = true;
        emit VoterAuthorized(voter);
    }

    function revokeVoter(address voter) external onlyOwner {
        authorizedVoters[voter] = false;
        emit VoterRevoked(voter);
    }

    function createProposal(string memory description) external onlyOwner {
        proposals[proposalCount] = Proposal({
            id: proposalCount,
            description: description,
            forVotes: 0,
            againstVotes: 0,
            active: true,
            creator: msg.sender,
            createdAt: block.timestamp
        });
        
        emit ProposalCreated(proposalCount, description, msg.sender);
        proposalCount++;
    }

    function vote(uint256 proposalId, bool support) 
        external 
        onlyAuthorized 
        proposalExists(proposalId) 
        proposalActive(proposalId) 
    {
        require(!hasVoted[proposalId][msg.sender], "Already voted on this proposal");
        
        hasVoted[proposalId][msg.sender] = true;
        
        if (support) {
            proposals[proposalId].forVotes++;
        } else {
            proposals[proposalId].againstVotes++;
        }
        
        emit Voted(proposalId, msg.sender, support);
    }

    function endProposal(uint256 proposalId) 
        external 
        onlyOwner 
        proposalExists(proposalId) 
        proposalActive(proposalId) 
    {
        proposals[proposalId].active = false;
        emit ProposalEnded(proposalId);
    }

    function getProposal(uint256 proposalId) 
        external 
        view 
        proposalExists(proposalId) 
        returns (
            uint256 id,
            string memory description,
            uint256 forVotes,
            uint256 againstVotes,
            bool active,
            address creator,
            uint256 createdAt
        ) 
    {
        Proposal memory proposal = proposals[proposalId];
        return (
            proposal.id,
            proposal.description,
            proposal.forVotes,
            proposal.againstVotes,
            proposal.active,
            proposal.creator,
            proposal.createdAt
        );
    }

    function getAllProposals() external view returns (Proposal[] memory) {
        Proposal[] memory allProposals = new Proposal[](proposalCount);
        for (uint256 i = 0; i < proposalCount; i++) {
            allProposals[i] = proposals[i];
        }
        return allProposals;
    }

    function getActiveProposals() external view returns (Proposal[] memory) {
        uint256 activeCount = 0;
        for (uint256 i = 0; i < proposalCount; i++) {
            if (proposals[i].active) {
                activeCount++;
            }
        }
        
        Proposal[] memory activeProposals = new Proposal[](activeCount);
        uint256 index = 0;
        for (uint256 i = 0; i < proposalCount; i++) {
            if (proposals[i].active) {
                activeProposals[index] = proposals[i];
                index++;
            }
        }
        return activeProposals;
    }

    function hasVotedOnProposal(uint256 proposalId, address voter) 
        external 
        view 
        proposalExists(proposalId) 
        returns (bool) 
    {
        return hasVoted[proposalId][voter];
    }

    function isAuthorized(address voter) external view returns (bool) {
        return authorizedVoters[voter];
    }

    function transferOwnership(address newOwner) external onlyOwner {
        require(newOwner != address(0), "Invalid address");
        owner = newOwner;
    }
}
