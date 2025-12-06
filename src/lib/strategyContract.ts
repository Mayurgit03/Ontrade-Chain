// Smart Contract Integration for Strategy Registry
export interface Strategy {
  strategyId: number;
  owner: string;
  flowHash: string;
  active: boolean;
  createdAt: number;
}

export const createStrategy = async (flowHash: string, walletAddress: string) => {
  if (typeof window.ethereum === 'undefined') {
    throw new Error('MetaMask not installed');
  }

  // Contract ABI (simplified)
  const abi = [
    "function createStrategy(bytes32 flowHash) external returns (uint256)",
    "function toggleStrategy(uint256 id, bool state) external",
    "function logExecution(uint256 id, string message) external"
  ];

  try {
    const provider = new (window as any).ethers.providers.Web3Provider(window.ethereum);
    const signer = provider.getSigner();
    
    // Replace with actual deployed contract address
    const contractAddress = "0x0000000000000000000000000000000000000000";
    const contract = new (window as any).ethers.Contract(contractAddress, abi, signer);
    
    const tx = await contract.createStrategy(flowHash);
    const receipt = await tx.wait();
    
    return {
      success: true,
      strategyId: receipt.events[0].args.strategyId.toNumber(),
      txHash: receipt.transactionHash
    };
  } catch (error: any) {
    return { success: false, error: error.message };
  }
};

export const toggleStrategy = async (strategyId: number, active: boolean) => {
  if (typeof window.ethereum === 'undefined') {
    throw new Error('MetaMask not installed');
  }

  const abi = ["function toggleStrategy(uint256 id, bool state) external"];
  
  try {
    const provider = new (window as any).ethers.providers.Web3Provider(window.ethereum);
    const signer = provider.getSigner();
    const contractAddress = "0x0000000000000000000000000000000000000000";
    const contract = new (window as any).ethers.Contract(contractAddress, abi, signer);
    
    const tx = await contract.toggleStrategy(strategyId, active);
    await tx.wait();
    
    return { success: true };
  } catch (error: any) {
    return { success: false, error: error.message };
  }
};

export const logExecution = async (strategyId: number, message: string) => {
  if (typeof window.ethereum === 'undefined') {
    throw new Error('MetaMask not installed');
  }

  const abi = ["function logExecution(uint256 id, string message) external"];
  
  try {
    const provider = new (window as any).ethers.providers.Web3Provider(window.ethereum);
    const signer = provider.getSigner();
    const contractAddress = "0x0000000000000000000000000000000000000000";
    const contract = new (window as any).ethers.Contract(contractAddress, abi, signer);
    
    const tx = await contract.logExecution(strategyId, message);
    await tx.wait();
    
    return { success: true };
  } catch (error: any) {
    return { success: false, error: error.message };
  }
};
