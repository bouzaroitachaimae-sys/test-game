const readline= require ("readline-sync");
/*
Adventure Game
This game will be a text-based game where the player will be able
to make choices that affect the outcome of the game.
The player will be able to choose their own path and the story will change
based on their decisions.
*/
// Display the game title
console.log("Welcome to the Adventure Game");

// Add a welcome message
console.log("Prepare yourself for an epic journey!");
let health=100;
let gold=20;
let location="village";
let gamerunning= true
let inventory=[];
// Create variables for player stats
let monsterdefense=5;
const playerName=readline.question("Enter your name: ");
//Get Player name using readline-sync
console.log(`Welcome, ${playerName}, to the adventure!`);
console.log(`Your starting gold amount is: ${gold}`);
console.log("Monsters can withstand some damage in combat!");
let healingpotion= 10;
console.log("A potion will restore 30 health!");

