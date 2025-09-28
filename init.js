
//STEPS//
// 1. Welcomes reader into 'The Chat Bot'
// 2. Asks readers name as well as option to quit by typing 'exit' given in brakets.
// 3. Asks reader to tell something about themselves
// 4. Repeats readers reply, asks to tell more, tells number of times chatbot and reader have spoken
// 5. Repeats previous steps 2nd time
// 6. Repeats steps a 3rd time
// 7. Repeats steps 4th time
// 8. Says we have spoken 5 times and has reached maximum amount. Also asks to pay for premium service before continuing.



// Import the readline module and create an interface for reading input/output from the console
const readline = require('readline').createInterface({
  input: process.stdin,   // Take input from the standard input (keyboard)
  output: process.stdout  // Output text to the console
});

// Title for the bot
const title = "THE  FANTASTIC STORYBOOK";

// Initialize variables
let myName = "hero12345";  // Default name if user doesn't provide one
let friend = "friend000";
let enemy = "enemy000";
let chatCount = 0;          // Counter to track how many times the user has chatted

function Storytime(){
console.log("It begins with " + myName + " stepping into a dark forest"); 
console.log("Beside them was " + friend +" their most trusted companion");
console.log("Suddenly a crack sounded from the mysterious trees.");
console.log("It was "+ enemy+"! Their greatest enemy, folowing thier every move")
console.log("Quickly " + enemy +" approaches them. Slashing " + myName + " at thier side" )
console.log("Furious " + friend + " catches " + enemy + "'s sword and defeats him." )
console.log(" And together our two friends travel towards thier next adventure")
readline.close()
}
/**
 * Function that repeatedly asks the user for input (chatting loop)
 */
 function AskFunction() {
  // Prompt the user to say something (or type "exit" to quit)
  readline.question('Hello ' + myName + '! Are you ready to go on an adventure? (type "nevermoor" to quit): ', input => {

    // If user types "exit", end the program
    if (input.toLowerCase() === 'nevermoor') {
      console.log("Thanks for chatting with me, " + myName + ". FAREWELL!"); // Farewell message
      console.log("You owe me " + chatCount + " Rubies."); // Show how many times they've chatted
      readline.close(); // Close the input stream to end the program
      return;
    }

    // If the user didn't type "exit", keep chatting
    //console.log("You said: "+input);
    //console.log("That's great", myName, "! Tell me more."); // Acknowledge the user's input

    // Increment chatCount by 1 each time the user chats
    //chatCount = chatCount + 1;
    //console.log("We've spoken to each other " + chatCount + " times"); // Show how many chats have happened

    // If the user has chatted 5 times, end the conversation and prompt for payment
    if (chatCount === 7) {
      console.log("You've already exceeded the maximum amount. " + chatCount); // Alert user they've hit the limit
      console.log("Please pay for the premium service before you continue."); // Prompt for payment
      readline.close(); // End the chat
      return;
    }

    // Recursively call the AskFunction() to keep the chat going
    AskFriend();
  });
}

//Ask for enemy name
function AskEnemy() {
  readline.question("Now tell me, who is your greatest enemy? ", input => {
    enemy = input;
    Storytime();
  });
}

// Ask for friend name
function AskFriend() {
  readline.question("Who is your trusted friend on this quest? ", input => {
    friend = input;
    AskEnemy();
  });
}


/**
 * Function to ask for the user's name before starting the conversation
 */
function AskName() {
  console.log("WELCOME TO THE " + title); // Display the bot title
  // Ask the user for their name (or to type "exit" to quit)
  readline.question('Hello, what is your hero name? (type "nevermoor" to quit): ', input => {
    
    // If user types "exit", end the program
    if (input.toLowerCase() === 'nevermoor') {
      console.log("Thanks for visiting the storybook, FAREWELL!"); // Farewell message
      readline.close(); // Close the input stream to end the program
      return;
    }

    // Assign the input string (user's name) to the myName variable
    myName = input;

    // After getting the name, start the conversation loop
   AskFriend();
  });
}

// Start the program by asking for the user's name
AskName();


