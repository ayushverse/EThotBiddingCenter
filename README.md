# E Thots Bidding Center

E Thots Bidding Center is a real-time, round-based multiplayer bidding game played in a shared browser environment. Players compete by placing strategic bids within a fixed budget to achieve the highest valid bid before the game concludes.

## Game Overview
The game is designed for fair, real-time competition. All game logic and state are maintained fully in-memory, ensuring a fast-paced experience with no data persistence.

## Room Creation and Parameters
The room creator defines the core gameplay parameters, which remain fixed for the duration of the session:
- **Maximum Money:** The upper limit for any individual bid (e.g., $500).
- **Minimum Bid Increment:** Every new bid must be at least $4 higher than the current highest bid.
- **Turn Timer Duration:** The time allocated to a player when they serve as the first bidder in a round.

## Player Participation
- Players join via a room code and a chosen display name.
- No authentication or persistent data storage is required.
- Depending on room settings, players may join before the game starts or while a session is active.

## Game Structure
The game consists of multiple rounds, each following a structured sequence:
- **First Bidder:** Each round has one designated First Bidder. This role rotates equally among all participants.
- **Single Active Timer:** To maintain order, only one timer is active at any given moment.

## First Bidder Rules
The First Bidder has exclusive control at the start of a round:
- They must either place a valid bid or pass.
- A limited personal timer is provided for this action.
- If the timer expires, the action is treated as a pass (provided the player has passes remaining).

## Passing Mechanics
Passing is a limited strategic resource:
- Each player is granted a maximum of two passes per game.
- Using a pass immediately ends the player's turn for that specific round.
- Once a player's passes are exhausted, they can no longer pass.
- If a player with no remaining passes times out, they are automatically skipped.

## Bidding Mechanics
Bidding is the primary competitive action:
- **Minimum Increment:** All bids must be at least $4 higher than the current bid.
- **Cap:** Bids cannot exceed the maximum money limit defined by the room creator.
- **Open Bidding:** Once the first bid is placed, the round enters open bidding where all players may participate.

## Round Completion
A round ends under the following conditions:
- No new bids are placed within a specified inactivity period.
- The maximum money limit is reached.
Upon completion, the next round begins with a new First Bidder.

## Game End Conditions
The game session terminates when:
- The maximum money limit is reached by any bid.
- The global game timer expires.
- Only one active player remains in the room.

## Winner Determination
The winner is the player who placed the highest valid bid before the game ended. All bids are validated server-side to ensure fairness, and there are no ties.

## Disconnections and Fair Play
- If a player disconnects during their turn, the server treats the action as a pass if passes are available.
- If no passes remain, the player is skipped.
- All game decisions are authorized by the server to prevent cheating and ensure fair play.

## Technical Implementation and Data Persistence
This application is designed to be transient. All room configurations, player states, and game progress exist only in the server's volatile memory. If the server restarts or the process is terminated, all active game data is lost.
