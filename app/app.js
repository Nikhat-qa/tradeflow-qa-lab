
// Get HTML elements
const loginForm = document.getElementById("loginForm");

const usernameInput = document.getElementById("username");

const passwordInput = document.getElementById("password");

const errorMessage = document.getElementById("errorMessage");

// Demo login credentials
const validUsername = "trader01";

const validPassword = "TradeFlow123";

// Listen for login form submission
loginForm.addEventListener("submit", function(event) {

    // Prevent page refresh
    event.preventDefault();

    // Get entered values
    const username = usernameInput.value.trim();

    const password = passwordInput.value;

    // Validate credentials
    if (
        username === validUsername &&
        password === validPassword
    ) {

        errorMessage.textContent = "";

        alert("Login successful! Welcome to TradeFlow.");

        // Navigate to dashboard
        window.location.href = "dashboard.html";

    } else {

        errorMessage.textContent =
            "Invalid username or password.";

    }

});
