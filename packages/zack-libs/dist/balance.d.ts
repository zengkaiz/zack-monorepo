/**
 * Web3 余额格式化工具函数
 */
/**
 * Wei 转换为 Ether
 * @param wei - Wei 值（字符串或数字）
 * @param decimals - 小数位数，默认 18
 * @returns Ether 值的字符串
 * @example
 * weiToEther('1000000000000000000') // '1'
 * weiToEther('1500000000000000000') // '1.5'
 */
export declare function weiToEther(wei: string | number, decimals?: number): string;
/**
 * Ether 转换为 Wei
 * @param ether - Ether 值
 * @param decimals - 小数位数，默认 18
 * @returns Wei 值的字符串
 * @example
 * etherToWei('1') // '1000000000000000000'
 * etherToWei('1.5') // '1500000000000000000'
 */
export declare function etherToWei(ether: string | number, decimals?: number): string;
/**
 * 格式化余额，添加千分位分隔符
 * @param balance - 余额字符串或数字
 * @param decimals - 保留小数位数，默认 4
 * @param separator - 千分位分隔符，默认 ','
 * @returns 格式化后的余额
 * @example
 * formatBalance('1234567.89123456', 2) // '1,234,567.89'
 * formatBalance('1000') // '1,000'
 */
export declare function formatBalance(balance: string | number, decimals?: number, separator?: string): string;
/**
 * 格式化 Token 余额（Wei 转 Ether 并格式化）
 * @param weiBalance - Wei 余额
 * @param tokenDecimals - Token 小数位数，默认 18
 * @param displayDecimals - 显示小数位数，默认 4
 * @returns 格式化后的余额
 * @example
 * formatTokenBalance('1234567890000000000000', 18, 2) // '1,234.57'
 */
export declare function formatTokenBalance(weiBalance: string | number, tokenDecimals?: number, displayDecimals?: number): string;
/**
 * 简化大数字显示（如 1.2K, 3.5M 等）
 * @param value - 数值
 * @param decimals - 小数位数，默认 2
 * @returns 简化后的字符串
 * @example
 * abbreviateNumber(1234) // '1.23K'
 * abbreviateNumber(1234567) // '1.23M'
 * abbreviateNumber(1234567890) // '1.23B'
 */
export declare function abbreviateNumber(value: number | string, decimals?: number): string;
//# sourceMappingURL=balance.d.ts.map