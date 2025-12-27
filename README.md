# DEX AMM Project

## Overview

This project implements a simplified **Decentralized Exchange (DEX)** based on the **Automated Market Maker (AMM)** model, inspired by Uniswap V2.
The DEX enables permissionless token swaps without order books by using on-chain liquidity pools governed by the constant product formula.

Users can:

* Provide liquidity to a token pair and receive LP (Liquidity Provider) shares
* Remove liquidity proportionally at any time
* Swap between two ERC-20 tokens
* Earn trading fees as liquidity providers

The system is fully decentralized, non-custodial, and transparent, with all logic enforced by smart contracts.

---

## Features

* Initial and subsequent liquidity provision
* Liquidity removal with proportional share calculation
* Token swaps using the constant product formula (x × y = k)
* 0.3% trading fee distributed to liquidity providers
* Integrated LP token accounting
* Deterministic reserve tracking
* Event emission for all critical actions
* Comprehensive automated test suite
* Fully containerized Docker environment

---

## Architecture

### Contract Structure

* **DEX.sol**

  * Core AMM logic
  * Liquidity management
  * Swap functionality
  * Fee handling
  * LP share accounting
* **MockERC20.sol**

  * Simple ERC-20 token used for testing and local deployment

LP tokens are implemented internally using a `totalLiquidity` variable and a `mapping(address => uint256)` to track provider shares.
This approach reduces complexity while still accurately representing proportional ownership of the pool.

### Design Decisions

* **Integrated LP accounting** instead of a separate LP token contract for simplicity and lower risk
* **Strict ratio enforcement** for subsequent liquidity providers to maintain price integrity
* **Manual reserve tracking** to prevent inconsistencies caused by unsolicited token transfers
* **Fee-in-pool model** so fees increase pool value rather than being paid out immediately

---

## Mathematical Implementation

### Constant Product Formula

The DEX uses the invariant:

```
x * y = k
```

Where:

* `x` = reserve of token A
* `y` = reserve of token B
* `k` = constant

After each swap, the invariant is preserved, with `k` increasing slightly due to fees remaining in the pool.

---

### Fee Calculation

A **0.3% trading fee** is applied to every swap.

Formula used:

```
amountInWithFee = amountIn * 997
numerator = amountInWithFee * reserveOut
denominator = (reserveIn * 1000) + amountInWithFee
amountOut = numerator / denominator
```

This ensures:

* Traders pay a small fee
* Fees remain in the pool
* Liquidity providers benefit over time

---

### LP Token Minting

#### Initial Liquidity

For the first liquidity provider:

```
liquidityMinted = sqrt(amountA * amountB)
```

This establishes the initial pool price.

#### Subsequent Liquidity

Liquidity must be added in the existing reserve ratio:

```
liquidityMinted = (amountA * totalLiquidity) / reserveA
```

This preserves price consistency and fair LP share distribution.

---

### Liquidity Removal

When LP tokens are burned:

```
amountA = (liquidityBurned * reserveA) / totalLiquidity
amountB = (liquidityBurned * reserveB) / totalLiquidity
```

Liquidity providers receive their proportional share of the pool, including accumulated fees.

---

## Setup Instructions

### Prerequisites

* Docker
* Docker Compose
* Git

---

### Installation

1. Clone the repository:

```bash
git clone <your-repo-url>
cd dex-amm
```

2. Start the Docker environment:

```bash
docker-compose up -d
```

3. Compile the contracts:

```bash
docker-compose exec app npm run compile
```

4. Run tests:

```bash
docker-compose exec app npm test
```

5. Run coverage:

```bash
docker-compose exec app npm run coverage
```

6. Stop Docker:

```bash
docker-compose down
```

---

### Running Without Docker (Optional)

```bash
npm install
npm run compile
npm test
```

Docker execution is recommended and used for evaluation.

---

## Contract Addresses

If deployed to a test network, list contract addresses here along with block explorer links.

Example:

```
Token A: 0x...
Token B: 0x...
DEX:     0x...
```

---

## Known Limitations

* Supports only a single trading pair
* No slippage protection (minimum output parameter)
* No deadline parameter for swaps
* No flash swaps
* No on-chain price oracle

These limitations are intentional to keep the implementation focused on core AMM mechanics.

---

## Security Considerations

* Uses `ReentrancyGuard` to prevent reentrancy attacks
* Uses `SafeERC20` for all token transfers
* Solidity 0.8+ provides built-in overflow and underflow protection
* Strict input validation on all state-changing functions
* Reserves are updated explicitly to avoid balance-based inconsistencies
* External calls occur only after state updates

This implementation is designed for educational purposes and should undergo further audits before production use.

---

## Testing & Verification

Before submission, verify:

```bash
docker-compose exec app npm run compile
docker-compose exec app npm test
docker-compose exec app npm run coverage
```

Expected results:

* All tests passing (25+)
* Code coverage ≥ 80%
* No compilation errors

---

## Conclusion

This project demonstrates a complete, secure, and mathematically correct implementation of a constant-product AMM-based decentralized exchange.
It highlights key DeFi concepts including liquidity provision, automated pricing, fee distribution, and on-chain market making.