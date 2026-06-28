import React, { useState, useEffect } from 'react';
import { ethers } from 'ethers';
import { CONTRACT_ADDRESS, CONTRACT_ABI, SEPOLIA_CHAIN_ID } from './config';
import './App.css';

function App() {
  const [account, setAccount] = useState(null);
  const [provider, setProvider] = useState(null);
  const [contract, setContract] = useState(null);
  const [isOwner, setIsOwner] = useState(false);
  const [isAuthorized, setIsAuthorized] = useState(false);
  const [proposals, setProposals] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [newProposal, setNewProposal] = useState('');
  const [newVoter, setNewVoter] = useState('');

  useEffect(() => {
    init();
  }, []);

  const init = async () => {
    if (window.ethereum) {
      try {
        const provider = new ethers.BrowserProvider(window.ethereum);
        setProvider(provider);
        
        const accounts = await provider.listAccounts();
        if (accounts.length > 0) {
          setAccount(accounts[0].address);
        }
        
        const network = await provider.getNetwork();
        if (network.chainId !== BigInt(SEPOLIA_CHAIN_ID)) {
          setError('Please switch to Sepolia testnet');
        }
      } catch (error) {
        console.error('Error initializing:', error);
        setError('Failed to connect to wallet');
      }
    } else {
      setError('Please install MetaMask');
    }
  };

  const connectWallet = async () => {
    if (window.ethereum) {
      try {
        await window.ethereum.request({ method: 'eth_requestAccounts' });
        const provider = new ethers.BrowserProvider(window.ethereum);
        const signer = await provider.getSigner();
        const address = await signer.getAddress();
        setAccount(address);
        setProvider(provider);
        
        if (CONTRACT_ADDRESS) {
          const contract = new ethers.Contract(CONTRACT_ADDRESS, CONTRACT_ABI, signer);
          setContract(contract);
          
          const owner = await contract.owner();
          setIsOwner(owner.toLowerCase() === address.toLowerCase());
          
          const authorized = await contract.isAuthorized(address);
          setIsAuthorized(authorized);
          
          await loadProposals(contract);
        }
        
        setError('');
      } catch (error) {
        console.error('Error connecting wallet:', error);
        setError('Failed to connect wallet');
      }
    }
  };

  const loadProposals = async (contractInstance) => {
    try {
      setLoading(true);
      const allProposals = await contractInstance.getAllProposals();
      const proposalsWithVotes = await Promise.all(
        allProposals.map(async (proposal) => {
          const hasVoted = await contractInstance.hasVotedOnProposal(proposal.id, account);
          return {
            ...proposal,
            hasVoted
          };
        })
      );
      setProposals(proposalsWithVotes);
    } catch (error) {
      console.error('Error loading proposals:', error);
      setError('Failed to load proposals');
    } finally {
      setLoading(false);
    }
  };

  const createProposal = async () => {
    if (!contract || !newProposal.trim()) return;
    
    try {
      setLoading(true);
      const tx = await contract.createProposal(newProposal);
      await tx.wait();
      setNewProposal('');
      await loadProposals(contract);
      setError('');
    } catch (error) {
      console.error('Error creating proposal:', error);
      setError('Failed to create proposal');
    } finally {
      setLoading(false);
    }
  };

  const vote = async (proposalId, support) => {
    if (!contract) return;
    
    try {
      setLoading(true);
      const tx = await contract.vote(proposalId, support);
      await tx.wait();
      await loadProposals(contract);
      setError('');
    } catch (error) {
      console.error('Error voting:', error);
      setError('Failed to vote');
    } finally {
      setLoading(false);
    }
  };

  const endProposal = async (proposalId) => {
    if (!contract) return;
    
    try {
      setLoading(true);
      const tx = await contract.endProposal(proposalId);
      await tx.wait();
      await loadProposals(contract);
      setError('');
    } catch (error) {
      console.error('Error ending proposal:', error);
      setError('Failed to end proposal');
    } finally {
      setLoading(false);
    }
  };

  const authorizeVoter = async () => {
    if (!contract || !newVoter.trim()) return;
    
    try {
      setLoading(true);
      const tx = await contract.authorizeVoter(newVoter);
      await tx.wait();
      setNewVoter('');
      setError('');
    } catch (error) {
      console.error('Error authorizing voter:', error);
      setError('Failed to authorize voter');
    } finally {
      setLoading(false);
    }
  };

  const switchNetwork = async () => {
    if (window.ethereum) {
      try {
        await window.ethereum.request({
          method: 'wallet_switchEthereumChain',
          params: [{ chainId: SEPOLIA_CHAIN_ID }],
        });
      } catch (error) {
        if (error.code === 4902) {
          await window.ethereum.request({
            method: 'wallet_addEthereumChain',
            params: [{
              chainId: SEPOLIA_CHAIN_ID,
              chainName: 'Sepolia Testnet',
              nativeCurrency: {
                name: 'Sepolia ETH',
                symbol: 'ETH',
                decimals: 18
              },
              rpcUrls: ['https://sepolia.infura.io/v3/'],
              blockExplorerUrls: ['https://sepolia.etherscan.io/']
            }]
          });
        }
      }
    }
  };

  return (
    <div className="app">
      <header className="header">
        <h1>🗳️ Voting dApp</h1>
        <div className="header-actions">
          {account ? (
            <span className="account-address">
              {account.slice(0, 6)}...{account.slice(-4)}
            </span>
          ) : (
            <button onClick={connectWallet} className="btn btn-primary">
              Connect Wallet
            </button>
          )}
        </div>
      </header>

      {error && (
        <div className="error-message">
          {error}
          {error.includes('Sepolia') && (
            <button onClick={switchNetwork} className="btn btn-small">
              Switch to Sepolia
            </button>
          )}
        </div>
      )}

      <main className="main-content">
        {account && CONTRACT_ADDRESS ? (
          <>
            <div className="status-bar">
              <div className="status-item">
                <span className="status-label">Owner:</span>
                <span className={`status-value ${isOwner ? 'yes' : 'no'}`}>
                  {isOwner ? 'Yes' : 'No'}
                </span>
              </div>
              <div className="status-item">
                <span className="status-label">Authorized:</span>
                <span className={`status-value ${isAuthorized ? 'yes' : 'no'}`}>
                  {isAuthorized ? 'Yes' : 'No'}
                </span>
              </div>
            </div>

            {isOwner && (
              <div className="owner-panel">
                <h2>Owner Controls</h2>
                <div className="create-proposal">
                  <input
                    type="text"
                    placeholder="Enter proposal description"
                    value={newProposal}
                    onChange={(e) => setNewProposal(e.target.value)}
                    className="input"
                  />
                  <button 
                    onClick={createProposal} 
                    className="btn btn-primary"
                    disabled={loading || !newProposal.trim()}
                  >
                    Create Proposal
                  </button>
                </div>
                <div className="authorize-voter">
                  <input
                    type="text"
                    placeholder="Enter voter address"
                    value={newVoter}
                    onChange={(e) => setNewVoter(e.target.value)}
                    className="input"
                  />
                  <button 
                    onClick={authorizeVoter} 
                    className="btn btn-secondary"
                    disabled={loading || !newVoter.trim()}
                  >
                    Authorize Voter
                  </button>
                </div>
              </div>
            )}

            <div className="proposals-section">
              <h2>Proposals</h2>
              {loading && proposals.length === 0 ? (
                <div className="loading">Loading proposals...</div>
              ) : proposals.length === 0 ? (
                <div className="empty-state">No proposals yet</div>
              ) : (
                <div className="proposals-list">
                  {proposals.map((proposal) => (
                    <div key={proposal.id} className="proposal-card">
                      <div className="proposal-header">
                        <h3>#{proposal.id + 1} {proposal.description}</h3>
                        <span className={`status-badge ${proposal.active ? 'active' : 'ended'}`}>
                          {proposal.active ? 'Active' : 'Ended'}
                        </span>
                      </div>
                      <div className="proposal-stats">
                        <div className="stat">
                          <span className="stat-label">For:</span>
                          <span className="stat-value for">{proposal.forVotes}</span>
                        </div>
                        <div className="stat">
                          <span className="stat-label">Against:</span>
                          <span className="stat-value against">{proposal.againstVotes}</span>
                        </div>
                      </div>
                      {isAuthorized && proposal.active && !proposal.hasVoted && (
                        <div className="vote-buttons">
                          <button
                            onClick={() => vote(proposal.id, true)}
                            className="btn btn-vote-yes"
                            disabled={loading}
                          >
                            Vote For
                          </button>
                          <button
                            onClick={() => vote(proposal.id, false)}
                            className="btn btn-vote-no"
                            disabled={loading}
                          >
                            Vote Against
                          </button>
                        </div>
                      )}
                      {proposal.hasVoted && (
                        <div className="voted-indicator">✓ You have voted on this proposal</div>
                      )}
                      {isOwner && proposal.active && (
                        <button
                          onClick={() => endProposal(proposal.id)}
                          className="btn btn-end"
                          disabled={loading}
                        >
                          End Proposal
                        </button>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>
          </>
        ) : (
          <div className="connect-prompt">
            <h2>Welcome to Voting dApp</h2>
            <p>Connect your wallet to participate in decentralized voting</p>
            {!CONTRACT_ADDRESS && (
              <p className="warning">
                Please set REACT_APP_CONTRACT_ADDRESS in .env file
              </p>
            )}
          </div>
        )}
      </main>
    </div>
  );
}

export default App;
