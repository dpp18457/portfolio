// Function 1: Simple Alert Message [cite: 42]
function sayHello() {
    alert("Thanks for visiting my portfolio! Keep coding!");
}

// Function 2: Dark Mode Toggle (Bonus Task) [cite: 50]
function toggleTheme() {
    var body = document.body;
    var button = document.getElementById("theme-toggle");
    
    // Toggle the 'dark-mode' class on the body element
    body.classList.toggle("dark-mode");

    // Change button text based on mode [cite: 43]
    if (body.classList.contains("dark-mode")) {
        button.textContent = "Switch to Light Mode";
    } else {
        button.textContent = "Switch to Dark Mode";
    }
}