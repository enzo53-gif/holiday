<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Comprehensive JavaScript Demo</title>
    <link rel="stylesheet" href="style.css" />
</head>
<body id="page">
    <header class="site-header">
        <h1>Interactive Features Showcase</h1>
        <button id="themeBtn">Switch to Dark Mode</button>
    </header>

    <main class="main-content">
        
        <section class="card feature-section full-width-card">
            <h2><span id="greetingMessage">Loading greeting...</span></h2>
        </section>

        <section class="card feature-section">
            <h2>Dynamic Image Changer </h2>
            <p>Click the image below to swap it.</p>
            <img
                id="imageSwap"
                src="https://via.placeholder.com/200/4CAF50/FFFFFF?text=Click+Me!"
                alt="Initial Placeholder Image (Green)"
                class="interactive-image"
            />
        </section>

        <section class="card feature-section">
            <h2>Click Counter </h2>
            <p>You have clicked the button: <strong id="counterDisplay">0</strong> times.</p>
            <button id="countBtn">Click to Count</button>
        </section>
        
        <section class="card feature-section">
            <h2>Content Toggle</h2>
            <button id="toggleBtn">Show Secret Info</button>
            <div id="hiddenContent" style="display: none; padding-top: 15px;">
                <p>This content was hidden for privacy until the button was clicked!</p>
            </div>
        </section>

        <section class="card feature-section form-card">
            <h2>User Sign-up Form Validation </h2>
            <form id="signupForm">
                <div>
                    <label for="nameInput">Name:</label>
                    <input type="text" id="nameInput" name="name" />
                </div>
                <div>
                    <label for="emailInput">Email:</label>
                    <input type="email" id="emailInput" name="email" />
                </div>
                <div>
                    <label for="passwordInput">Password (min 6 chars):</label>
                    <input type="password" id="passwordInput" name="password" />
                </div>
                <button type="submit" id="submitBtn">Register</button>
                <p id="formMessage" class="message"></p>
            </form>
        </section>
    </main>

    <footer>
        <p>&copy; 2025 Comprehensive Demo Website</p>
    </footer>

    <script src="script.js"></script>
</body>
</html>