"use client";

import { createContext, useContext, useState, useEffect, useCallback, ReactNode, useRef } from 'react';
import { ethers } from 'ethers';
import {
  getProvider,
  getAllProviders,
  detectWalletName,
  requestAccounts,
  switchNetwork,
  onAccountsChanged,
  onChainChanged,
  SUPPORTED_NETWORKS,
} from '@/lib/wallet';
import type { EthereumProvider } from '@/lib/wallet';

export interface WalletContextType {
  provider: ethers.BrowserProvider | null;
  account: string;
  walletName: string;
  chainId: number | null;
  isConnected: boolean;
  isConnecting: boolean;
  isReady: boolean;
  error: string;
  available: boolean;
  
  connectWallet: () => Promise<void>;
  disconnectWallet: () => void;
  clearError: () => void;
  switchToNetwork: (networkKey: string) => Promise<void>;
}

const WalletContext = createContext<WalletContextType | undefined>(undefined);

export interface WalletProviderProps {
  children: ReactNode;
  defaultNetwork?: string;
}

function waitForProvider(timeout = 5000): Promise<EthereumProvider | null> {
  return new Promise((resolve) => {
    const startTime = Date.now();
    
    const check = () => {
      const provider = getProvider();
      if (provider) {
        resolve(provider);
        return;
      }
      
      // Also check for multiple providers
      const allProviders = getAllProviders();
      if (allProviders.length > 0) {
        resolve(allProviders[0]);
        return;
      }
      
      if (Date.now() - startTime > timeout) {
        resolve(null);
        return;
      }
      
      setTimeout(check, 100);
    };
    
    check();
  });
}

export function WalletProvider({ children, defaultNetwork = 'anvil' }: WalletProviderProps) {
  const [provider, setProvider] = useState<ethers.BrowserProvider | null>(null);
  const [account, setAccount] = useState<string>('');
  const [walletName, setWalletName] = useState<string>('');
  const [chainId, setChainId] = useState<number | null>(null);
  const [isConnecting, setIsConnecting] = useState<boolean>(false);
  const [isReady, setIsReady] = useState<boolean>(false);
  const [error, setError] = useState<string>('');
  const [available, setAvailable] = useState<boolean>(false);
  const walletProviderRef = useRef<EthereumProvider | null>(null);

  const isConnected = !!account && !!provider;

  const createBrowserProvider = useCallback(() => {
    const walletProvider = walletProviderRef.current || getProvider();
    if (!walletProvider) {
      return null;
    }
    return new ethers.BrowserProvider(walletProvider);
  }, []);

  const handleAccountsChanged = useCallback((accounts: string[]) => {
    console.log('🔄 Account changed:', accounts);
    
    if (accounts.length === 0) {
      setProvider(null);
      setAccount('');
    } else {
      setAccount(accounts[0]);
    }
  }, []);

  const handleChainChanged = useCallback((newChainId: string) => {
    console.log('🔄 Chain changed:', newChainId);
    const numericChainId = parseInt(newChainId, 16);
    setChainId(numericChainId);
    
    if (provider) {
      provider.emit('chainChanged', newChainId);
    }
  }, [provider]);

  useEffect(() => {
    const initProvider = async () => {
      console.log('🔍 Initializing wallet provider...');
      
      const walletProvider = await waitForProvider(3000);
      
      if (walletProvider) {
        console.log('✅ Wallet provider detected:', detectWalletName(walletProvider));
        walletProviderRef.current = walletProvider;
        setAvailable(true);
        setWalletName(detectWalletName(walletProvider));
        
        // Check if already connected
        try {
          const accounts = await walletProvider.request({ method: 'eth_accounts' }) as string[];
          if (accounts && accounts.length > 0) {
            console.log('✅ Wallet already connected:', accounts[0]);
            setAccount(accounts[0]);
            
            const browserProvider = new ethers.BrowserProvider(walletProvider);
            setProvider(browserProvider);
            
            const currentChainId = await walletProvider.request({ method: 'eth_chainId' }) as string;
            setChainId(parseInt(currentChainId, 16));
          }
        } catch (err) {
          console.log('⚠️ Error checking existing connection:', err);
        }
        
        // Setup event listeners
        walletProvider.on('accountsChanged', handleAccountsChanged);
        walletProvider.on('chainChanged', handleChainChanged);
      } else {
        console.log('⚠️ No wallet provider detected');
        setAvailable(false);
      }
      
      setIsReady(true);
    };

    // Small delay to ensure DOM is ready
    const timer = setTimeout(initProvider, 100);
    
    return () => {
      clearTimeout(timer);
      if (walletProviderRef.current) {
        walletProviderRef.current.removeListener('accountsChanged', handleAccountsChanged);
        walletProviderRef.current.removeListener('chainChanged', handleChainChanged);
      }
    };
  }, [handleAccountsChanged, handleChainChanged]);

  const connectWallet = useCallback(async () => {
    setIsConnecting(true);
    setError('');

    try {
      let walletProvider = walletProviderRef.current;
      
      if (!walletProvider) {
        console.log('🔍 Waiting for wallet provider...');
        walletProvider = await waitForProvider(5000);
      }
      
      if (!walletProvider) {
        const allProviders = getAllProviders();
        if (allProviders.length > 0) {
          walletProvider = allProviders[0];
        }
      }
      
      if (!walletProvider) {
        const providerNames = getAllProviders().map(p => detectWalletName(p)).join(', ');
        throw new Error(
          `No Web3 wallet detected. Please install MetaMask, Coinbase Wallet, Rabby, or any other EIP-1193 compatible wallet.${providerNames ? ` Detected providers: ${providerNames}` : ''}`
        );
      }

      walletProviderRef.current = walletProvider;
      setWalletName(detectWalletName(walletProvider));

      const accounts = await requestAccounts(walletProvider);
      
      if (accounts.length === 0) {
        throw new Error('No accounts found. Please create an account in your wallet.');
      }

      const networkConfig = SUPPORTED_NETWORKS[defaultNetwork];
      try {
        await switchNetwork(walletProvider, defaultNetwork);
        setChainId(networkConfig.chainId);
      } catch {
        console.log('⚠️ Could not switch network, continuing anyway');
        try {
          const currentChainId = await walletProvider.request({ method: 'eth_chainId' });
          setChainId(parseInt(currentChainId as string, 16));
        } catch {
          setChainId(null);
        }
      }

      const browserProvider = new ethers.BrowserProvider(walletProvider);
      setProvider(browserProvider);
      setAccount(accounts[0]);
      
      console.log('✅ Wallet connected:', accounts[0], 'via', detectWalletName(walletProvider));
    } catch (err) {
      console.error('Error connecting wallet:', err);
      const error = err as Error;
      let message = error.message || 'Failed to connect wallet';
      
      if (message.includes('User rejected') || message.includes('4001')) {
        message = 'Connection rejected by user';
      }
      
      setError(message);
      setProvider(null);
      setAccount('');
    } finally {
      setIsConnecting(false);
    }
  }, [defaultNetwork]);

  const disconnectWallet = useCallback(() => {
    setProvider(null);
    setAccount('');
    setError('');
    console.log('🔌 Wallet disconnected by user');
  }, []);

  const clearError = useCallback(() => {
    setError('');
  }, []);

  const switchToNetworkFn = useCallback(async (networkKey: string) => {
    const walletProvider = walletProviderRef.current;
    if (!walletProvider) {
      throw new Error('No wallet connected');
    }

    await switchNetwork(walletProvider, networkKey);
    const networkConfig = SUPPORTED_NETWORKS[networkKey];
    if (networkConfig) {
      setChainId(networkConfig.chainId);
    }
  }, []);

  const value: WalletContextType = {
    provider,
    account,
    walletName,
    chainId,
    isConnected,
    isConnecting,
    isReady,
    error,
    available,
    connectWallet,
    disconnectWallet,
    clearError,
    switchToNetwork: switchToNetworkFn,
  };

  return <WalletContext.Provider value={value}>{children}</WalletContext.Provider>;
}

export function useWallet() {
  const context = useContext(WalletContext);
  if (context === undefined) {
    throw new Error('useWallet must be used within a WalletProvider');
  }
  return context;
}
