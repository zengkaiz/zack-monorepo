/**
 * Web3 链相关工具函数
 */

export interface ChainInfo {
  id: number;
  name: string;
  nativeCurrency: {
    name: string;
    symbol: string;
    decimals: number;
  };
  rpcUrls: string[];
  blockExplorerUrls: string[];
}

/**
 * 常见链信息
 */
export const CHAINS: Record<number, ChainInfo> = {
  1: {
    id: 1,
    name: 'Ethereum Mainnet',
    nativeCurrency: {
      name: 'Ether',
      symbol: 'ETH',
      decimals: 18,
    },
    rpcUrls: ['https://eth.llamarpc.com'],
    blockExplorerUrls: ['https://etherscan.io'],
  },
  5: {
    id: 5,
    name: 'Goerli Testnet',
    nativeCurrency: {
      name: 'Goerli Ether',
      symbol: 'ETH',
      decimals: 18,
    },
    rpcUrls: ['https://goerli.infura.io/v3/'],
    blockExplorerUrls: ['https://goerli.etherscan.io'],
  },
  11155111: {
    id: 11155111,
    name: 'Sepolia Testnet',
    nativeCurrency: {
      name: 'Sepolia Ether',
      symbol: 'ETH',
      decimals: 18,
    },
    rpcUrls: ['https://sepolia.infura.io/v3/'],
    blockExplorerUrls: ['https://sepolia.etherscan.io'],
  },
  56: {
    id: 56,
    name: 'BNB Smart Chain',
    nativeCurrency: {
      name: 'BNB',
      symbol: 'BNB',
      decimals: 18,
    },
    rpcUrls: ['https://bsc-dataseed.binance.org'],
    blockExplorerUrls: ['https://bscscan.com'],
  },
  137: {
    id: 137,
    name: 'Polygon Mainnet',
    nativeCurrency: {
      name: 'MATIC',
      symbol: 'MATIC',
      decimals: 18,
    },
    rpcUrls: ['https://polygon-rpc.com'],
    blockExplorerUrls: ['https://polygonscan.com'],
  },
};

/**
 * 根据链 ID 获取链信息
 * @param chainId - 链 ID
 * @returns 链信息或 undefined
 */
export function getChainInfo(chainId: number): ChainInfo | undefined {
  return CHAINS[chainId];
}

/**
 * 根据链 ID 获取链名称
 * @param chainId - 链 ID
 * @returns 链名称
 */
export function getChainName(chainId: number): string {
  return CHAINS[chainId]?.name || `Unknown Chain (${chainId})`;
}

/**
 * 根据链 ID 获取区块浏览器 URL
 * @param chainId - 链 ID
 * @returns 区块浏览器 URL
 */
export function getExplorerUrl(chainId: number): string | undefined {
  return CHAINS[chainId]?.blockExplorerUrls[0];
}

/**
 * 生成地址在区块浏览器上的链接
 * @param address - 地址
 * @param chainId - 链 ID
 * @returns 完整 URL
 */
export function getAddressExplorerLink(address: string, chainId: number): string | undefined {
  const baseUrl = getExplorerUrl(chainId);
  return baseUrl ? `${baseUrl}/address/${address}` : undefined;
}

/**
 * 生成交易在区块浏览器上的链接
 * @param txHash - 交易哈希
 * @param chainId - 链 ID
 * @returns 完整 URL
 */
export function getTxExplorerLink(txHash: string, chainId: number): string | undefined {
  const baseUrl = getExplorerUrl(chainId);
  return baseUrl ? `${baseUrl}/tx/${txHash}` : undefined;
}
