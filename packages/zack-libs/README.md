# @zack/libs

A comprehensive Web3 utility library for wallet address formatting, balance conversion, chain information, and more.

## Installation

```bash
pnpm add @zack/libs
```

## Features

- 🔗 **Address Formatting** - Format wallet addresses for display
- 💰 **Balance Utilities** - Convert between Wei and Ether, format balances
- ⛓️ **Chain Information** - Access common chain data and explorer links
- 🔍 **Hash Formatting** - Format transaction hashes
- 📦 **Zero Dependencies** - Lightweight and tree-shakeable
- 🎯 **TypeScript** - Full type safety included

## Usage

### Address Utilities

```typescript
import { formatAddress, isValidAddress, isSameAddress } from '@zack/libs';

// Format address for display
formatAddress('0x1234567890123456789012345678901234567890');
// → '0x1234...7890'

formatAddress('0x1234567890123456789012345678901234567890', 10, 6);
// → '0x12345678...567890'

// Validate address
isValidAddress('0x1234567890123456789012345678901234567890');
// → true

// Compare addresses (case-insensitive)
isSameAddress('0xABC...', '0xabc...');
// → true
```

### Balance Utilities

```typescript
import {
  weiToEther,
  etherToWei,
  formatBalance,
  formatTokenBalance,
  abbreviateNumber
} from '@zack/libs';

// Wei to Ether
weiToEther('1000000000000000000');
// → '1'

weiToEther('1500000000000000000');
// → '1.5'

// Ether to Wei
etherToWei('1.5');
// → '1500000000000000000'

// Format balance with thousands separator
formatBalance('1234567.89123456', 2);
// → '1,234,567.89'

// Format token balance (Wei → Ether with formatting)
formatTokenBalance('1234567890000000000000', 18, 2);
// → '1,234.57'

// Abbreviate large numbers
abbreviateNumber(1234567);
// → '1.23M'

abbreviateNumber(1234567890);
// → '1.23B'
```

### Chain Utilities

```typescript
import {
  CHAINS,
  getChainInfo,
  getChainName,
  getAddressExplorerLink,
  getTxExplorerLink
} from '@zack/libs';

// Get chain information
const ethChain = getChainInfo(1);
// → { id: 1, name: 'Ethereum Mainnet', nativeCurrency: {...}, ... }

// Get chain name
getChainName(1);
// → 'Ethereum Mainnet'

getChainName(137);
// → 'Polygon Mainnet'

// Get explorer links
getAddressExplorerLink('0x...', 1);
// → 'https://etherscan.io/address/0x...'

getTxExplorerLink('0x...', 1);
// → 'https://etherscan.io/tx/0x...'

// Supported chains
const chains = Object.values(CHAINS);
// → [Ethereum, Goerli, Sepolia, BSC, Polygon, ...]
```

### Hash Utilities

```typescript
import { formatTxHash, isValidTxHash } from '@zack/libs';

// Format transaction hash
formatTxHash('0x1234567890abcdef1234567890abcdef1234567890abcdef1234567890abcdef');
// → '0x12345678...90abcdef'

// Validate transaction hash
isValidTxHash('0x1234...cdef');
// → true or false
```

## Supported Chains

| Chain ID | Name | Symbol |
|----------|------|--------|
| 1 | Ethereum Mainnet | ETH |
| 5 | Goerli Testnet | ETH |
| 11155111 | Sepolia Testnet | ETH |
| 56 | BNB Smart Chain | BNB |
| 137 | Polygon Mainnet | MATIC |

## API Reference

### Address Functions

- `formatAddress(address, start?, end?)` - Format address for display
- `isValidAddress(address)` - Validate Ethereum address
- `toChecksumAddress(address)` - Convert to checksum format
- `isSameAddress(address1, address2)` - Compare addresses

### Balance Functions

- `weiToEther(wei, decimals?)` - Convert Wei to Ether
- `etherToWei(ether, decimals?)` - Convert Ether to Wei
- `formatBalance(balance, decimals?, separator?)` - Add thousands separator
- `formatTokenBalance(weiBalance, tokenDecimals?, displayDecimals?)` - Format token balance
- `abbreviateNumber(value, decimals?)` - Abbreviate large numbers (K, M, B, T)

### Chain Functions

- `getChainInfo(chainId)` - Get chain information
- `getChainName(chainId)` - Get chain name
- `getExplorerUrl(chainId)` - Get block explorer URL
- `getAddressExplorerLink(address, chainId)` - Generate address explorer link
- `getTxExplorerLink(txHash, chainId)` - Generate transaction explorer link

### Hash Functions

- `formatTxHash(hash, start?, end?)` - Format transaction hash
- `isValidTxHash(hash)` - Validate transaction hash

## Build

This package uses [microbundle](https://github.com/developit/microbundle) for bundling.

```bash
# Development build
pnpm build

# Production build (compressed)
pnpm build:prod

# Watch mode
pnpm dev
```

## License

ISC
