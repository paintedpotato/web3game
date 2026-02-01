# 🎮 Web3 Quiz Game - Learn Solidity & Blockchain

An interactive quiz game built on Ethereum blockchain to teach Web3 development concepts. Answer questions about Solidity and blockchain technology while your score is permanently recorded on-chain!

![Web3 Quiz Game](https://img.shields.io/badge/Solidity-0.8.19-blue)
![License](https://img.shields.io/badge/license-MIT-green)
![Ethereum](https://img.shields.io/badge/Ethereum-Sepolia-purple)

## 🌟 What You'll Learn

This project teaches you Web3 development through hands-on practice:

### Solidity Concepts
- ✅ **State Variables** - Permanent blockchain storage
- ✅ **Mappings** - Key-value data structures
- ✅ **Structs** - Custom data types
- ✅ **Events** - Blockchain event logging
- ✅ **Modifiers** - Access control patterns
- ✅ **Functions** - view, pure, payable functions
- ✅ **Gas Optimization** - Writing efficient contracts

### Web3 Integration
- 🔗 **MetaMask** - Wallet connection
- 🔗 **Ethers.js** - Blockchain interaction library
- 🔗 **Smart Contract ABIs** - Contract interfaces
- 🔗 **Transaction Handling** - Sending & confirming transactions
- 🔗 **Event Listening** - Real-time blockchain updates

### Blockchain Fundamentals
- ⛓️ **Transactions** - How blockchain updates work
- ⛓️ **Gas** - Computational cost on Ethereum
- ⛓️ **Addresses** - User identification
- ⛓️ **Networks** - Mainnet vs Testnet
- ⛓️ **Immutability** - Permanent data storage

## 🎯 Features

- **On-Chain Score Tracking** - Your progress is permanently recorded on Ethereum
- **Live Leaderboard** - See how you rank against other players
- **Interactive Learning** - Explanations after each question
- **Real Blockchain Transactions** - Experience actual Web3 interactions
- **MetaMask Integration** - Connect your crypto wallet
- **Responsive Design** - Works on desktop and mobile

## 🏗️ Project Structure

```
web3-quiz-game/
├── index.html           # Frontend interface
├── app.js              # Web3 interaction logic
├── Web3QuizGame.sol    # Smart contract (Solidity)
├── DEPLOYMENT.md       # Step-by-step deployment guide
└── README.md           # This file
```

## 🚀 Quick Start

### For Players

1. **Install MetaMask**: Download from [metamask.io](https://metamask.io)
2. **Get Test ETH**: Visit [Sepolia Faucet](https://sepoliafaucet.com)
3. **Visit the Game**: Go to the deployed GitHub Pages URL
4. **Connect Wallet**: Click "Connect MetaMask"
5. **Play!**: Answer questions and earn points on-chain

### For Developers

See **[DEPLOYMENT.md](DEPLOYMENT.md)** for complete deployment instructions.

Quick overview:
```bash
# 1. Deploy smart contract to Sepolia testnet
npx hardhat run scripts/deploy.js --network sepolia

# 2. Update CONTRACT_ADDRESS in app.js

# 3. Push to GitHub and enable Pages
git push origin main
```

## 📖 How It Works

### Smart Contract Architecture

```solidity
contract Web3QuizGame {
    // Player data stored on blockchain
    struct Player {
        uint256 score;
        uint256 questionsAnswered;
        bool isActive;
    }
    
    // Questions stored on-chain
    struct Question {
        string questionText;
        string[] options;
        uint8 correctAnswer;
    }
    
    // Permanent player records
    mapping(address => Player) public players;
}
```

### User Flow

1. **Connect Wallet** → MetaMask integration via Ethers.js
2. **Register Player** → Smart contract creates your player record
3. **Answer Questions** → Each answer is a blockchain transaction
4. **Get Scored** → Contract validates and updates your score
5. **View Leaderboard** → Read all player scores from blockchain

### Transaction Flow

```
User clicks answer → Frontend calls contract.submitAnswer()
                  → MetaMask prompts for approval
                  → Transaction sent to Ethereum network
                  → Miners/validators process transaction
                  → Smart contract executes logic
                  → Event emitted with result
                  → Frontend updates UI
                  → Score permanently recorded on-chain
```

## 🧪 Smart Contract Functions

### Player Functions
```solidity
// Register as a new player
function registerPlayer() public

// Submit an answer (returns true if correct)
function submitAnswer(uint256 _questionId, uint8 _answer) 
    public returns (bool)

// Get your current score
function getPlayerScore(address _player) 
    public view returns (uint256)

// Get detailed progress
function getPlayerProgress(address _player) 
    public view returns (uint256 score, uint256 questionsAnswered, bool isActive)
```

### Game Functions
```solidity
// Retrieve a question (hides correct answer)
function getQuestion(uint256 _questionId) 
    public view returns (string memory questionText, string[] memory options)

// View top 10 players
function getLeaderboard() 
    public view returns (address[] memory addresses, uint256[] memory scores)

// Get total registered players
function getTotalPlayers() 
    public view returns (uint256)
```

### Events
```solidity
event PlayerRegistered(address indexed player);
event AnswerSubmitted(address indexed player, uint256 questionId, bool correct);
event QuizCompleted(address indexed player, uint256 finalScore);
```

## 💰 Gas Costs (Testnet)

| Action | Gas Used | Approx. Cost (Sepolia) |
|--------|----------|----------------------|
| Register Player | ~100,000 | FREE (test ETH) |
| Submit Answer | ~75,000 | FREE (test ETH) |
| Complete Quiz (5 questions) | ~475,000 | FREE (test ETH) |

*On mainnet, total cost would be ~$10-50 depending on gas prices*

## 🔒 Security Features

- **Input Validation**: All user inputs are validated with `require` statements
- **Access Control**: Owner-only functions protected with modifiers
- **Reentrancy Protection**: Functions follow checks-effects-interactions pattern
- **Integer Overflow**: Using Solidity 0.8+ with built-in overflow protection
- **Event Logging**: All important actions emit events for transparency

## 🎓 Quiz Questions

The game includes 5 questions covering:

1. What is Solidity?
2. Understanding msg.sender
3. Purpose of require statements
4. What is Gas in Ethereum?
5. Storage vs Memory

Each question includes a detailed explanation to help you learn!

## 🛠️ Technology Stack

### Frontend
- **HTML5** - Structure
- **CSS3** - Styling with gradients and animations
- **JavaScript** - Logic and Web3 integration
- **Ethers.js v5** - Ethereum library

### Smart Contract
- **Solidity 0.8.19** - Contract language
- **Hardhat** - Development environment
- **OpenZeppelin** - Security standards

### Deployment
- **Sepolia Testnet** - Ethereum test network
- **GitHub Pages** - Frontend hosting
- **Alchemy** - Ethereum node provider

## 📚 Learning Path

### Beginner (You are here!)
- [x] Understand blockchain basics
- [x] Connect MetaMask wallet
- [x] Send your first transaction
- [x] Read from smart contract
- [x] Write to smart contract

### Intermediate
- [ ] Modify the quiz questions
- [ ] Add more complex scoring logic
- [ ] Implement time-based challenges
- [ ] Add question categories

### Advanced
- [ ] Implement ERC-20 token rewards
- [ ] Create NFT achievement badges
- [ ] Build multiplayer features
- [ ] Deploy to mainnet

## 🤝 Contributing

Want to improve the quiz? Here's how:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit changes (`git commit -m 'Add amazing feature'`)
4. Push to branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

### Ideas for Contributions
- Add more questions
- Improve UI/UX design
- Add difficulty levels
- Implement question randomization
- Add animations
- Create mobile app version

## 📝 Common Issues & Solutions

### MetaMask not connecting?
- Ensure MetaMask is installed
- Check you're on Sepolia network
- Refresh the page and try again

### Transaction failed?
- Check you have enough Sepolia ETH
- Increase gas limit in MetaMask
- Verify you're on correct network

### Score not updating?
- Wait for transaction confirmation (~15 seconds)
- Check transaction on Sepolia Etherscan
- Refresh the page

## 🔗 Useful Resources

### Learn Solidity
- [Solidity Documentation](https://docs.soliditylang.org)
- [Solidity by Example](https://solidity-by-example.org)
- [CryptoZombies](https://cryptozombies.io)

### Web3 Development
- [Ethers.js Documentation](https://docs.ethers.org)
- [Hardhat Tutorial](https://hardhat.org/tutorial)
- [Ethereum.org Developers](https://ethereum.org/en/developers/)

### Testing & Deployment
- [Sepolia Faucet](https://sepoliafaucet.com)
- [Sepolia Etherscan](https://sepolia.etherscan.io)
- [Alchemy](https://www.alchemy.com)

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🙏 Acknowledgments

- Ethereum Foundation for blockchain technology
- OpenZeppelin for security standards
- Hardhat team for development tools
- MetaMask for wallet infrastructure

## 📧 Contact & Support

- **Issues**: Open an issue on GitHub
- **Questions**: Tag #Web3Quiz on Twitter
- **Discussions**: GitHub Discussions

---

## 🎯 What's Next?

After completing this quiz, try these projects:

1. **Build an ERC-20 Token** - Create your own cryptocurrency
2. **NFT Marketplace** - Buy and sell digital assets
3. **DeFi Application** - Build lending/borrowing protocols
4. **DAO** - Create decentralized organizations
5. **GameFi** - Blockchain gaming with rewards

---

**Made with ❤️ for Web3 learners**

*Remember: This is for educational purposes. Always test on testnets before deploying to mainnet!*
