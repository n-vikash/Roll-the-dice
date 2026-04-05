🎲 Dice Game (Reach 100 to Win)

This is a multiplayer dice game built using JavaScript where players compete to reach a total score of **100 points**. The game is based on turn-based logic and involves strategic decision-making between risking more points or securing them.

Game Rules

    Each player rolls a dice during their turn
    Dice values from 2 to 6 are added to the *current score*
    If a player rolls a 1:
      Current score resets to 0
      Turn switches to the next player
      
    Player can choose to Hold:
      Adds current score to total score
      Ends their turn
      
    First player to reach **100 points** wins


Game Logic

    The game follows a simple risk vs reward mechanism:
    
        Keep rolling → Higher score but risk losing everything
        Hold → Secure points but pass turn


Features
    
    Multiplayer support (up to 4 players)
    Turn-based gameplay
    Random dice generation
    Score tracking (Current + Total)
    Reset / New Game functionality


Technologies Used

    HTML
    CSS
    JavaScript


Preview

<img width="1914" height="907" alt="game" src="https://github.com/user-attachments/assets/72149c84-9929-47f9-9148-d4eb1a10d7e2" />


Future Improvements

    Dice rolling animation
    AI opponent
    Local storage (save progress)
    Leaderboard system
    Sound effects

