// SPDX-License-Identifier: MIT
pragma solidity ^0.8.19;

/**
 * @title Web3QuizGame
 * @dev A simple quiz game smart contract to learn Solidity
 * 
 * KEY SOLIDITY CONCEPTS DEMONSTRATED:
 * 1. State variables (storage)
 * 2. Mappings (key-value storage)
 * 3. Structs (custom data types)
 * 4. Events (logging)
 * 5. Modifiers (access control)
 * 6. Arrays
 * 7. Functions (view, pure, payable)
 */
contract Web3QuizGame {
    
    // CONCEPT 1: State Variables
    // These are stored permanently on the blockchain
    address public owner;
    uint256 public totalQuestions = 5;
    uint256 public currentQuestionIndex = 0;
    
    // CONCEPT 2: Structs - Custom data types
    struct Player {
        uint256 score;
        uint256 questionsAnswered;
        bool isActive;
        uint256 lastPlayedTime;
    }
    
    struct Question {
        string questionText;
        string[] options;
        uint8 correctAnswer;
        bool exists;
    }
    
    // CONCEPT 3: Mappings - Like hash tables
    // Maps an address to a Player struct
    mapping(address => Player) public players;
    
    // Array to track all player addresses for leaderboard
    address[] public playerAddresses;
    
    // Maps question ID to Question struct
    mapping(uint256 => Question) public questions;
    
    // CONCEPT 4: Events - Logs that frontend can listen to
    event PlayerRegistered(address indexed player);
    event AnswerSubmitted(address indexed player, uint256 questionId, bool correct);
    event QuizCompleted(address indexed player, uint256 finalScore);
    event QuestionAdded(uint256 questionId, string questionText);
    
    // CONCEPT 5: Modifiers - Reusable conditions
    modifier onlyOwner() {
        require(msg.sender == owner, "Only owner can call this");
        _;
    }
    
    modifier questionExists(uint256 _questionId) {
        require(questions[_questionId].exists, "Question does not exist");
        _;
    }
    
    // CONCEPT 6: Constructor - Runs once when contract is deployed
    constructor() {
        owner = msg.sender;
        initializeQuestions();
    }
    
    // Initialize quiz questions
    function initializeQuestions() private {
        // Question 0
        string[] memory options0 = new string[](4);
        options0[0] = "A programming language for smart contracts";
        options0[1] = "A cryptocurrency";
        options0[2] = "A blockchain network";
        options0[3] = "A mining algorithm";
        addQuestion(0, "What is Solidity?", options0, 0);
        
        // Question 1
        string[] memory options1 = new string[](4);
        options1[0] = "Megabyte";
        options1[1] = "Minute";
        options1[2] = "Million";
        options1[3] = "Message";
        addQuestion(1, "In Ethereum, what does 'msg' stand for in msg.sender?", options1, 3);
        
        // Question 2
        string[] memory options2 = new string[](4);
        options2[0] = "To make the function run faster";
        options2[1] = "To prevent reentrancy attacks";
        options2[2] = "To save gas costs";
        options2[3] = "To make code look better";
        addQuestion(2, "What is the purpose of the 'require' statement in Solidity?", options2, 1);
        
        // Question 3
        string[] memory options3 = new string[](4);
        options3[0] = "A unit of computational work";
        options3[1] = "A type of cryptocurrency";
        options3[2] = "A blockchain consensus algorithm";
        options3[3] = "A wallet application";
        addQuestion(3, "What is Gas in Ethereum?", options3, 0);
        
        // Question 4
        string[] memory options4 = new string[](4);
        options4[0] = "Storage is temporary, memory is permanent";
        options4[1] = "Storage is on-chain (permanent), memory is temporary";
        options4[2] = "They are the same thing";
        options4[3] = "Memory is more expensive than storage";
        addQuestion(4, "What's the difference between 'storage' and 'memory' in Solidity?", options4, 1);
    }
    
    // Private function to add a question
    function addQuestion(
        uint256 _questionId,
        string memory _questionText,
        string[] memory _options,
        uint8 _correctAnswer
    ) private {
        require(_options.length == 4, "Must have exactly 4 options");
        require(_correctAnswer < 4, "Correct answer must be 0-3");
        
        questions[_questionId] = Question({
            questionText: _questionText,
            options: _options,
            correctAnswer: _correctAnswer,
            exists: true
        });
        
        emit QuestionAdded(_questionId, _questionText);
    }
    
    // CONCEPT 7: View Functions - Read data without modifying blockchain
    function getQuestion(uint256 _questionId) 
        public 
        view 
        questionExists(_questionId) 
        returns (
            string memory questionText,
            string[] memory options
        ) 
    {
        Question memory q = questions[_questionId];
        return (q.questionText, q.options);
    }
    
    // Register a new player or return existing player
    function registerPlayer() public {
        if (!players[msg.sender].isActive) {
            players[msg.sender] = Player({
                score: 0,
                questionsAnswered: 0,
                isActive: true,
                lastPlayedTime: block.timestamp
            });
            playerAddresses.push(msg.sender);
            emit PlayerRegistered(msg.sender);
        }
    }
    
    // Submit an answer to a question
    function submitAnswer(uint256 _questionId, uint8 _answer) 
        public 
        questionExists(_questionId) 
        returns (bool correct) 
    {
        require(players[msg.sender].isActive, "Player not registered");
        require(_answer < 4, "Answer must be 0-3");
        require(
            players[msg.sender].questionsAnswered <= _questionId,
            "Already answered this question"
        );
        
        Question memory q = questions[_questionId];
        correct = (_answer == q.correctAnswer);
        
        if (correct) {
            players[msg.sender].score += 1;
        }
        
        players[msg.sender].questionsAnswered += 1;
        players[msg.sender].lastPlayedTime = block.timestamp;
        
        emit AnswerSubmitted(msg.sender, _questionId, correct);
        
        // Check if quiz is complete
        if (players[msg.sender].questionsAnswered >= totalQuestions) {
            emit QuizCompleted(msg.sender, players[msg.sender].score);
        }
        
        return correct;
    }
    
    // Get player's current score
    function getPlayerScore(address _player) public view returns (uint256) {
        return players[_player].score;
    }
    
    // Get player's progress
    function getPlayerProgress(address _player) 
        public 
        view 
        returns (
            uint256 score,
            uint256 questionsAnswered,
            bool isActive
        ) 
    {
        Player memory p = players[_player];
        return (p.score, p.questionsAnswered, p.isActive);
    }
    
    // Get leaderboard (top 10 players)
    function getLeaderboard() 
        public 
        view 
        returns (
            address[] memory addresses,
            uint256[] memory scores
        ) 
    {
        uint256 playerCount = playerAddresses.length;
        uint256 returnCount = playerCount > 10 ? 10 : playerCount;
        
        // Create temporary arrays for sorting
        address[] memory tempAddresses = new address[](playerCount);
        uint256[] memory tempScores = new uint256[](playerCount);
        
        // Copy data
        for (uint256 i = 0; i < playerCount; i++) {
            tempAddresses[i] = playerAddresses[i];
            tempScores[i] = players[playerAddresses[i]].score;
        }
        
        // Simple bubble sort (not gas-efficient for large arrays, but fine for demo)
        for (uint256 i = 0; i < playerCount; i++) {
            for (uint256 j = i + 1; j < playerCount; j++) {
                if (tempScores[i] < tempScores[j]) {
                    // Swap scores
                    uint256 tempScore = tempScores[i];
                    tempScores[i] = tempScores[j];
                    tempScores[j] = tempScore;
                    
                    // Swap addresses
                    address tempAddr = tempAddresses[i];
                    tempAddresses[i] = tempAddresses[j];
                    tempAddresses[j] = tempAddr;
                }
            }
        }
        
        // Return top players
        addresses = new address[](returnCount);
        scores = new uint256[](returnCount);
        
        for (uint256 i = 0; i < returnCount; i++) {
            addresses[i] = tempAddresses[i];
            scores[i] = tempScores[i];
        }
        
        return (addresses, scores);
    }
    
    // Reset a player's progress (only owner can call)
    function resetPlayer(address _player) public onlyOwner {
        players[_player].score = 0;
        players[_player].questionsAnswered = 0;
    }
    
    // Get total number of players
    function getTotalPlayers() public view returns (uint256) {
        return playerAddresses.length;
    }
}
