/**
 * Web3 哈希相关工具函数
 */
/**
 * 格式化交易哈希，显示前后几位
 * @param hash - 交易哈希
 * @param start - 开始显示的字符数，默认 10
 * @param end - 结束显示的字符数，默认 8
 * @returns 格式化后的哈希
 * @example
 * formatTxHash('0x1234567890abcdef1234567890abcdef1234567890abcdef1234567890abcdef')
 * // '0x12345678...90abcdef'
 */
export declare function formatTxHash(hash: string | null | undefined, start?: number, end?: number): string;
/**
 * 验证是否为有效的交易哈希
 * @param hash - 哈希字符串
 * @returns 是否有效
 */
export declare function isValidTxHash(hash: string): boolean;
//# sourceMappingURL=hash.d.ts.map