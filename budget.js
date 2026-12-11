// Tiana Bui 12/7/26

"use strict";

// Declare 2 variables 
let totalBudget = 0;
let entryBudget = 0;

// Ask user for their name
let userName = prompt(`Please enter your name`);
 if (userName === null) {
    alert("You cancelled entering your name");
} else if (userName.trim() === "") {
    alert ("You must enter your name");
} else {
 userName = userName.trim();
}

// Ask user for this week's total budget spent
// Show user the total budget and average budget spent by using switch
let budget = calcBudgetAvg();
if (budget === null) {
    alert ("You cancelled entering your budget")
} else 
   switch (entryBudget) {
    case 0:
    alert ("You didn't enter your budget");
    break;
    case 1: 
    alert (`${userName}'s total budget spent is $${totalBudget.toFixed(2)}.`);
    break;
    default:
    alert (`${userName}'s average budget spent is $${budget.toFixed(2)}.`);
}

/* Ask if user went over this week's budget then prompt user to click on one of the 2 buttons based on their response */
    let input = prompt("Did you go over your budget this week? Enter 1 for Yes. 2 for No");
    if (input === null) {
        alert("You didn't answer the question");
    } else if (input.trim() === "1") {
        alert("Click Uh Oh button to see what happens");
    } else if (input.trim() === "2") {
        alert("Click Yayy button to see what happens");
    }

// Create a function calcBudgetAvg()
function calcBudgetAvg() {
    entryBudget = 0;
    totalBudget = 0;

    let input = prompt("Enter your total budget spent this week. Enter 0 when done");
    if (input === null) {
        return null;
    }

    let weeklyBudget = parseFloat(input);

    // Create a while loop in case user don't enter 0 after entering their budget
    while (weeklyBudget !== 0) {
        if (isNaN(weeklyBudget) || weeklyBudget < 0) {
            alert("Please enter a valid number");
        } else {
            totalBudget += weeklyBudget;
            entryBudget++;
        }

    // Ask user to enter their next week's budget estimation
    input = prompt("Enter your next week's budget. Enter 0 when done");
    if (input === null) {
        return null;
    }
     weeklyBudget = parseFloat(input);

}

    // Calculate user's weekly average budget spent 
    if (entryBudget > 0) {
        return totalBudget / entryBudget;
    } else {
        return 0;
    }
}


    /* Connect javascript variables to HTML elements using document.querySelector() */
    const buttonContainer = document.querySelector('.buttons');

    // Create buttons object for each button 
    /* This button will change the background/text colors and message when clicked */
    const buttons = {
        yayy: {
            name: 'Yayy',
            bg: '#f8d807',
            text: '#14023c',
            message: 'Keep it up friend!'},
        uhoh: {
            name: 'Uh Oh',
            bg: '#6fe396',
            text: '#120808',
            message: 'You overspent but You got this!'},
        };
    
    /* Create a function to change the page info when buttons are clicked */
    function handleButtonClick(buttonClick) {
    /* Check to see if the buttons are clicked */
    if (buttonClick.target.classList.contains('btn')) {
    
    /* Create a variable "button" for the selected button clicked */
    let button = buttonClick.target.getAttribute('id');
    /* Create a variable called buttonSettings to match the info of each button clicked */
    const buttonSettings = buttons[button];
    // Change the background color
    document.body.style.backgroundColor = buttonSettings.bg;
    // Change the text color
    document.body.style.color = buttonSettings.text;
    // Change the message
    buttonClick.target.textContent = buttonSettings.message;

    /* Test to see if the page changes the information based on the buttons clicked */
    console.log("Button selected:", button);
    console.log("Button settings:", buttonSettings);
}
}

// Add 2 event listeners listening for mouse click and double click
buttonContainer.addEventListener('click', handleButtonClick);
buttonContainer.addEventListener('dblclick', handleButtonClick);



/* I chose the personal budget tracker project because i find it to be a very useful tool for anyone who wants to track their weekly budget. Text, background color and message changing add some fun to 
the site. This project taught me a lot about the connections of html, css, and javascript together to create a functional website. */
/* It also reinforces all the things i've learned so far in the class and taught me to combine them together to create a website while still making them fun and creative. */


    

