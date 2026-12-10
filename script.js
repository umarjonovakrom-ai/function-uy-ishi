
//birinchi html dagi input funksialarni chaqirib olgan man bu siz biza script,js ga ulab olgan man .

let box = document.getElementById("login");
let title = document.querySelector("h1");
let marsId = document.getElementById("marsId");
let password = document.getElementById("password");
let button = document.getElementById("button")


// men bu yerda bodyni orqa qismiga style berganman..
document.body.style.backgroundColor = "grey";
document.body.style.display = "flex";
document.body.style.justifyContent = "center";
document.body.style.alignItems = "center";
document.body.style.minHeight = "100vh";
document.body.style.fontFamily = "Arial";
// men bu yerdaa login ga style berganman..
box.style.width = "400px";
box.style.padding = "35px";
box.style.backgroundColor = "white";
box.style.borderRadius = "25px";
// men title qismiga style berdim..
title.style.textAlign = "center";
title.style.color = "#253b50";
//men bu yerda kirish degan button qismiga style berdim
button.style.width = "400px"
button.style.height= "60px"
button.style.borderRadius = "20px"
//
looo.style.width = "50px"
looo.style.height = "50px"
looo.style.borderRadius = "14px"



// input fuction qismi va style bergan man
function inputStyle(input) {
    input.style.width = "100%";
    input.style.padding = "15px";
    input.style.margin = "12px 0";
    input.style.border = "2px solid #ddd";
    input.style.borderRadius = "12px";
    input.style.fontSize = "18px";
    input.style.boxSizing = "border-box";
}

inputStyle(marsId);
inputStyle(password);

// PAROLNI kiritish qismi .....
function showPassword() {
    if (password.type === "password") {
        password.type = "text";
    } else {
        password.type = "password";
    }
}

// kirish qismi va fuction orqaliy man yaratdim,
function login() {
    if (marsId.value === "" || password.value === "") {
        alert("Maydonlarni to'ldiring!");
    } else {
        alert("Ma'lumotlar qabul qilindi!");
    }
}

// eng kerakliy qisim man botta box gaaa style berib chiqqaman 
box.style.backgroundColor = "white";
box.style.width = "400px";
box.style.padding = "35px";
box.style.borderRadius = "25px";
