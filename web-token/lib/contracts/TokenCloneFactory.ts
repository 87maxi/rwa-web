/**
 * TokenCloneFactory Contract Configuration
 * 
 * This file contains the ABI and deployed addresses for the TokenCloneFactory contract
 * 
 * Contract addresses can be configured via environment variables:
 * - NEXT_PUBLIC_TOKEN_CLONE_FACTORY_ADDRESS
 * - NEXT_PUBLIC_TOKEN_IMPLEMENTATION_ADDRESS
 * - NEXT_PUBLIC_CLAIM_TOPICS_REGISTRY_ADDRESS
 * - NEXT_PUBLIC_COMPLIANCE_AGGREGATOR_ADDRESS
 * - NEXT_PUBLIC_NETWORK (anvil, hardhat, besu, mainnet, sepolia, localhost)
 */

export const TOKEN_CLONE_FACTORY_ADDRESS = process.env.NEXT_PUBLIC_TOKEN_CLONE_FACTORY_ADDRESS || "0x5FbDB2315678afecb367f032d93F642f64180aa3" as const;
export const TOKEN_IMPLEMENTATION_ADDRESS = process.env.NEXT_PUBLIC_TOKEN_IMPLEMENTATION_ADDRESS || "0x5FbDB2315678afecb367f032d93F642f64180aa3" as const;
export const CLAIM_TOPICS_REGISTRY_FACTORY_ADDRESS = process.env.NEXT_PUBLIC_CLAIM_TOPICS_REGISTRY_ADDRESS || "0x9fE46736679d2D9a65F0992F2272dE9f3c7fa6e0" as const;
export const COMPLIANCE_AGGREGATOR_ADDRESS = process.env.NEXT_PUBLIC_COMPLIANCE_AGGREGATOR_ADDRESS || "0xCf7Ed3AccA5a467e9e704C703E8D87F634fB0Fc9" as const;

export const TOKEN_CLONE_FACTORY_ABI =   [
  {
      "type": "constructor",
      "inputs": [
          {
              "name": "initialOwner",
              "type": "address",
              "internalType": "address"
          }
      ],
      "stateMutability": "nonpayable"
  },
  {
      "type": "function",
      "name": "adminTokens",
      "inputs": [
          {
              "name": "",
              "type": "address",
              "internalType": "address"
          },
          {
              "name": "",
              "type": "uint256",
              "internalType": "uint256"
          }
      ],
      "outputs": [
          {
              "name": "",
              "type": "address",
              "internalType": "address"
          }
      ],
      "stateMutability": "view"
  },
  {
      "type": "function",
      "name": "allTokens",
      "inputs": [
          {
              "name": "",
              "type": "uint256",
              "internalType": "uint256"
          }
      ],
      "outputs": [
          {
              "name": "",
              "type": "address",
              "internalType": "address"
          }
      ],
      "stateMutability": "view"
  },
  {
      "type": "function",
      "name": "createToken",
      "inputs": [
          {
              "name": "name_",
              "type": "string",
              "internalType": "string"
          },
          {
              "name": "symbol_",
              "type": "string",
              "internalType": "string"
          },
          {
              "name": "decimals_",
              "type": "uint8",
              "internalType": "uint8"
          },
          {
              "name": "admin",
              "type": "address",
              "internalType": "address"
          },
          {
              "name": "maxTotalSupply_",
              "type": "uint256",
              "internalType": "uint256"
          }
      ],
      "outputs": [
          {
              "name": "token",
              "type": "address",
              "internalType": "address"
          }
      ],
      "stateMutability": "nonpayable"
  },
  {
      "type": "function",
      "name": "createTokenWithRegistries",
      "inputs": [
          {
              "name": "name_",
              "type": "string",
              "internalType": "string"
          },
          {
              "name": "symbol_",
              "type": "string",
              "internalType": "string"
          },
          {
              "name": "decimals_",
              "type": "uint8",
              "internalType": "uint8"
          },
          {
              "name": "admin",
              "type": "address",
              "internalType": "address"
          },
          {
              "name": "maxTotalSupply_",
              "type": "uint256",
              "internalType": "uint256"
          },
          {
              "name": "identityRegistry",
              "type": "address",
              "internalType": "address"
          },
          {
              "name": "trustedIssuersRegistry",
              "type": "address",
              "internalType": "address"
          },
          {
              "name": "claimTopicsRegistry",
              "type": "address",
              "internalType": "address"
          }
      ],
      "outputs": [
          {
              "name": "token",
              "type": "address",
              "internalType": "address"
          }
      ],
      "stateMutability": "nonpayable"
  },
  {
      "type": "function",
      "name": "getGasSavingsInfo",
      "inputs": [],
      "outputs": [
          {
              "name": "",
              "type": "string",
              "internalType": "string"
          }
      ],
      "stateMutability": "pure"
  },
  {
      "type": "function",
      "name": "getTokenAt",
      "inputs": [
          {
              "name": "index",
              "type": "uint256",
              "internalType": "uint256"
          }
      ],
      "outputs": [
          {
              "name": "",
              "type": "address",
              "internalType": "address"
          }
      ],
      "stateMutability": "view"
  },
  {
      "type": "function",
      "name": "getTokensByAdmin",
      "inputs": [
          {
              "name": "admin",
              "type": "address",
              "internalType": "address"
          }
      ],
      "outputs": [
          {
              "name": "",
              "type": "address[]",
              "internalType": "address[]"
          }
      ],
      "stateMutability": "view"
  },
  {
      "type": "function",
      "name": "getTotalTokens",
      "inputs": [],
      "outputs": [
          {
              "name": "",
              "type": "uint256",
              "internalType": "uint256"
          }
      ],
      "stateMutability": "view"
  },
  {
      "type": "function",
      "name": "implementation",
      "inputs": [],
      "outputs": [
          {
              "name": "",
              "type": "address",
              "internalType": "address"
          }
      ],
      "stateMutability": "view"
  },
  {
      "type": "function",
      "name": "owner",
      "inputs": [],
      "outputs": [
          {
              "name": "",
              "type": "address",
              "internalType": "address"
          }
      ],
      "stateMutability": "view"
  },
  {
      "type": "function",
      "name": "renounceOwnership",
      "inputs": [],
      "outputs": [],
      "stateMutability": "nonpayable"
  },
  {
      "type": "function",
      "name": "transferOwnership",
      "inputs": [
          {
              "name": "newOwner",
              "type": "address",
              "internalType": "address"
          }
      ],
      "outputs": [],
      "stateMutability": "nonpayable"
  },
  {
      "type": "event",
      "name": "OwnershipTransferred",
      "inputs": [
          {
              "name": "previousOwner",
              "type": "address",
              "indexed": true,
              "internalType": "address"
          },
          {
              "name": "newOwner",
              "type": "address",
              "indexed": true,
              "internalType": "address"
          }
      ],
      "anonymous": false
  },
  {
      "type": "event",
      "name": "TokenCreated",
      "inputs": [
          {
              "name": "token",
              "type": "address",
              "indexed": true,
              "internalType": "address"
          },
          {
              "name": "admin",
              "type": "address",
              "indexed": true,
              "internalType": "address"
          },
          {
              "name": "name",
              "type": "string",
              "indexed": false,
              "internalType": "string"
          },
          {
              "name": "symbol",
              "type": "string",
              "indexed": false,
              "internalType": "string"
          },
          {
              "name": "decimals",
              "type": "uint8",
              "indexed": false,
              "internalType": "uint8"
          }
      ],
      "anonymous": false
  },
  {
      "type": "error",
      "name": "FailedDeployment",
      "inputs": []
  },
  {
      "type": "error",
      "name": "InsufficientBalance",
      "inputs": [
          {
              "name": "balance",
              "type": "uint256",
              "internalType": "uint256"
          },
          {
              "name": "needed",
              "type": "uint256",
              "internalType": "uint256"
          }
      ]
  },
  {
      "type": "error",
      "name": "OwnableInvalidOwner",
      "inputs": [
          {
              "name": "owner",
              "type": "address",
              "internalType": "address"
          }
      ]
  },
  {
      "type": "error",
      "name": "OwnableUnauthorizedAccount",
      "inputs": [
          {
              "name": "account",
              "type": "address",
              "internalType": "address"
          }
      ]
  }
] as const;

export const NETWORK_CONFIG = {
  chainId: parseInt(process.env.NEXT_PUBLIC_CHAIN_ID || '31337', 10),
  chainName: process.env.NEXT_PUBLIC_CHAIN_NAME || "Anvil Local",
  rpcUrl: process.env.NEXT_PUBLIC_RPC_URL || "http://localhost:8545",
} as const;

export const FACTORY_OWNER = process.env.NEXT_PUBLIC_FACTORY_OWNER || "0xf39Fd6e51aad88F6F4ce6aB8827279cffFb92266" as const;

// Gas Savings Information
export const GAS_SAVINGS = {
  cloneDeployment: "~50k gas",
  fullDeployment: "~3M gas",
  savings: "~2.95M gas per Token (98.3% reduction)",
} as const;

