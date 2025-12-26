/**
 * Web3 地址相关工具函数
 */
/**
 * 格式化钱包地址，显示前后几位
 * @param address - 钱包地址
 * @param start - 开始显示的字符数，默认 6
 * @param end - 结束显示的字符数，默认 4
 * @returns 格式化后的地址
 * @example
 * formatAddress('0x1234567890123456789012345678901234567890')
 * // '0x1234...7890'
 */
export declare function formatAddress(address: string | null | undefined, start?: number, end?: number): string;
/**
 * 验证是否为有效的以太坊地址
 * @param address - 地址字符串
 * @returns 是否有效
 */
export declare function isValidAddress(address: string): boolean;
/**
 * 将地址转换为校验和格式（EIP-55）
 * 注意：这是简化版本，生产环境建议使用 ethers.js 的 getAddress
 * @param address - 地址字符串
 * @returns 校验和格式的地址
 */
export declare function toChecksumAddress(address: string): string;
/**
 * 比较两个地址是否相同（忽略大小写）
 * @param address1 - 地址1
 * @param address2 - 地址2
 * @returns 是否相同
 */
export declare function isSameAddress(address1: string | null | undefined, address2: string | null | undefined): boolean;
//# sourceMappingURL=address.d.ts.map