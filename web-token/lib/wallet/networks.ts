import type { NetworkConfig } from './types';

export const SUPPORTED_NETWORKS: Record<string, NetworkConfig> = {
  anvil: {
    chainId: 31337,
    chainIdHex: '0x77a1',
    chainName: 'Anvil Local',
    rpcUrl: 'http://localhost:8545',
    nativeCurrency: {
      name: 'Ethereum',
      symbol: 'ETH',
      decimals: 18,
    },
  },
  hardhat: {
    chainId: 31337,
    chainIdHex: '0x77a1',
    chainName: 'Hardhat Local',
    rpcUrl: 'http://localhost:8545',
    nativeCurrency: {
      name: 'Ethereum',
      symbol: 'ETH',
      decimals: 18,
    },
  },
  besu: {
    chainId: 81234,
    chainIdHex: '0x13D52',
    chainName: 'Besu CodeCrypto',
    rpcUrl: process.env.NEXT_PUBLIC_BESU_RPC_URL || 'https://besu1.proyectos.codecrypto.academy',
    nativeCurrency: {
      name: 'Ethereum',
      symbol: 'ETH',
      decimals: 18,
    },
  },
  mainnet: {
    chainId: 1,
    chainIdHex: '0x1',
    chainName: 'Ethereum Mainnet',
    rpcUrl: 'https://eth.llamarpc.com',
    blockExplorerUrl: 'https://etherscan.io',
  },
  sepolia: {
    chainId: 11155111,
    chainIdHex: '0xAA36A7',
    chainName: 'Sepolia Testnet',
    rpcUrl: 'https://rpc.sepolia.org',
    blockExplorerUrl: 'https://sepolia.etherscan.io',
  },
  localhost: {
    chainId: 31337,
    chainIdHex: '0x77a1',
    chainName: 'Localhost',
    rpcUrl: 'http://localhost:8545',
    nativeCurrency: {
      name: 'Ethereum',
      symbol: 'ETH',
      decimals: 18,
    },
  },
};

export function getNetworkConfig(networkKey?: string): NetworkConfig {
  if (networkKey && SUPPORTED_NETWORKS[networkKey]) {
    return SUPPORTED_NETWORKS[networkKey];
  }
  return SUPPORTED_NETWORKS.anvil;
}

export function createNetworkParams(config: NetworkConfig) {
  return {
    chainId: config.chainIdHex,
    chainName: config.chainName,
    nativeCurrency: config.nativeCurrency || {
      name: 'Ethereum',
      symbol: 'ETH',
      decimals: 18,
    },
    rpcUrls: [config.rpcUrl],
    blockExplorerUrls: config.blockExplorerUrl ? [config.blockExplorerUrl] : undefined,
  };
}

export function findNetworkByChainId(chainId: number): NetworkConfig | undefined {
  return Object.values(SUPPORTED_NETWORKS).find(n => n.chainId === chainId);
}
