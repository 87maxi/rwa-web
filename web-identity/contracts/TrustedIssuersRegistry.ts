/**
 * TrustedIssuersRegistry Contract Configuration
 * 
 * This file contains the ABI and deployed address for the TrustedIssuersRegistry contract
 * 
 * Deployed on: Anvil Local Network (Chain ID: 31337)
 * RPC: http://localhost:8545
 * Owner: 0xf39Fd6e51aad88F6F4ce6aB8827279cffFb92266
 * 
 * Updated Contract Addresses:
 * - TrustedIssuersRegistry: 0x5FbDB2315678afecb367f032d93F642f64180aa3
 * - IdentityCloneFactory: 0xe7f1725E7734CE288F8367e1Bb143E90bb3F0512
 * - ClaimTopicsRegistryCloneFactory: 0x9fE46736679d2D9a65F0992F2272dE9f3c7fa6e0
 * - ComplianceAggregator: 0xCf7Ed3AccA5a467e9e704C703E8D87F634fB0Fc9
 */

export const TRUSTED_ISSUERS_REGISTRY_ADDRESS = "0x5FbDB2315678afecb367f032d93F642f64180aa3" as const;

export const TRUSTED_ISSUERS_REGISTRY_ABI = [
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
    "name": "addTrustedIssuer",
    "inputs": [
      {
        "name": "_issuer",
        "type": "address",
        "internalType": "address"
      },
      {
        "name": "_claimTopics",
        "type": "uint256[]",
        "internalType": "uint256[]"
      }
    ],
    "outputs": [],
    "stateMutability": "nonpayable"
  },
  {
    "type": "function",
    "name": "getIssuerClaimTopics",
    "inputs": [
      {
        "name": "_issuer",
        "type": "address",
        "internalType": "address"
      }
    ],
    "outputs": [
      {
        "name": "",
        "type": "uint256[]",
        "internalType": "uint256[]"
      }
    ],
    "stateMutability": "view"
  },
  {
    "type": "function",
    "name": "getTrustedIssuers",
    "inputs": [],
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
    "name": "getTrustedIssuersCount",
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
    "name": "hasClaimTopic",
    "inputs": [
      {
        "name": "_issuer",
        "type": "address",
        "internalType": "address"
      },
      {
        "name": "_claimTopic",
        "type": "uint256",
        "internalType": "uint256"
      }
    ],
    "outputs": [
      {
        "name": "",
        "type": "bool",
        "internalType": "bool"
      }
    ],
    "stateMutability": "view"
  },
  {
    "type": "function",
    "name": "isTrustedIssuer",
    "inputs": [
      {
        "name": "_issuer",
        "type": "address",
        "internalType": "address"
      }
    ],
    "outputs": [
      {
        "name": "",
        "type": "bool",
        "internalType": "bool"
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
    "name": "removeTrustedIssuer",
    "inputs": [
      {
        "name": "_issuer",
        "type": "address",
        "internalType": "address"
      }
    ],
    "outputs": [],
    "stateMutability": "nonpayable"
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
    "type": "function",
    "name": "updateIssuerClaimTopics",
    "inputs": [
      {
        "name": "_issuer",
        "type": "address",
        "internalType": "address"
      },
      {
        "name": "_claimTopics",
        "type": "uint256[]",
        "internalType": "uint256[]"
      }
    ],
    "outputs": [],
    "stateMutability": "nonpayable"
  },
  {
    "type": "event",
    "name": "ClaimTopicsUpdated",
    "inputs": [
      {
        "name": "issuer",
        "type": "address",
        "indexed": true,
        "internalType": "address"
      },
      {
        "name": "claimTopics",
        "type": "uint256[]",
        "indexed": false,
        "internalType": "uint256[]"
      }
    ],
    "anonymous": false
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
    "name": "TrustedIssuerAdded",
    "inputs": [
      {
        "name": "issuer",
        "type": "address",
        "indexed": true,
        "internalType": "address"
      },
      {
        "name": "claimTopics",
        "type": "uint256[]",
        "indexed": false,
        "internalType": "uint256[]"
      }
    ],
    "anonymous": false
  },
  {
    "type": "event",
    "name": "TrustedIssuerRemoved",
    "inputs": [
      {
        "name": "issuer",
        "type": "address",
        "indexed": true,
        "internalType": "address"
      }
    ],
    "anonymous": false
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

// Network Configuration - Anvil Local
export const NETWORK_CONFIG = {
  chainId: 31337,
  chainName: "Anvil Local",
  rpcUrl: "http://localhost:8545",
} as const;

// Contract Owner Address (Anvil default account)
export const CONTRACT_OWNER = "0xf39Fd6e51aad88F6F4ce6aB8827279cffFb92266" as const;

