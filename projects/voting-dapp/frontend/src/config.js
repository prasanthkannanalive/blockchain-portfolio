export const CONTRACT_ADDRESS = process.env.REACT_APP_CONTRACT_ADDRESS || "";
export const CONTRACT_ABI = [
  "function createProposal(string memory description)",
  "function vote(uint256 proposalId, bool support)",
  "function endProposal(uint256 proposalId)",
  "function authorizeVoter(address voter)",
  "function getProposal(uint256 proposalId) view returns (uint256 id, string memory description, uint256 forVotes, uint256 againstVotes, bool active, address creator, uint256 createdAt)",
  "function getAllProposals() view returns (tuple(uint256 id, string description, uint256 forVotes, uint256 againstVotes, bool active, address creator, uint256 createdAt)[])",
  "function getActiveProposals() view returns (tuple(uint256 id, string description, uint256 forVotes, uint256 againstVotes, bool active, address creator, uint256 createdAt)[])",
  "function hasVotedOnProposal(uint256 proposalId, address voter) view returns (bool)",
  "function isAuthorized(address voter) view returns (bool)",
  "function owner() view returns (address)",
  "event ProposalCreated(uint256 indexed proposalId, string description, address creator)",
  "event Voted(uint256 indexed proposalId, address voter, bool support)",
  "event ProposalEnded(uint256 indexed proposalId)"
];

export const SEPOLIA_CHAIN_ID = "0xaa36a7";
