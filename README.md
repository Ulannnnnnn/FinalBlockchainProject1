# Decentralized Startup Crowdfunding DApp

Course: Blockchain 1  
Network: Ethereum Sepolia Test Network  
Token: Aldebaran

---

## Project Overview

This project is a decentralized crowdfunding application designed to support startup projects using blockchain technology.  
The system is implemented as a set of Ethereum smart contracts and a client-side decentralized application (DApp) that interacts with the blockchain via MetaMask.

The project operates **exclusively on the Ethereum Sepolia test network** and uses **only test ETH and test tokens**.  
No real cryptocurrency or mainnet deployment is involved.

---

## Architecture

The project follows a standard decentralized application architecture:

- **Smart Contracts (Solidity)**
  - Crowdfunding contract for campaign creation and contribution logic
  - ERC-20 reward token (Aldebaran – ALD) issued to contributors

- **Blockchain Network**
  - Ethereum Sepolia Test Network

- **Development & Deployment Tools**
  - Hardhat for compilation and deployment
  - RPC provider (e.g. Alchemy) for network access

- **Frontend**
  - JavaScript-based DApp (MetaMask integration)
  - Uses contract ABI and deployed addresses

---

## Smart Contracts

### 1. Aldebaran Token (ALD)
- ERC-20 compliant token
- Minted automatically during user participation
- Has no real monetary value
- Used for educational and demonstration purposes only
- Minting is restricted to the crowdfunding contract

### 2. Crowdfunding Contract
- Allows creation of crowdfunding campaigns with:
  - campaign title
  - funding goal
  - duration (deadline)
- Accepts test ETH contributions
- Tracks individual user contributions
- Finalizes campaigns after the deadline
- Determines campaign success or failure

---

## Deployment Setup

Smart contracts are configured to be deployed using **Hardhat** on the **Ethereum Sepolia test network**.

Deployment process includes:
1. Compiling smart contracts
2. Deploying the ERC-20 reward token
3. Deploying the crowdfunding contract
4. Assigning minting rights to the crowdfunding contract
5. Exporting contract ABI and addresses for frontend integration

The deployment pipeline is fully implemented and tested at the configuration level.

---

## Sepolia Network Deployment Note

During the final stage of deployment, technical limitations related to the **Sepolia test network environment** were encountered.  
Specifically, deployment transactions require test ETH to cover gas fees, which depends on the availability and reliability of external faucet services.

As a result, while the **deployment infrastructure and scripts are fully implemented and functional**, the final on-chain deployment was temporarily blocked due to external network conditions beyond the application logic itself.

This issue does **not affect the correctness of the smart contract code or deployment configuration**, and the contracts are ready to be deployed once test ETH is available.

---

## Environment Configuration

Create a `.env` file in the project root:

```

SEPOLIA_RPC=<RPC_ENDPOINT>
PRIVATE_KEY=<DEPLOYER_PRIVATE_KEY>

```

> The `.env` file is excluded from version control.

---

## Compile Contracts

```

npx hardhat compile

```

---

## Deploy Contracts (Sepolia)

```

npx hardhat run scripts/deploy.cjs --network sepolia

```

---

## Test ETH

The project uses **Sepolia test ETH only**, which can be obtained from public faucet services.  
No real funds are required or used.

---

## Notes

- Ethereum mainnet usage is strictly prohibited
- The project is intended for academic and educational purposes only
- All blockchain interactions are performed on a test network

---

## Author Contribution (Deployment & Network)

This part of the project focuses on:
- Hardhat configuration
- Network setup (Sepolia)
- Deployment pipeline implementation
- Integration of smart contracts into the deployment environment

```


