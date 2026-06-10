document.getElementById("welcomeBtn").onclick = function() {
    document.getElementById("welcomeMessage").innerHTML =
    "Welcome to my portfolio!";
};

document.getElementById("themeBtn").onclick = function() {
    document.body.classList.toggle("dark-mode");
};

document.getElementById("aboutBtn").onclick = function() {

    let about = document.getElementById("aboutSection");

    if (about.style.display === "none") {
        about.style.display = "block";
    } else {
        about.style.display = "none";
    }

};
document.getElementById("greetBtn").onclick = function() {

    let name = document.getElementById("nameInput").value;

    document.getElementById("greeting").innerHTML =
    "Hello " + name + ", Welcome to my Portfolio!";

};
let skills = document.querySelectorAll(".skill");

skills.forEach(function(skill){

    skill.onclick = function(){

        skills.forEach(function(item){
            item.classList.remove("active-skill");
        });

        skill.classList.add("active-skill");

    };

});
document.getElementById("bgBtn").onclick = function() {

    let colors = [
        "lightblue",
        "lightgreen",
        "lightyellow",
        "lightpink",
        "lavender"
    ];

    let randomIndex = Math.floor(Math.random() * colors.length);

    document.body.style.backgroundColor = colors[randomIndex];

};
document.getElementById("messageBox").oninput = function() {

    let text = document.getElementById("messageBox").value;

    document.getElementById("charCount").innerHTML =
    "Characters Typed: " + text.length;

};
document.getElementById("submitBtn").onclick = function() {

    let name = document.getElementById("contactName").value;

    if (name === "") {

        document.getElementById("formMessage").innerHTML =
        "Please enter your name.";

    } else {

        document.getElementById("formMessage").innerHTML =
        "Form submitted successfully!";

    }

};
document.getElementById("imageBtn").onclick = function() {

    document.getElementById("profileImage")
    .classList.toggle("image-effect");

};
document.getElementById("statsBtn").onclick = function() {

    let stats = document.getElementById("statsSection");

    if(stats.style.display === "none"){

        stats.style.display = "block";

    } else {

        stats.style.display = "none";

    }

};