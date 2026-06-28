import React, { useState, useEffect } from 'react';
import { ethers } from 'ethers';
import { 
  NFT_CONTRACT_ADDRESS, 
  MARKETPLACE_CONTRACT_ADDRESS, 
  NFT_ABI, 
  MARKETPLACE_ABI,
  SEPOLIA_CHAIN_ID 
} from './config';
import './App.css';

function App() {
  const [account, setAccount] = useState(null);
  const [provider, setProvider] = useState(null);
  const [nftContract, setNftContract] = useState(null);
  const [marketplaceContract, setMarketplaceContract] = useState(null);
  const [listings, setListings] = useState([]);
  const [userNFTs, setUserNFTs] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [mintURI, setMintURI] = useState('');
  const [listPrice, setListPrice] = useState('');
  const [selectedTokenId, setSelectedTokenId] = useState('');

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
        
        if (NFT_CONTRACT_ADDRESS && MARKETPLACE_CONTRACT_ADDRESS) {
          const nftContract = new ethers.Contract(NFT_CONTRACT_ADDRESS, NFT_ABI, signer);
          const marketplaceContract = new ethers.Contract(MARKETPLACE_CONTRACT_ADDRESS, MARKETPLACE_ABI, signer);
          
          setNftContract(nftContract);
          setMarketplaceContract(marketplaceContract);
          
          await loadListings(marketplaceContract);
          await loadUserNFTs(nftContract, address);
        }
        
        setError('');
      } catch (error) {
        console.error('Error connecting wallet:', error);
        setError('Failed to connect wallet');
      }
    }
  };

  const loadListings = async (contractInstance) => {
    try {
      setLoading(true);
      const allListings = await contractInstance.getAllListings();
      setListings(allListings);
    } catch (error) {
      console.error('Error loading listings:', error);
      setError('Failed to load listings');
    } finally {
      setLoading(false);
    }
  };

  const loadUserNFTs = async (contractInstance, address) => {
    try {
      setLoading(true);
      const totalSupply = await contractInstance.getTotalSupply();
      const userTokens = [];
      
      for (let i = 0; i < totalSupply; i++) {
        try {
          const owner = await contractInstance.ownerOf(i);
          if (owner.toLowerCase() === address.toLowerCase()) {
            const uri = await contractInstance.tokenURI(i);
            userTokens.push({ tokenId: i, uri });
          }
        } catch (error) {
          // Token might not exist
        }
      }
      
      setUserNFTs(userTokens);
    } catch (error) {
      console.error('Error loading user NFTs:', error);
    } finally {
      setLoading(false);
    }
  };

  const mintNFT = async () => {
    if (!nftContract || !mintURI.trim()) return;
    
    try {
      setLoading(true);
      const tx = await nftContract.publicMint(mintURI);
      const receipt = await tx.wait();
      
      // Get the token ID from the event
      const event = receipt.logs.find(log => {
        try {
          const parsed = nftContract.interface.parseLog(log);
          return parsed.name === 'NFTMinted';
        } catch (e) {
          return false;
        }
      });
      
      if (event) {
        const parsed = nftContract.interface.parseLog(event);
        const tokenId = parsed.args.tokenId;
        await loadUserNFTs(nftContract, account);
      }
      
      setMintURI('');
      setError('');
    } catch (error) {
      console.error('Error minting NFT:', error);
      setError('Failed to mint NFT');
    } finally {
      setLoading(false);
    }
  };

  const listNFT = async () => {
    if (!nftContract || !marketplaceContract || !selectedTokenId || !listPrice) return;
    
    try {
      setLoading(true);
      
      // Approve marketplace
      const approveTx = await nftContract.setApprovalForAll(MARKETPLACE_CONTRACT_ADDRESS, true);
      await approveTx.wait();
      
      // List NFT
      const price = ethers.parseEther(listPrice);
      const listTx = await marketplaceContract.listNFT(selectedTokenId, price);
      await listTx.wait();
      
      await loadListings(marketplaceContract);
      await loadUserNFTs(nftContract, account);
      
      setSelectedTokenId('');
      setListPrice('');
      setError('');
    } catch (error) {
      console.error('Error listing NFT:', error);
      setError('Failed to list NFT');
    } finally {
      setLoading(false);
    }
  };

  const buyNFT = async (tokenId, price) => {
    if (!marketplaceContract) return;
    
    try {
      setLoading(true);
      const tx = await marketplaceContract.buyNFT(tokenId, { value: price });
      await tx.wait();
      
      await loadListings(marketplaceContract);
      await loadUserNFTs(nftContract, account);
      setError('');
    } catch (error) {
      console.error('Error buying NFT:', error);
      setError('Failed to buy NFT');
    } finally {
      setLoading(false);
    }
  };

  const cancelListing = async (tokenId) => {
    if (!marketplaceContract) return;
    
    try {
      setLoading(true);
      const tx = await marketplaceContract.cancelListing(tokenId);
      await tx.wait();
      
      await loadListings(marketplaceContract);
      setError('');
    } catch (error) {
      console.error('Error cancelling listing:', error);
      setError('Failed to cancel listing');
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
        <h1>🎨 NFT Marketplace</h1>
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
        {account && NFT_CONTRACT_ADDRESS && MARKETPLACE_CONTRACT_ADDRESS ? (
          <>
            <div className="tabs">
              <button className="tab active">Marketplace</button>
              <button className="tab">My NFTs</button>
            </div>

            <div className="section">
              <h2>Mint New NFT</h2>
              <div className="mint-form">
                <input
                  type="text"
                  placeholder="Enter metadata URI (ipfs://...)"
                  value={mintURI}
                  onChange={(e) => setMintURI(e.target.value)}
                  className="input"
                />
                <button 
                  onClick={mintNFT} 
                  className="btn btn-primary"
                  disabled={loading || !mintURI.trim()}
                >
                  Mint NFT
                </button>
              </div>
            </div>

            <div className="section">
              <h2>List NFT for Sale</h2>
              <div className="list-form">
                <select
                  value={selectedTokenId}
                  onChange={(e) => setSelectedTokenId(e.target.value)}
                  className="input"
                >
                  <option value="">Select NFT</option>
                  {userNFTs.map((nft) => (
                    <option key={nft.tokenId} value={nft.tokenId}>
                      Token #{nft.tokenId.toString()} - {nft.uri.slice(0, 30)}...
                    </option>
                  ))}
                </select>
                <input
                  type="text"
                  placeholder="Price in ETH"
                  value={listPrice}
                  onChange={(e) => setListPrice(e.target.value)}
                  className="input"
                />
                <button 
                  onClick={listNFT} 
                  className="btn btn-secondary"
                  disabled={loading || !selectedTokenId || !listPrice}
                >
                  List for Sale
                </button>
              </div>
            </div>

            <div className="section">
              <h2>Marketplace Listings</h2>
              {loading && listings.length === 0 ? (
                <div className="loading">Loading listings...</div>
              ) : listings.length === 0 ? (
                <div className="empty-state">No NFTs listed for sale</div>
              ) : (
                <div className="nft-grid">
                  {listings.map((listing) => (
                    <div key={listing.tokenId} className="nft-card">
                      <div className="nft-image">
                        <div className="placeholder-image">🖼️</div>
                      </div>
                      <div className="nft-info">
                        <h3>Token #{listing.tokenId.toString()}</h3>
                        <p className="seller">Seller: {listing.seller.slice(0, 6)}...{listing.seller.slice(-4)}</p>
                        <p className="price">{ethers.formatEther(listing.price)} ETH</p>
                        {listing.seller.toLowerCase() === account.toLowerCase() ? (
                          <button
                            onClick={() => cancelListing(listing.tokenId)}
                            className="btn btn-cancel"
                            disabled={loading}
                          >
                            Cancel Listing
                          </button>
                        ) : (
                          <button
                            onClick={() => buyNFT(listing.tokenId, listing.price)}
                            className="btn btn-buy"
                            disabled={loading}
                          >
                            Buy Now
                          </button>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="section">
              <h2>My NFTs</h2>
              {userNFTs.length === 0 ? (
                <div className="empty-state">You don't own any NFTs yet</div>
              ) : (
                <div className="nft-grid">
                  {userNFTs.map((nft) => (
                    <div key={nft.tokenId} className="nft-card">
                      <div className="nft-image">
                        <div className="placeholder-image">🖼️</div>
                      </div>
                      <div className="nft-info">
                        <h3>Token #{nft.tokenId.toString()}</h3>
                        <p className="uri">{nft.uri}</p>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </>
        ) : (
          <div className="connect-prompt">
            <h2>Welcome to NFT Marketplace</h2>
            <p>Connect your wallet to start trading NFTs</p>
            {!NFT_CONTRACT_ADDRESS && (
              <p className="warning">
                Please set REACT_APP_NFT_CONTRACT_ADDRESS and REACT_APP_MARKETPLACE_CONTRACT_ADDRESS in .env file
              </p>
            )}
          </div>
        )}
      </main>
    </div>
  );
}

export default App;
