import type { EthereumProvider, WalletInfo, NetworkConfig, WalletError } from './types';
import { getNetworkConfig, createNetworkParams, findNetworkByChainId } from './networks';

export function isEthereumProvider(provider: unknown): provider is EthereumProvider {
  if (!provider || typeof provider !== 'object') return false;
  const p = provider as EthereumProvider;
  return typeof p.request === 'function' && typeof p.on === 'function';
}

export function detectWalletName(provider: EthereumProvider | undefined): string {
  if (!provider) return 'None';
  
  if (provider.isMetaMask) return 'MetaMask';
  if (provider.isCoinbaseWallet) return 'Coinbase Wallet';
  if (provider.isRabby) return 'Rabby';
  if (provider.isTrust) return 'Trust Wallet';
  if (provider.isBraveWallet) return 'Brave Wallet';
  if (provider.isGamestop) return 'GameStop Wallet';
  
  return 'Web3 Wallet';
}

export function getWalletInfo(provider: EthereumProvider | undefined): WalletInfo {
  return {
    name: detectWalletName(provider),
    isDetected: isEthereumProvider(provider),
  };
}

export function getProvider(): EthereumProvider | null {
  if (typeof window === 'undefined') return null;
  
  // Check for providers in window (MetaMask, Rabby, Coinbase, etc.)
  if (window.ethereum) {
    // Handle multiple wallet providers (some wallets inject as array)
    if (Array.isArray((window.ethereum as unknown as { providers?: unknown[] }).providers)) {
      const providers = (window.ethereum as unknown as { providers: EthereumProvider[] }).providers;
      // Prefer MetaMask if available, otherwise take the first one
      const metaMaskProvider = providers.find(p => p.isMetaMask);
      return (metaMaskProvider || providers[0]) as EthereumProvider;
    }
    return window.ethereum;
  }
  
  // Legacy web3 support
  if (window.web3?.currentProvider) {
    return window.web3.currentProvider as EthereumProvider;
  }
  
  return null;
}

export function getAllProviders(): EthereumProvider[] {
  if (typeof window === 'undefined') return [];
  
  const providers: EthereumProvider[] = [];
  
  if (window.ethereum) {
    // Handle multiple wallet providers array
    if (Array.isArray((window.ethereum as unknown as { providers?: unknown[] }).providers)) {
      const ethProviders = (window.ethereum as unknown as { providers: EthereumProvider[] }).providers;
      providers.push(...ethProviders);
    } else {
      providers.push(window.ethereum);
    }
  }
  
  if (window.web3?.currentProvider) {
    providers.push(window.web3.currentProvider as EthereumProvider);
  }
  
  return providers;
}

export function detectAllWallets(): WalletInfo[] {
  const providers = getAllProviders();
  return providers.map(p => ({
    name: detectWalletName(p),
    isDetected: isEthereumProvider(p),
  }));
}

export async function requestAccounts(provider: EthereumProvider): Promise<string[]> {
  const accounts = await provider.request({
    method: 'eth_requestAccounts',
  }) as string[];
  return accounts;
}

export async function getAccounts(provider: EthereumProvider): Promise<string[]> {
  try {
    const accounts = await provider.request({
      method: 'eth_accounts',
    }) as string[];
    return accounts || [];
  } catch {
    return [];
  }
}

export async function getChainId(provider: EthereumProvider): Promise<number> {
  const chainId = await provider.request({
    method: 'eth_chainId',
  }) as string;
  return parseInt(chainId, 16);
}

export async function switchNetwork(
  provider: EthereumProvider,
  networkKey: string
): Promise<void> {
  const config = getNetworkConfig(networkKey);
  
  try {
    await provider.request({
      method: 'wallet_switchEthereumChain',
      params: [{ chainId: config.chainIdHex }],
    });
  } catch (error) {
    const err = error as WalletError;
    if (err.code === 4902) {
      await addNetwork(provider, networkKey);
    } else {
      throw error;
    }
  }
}

export async function addNetwork(
  provider: EthereumProvider,
  networkKey: string
): Promise<void> {
  const config = getNetworkConfig(networkKey);
  
  await provider.request({
    method: 'wallet_addEthereumChain',
    params: [createNetworkParams(config)],
  });
}

export async function ensureCorrectNetwork(
  provider: EthereumProvider,
  expectedChainId: number
): Promise<boolean> {
  const currentChainId = await getChainId(provider);
  
  if (currentChainId === expectedChainId) {
    return true;
  }
  
  const targetNetwork = findNetworkByChainId(expectedChainId);
  
  if (targetNetwork) {
    try {
      await switchNetwork(provider, targetNetwork.chainName.toLowerCase().replace(' ', '-'));
      return true;
    } catch {
      return false;
    }
  }
  
  try {
    await provider.request({
      method: 'wallet_switchEthereumChain',
      params: [`0x${expectedChainId.toString(16)}`],
    });
    return true;
  } catch {
    return false;
  }
}

export function onAccountsChanged(
  provider: EthereumProvider,
  callback: (accounts: string[]) => void
): () => void {
  const handler = (accounts: unknown) => {
    callback((accounts as string[]) || []);
  };
  
  provider.on('accountsChanged', handler);
  
  return () => {
    provider.removeListener('accountsChanged', handler);
  };
}

export function onChainChanged(
  provider: EthereumProvider,
  callback: (chainId: string) => void
): () => void {
  const handler = (chainId: unknown) => {
    callback(chainId as string);
  };
  
  provider.on('chainChanged', handler);
  
  return () => {
    provider.removeListener('chainChanged', handler);
  };
}

export function onConnect(
  provider: EthereumProvider,
  callback: (connectInfo: { chainId: string }) => void
): () => void {
  const handler = (info: unknown) => {
    callback(info as { chainId: string });
  };
  
  provider.on('connect', handler);
  
  return () => {
    provider.removeListener('connect', handler);
  };
}

export function onDisconnect(
  provider: EthereumProvider,
  callback: (error?: { code: number; message: string }) => void
): () => void {
  const handler = (error?: unknown) => {
    callback(error as { code: number; message: string });
  };
  
  provider.on('disconnect', handler);
  
  return () => {
    provider.removeListener('disconnect', handler);
  };
}
