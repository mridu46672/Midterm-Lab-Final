let form = document.getElementById("myForm");

let correctPassword = "1234";
let attempts = 0;

form.addEventListener("submit", function (event) {
    event.preventDefault();

   
    let userfirstname = document.getElementById("firstname").value.trim();
    let userlastname = document.getElementById("lastname").value.trim();
    let useremail = document.getElementById("email").value.trim();
    let userPassword = document.getElementById("password").value.trim();
    let department = document.getElementById("DoctorDepartment").value;
    let message = document.getElementById("message").value.trim();

   
    let nameRegex = /^[A-Za-z]+$/;
    let emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

   
    if (userfirstname === "") {
        alert("First Name is required.");
        return false;
    }

    if (!nameRegex.test(userfirstname)) {
        alert("First Name should contain alphabets only.");
        return false;
    }


    if (userlastname === "") {
        alert("Last Name is required.");
        return false;
    }

    if (!nameRegex.test(userlastname)) {
        alert("Last Name should contain alphabets only.");
        return false;
    }

   
    if (useremail === "") {
        alert("Email is required.");
        return false;
    }

    if (!emailRegex.test(useremail)) {
        alert("Please enter a valid email address.");
        return false;
    }

    
    if (userPassword === "") {
        alert("Password is required.");
        return false;
    }

    if (userPassword !== correctPassword) {
        attempts++;

        if (attempts >= 3) {
            alert("You have exceeded 3 password attempts.");
            document.getElementById("password").disabled = true;
            return false;
        }

        alert("Incorrect password. Attempts left: " + (3 - attempts));
        return false;
    }

    
    let gender = document.querySelector('input[name="gender"]:checked');

    if (!gender) {
        alert("Please select your gender.");
        return false;
    }

    
    let services = document.querySelectorAll(
        'input[name="prefarredservices"]:checked'
    );

    if (services.length === 0) {
        alert("Please select at least one preferred service.");
        return false;
    }

   
    if (department === "") {
        alert("Please select a Doctor Department.");
        return false;
    }

  
    if (message.length < 20) {
        alert("Health Description must be at least 20 characters long.");
        return false;
    }

  
    alert("Form submitted successfully!");
    form.submit();
    return true;
});