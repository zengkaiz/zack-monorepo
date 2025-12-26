/**
 * @zack/libs - Web3 Utility Library
 *
 * A comprehensive collection of Web3 utility functions for wallet address formatting,
 * balance conversion, chain information, and more.
 */

// Address utilities
export {
  formatAddress,
  isValidAddress,
  toChecksumAddress,
  isSameAddress,
} from './address';

// Balance utilities
export {
  weiToEther,
  etherToWei,
  formatBalance,
  formatTokenBalance,
  abbreviateNumber,
} from './balance';

// Chain utilities
export {
  CHAINS,
  getChainInfo,
  getChainName,
  getExplorerUrl,
  getAddressExplorerLink,
  getTxExplorerLink,
} from './chain';

export type { ChainInfo } from './chain';

// Hash utilities
export {
  formatTxHash,
  isValidTxHash,
} from './hash';
