const form = document.getElementById("myForm");

const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const passwordInput = document.getElementById("password");

const nameError = document.getElementById("nameError");
const emailError = document.getElementById("emailError");
const passwordError = document.getElementById("passwordError");

function validateName(){

let name = nameInput.value.trim();

if(name === ""){
nameError.innerText = "Name is required";
nameInput.classList.add("invalid");
nameInput.classList.remove("valid");
return false;
}

nameError.innerText="";
nameInput.classList.add("valid");
nameInput.classList.remove("invalid");
return true;

}

function validateEmail(){

let email = emailInput.value.trim();

let pattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

if(!pattern.test(email)){
emailError.innerText="Enter valid email";
emailInput.classList.add("invalid");
emailInput.classList.remove("valid");
return false;
}

emailError.innerText="";
emailInput.classList.add("valid");
emailInput.classList.remove("invalid");
return true;

}

function validatePassword(){

let password = passwordInput.value;

if(password.length < 6){
passwordError.innerText="Password must be at least 6 characters";
passwordInput.classList.add("invalid");
passwordInput.classList.remove("valid");
return false;
}

passwordError.innerText="";
passwordInput.classList.add("valid");
passwordInput.classList.remove("invalid");
return true;

}

nameInput.addEventListener("input",validateName);
emailInput.addEventListener("input",validateEmail);
passwordInput.addEventListener("input",validatePassword);

form.addEventListener("submit",function(e){

e.preventDefault();

let validName = validateName();
let validEmail = validateEmail();
let validPassword = validatePassword();

if(validName && validEmail && validPassword){

document.getElementById("successMessage").innerText="Form submitted successfully!";
form.reset();

nameInput.classList.remove("valid");
emailInput.classList.remove("valid");
passwordInput.classList.remove("valid");

}

});