function loginUser() {

    let email = document.getElementById("email").value;
    let password = document.getElementById("password").value;

    if(email == "" || password == ""){
        alert("Please enter your email and password.");
    }
    else{
        alert("Login Successful!");
        window.location.href = "index.html";
    }

}