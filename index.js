// -------------------- NAME FIELD LIVE VALIDATION --------------------

const nameInput = document.getElementById("name");
const nameError = document.getElementById("nameError");

nameInput.addEventListener("input", function () {
    let name = nameInput.value;

    // Only alphabets & spaces allowed
    let namePattern = /^[A-Za-z ]*$/;

    if (!namePattern.test(name)) {
        nameError.textContent = "❌ Only alphabets allowed. Numbers & special symbols are not valid.";
    } 
    else if (name.length < 3) {
        nameError.textContent = "❌ Minimum 3 characters required.";
    }
    else if (name.length > 20) {
        nameError.textContent = "❌ Maximum limit is 20 characters.";
    }
    else {
        nameError.textContent = ""; // Clear error on valid input
    }
});

// -------------------- FORM SUBMIT VALIDATION --------------------

document.getElementById("contactForm").addEventListener("submit", function(event){
    event.preventDefault();

    let name = nameInput.value.trim();
    let email = document.getElementById("email").value.trim();
    let message = document.getElementById("message").value.trim();
    
    // Recheck name on submit
    let namePattern = /^[A-Za-z ]+$/;

    if (!namePattern.test(name) || name.length < 3 || name.length > 20) {
        nameError.textContent = "❌ Please enter a valid name before submitting!";
        return;
    }

    // Email validation
    let emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;

    if (email === "") {
        alert("Email is required!");
        return;
    }

    if (!emailPattern.test(email)) {
        alert("Please enter a valid email address!");
        return;
    }

    // Message validation
    if (message === "") {
        alert("Message cannot be empty!");
        return;
    }

    // -------------------- SUCCESS ACTION --------------------
    alert("Form submitted successfully!");

    // Reset form (Auto-refresh effect)
    document.getElementById("contactForm").reset();

    // Clear name error also
    nameError.textContent = "";
});
