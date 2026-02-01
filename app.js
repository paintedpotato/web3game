// Contract ABI - This defines how to interact with the smart contract
const contractABI = [
    "function registerPlayer() public",
    "function submitAnswer(uint256 _questionId, uint8 _answer) public returns (bool)",
    "function getQuestion(uint256 _questionId) public view returns (string, string[])",
    "function getPlayerScore(address _player) public view returns (uint256)",
    "function getPlayerProgress(address _player) public view returns (uint256, uint256, bool)",
    "function getLeaderboard() public view returns (address[], uint256[])",
    "function getTotalPlayers() public view returns (uint256)",
    "event PlayerRegistered(address indexed player)",
    "event AnswerSubmitted(address indexed player, uint256 questionId, bool correct)",
    "event QuizCompleted(address indexed player, uint256 finalScore)"
];

// IMPORTANT: You'll need to deploy the contract and paste the address here
// For testing on Sepolia testnet, you can use this placeholder
const CONTRACT_ADDRESS = "YOUR_DEPLOYED_CONTRACT_ADDRESS_HERE";

// Quiz questions (matching the smart contract)
const questions = [
    {
        id: 0,
        question: "What is Solidity?",
        options: [
            "A programming language for smart contracts",
            "A cryptocurrency",
            "A blockchain network",
            "A mining algorithm"
        ],
        correctAnswer: 0,
        explanation: "Solidity is a high-level programming language designed for implementing smart contracts on Ethereum and other blockchain platforms."
    },
    {
        id: 1,
        question: "In Ethereum, what does 'msg' stand for in msg.sender?",
        options: [
            "Megabyte",
            "Minute",
            "Million",
            "Message"
        ],
        correctAnswer: 3,
        explanation: "'msg' stands for Message. msg.sender refers to the address that initiated the current function call."
    },
    {
        id: 2,
        question: "What is the purpose of the 'require' statement in Solidity?",
        options: [
            "To make the function run faster",
            "To prevent reentrancy attacks",
            "To save gas costs",
            "To make code look better"
        ],
        correctAnswer: 1,
        explanation: "'require' validates inputs and conditions. If the condition fails, it reverts the transaction, preventing invalid state changes and attacks."
    },
    {
        id: 3,
        question: "What is Gas in Ethereum?",
        options: [
            "A unit of computational work",
            "A type of cryptocurrency",
            "A blockchain consensus algorithm",
            "A wallet application"
        ],
        correctAnswer: 0,
        explanation: "Gas measures the computational effort required to execute operations on Ethereum. Users pay gas fees to miners/validators for processing transactions."
    },
    {
        id: 4,
        question: "What's the difference between 'storage' and 'memory' in Solidity?",
        options: [
            "Storage is temporary, memory is permanent",
            "Storage is on-chain (permanent), memory is temporary",
            "They are the same thing",
            "Memory is more expensive than storage"
        ],
        correctAnswer: 1,
        explanation: "Storage is persistent data saved on the blockchain (expensive). Memory is temporary data that exists only during function execution (cheaper)."
    }
];

// Global variables
let provider;
let signer;
let contract;
let userAddress;
let currentQuestionId = 0;
let selectedAnswer = null;

// Wait for page to load
document.addEventListener('DOMContentLoaded', init);

function init() {
    document.getElementById('connectBtn').addEventListener('click', connectWallet);
    document.getElementById('submitBtn').addEventListener('click', submitAnswer);
}

// Connect to MetaMask wallet
async function connectWallet() {
    try {
        // Check if MetaMask is installed
        if (typeof window.ethereum === 'undefined') {
            alert('Please install MetaMask to use this dApp!\n\nVisit: https://metamask.io');
            return;
        }

        updateBlockchainStatus('Connecting to MetaMask...');

        // Request account access
        await window.ethereum.request({ method: 'eth_requestAccounts' });

        // Create provider and signer
        provider = new ethers.providers.Web3Provider(window.ethereum);
        signer = provider.getSigner();
        userAddress = await signer.getAddress();

        // Get network
        const network = await provider.getNetwork();

        // Update UI
        document.getElementById('connectBtn').style.display = 'none';
        document.getElementById('walletInfo').classList.add('active');
        document.getElementById('userAddress').textContent = formatAddress(userAddress);
        document.getElementById('network').textContent = network.name;
        document.getElementById('contractAddress').textContent = 
            CONTRACT_ADDRESS === "YOUR_DEPLOYED_CONTRACT_ADDRESS_HERE" 
                ? "⚠️ Contract not deployed yet" 
                : formatAddress(CONTRACT_ADDRESS);

        // Initialize contract
        if (CONTRACT_ADDRESS !== "YOUR_DEPLOYED_CONTRACT_ADDRESS_HERE") {
            contract = new ethers.Contract(CONTRACT_ADDRESS, contractABI, signer);
            await registerPlayer();
            loadQuiz();
            updateBlockchainStatus('Connected! Ready to play.');
        } else {
            updateBlockchainStatus('⚠️ Please deploy the contract and update CONTRACT_ADDRESS in app.js');
            alert('Contract not deployed!\n\nFollow the deployment instructions in DEPLOYMENT.md to deploy the contract to Sepolia testnet.');
        }

        // Listen for account changes
        window.ethereum.on('accountsChanged', handleAccountsChanged);
        window.ethereum.on('chainChanged', () => window.location.reload());

    } catch (error) {
        console.error('Connection error:', error);
        alert('Failed to connect wallet: ' + error.message);
        updateBlockchainStatus('Connection failed. Please try again.');
    }
}

// Register player on the blockchain
async function registerPlayer() {
    try {
        updateBlockchainStatus('Registering player on blockchain...');
        showLoading(true);

        const tx = await contract.registerPlayer();
        updateBlockchainStatus(`Transaction sent! Hash: ${formatAddress(tx.hash)}`);
        
        await tx.wait();
        updateBlockchainStatus('Player registered! Loading your progress...');
        
        await updateScore();
        showLoading(false);

    } catch (error) {
        console.error('Registration error:', error);
        if (error.code === 'ACTION_REJECTED') {
            updateBlockchainStatus('Transaction cancelled.');
        } else {
            updateBlockchainStatus('Registration failed: ' + error.message);
        }
        showLoading(false);
    }
}

// Load the quiz interface
function loadQuiz() {
    document.getElementById('quizSection').classList.add('active');
    loadQuestion(currentQuestionId);
    loadLeaderboard();
}

// Display a question
function loadQuestion(questionId) {
    if (questionId >= questions.length) {
        showQuizComplete();
        return;
    }

    const q = questions[questionId];
    const container = document.getElementById('questionContainer');
    
    container.innerHTML = `
        <div class="question-card">
            <div class="question">Question ${questionId + 1} of ${questions.length}</div>
            <div class="question">${q.question}</div>
            <div class="options" id="options">
                ${q.options.map((option, index) => `
                    <div class="option" data-answer="${index}">
                        ${String.fromCharCode(65 + index)}. ${option}
                    </div>
                `).join('')}
            </div>
            <div class="explanation" id="explanation">
                <strong>💡 Explanation:</strong><br>
                ${q.explanation}
            </div>
        </div>
    `;

    // Add click handlers to options
    document.querySelectorAll('.option').forEach(option => {
        option.addEventListener('click', selectOption);
    });

    selectedAnswer = null;
    document.getElementById('submitBtn').disabled = true;
}

// Handle option selection
function selectOption(e) {
    // Remove previous selection
    document.querySelectorAll('.option').forEach(opt => {
        opt.classList.remove('selected');
    });

    // Select current option
    e.target.classList.add('selected');
    selectedAnswer = parseInt(e.target.dataset.answer);
    document.getElementById('submitBtn').disabled = false;
}

// Submit answer to blockchain
async function submitAnswer() {
    if (selectedAnswer === null) return;

    try {
        showLoading(true);
        document.getElementById('submitBtn').disabled = true;
        
        updateBlockchainStatus(`Submitting answer to blockchain...`);

        // Call smart contract
        const tx = await contract.submitAnswer(currentQuestionId, selectedAnswer);
        updateBlockchainStatus(`Transaction sent! Hash: ${formatAddress(tx.hash)}<br>Waiting for confirmation...`);

        const receipt = await tx.wait();
        
        // Parse event to check if answer was correct
        const event = receipt.events?.find(e => e.event === 'AnswerSubmitted');
        const isCorrect = event?.args?.correct;

        // Show visual feedback
        showAnswerFeedback(isCorrect);
        
        updateBlockchainStatus(`Answer recorded on blockchain! Block: ${receipt.blockNumber}`);
        
        // Update score
        await updateScore();
        
        showLoading(false);

        // Move to next question after delay
        setTimeout(() => {
            currentQuestionId++;
            loadQuestion(currentQuestionId);
            loadLeaderboard();
        }, 3000);

    } catch (error) {
        console.error('Submit error:', error);
        showLoading(false);
        
        if (error.code === 'ACTION_REJECTED') {
            updateBlockchainStatus('Transaction cancelled.');
            document.getElementById('submitBtn').disabled = false;
        } else {
            updateBlockchainStatus('Error: ' + error.message);
            alert('Failed to submit answer: ' + error.message);
        }
    }
}

// Show visual feedback for answer
function showAnswerFeedback(isCorrect) {
    const options = document.querySelectorAll('.option');
    const correctAnswer = questions[currentQuestionId].correctAnswer;

    options.forEach((option, index) => {
        if (index === correctAnswer) {
            option.classList.add('correct');
        } else if (index === selectedAnswer && !isCorrect) {
            option.classList.add('incorrect');
        }
        option.style.pointerEvents = 'none';
    });

    // Show explanation
    document.getElementById('explanation').classList.add('show');
}

// Update score from blockchain
async function updateScore() {
    try {
        const progress = await contract.getPlayerProgress(userAddress);
        const score = progress[0].toNumber();
        document.getElementById('onChainScore').textContent = score;
    } catch (error) {
        console.error('Error fetching score:', error);
    }
}

// Load and display leaderboard
async function loadLeaderboard() {
    try {
        const [addresses, scores] = await contract.getLeaderboard();
        const leaderboardDiv = document.getElementById('leaderboard');
        const listDiv = document.getElementById('leaderboardList');
        
        if (addresses.length === 0) {
            listDiv.innerHTML = '<p>No players yet. Be the first!</p>';
            leaderboardDiv.classList.add('active');
            return;
        }

        const trophies = ['🥇', '🥈', '🥉'];
        
        listDiv.innerHTML = addresses.map((address, index) => {
            const trophy = index < 3 ? trophies[index] : '🏅';
            const isCurrentUser = address.toLowerCase() === userAddress.toLowerCase();
            
            return `
                <div class="leaderboard-entry" style="${isCurrentUser ? 'background: #e3f2fd; border-color: #2196f3;' : ''}">
                    <div>
                        <span class="trophy">${trophy}</span>
                        <span>${formatAddress(address)}</span>
                        ${isCurrentUser ? '<strong>(You)</strong>' : ''}
                    </div>
                    <strong>${scores[index].toNumber()} / 5</strong>
                </div>
            `;
        }).join('');

        leaderboardDiv.classList.add('active');
    } catch (error) {
        console.error('Error loading leaderboard:', error);
    }
}

// Show quiz completion
function showQuizComplete() {
    const container = document.getElementById('questionContainer');
    container.innerHTML = `
        <div class="question-card" style="text-align: center;">
            <h2 style="color: #4caf50; font-size: 2.5em;">🎉 Quiz Complete!</h2>
            <p style="font-size: 1.2em; margin: 20px 0;">
                Congratulations! You've completed the Web3 quiz.
            </p>
            <p style="font-size: 1.1em; color: #666;">
                Your score has been permanently recorded on the blockchain!
            </p>
            <button class="btn" onclick="window.location.reload()" style="margin-top: 20px;">
                Play Again
            </button>
        </div>
    `;
    document.getElementById('submitBtn').style.display = 'none';
}

// Helper functions
function formatAddress(address) {
    return `${address.slice(0, 6)}...${address.slice(-4)}`;
}

function updateBlockchainStatus(message) {
    document.getElementById('blockchainStatus').innerHTML = message;
}

function showLoading(show) {
    document.getElementById('loading').classList.toggle('active', show);
}

function handleAccountsChanged(accounts) {
    if (accounts.length === 0) {
        console.log('Please connect to MetaMask.');
        window.location.reload();
    } else if (accounts[0] !== userAddress) {
        window.location.reload();
    }
}
