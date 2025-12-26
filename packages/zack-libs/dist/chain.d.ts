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
export declare const CHAINS: Record<number, ChainInfo>;
/**
 * 根据链 ID 获取链信息
 * @param chainId - 链 ID
 * @returns 链信息或 undefined
 */
export declare function getChainInfo(chainId: number): ChainInfo | undefined;
/**
 * 根据链 ID 获取链名称
 * @param chainId - 链 ID
 * @returns 链名称
 */
export declare function getChainName(chainId: number): string;
/**
 * 根据链 ID 获取区块浏览器 URL
 * @param chainId - 链 ID
 * @returns 区块浏览器 URL
 */
export declare function getExplorerUrl(chainId: number): string | undefined;
/**
 * 生成地址在区块浏览器上的链接
 * @param address - 地址
 * @param chainId - 链 ID
 * @returns 完整 URL
 */
export declare function getAddressExplorerLink(address: string, chainId: number): string | undefined;
/**
 * 生成交易在区块浏览器上的链接
 * @param txHash - 交易哈希
 * @param chainId - 链 ID
 * @returns 完整 URL
 */
export declare function getTxExplorerLink(txHash: string, chainId: number): string | undefined;
//# sourceMappingURL=chain.d.ts.map