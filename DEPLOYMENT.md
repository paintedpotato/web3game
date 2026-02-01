# 🚀 Web3 Quiz Game - Deployment Guide

This guide will walk you through deploying your Web3 quiz game to GitHub Pages and deploying the smart contract to the Ethereum Sepolia testnet.

## 📋 Prerequisites

Before you begin, you'll need:

1. **MetaMask Wallet** - Browser extension for interacting with Ethereum
   - Download: https://metamask.io
   - Create a new wallet or import an existing one

2. **Sepolia ETH (Test Ether)** - Free test cryptocurrency
   - Get from faucet: https://sepoliafaucet.com
   - Alternative: https://www.alchemy.com/faucets/ethereum-sepolia

3. **GitHub Account** - For hosting the website
   - Sign up: https://github.com

4. **Node.js & npm** - For deploying the contract
   - Download: https://nodejs.org (LTS version)

## 🏗️ Part 1: Deploy the Smart Contract

### Step 1: Install Hardhat

Open your terminal and run:

```bash
mkdir web3-quiz-deployment
cd web3-quiz-deployment
npm init -y
npm install --save-dev hardhat @nomicfoundation/hardhat-toolbox
```

### Step 2: Initialize Hardhat Project

```bash
npx hardhat init
```

Select: "Create a JavaScript project" and accept all defaults.

### Step 3: Add Your Contract

Copy the `Web3QuizGame.sol` file to the `contracts` folder:

```bash
# Replace the default contract
rm contracts/Lock.sol
# Copy your contract (adjust path as needed)
cp /path/to/Web3QuizGame.sol contracts/
```

### Step 4: Configure Hardhat for Sepolia

Edit `hardhat.config.js`:

```javascript
require("@nomicfoundation/hardhat-toolbox");

// IMPORTANT: Never share your private key!
// For production, use environment variables
const SEPOLIA_RPC_URL = "https://eth-sepolia.g.alchemy.com/v2/YOUR-API-KEY";
const PRIVATE_KEY = "YOUR-METAMASK-PRIVATE-KEY-HERE";

module.exports = {
  solidity: "0.8.19",
  networks: {
    sepolia: {
      url: SEPOLIA_RPC_URL,
      accounts: [PRIVATE_KEY],
      chainId: 11155111
    }
  }
};
```

### Step 5: Get Your Private Key (⚠️ KEEP THIS SECRET!)

In MetaMask:
1. Click the three dots → Account details
2. Click "Show private key"
3. Enter your password
4. Copy the private key

**WARNING**: Never share your private key! Never commit it to GitHub!

### Step 6: Get Alchemy API Key (Free)

1. Go to https://www.alchemy.com
2. Sign up for free account
3. Create new app → Select "Ethereum" → "Sepolia"
4. Copy the API key
5. Replace `YOUR-API-KEY` in hardhat.config.js

### Step 7: Create Deployment Script

Create `scripts/deploy.js`:

```javascript
const hre = require("hardhat");

async function main() {
  console.log("Deploying Web3QuizGame contract...");

  const Web3QuizGame = await hre.ethers.getContractFactory("Web3QuizGame");
  const quiz = await Web3QuizGame.deploy();

  await quiz.deployed();

  console.log("✅ Web3QuizGame deployed to:", quiz.address);
  console.log("📝 Save this address! You'll need it for the frontend.");
  console.log("\nNext steps:");
  console.log("1. Copy the contract address above");
  console.log("2. Paste it into app.js (replace YOUR_DEPLOYED_CONTRACT_ADDRESS_HERE)");
  console.log("3. Deploy to GitHub Pages");
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error(error);
    process.exit(1);
  });
```

### Step 8: Deploy the Contract!

```bash
npx hardhat run scripts/deploy.js --network sepolia
```

You should see output like:
```
✅ Web3QuizGame deployed to: 0x1234567890abcdef1234567890abcdef12345678
```

**SAVE THIS ADDRESS!** You'll need it for the next part.

### Step 9: Verify Deployment

View your contract on Etherscan:
```
https://sepolia.etherscan.io/address/YOUR_CONTRACT_ADDRESS
```

## 🌐 Part 2: Deploy to GitHub Pages

### Step 1: Create GitHub Repository

1. Go to https://github.com
2. Click "New repository"
3. Name it: `web3-quiz-game`
4. Make it **Public**
5. Click "Create repository"

### Step 2: Update Contract Address

Open `app.js` and replace this line:

```javascript
const CONTRACT_ADDRESS = "YOUR_DEPLOYED_CONTRACT_ADDRESS_HERE";
```

With your actual contract address:

```javascript
const CONTRACT_ADDRESS = "0x1234567890abcdef1234567890abcdef12345678";
```

### Step 3: Prepare Files

Make sure you have these files in your project folder:
- `index.html`
- `app.js` (with updated CONTRACT_ADDRESS)
- `Web3QuizGame.sol` (for reference)
- `README.md`

### Step 4: Push to GitHub

In your project folder (where index.html is):

```bash
git init
git add index.html app.js Web3QuizGame.sol README.md DEPLOYMENT.md
git commit -m "Initial commit - Web3 Quiz Game"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/web3-quiz-game.git
git push -u origin main
```

### Step 5: Enable GitHub Pages

1. Go to your repository on GitHub
2. Click "Settings" tab
3. Click "Pages" in left sidebar
4. Under "Source", select "main" branch
5. Click "Save"
6. Wait 2-3 minutes for deployment

### Step 6: Access Your Game!

Your game will be available at:
```
https://YOUR-USERNAME.github.io/web3-quiz-game/
```

## 🎮 Part 3: Playing the Game

### Step 1: Connect MetaMask

1. Make sure you're on Sepolia network in MetaMask
2. Click "Connect MetaMask" button
3. Approve the connection

### Step 2: Register as Player

- First time: Transaction will register you on blockchain
- Costs: Small amount of gas (test ETH)
- Wait for confirmation (~15 seconds)

### Step 3: Answer Questions

1. Select an answer
2. Click "Submit Answer to Blockchain"
3. Approve transaction in MetaMask
4. Wait for confirmation
5. See if you were correct!
6. Move to next question

### Step 4: View Leaderboard

After completing questions, see how you rank against other players!

## 🔍 Understanding the Gas Costs

Each blockchain transaction costs "gas":

- **Register Player**: ~100,000 gas (~$0.50 on testnet)
- **Submit Answer**: ~75,000 gas (~$0.40 on testnet)
- **Total Quiz**: ~475,000 gas (~$2.50 on testnet)

On testnet, this is FREE test ETH!

## 🛠️ Troubleshooting

### "Please install MetaMask"
- Install MetaMask browser extension
- Refresh the page

### "Insufficient funds"
- Get Sepolia ETH from faucet
- Wait a few minutes for it to arrive

### "Transaction failed"
- Check you're on Sepolia network
- Ensure you have enough test ETH
- Try again with higher gas limit

### "Contract not deployed"
- Verify CONTRACT_ADDRESS in app.js is correct
- Check contract exists on Sepolia Etherscan
- Redeploy if necessary

### GitHub Pages not updating
- Wait 5 minutes for changes to deploy
- Hard refresh browser (Ctrl+F5)
- Check GitHub Actions tab for deployment status

## 📚 Learning Resources

### Solidity Basics
- Official Docs: https://docs.soliditylang.org
- Learn by Example: https://solidity-by-example.org
- CryptoZombies: https://cryptozombies.io

### Web3 Development
- Ethers.js Docs: https://docs.ethers.org
- Hardhat Docs: https://hardhat.org
- OpenZeppelin: https://docs.openzeppelin.com

### Ethereum Concepts
- Ethereum.org: https://ethereum.org/en/developers/
- Gas Explained: https://ethereum.org/en/developers/docs/gas/
- Smart Contracts: https://ethereum.org/en/developers/docs/smart-contracts/

## 🎯 Next Steps: Expand Your Quiz

Want to make it better? Try these:

1. **Add More Questions**: Edit the contract and redeploy
2. **Add Rewards**: Give tokens to high scorers
3. **Time Limits**: Add countdown timer
4. **Categories**: Different quiz topics
5. **Multiplayer**: Compete in real-time
6. **NFT Badges**: Award NFTs for completion

## 💡 Key Solidity Concepts You Learned

1. **State Variables**: Data stored on blockchain
2. **Mappings**: Key-value storage (like dictionaries)
3. **Structs**: Custom data types
4. **Events**: Logging for frontend
5. **Modifiers**: Reusable access control
6. **Functions**: view, pure, payable
7. **Gas Optimization**: Efficient code patterns

## 🔐 Security Best Practices

1. Never share private keys
2. Use `.env` files for secrets (not hardcoded)
3. Always test on testnet first
4. Use established libraries (OpenZeppelin)
5. Get contracts audited before mainnet
6. Implement access controls (modifiers)
7. Validate all inputs (require statements)

## ❓ Need Help?

- **Solidity Questions**: https://ethereum.stackexchange.com
- **Hardhat Issues**: https://github.com/NomicFoundation/hardhat
- **Ethers.js Help**: https://github.com/ethers-io/ethers.js

## 🎊 Congratulations!

You've now:
✅ Written a Solidity smart contract
✅ Deployed to Ethereum testnet
✅ Created a Web3 frontend
✅ Published to GitHub Pages
✅ Built a fully functional blockchain dApp!

Welcome to Web3 development! 🚀
