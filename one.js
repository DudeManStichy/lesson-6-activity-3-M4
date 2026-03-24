function doing(a) {
    a.preventDefault();
    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;
    const age = document.getElementById("age").value;
    const mes = document.getElementById("message");
    let message = "";
    if (email === ""){
        message = "Please enter your email";
        mes.style.color = "red";
    }
    else if (password === ""){
        message = "Please enter your password";
        mes.style.color = "red";
    }
    else if (age === ""){
        message = "Please enter your age";
        mes.style.color = "red";
    }
    else {
        message = "Login successful";
        mes.style.color = "green";
    }
    mes.innerHTML = message;
}
document.getElementById("two").onsubmit = doing;
document.getElementById("email").oninput = () => doing({preventDefault: ()=>{}});
document.getElementById("password").oninput = () => doing({preventDefault: ()=>{}});
document.getElementById("age").oninput = () => doing({preventDefault: ()=>{}});