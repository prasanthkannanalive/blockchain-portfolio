import React, { useState, useEffect } from 'react';
import { ethers } from 'ethers';
import { NETWORKS, DEFAULT_NETWORK } from './config';
import './App.css';

function App() {
  const [network, setNetwork] = useState(DEFAULT_NETWORK);
  const [provider, setProvider] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchType, setSearchType] = useState('block');
  const [blocks, setBlocks] = useState([]);
  const [selectedBlock, setSelectedBlock] = useState(null);
  const [selectedTransaction, setSelectedTransaction] = useState(null);
  const [selectedAddress, setSelectedAddress] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [gasPrice, setGasPrice] = useState('0');
  const [currentBlock, setCurrentBlock] = useState(0);

  useEffect(() => {
    initProvider();
  }, [network]);

  useEffect(() => {
    if (provider) {
      loadLatestBlocks();
      loadNetworkStats();
      const interval = setInterval(() => {
        loadLatestBlocks();
        loadNetworkStats();
      }, 15000); // Update every 15 seconds
      return () => clearInterval(interval);
    }
  }, [provider]);

  const initProvider = () => {
    try {
      const networkConfig = NETWORKS[network];
      const newProvider = new ethers.JsonRpcProvider(networkConfig.rpcUrl);
      setProvider(newProvider);
      setError('');
    } catch (error) {
      console.error('Error initializing provider:', error);
      setError('Failed to connect to network');
    }
  };

  const loadLatestBlocks = async () => {
    if (!provider) return;
    
    try {
      setLoading(true);
      const latestBlockNumber = await provider.getBlockNumber();
      setCurrentBlock(latestBlockNumber);
      
      const latestBlocks = [];
      for (let i = 0; i < 10; i++) {
        const blockNumber = latestBlockNumber - i;
        const block = await provider.getBlock(blockNumber);
        latestBlocks.push(block);
      }
      
      setBlocks(latestBlocks);
    } catch (error) {
      console.error('Error loading blocks:', error);
      setError('Failed to load blocks');
    } finally {
      setLoading(false);
    }
  };

  const loadNetworkStats = async () => {
    if (!provider) return;
    
    try {
      const feeData = await provider.getFeeData();
      setGasPrice(ethers.formatUnits(feeData.gasPrice || 0, 'gwei'));
    } catch (error) {
      console.error('Error loading network stats:', error);
    }
  };

  const handleSearch = async () => {
    if (!provider || !searchQuery.trim()) return;
    
    setLoading(true);
    setError('');
    setSelectedBlock(null);
    setSelectedTransaction(null);
    setSelectedAddress(null);
    
    try {
      if (searchType === 'block') {
        // Try to parse as block number first
        const blockNumber = parseInt(searchQuery);
        if (!isNaN(blockNumber)) {
          const block = await provider.getBlock(blockNumber);
          if (block) {
            setSelectedBlock(block);
            return;
          }
        }
        // Try as block hash
        const block = await provider.getBlock(searchQuery);
        if (block) {
          setSelectedBlock(block);
          return;
        }
        setError('Block not found');
      } else if (searchType === 'transaction') {
        const tx = await provider.getTransaction(searchQuery);
        if (tx) {
          setSelectedTransaction(tx);
          // Get receipt for status
          try {
            const receipt = await provider.getTransactionReceipt(searchQuery);
            setSelectedTransaction({ ...tx, receipt });
          } catch (e) {
            // Transaction might be pending
          }
          return;
        }
        setError('Transaction not found');
      } else if (searchType === 'address') {
        const balance = await provider.getBalance(searchQuery);
        const code = await provider.getCode(searchQuery);
        setSelectedAddress({
          address: searchQuery,
          balance: ethers.formatEther(balance),
          isContract: code !== '0x'
        });
        
        // Get recent transactions for this address
        const latestBlockNumber = await provider.getBlockNumber();
        const transactions = [];
        for (let i = 0; i < 100 && transactions.length < 10; i++) {
          const blockNumber = latestBlockNumber - i;
          const block = await provider.getBlock(blockNumber, true);
          if (block && block.transactions) {
            const relevantTxs = block.transactions.filter(
              tx => tx.from.toLowerCase() === searchQuery.toLowerCase() || 
                     (tx.to && tx.to.toLowerCase() === searchQuery.toLowerCase())
            );
            transactions.push(...relevantTxs);
          }
        }
        setSelectedAddress(prev => ({ ...prev, transactions }));
        return;
      }
    } catch (error) {
      console.error('Search error:', error);
      setError('Search failed. Please check your query.');
    } finally {
      setLoading(false);
    }
  };

  const handleBlockClick = (block) => {
    setSelectedBlock(block);
    setSelectedTransaction(null);
    setSelectedAddress(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleTxClick = (txHash) => {
    setSearchQuery(txHash);
    setSearchType('transaction');
    handleSearch();
  };

  const handleAddressClick = (address) => {
    setSearchQuery(address);
    setSearchType('address');
    handleSearch();
  };

  const formatAddress = (address) => {
    return `${address.slice(0, 8)}...${address.slice(-6)}`;
  };

  const formatTimestamp = (timestamp) => {
    return new Date(timestamp * 1000).toLocaleString();
  };

  const formatValue = (value) => {
    return `${parseFloat(ethers.formatEther(value)).toFixed(6)} ETH`;
  };

  return (
    <div className="app">
      <header className="header">
        <h1>🔍 Blockchain Explorer</h1>
        <div className="network-selector">
          <select 
            value={network} 
            onChange={(e) => setNetwork(e.target.value)}
            className="network-select"
          >
            <option value="MAINNET">Ethereum Mainnet</option>
            <option value="SEPOLIA">Sepolia Testnet</option>
          </select>
        </div>
      </header>

      <div className="stats-bar">
        <div className="stat-item">
          <span className="stat-label">Current Block:</span>
          <span className="stat-value">#{currentBlock}</span>
        </div>
        <div className="stat-item">
          <span className="stat-label">Gas Price:</span>
          <span className="stat-value">{parseFloat(gasPrice).toFixed(2)} Gwei</span>
        </div>
        <div className="stat-item">
          <span className="stat-label">Network:</span>
          <span className="stat-value">{NETWORKS[network].name}</span>
        </div>
      </div>

      <main className="main-content">
        <div className="search-section">
          <div className="search-bar">
            <select 
              value={searchType} 
              onChange={(e) => setSearchType(e.target.value)}
              className="search-type-select"
            >
              <option value="block">Block</option>
              <option value="transaction">Transaction</option>
              <option value="address">Address</option>
            </select>
            <input
              type="text"
              placeholder={`Search by ${searchType}...`}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="search-input"
              onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
            />
            <button onClick={handleSearch} className="btn btn-search" disabled={loading}>
              {loading ? 'Searching...' : 'Search'}
            </button>
          </div>
        </div>

        {error && (
          <div className="error-message">
            {error}
          </div>
        )}

        {selectedBlock && (
          <div className="detail-section">
            <h2>Block Details</h2>
            <div className="detail-card">
              <div className="detail-row">
                <span className="detail-label">Block Number:</span>
                <span className="detail-value">#{selectedBlock.number}</span>
              </div>
              <div className="detail-row">
                <span className="detail-label">Block Hash:</span>
                <span className="detail-value hash">{selectedBlock.hash}</span>
              </div>
              <div className="detail-row">
                <span className="detail-label">Parent Hash:</span>
                <span className="detail-value hash">{selectedBlock.parentHash}</span>
              </div>
              <div className="detail-row">
                <span className="detail-label">Timestamp:</span>
                <span className="detail-value">{formatTimestamp(selectedBlock.timestamp)}</span>
              </div>
              <div className="detail-row">
                <span className="detail-label">Transactions:</span>
                <span className="detail-value">{selectedBlock.transactions.length}</span>
              </div>
              <div className="detail-row">
                <span className="detail-label">Gas Used:</span>
                <span className="detail-value">{selectedBlock.gasUsed.toString()}</span>
              </div>
              <div className="detail-row">
                <span className="detail-label">Gas Limit:</span>
                <span className="detail-value">{selectedBlock.gasLimit.toString()}</span>
              </div>
              <div className="detail-row">
                <span className="detail-label">Miner:</span>
                <span className="detail-value address" onClick={() => handleAddressClick(selectedBlock.miner)}>
                  {formatAddress(selectedBlock.miner)}
                </span>
              </div>
              <div className="detail-row">
                <span className="detail-label">Difficulty:</span>
                <span className="detail-value">{selectedBlock.difficulty.toString()}</span>
              </div>
            </div>

            {selectedBlock.transactions.length > 0 && (
              <div className="transactions-section">
                <h3>Transactions ({selectedBlock.transactions.length})</h3>
                <div className="transactions-list">
                  {selectedBlock.transactions.slice(0, 10).map((tx, index) => (
                    <div key={index} className="transaction-item" onClick={() => handleTxClick(tx.hash)}>
                      <div className="tx-hash">{formatAddress(tx.hash)}</div>
                      <div className="tx-from">
                        From: <span onClick={(e) => { e.stopPropagation(); handleAddressClick(tx.from); }}>{formatAddress(tx.from)}</span>
                      </div>
                      {tx.to && (
                        <div className="tx-to">
                          To: <span onClick={(e) => { e.stopPropagation(); handleAddressClick(tx.to); }}>{formatAddress(tx.to)}</span>
                        </div>
                      )}
                      <div className="tx-value">{formatValue(tx.value)}</div>
                    </div>
                  ))}
                  {selectedBlock.transactions.length > 10 && (
                    <div className="more-txs">
                      +{selectedBlock.transactions.length - 10} more transactions
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>
        )}

        {selectedTransaction && (
          <div className="detail-section">
            <h2>Transaction Details</h2>
            <div className="detail-card">
              <div className="detail-row">
                <span className="detail-label">Transaction Hash:</span>
                <span className="detail-value hash">{selectedTransaction.hash}</span>
              </div>
              <div className="detail-row">
                <span className="detail-label">Block:</span>
                <span className="detail-value address" onClick={() => { setSearchQuery(selectedTransaction.blockNumber); setSearchType('block'); handleSearch(); }}>
                  #{selectedTransaction.blockNumber}
                </span>
              </div>
              <div className="detail-row">
                <span className="detail-label">From:</span>
                <span className="detail-value address" onClick={() => handleAddressClick(selectedTransaction.from)}>
                  {formatAddress(selectedTransaction.from)}
                </span>
              </div>
              <div className="detail-row">
                <span className="detail-label">To:</span>
                {selectedTransaction.to ? (
                  <span className="detail-value address" onClick={() => handleAddressClick(selectedTransaction.to)}>
                    {formatAddress(selectedTransaction.to)}
                  </span>
                ) : (
                  <span className="detail-value">Contract Creation</span>
                )}
              </div>
              <div className="detail-row">
                <span className="detail-label">Value:</span>
                <span className="detail-value">{formatValue(selectedTransaction.value)}</span>
              </div>
              <div className="detail-row">
                <span className="detail-label">Gas Price:</span>
                <span className="detail-value">{ethers.formatUnits(selectedTransaction.gasPrice || 0, 'gwei')} Gwei</span>
              </div>
              <div className="detail-row">
                <span className="detail-label">Gas Limit:</span>
                <span className="detail-value">{selectedTransaction.gasLimit.toString()}</span>
              </div>
              {selectedTransaction.receipt && (
                <>
                  <div className="detail-row">
                    <span className="detail-label">Status:</span>
                    <span className={`detail-value ${selectedTransaction.receipt.status === 1 ? 'success' : 'failed'}`}>
                      {selectedTransaction.receipt.status === 1 ? 'Success' : 'Failed'}
                    </span>
                  </div>
                  <div className="detail-row">
                    <span className="detail-label">Gas Used:</span>
                    <span className="detail-value">{selectedTransaction.receipt.gasUsed.toString()}</span>
                  </div>
                </>
              )}
              <div className="detail-row">
                <span className="detail-label">Nonce:</span>
                <span className="detail-value">{selectedTransaction.nonce.toString()}</span>
              </div>
            </div>
          </div>
        )}

        {selectedAddress && (
          <div className="detail-section">
            <h2>Address Details</h2>
            <div className="detail-card">
              <div className="detail-row">
                <span className="detail-label">Address:</span>
                <span className="detail-value hash">{selectedAddress.address}</span>
              </div>
              <div className="detail-row">
                <span className="detail-label">Balance:</span>
                <span className="detail-value">{parseFloat(selectedAddress.balance).toFixed(6)} ETH</span>
              </div>
              <div className="detail-row">
                <span className="detail-label">Type:</span>
                <span className="detail-value">{selectedAddress.isContract ? 'Contract' : 'EOA'}</span>
              </div>
            </div>

            {selectedAddress.transactions && selectedAddress.transactions.length > 0 && (
              <div className="transactions-section">
                <h3>Recent Transactions</h3>
                <div className="transactions-list">
                  {selectedAddress.transactions.map((tx, index) => (
                    <div key={index} className="transaction-item" onClick={() => handleTxClick(tx.hash)}>
                      <div className="tx-hash">{formatAddress(tx.hash)}</div>
                      <div className="tx-from">
                        From: <span onClick={(e) => { e.stopPropagation(); handleAddressClick(tx.from); }}>{formatAddress(tx.from)}</span>
                      </div>
                      {tx.to && (
                        <div className="tx-to">
                          To: <span onClick={(e) => { e.stopPropagation(); handleAddressClick(tx.to); }}>{formatAddress(tx.to)}</span>
                        </div>
                      )}
                      <div className="tx-value">{formatValue(tx.value)}</div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        {!selectedBlock && !selectedTransaction && !selectedAddress && (
          <div className="blocks-section">
            <h2>Latest Blocks</h2>
            {loading && blocks.length === 0 ? (
              <div className="loading">Loading blocks...</div>
            ) : (
              <div className="blocks-list">
                {blocks.map((block) => (
                  <div key={block.number} className="block-card" onClick={() => handleBlockClick(block)}>
                    <div className="block-number">#{block.number}</div>
                    <div className="block-info">
                      <div className="block-txs">{block.transactions.length} transactions</div>
                      <div className="block-time">{formatTimestamp(block.timestamp)}</div>
                      <div className="block-miner">Miner: {formatAddress(block.miner)}</div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </main>
    </div>
  );
}

export default App;
