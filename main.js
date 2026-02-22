let inp1 = document.getElementById("inp1");
let inp2 = document.getElementById("inp2")
let btn1 = document.getElementById("btn1")
let pp = document.getElementById("pp")

localStorage.setItem("email", "munisaxonaxmadxonova@gmail.com");
localStorage.setItem("password", "123456");


btn1.addEventListener("click", function () {
    let email = inp1.value.trim()
    let password = inp2.value.trim()
    // console.log(email);
    // console.log(password);

    if (email === localStorage.getItem("email") && password === localStorage.getItem("password")) {
        alert("Kirish muvaffaqiyatli")
    }
    else {
        alert("Kirish muvaffaqiyatsiz")
    }
})

pp.addEventListener("click", () => {
    if (inp2.type == "text") {
        inp2.type = "password"
    }
    else {
        inp2.type = "text"
    }
})

