export interface NetworkConfig {
  chainId: number;
  chainIdHex: string;
  chainName: string;
  rpcUrl: string;
  nativeCurrency?: {
    name: string;
    symbol: string;
    decimals: number;
  };
  blockExplorerUrl?: string;
}

export interface WalletInfo {
  name: string;
  icon?: string;
  isDetected: boolean;
}

export interface EthereumProvider {
  isMetaMask?: boolean;
  isCoinbaseWallet?: boolean;
  isRabby?: boolean;
  isTrust?: boolean;
  isBraveWallet?: boolean;
  isGamestop?: boolean;
  request: (args: { method: string; params?: unknown[] }) => Promise<unknown>;
  on: (event: string, callback: (...args: unknown[]) => void) => void;
  removeListener: (event: string, callback: (...args: unknown[]) => void) => void;
  removeAllListeners?: (event: string) => void;
}

export interface WalletError extends Error {
  code?: number;
}

declare global {
  interface Window {
    ethereum?: EthereumProvider;
    web3?: {
      currentProvider: EthereumProvider;
    };
  }
}

export type NetworkEventType = 'accountsChanged' | 'chainChanged' | 'connect' | 'disconnect';
export type NetworkEventCallback = (...args: unknown[]) => void;
