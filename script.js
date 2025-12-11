// HELPER FUNCTION: Clear Error Borders
function clearErrorBorders() {
    document.getElementById("nameInput").classList.remove("error-border");
    document.getElementById("emailInput").classList.remove("error-border");
    document.getElementById("passwordInput").classList.remove("error-border");
}

// FEATURE 1: THEME SWITCHER
const page = document.getElementById("page");
const themeBtn = document.getElementById("themeBtn");

themeBtn.addEventListener("click", () => {
    page.classList.toggle("dark");

    if (page.classList.contains("dark")) {
        themeBtn.textContent = "Switch to Light Mode";
    } else {
        themeBtn.textContent = "Switch to Dark Mode";
    }
});

// FEATURE 2: DYNAMIC IMAGE CHANGER (on click)
document.getElementById("imageSwap").addEventListener("click", () => {
    const image = document.getElementById("imageSwap");
    
    // Toggle the image source
    if (image.src.includes("4CAF50")) {
        // Change to blue image
        image.src = "https://via.placeholder.com/200/007bff/FFFFFF?text=Changed+Image";
        image.alt = "Changed Placeholder Image (Blue)";
    } else {
        // Change back to green image
        image.src = "https://via.placeholder.com/200/4CAF50/FFFFFF?text=Click+Me!";
        image.alt = "Initial Placeholder Image (Green)";
    }
});

// FEATURE 3: FORM VALIDATION
document.getElementById("signupForm").addEventListener("submit", (e) => {
    e.preventDefault(); 

    let name = document.getElementById("nameInput").value.trim();
    let email = document.getElementById("emailInput").value.trim();
    let password = document.getElementById("passwordInput").value.trim();
    let message = document.getElementById("formMessage");

    clearErrorBorders();
    message.textContent = "";

    // Validation Check 1: Empty Fields
    if (name === "" || email === "" || password === "") {
        message.textContent = "Error: All fields are required!";
        message.style.color = "red";
        
        if (name === "") document.getElementById("nameInput").classList.add("error-border");
        if (email === "") document.getElementById("emailInput").classList.add("error-border");
        if (password === "") document.getElementById("passwordInput").classList.add("error-border");
        return;
    }

    // Validation Check 2: Email Format
    if (!email.includes("@") || !email.includes(".")) {
        message.textContent = "Error: Please enter a valid email address.";
        message.style.color = "red";
        document.getElementById("emailInput").classList.add("error-border");
        return;
    }

    // Validation Check 3: Password Length
    if (password.length < 6) {
        message.textContent = "Error: Password must be at least 6 characters long.";
        message.style.color = "red";
        document.getElementById("passwordInput").classList.add("error-border");
        return;
    }

    // Success Message
    message.textContent = `Success! Registration complete.`;
    message.style.color = "green";
    
    // Hide message after 5 seconds (Improves UX)
    setTimeout(() => {
        message.textContent = "";
        document.getElementById("signupForm").reset();
    }, 5000);
});


// FEATURE 4: REAL-TIME GREETING
function displayGreeting() {
    const hour = new Date().getHours();
    let message;

    if (hour >= 5 && hour < 12) {
        message = "Good morning! ☀️ Welcome to the interactive demo.";
    } else if (hour >= 12 && hour < 18) {
        message = "Good afternoon! 🌤️ Explore the features below.";
    } else {
        message = "Good evening! 🌙 Hope you had a productive day.";
    }

    document.getElementById("greetingMessage").innerHTML = message;
}

// Execute the greeting on load
displayGreeting();


// FEATURE 5: SIMPLE COUNTER
let count = 0;
const counterDisplay = document.getElementById("counterDisplay");
const countBtn = document.getElementById("countBtn");

countBtn.addEventListener("click", () => {
    count++;
    counterDisplay.textContent = count;
});


// FEATURE 6: SHOW/HIDE CONTENT TOGGLE
const toggleBtn = document.getElementById("toggleBtn");
const hiddenContent = document.getElementById("hiddenContent");

toggleBtn.addEventListener("click", () => {
    if (hiddenContent.style.display === "none") {
        // Show the content
        hiddenContent.style.display = "block";
        toggleBtn.textContent = "Hide Secret Info";
    } else {
        // Hide the content
        hiddenContent.style.display = "none";
        toggleBtn.textContent = "Show Secret Info";
    }
});