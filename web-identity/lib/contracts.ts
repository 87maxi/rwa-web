import { ethers } from "ethers";
import IdentityCloneFactoryData from "../contracts/IdentityCloneFactory.json";
import IdentityCloneableData from "../contracts/IdentityCloneable.json";
import { getNetworkConfig } from "@/lib/wallet";
import { CLAIM_TOPICS_REGISTRY_ABI, CLAIM_TOPICS_REGISTRY_ADDRESS } from "@/contracts/ClaimTopicsRegistry";

const IdentityCloneFactoryABI = Array.isArray(IdentityCloneFactoryData)
  ? IdentityCloneFactoryData
  : IdentityCloneFactoryData;

const IdentityCloneableABI = Array.isArray(IdentityCloneableData)
  ? IdentityCloneableData
  : IdentityCloneableData;

export const IDENTITY_CLONE_FACTORY_ADDRESS =
  process.env.NEXT_PUBLIC_IDENTITY_CLONE_FACTORY_ADDRESS ||
  "0xe7f1725E7734CE288F8367e1Bb143E90bb3F0512";
export const IDENTITY_IMPLEMENTATION_ADDRESS =
  process.env.NEXT_PUBLIC_IDENTITY_IMPLEMENTATION_ADDRESS || "";

export const TRUSTED_ISSUERS_REGISTRY_ADDRESS =
  process.env.NEXT_PUBLIC_TRUSTED_ISSUERS_REGISTRY_ADDRESS ||
  "0x5FbDB2315678afecb367f032d93F642f64180aa3";
export const COMPLIANCE_AGGREGATOR_ADDRESS =
  process.env.NEXT_PUBLIC_COMPLIANCE_AGGREGATOR_ADDRESS ||
  "0xCf7Ed3AccA5a467e9e704C703E8D87F634fB0Fc9";

export const NETWORK = getNetworkConfig(
  process.env.NEXT_PUBLIC_NETWORK || "anvil",
);
export const RPC_URL = process.env.NEXT_PUBLIC_RPC_URL || NETWORK.rpcUrl;
export const CHAIN_ID = NETWORK.chainId;

export function getProvider() {
  return new ethers.JsonRpcProvider(RPC_URL);
}

export function getIdentityCloneFactoryContract(
  signerOrProvider?: ethers.Signer | ethers.Provider,
) {
  const provider = signerOrProvider || getProvider();
  return new ethers.Contract(
    IDENTITY_CLONE_FACTORY_ADDRESS,
    IdentityCloneFactoryABI,
    provider,
  );
}

export function getIdentityContract(
  address: string,
  signerOrProvider?: ethers.Signer | ethers.Provider,
) {
  const provider = signerOrProvider || getProvider();
  return new ethers.Contract(address, IdentityCloneableABI, provider);
}

export function getClaimTopicsRegistryContract(
  signerOrProvider?: ethers.Signer | ethers.Provider,
) {
  const provider = signerOrProvider || getProvider();
  return new ethers.Contract(
    CLAIM_TOPICS_REGISTRY_ADDRESS,
    CLAIM_TOPICS_REGISTRY_ABI,
    provider,
  );
}

export async function getUserIdentities(address: string): Promise<string[]> {
  try {
    const provider = getProvider();
    const factory = getIdentityCloneFactoryContract();

    // Check if the factory has the expected function by verifying contract code exists
    const code = await provider.getCode(IDENTITY_CLONE_FACTORY_ADDRESS);
    if (!code || code === "0x") {
      console.error("❌ No contract code at IdentityCloneFactory address");
      throw new Error(
        "IdentityCloneFactory contract not deployed at the expected address",
      );
    }

    // Check if owner() works (basic sanity check)
    try {
      await factory.owner();
    } catch {
      console.error("❌ owner() function not available - ABI mismatch");
      throw new Error("Contract ABI does not match deployed contract");
    }

    // First check if the function exists by calling getTotalIdentities
    let totalIdentities = 0;
    try {
      totalIdentities = await factory.getTotalIdentities();
    } catch {
      console.log(
        "⚠️ getTotalIdentities not available, trying alternative method",
      );
      return [];
    }

    if (totalIdentities === 0) {
      return [];
    }

    // Try to get identities by owner
    try {
      const identities = await factory.getIdentitiesByOwner(address);
      return identities || [];
    } catch {
      console.log("⚠️ getIdentitiesByOwner not available");
      return [];
    }
  } catch (error) {
    console.error("Error getting user identities:", error);
    throw error; // Re-throw to let UI handle it
  }
}

export async function isAddressRegistered(address: string): Promise<boolean> {
  try {
    const identities = await getUserIdentities(address);
    return identities.length > 0;
  } catch (error) {
    console.error("Error checking registration:", error);
    return false;
  }
}

export async function getIdentityAddress(
  walletAddress: string,
): Promise<string> {
  try {
    const identities = await getUserIdentities(walletAddress);
    return identities.length > 0 ? identities[0] : ethers.ZeroAddress;
  } catch (error) {
    console.error("Error getting identity address:", error);
    return ethers.ZeroAddress;
  }
}

export async function createIdentity(
  signer: ethers.Signer,
  ownerAddress: string,
): Promise<{ identity: string; tx: ethers.TransactionResponse }> {
  const factory = getIdentityCloneFactoryContract(signer);
  const tx = (await factory.createIdentity(
    ownerAddress,
  )) as ethers.TransactionResponse;
  const receipt = await tx.wait();

  const iface = factory.interface;
  const event = receipt.logs.find((log) => {
    try {
      return iface.parseLog(log)?.name === "IdentityCreated";
    } catch {
      return false;
    }
  });

  let identity = ethers.ZeroAddress;
  if (event) {
    const parsed = iface.parseLog(event);
    if (parsed?.args?.identity) {
      identity = parsed.args.identity;
    }
  }

  return { identity, tx };
}

export async function getIdentityClaims(
  identityAddress: string,
  signerOrProvider?: ethers.Signer | ethers.Provider,
): Promise<{ topic: bigint; issuer: string }[]> {
  try {
    const identity = getIdentityContract(identityAddress, signerOrProvider);
    
    const registry = getClaimTopicsRegistryContract(signerOrProvider);
    let claimTopics: bigint[];
    
    try {
      const topics = await registry.getClaimTopics();
      claimTopics = topics.map((t: bigint) => BigInt(t));
    } catch {
      claimTopics = [BigInt(1), BigInt(7), BigInt(9)];
    }

    const claims: { topic: bigint; issuer: string }[] = [];

    for (const topic of claimTopics) {
      try {
        const issuers = await identity.getClaimIssuersForTopic(topic);
        if (issuers.length > 0) {
          claims.push({ topic: BigInt(topic), issuer: issuers[0] });
        }
      } catch {
        // Skip if can't get issuer for this topic
      }
    }

    return claims;
  } catch (error) {
    console.error("Error getting identity claims:", error);
    return [];
  }
}

export const SUPPORTED_CLAIM_TOPICS = {
  KYC: 1,
  ACCREDITATION: 7,
  JURISDICTION: 9,
} as const;

export const CLAIM_TOPIC_NAMES: Record<number, string> = {
  1: "KYC - Know Your Customer",
  7: "Accreditation - Accredited Investor",
  9: "Jurisdiction - Geographic Compliance",
};
