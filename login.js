document.getElementById("loginForm").addEventListener("submit", function(e) {
    e.preventDefault();

    const email = document.getElementById("email").value.trim().toLowerCase();
    const savedEmail = (localStorage.getItem("userEmail") || "").trim().toLowerCase();

    if (email === savedEmail && savedEmail !== "") {
        localStorage.setItem("isLoggedIn", "true");
        alert("Login successful!");
        window.location.href = "index.html";
    } else {
        alert("Account not found. Please Sign Up!");
    }
});