
/*
  Author: Vi-Quan Bach
  Website: Wander Guide
  Project: Random Travel Quote Generator
*/

// List of inspirational travel quotes
const travelQuotes = [
    "Adventure is out there!",
    "The world is yours to explore.",
    "Collect moments, not things.",
    "Life is short, travel often.",
    "Every journey begins with a single step.",
    "Travel far, discover more.",
    "Say yes to new adventures!",
    "Explore more, worry less.",
    "Find joy in the journey.",
    "Your next adventure awaits!"
];

// Generate a random travel quote
function generateQuote() {

    // Choose a random quote from the array
    const randomIndex = Math.floor(
        Math.random() * travelQuotes.length
    );

    const randomQuote = travelQuotes[randomIndex];

    // Display the quote on the homepage
    document.getElementById("travel-quote").textContent =
        randomQuote;

}