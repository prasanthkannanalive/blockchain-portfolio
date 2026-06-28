import React, { useState, useEffect } from 'react';
import { ethers } from 'ethers';
import { 
  STAKING_TOKEN_ADDRESS, 
  REWARD_TOKEN_ADDRESS, 
  STAKING_POOL_ADDRESS,
  ERC20_ABI,
  STAKING_POOL_ABI,
  SEPOLIA_CHAIN_ID 
} from './config';
import './App.css';

function App() {
  const [account, setAccount] = useState(null);
  const [provider, setProvider] = useState(null);
  const [stakingToken, setStakingToken] = useState(null);
  const [rewardToken, setRewardToken] = useState(null);
  const [stakingPool, setStakingPool] = useState(null);
  const [stakerInfo, setStakerInfo] = useState(null);
  const [stakingBalance, setStakingBalance] = useState('0');
  const [rewardBalance, setRewardBalance] = useState('0');
  const [totalStaked, setTotalStaked] = useState('0');
  const [apy, setApy] = useState('0');
  const [stakerCount, setStakerCount] = useState('0');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [stakeAmount, setStakeAmount] = useState('');
  const [unstakeAmount, setUnstakeAmount] = useState('');

  useEffect(() => {
    init();
  }, []);

  useEffect(() => {
    if (account && stakingPool) {
      loadStakerInfo();
      const interval = setInterval(loadStakerInfo, 10000); // Update every 10 seconds
      return () => clearInterval(interval);
    }
  }, [account, stakingPool]);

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
        
        if (STAKING_TOKEN_ADDRESS && REWARD_TOKEN_ADDRESS && STAKING_POOL_ADDRESS) {
          const stakingToken = new ethers.Contract(STAKING_TOKEN_ADDRESS, ERC20_ABI, signer);
          const rewardToken = new ethers.Contract(REWARD_TOKEN_ADDRESS, ERC20_ABI, signer);
          const stakingPool = new ethers.Contract(STAKING_POOL_ADDRESS, STAKING_POOL_ABI, signer);
          
          setStakingToken(stakingToken);
          setRewardToken(rewardToken);
          setStakingPool(stakingPool);
          
          await loadBalances(stakingToken, rewardToken, address);
          await loadPoolStats(stakingPool);
          await loadStakerInfo();
        }
        
        setError('');
      } catch (error) {
        console.error('Error connecting wallet:', error);
        setError('Failed to connect wallet');
      }
    }
  };

  const loadBalances = async (stakingToken, rewardToken, address) => {
    try {
      const stakingBal = await stakingToken.balanceOf(address);
      const rewardBal = await rewardToken.balanceOf(address);
      setStakingBalance(ethers.formatEther(stakingBal));
      setRewardBalance(ethers.formatEther(rewardBal));
    } catch (error) {
      console.error('Error loading balances:', error);
    }
  };

  const loadPoolStats = async (stakingPool) => {
    try {
      const totalStaked = await stakingPool.getTotalStaked();
      const apy = await stakingPool.calculateAPY();
      const stakerCount = await stakingPool.getStakerCount();
      
      setTotalStaked(ethers.formatEther(totalStaked));
      setApy(apy.toString());
      setStakerCount(stakerCount.toString());
    } catch (error) {
      console.error('Error loading pool stats:', error);
    }
  };

  const loadStakerInfo = async () => {
    if (!stakingPool || !account) return;
    
    try {
      const info = await stakingPool.getStakerInfo(account);
      setStakerInfo({
        stakedAmount: ethers.formatEther(info.stakedAmount),
        rewardsEarned: ethers.formatEther(info.rewardsEarned),
        pendingRewards: ethers.formatEther(info.pendingRewards),
        stakingDuration: info.stakingDuration.toString()
      });
      
      if (stakingToken && rewardToken) {
        await loadBalances(stakingToken, rewardToken, account);
      }
      
      if (stakingPool) {
        await loadPoolStats(stakingPool);
      }
    } catch (error) {
      console.error('Error loading staker info:', error);
    }
  };

  const stake = async () => {
    if (!stakingToken || !stakingPool || !stakeAmount) return;
    
    try {
      setLoading(true);
      
      // Approve staking pool
      const amount = ethers.parseEther(stakeAmount);
      const allowance = await stakingToken.allowance(account, STAKING_POOL_ADDRESS);
      
      if (allowance < amount) {
        const approveTx = await stakingToken.approve(STAKING_POOL_ADDRESS, amount);
        await approveTx.wait();
      }
      
      // Stake
      const stakeTx = await stakingPool.stake(amount);
      await stakeTx.wait();
      
      setStakeAmount('');
      await loadStakerInfo();
      setError('');
    } catch (error) {
      console.error('Error staking:', error);
      setError('Failed to stake tokens');
    } finally {
      setLoading(false);
    }
  };

  const unstake = async () => {
    if (!stakingPool || !unstakeAmount) return;
    
    try {
      setLoading(true);
      const amount = ethers.parseEther(unstakeAmount);
      const tx = await stakingPool.unstake(amount);
      await tx.wait();
      
      setUnstakeAmount('');
      await loadStakerInfo();
      setError('');
    } catch (error) {
      console.error('Error unstaking:', error);
      setError('Failed to unstake tokens');
    } finally {
      setLoading(false);
    }
  };

  const claimRewards = async () => {
    if (!stakingPool) return;
    
    try {
      setLoading(true);
      const tx = await stakingPool.claimRewards();
      await tx.wait();
      
      await loadStakerInfo();
      setError('');
    } catch (error) {
      console.error('Error claiming rewards:', error);
      setError('Failed to claim rewards');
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

  const formatDuration = (seconds) => {
    if (!seconds || seconds === '0') return '0s';
    const secs = parseInt(seconds);
    const days = Math.floor(secs / 86400);
    const hours = Math.floor((secs % 86400) / 3600);
    const minutes = Math.floor((secs % 3600) / 60);
    
    if (days > 0) return `${days}d ${hours}h`;
    if (hours > 0) return `${hours}h ${minutes}m`;
    return `${minutes}m`;
  };

  return (
    <div className="app">
      <header className="header">
        <h1>💰 DeFi Staking Protocol</h1>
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
        {account && STAKING_POOL_ADDRESS ? (
          <>
            <div className="stats-grid">
              <div className="stat-card">
                <h3>Total Staked</h3>
                <p className="stat-value">{parseFloat(totalStaked).toFixed(2)} STK</p>
              </div>
              <div className="stat-card">
                <h3>APY</h3>
                <p className="stat-value">{parseFloat(apy).toFixed(2)}%</p>
              </div>
              <div className="stat-card">
                <h3>Total Stakers</h3>
                <p className="stat-value">{stakerCount}</p>
              </div>
            </div>

            <div className="balances-section">
              <div className="balance-card">
                <h3>Staking Token Balance</h3>
                <p className="balance-value">{parseFloat(stakingBalance).toFixed(4)} STK</p>
              </div>
              <div className="balance-card">
                <h3>Reward Token Balance</h3>
                <p className="balance-value">{parseFloat(rewardBalance).toFixed(4)} RWD</p>
              </div>
            </div>

            <div className="staking-section">
              <div className="action-card">
                <h2>Stake Tokens</h2>
                <div className="action-form">
                  <input
                    type="text"
                    placeholder="Amount to stake"
                    value={stakeAmount}
                    onChange={(e) => setStakeAmount(e.target.value)}
                    className="input"
                  />
                  <button 
                    onClick={stake} 
                    className="btn btn-primary"
                    disabled={loading || !stakeAmount}
                  >
                    Stake
                  </button>
                </div>
              </div>

              <div className="action-card">
                <h2>Unstake Tokens</h2>
                <div className="action-form">
                  <input
                    type="text"
                    placeholder="Amount to unstake"
                    value={unstakeAmount}
                    onChange={(e) => setUnstakeAmount(e.target.value)}
                    className="input"
                  />
                  <button 
                    onClick={unstake} 
                    className="btn btn-secondary"
                    disabled={loading || !unstakeAmount}
                  >
                    Unstake
                  </button>
                </div>
              </div>

              <div className="action-card">
                <h2>Claim Rewards</h2>
                <button 
                  onClick={claimRewards} 
                  className="btn btn-reward"
                  disabled={loading || (!stakerInfo || parseFloat(stakerInfo.pendingRewards) === 0)}
                >
                  Claim {stakerInfo ? parseFloat(stakerInfo.pendingRewards).toFixed(4) : '0'} RWD
                </button>
              </div>
            </div>

            {stakerInfo && (
              <div className="staker-info-section">
                <h2>Your Staking Info</h2>
                <div className="info-grid">
                  <div className="info-item">
                    <span className="info-label">Staked Amount:</span>
                    <span className="info-value">{parseFloat(stakerInfo.stakedAmount).toFixed(4)} STK</span>
                  </div>
                  <div className="info-item">
                    <span className="info-label">Rewards Earned:</span>
                    <span className="info-value">{parseFloat(stakerInfo.rewardsEarned).toFixed(4)} RWD</span>
                  </div>
                  <div className="info-item">
                    <span className="info-label">Pending Rewards:</span>
                    <span className="info-value">{parseFloat(stakerInfo.pendingRewards).toFixed(4)} RWD</span>
                  </div>
                  <div className="info-item">
                    <span className="info-label">Staking Duration:</span>
                    <span className="info-value">{formatDuration(stakerInfo.stakingDuration)}</span>
                  </div>
                </div>
              </div>
            )}
          </>
        ) : (
          <div className="connect-prompt">
            <h2>Welcome to DeFi Staking Protocol</h2>
            <p>Connect your wallet to start earning rewards by staking tokens</p>
            {!STAKING_POOL_ADDRESS && (
              <p className="warning">
                Please set contract addresses in .env file
              </p>
            )}
          </div>
        )}
      </main>
    </div>
  );
}

export default App;
