let light = document.getElementById("light");
let dark = document.getElementById("dark");
let body = document.getElementById("body");
let head = document.getElementById("head");
let list = document.getElementById("list");
let subhead = document.getElementById("subhead");
let para = document.getElementById("para");
let college = document.getElementById("college");
let contact = document.getElementById("contact");
let copy = document.getElementById("copy");

dark.addEventListener("click", function(){
    light.style.display = "block";
    dark.style.display = "none";
    body.style.backgroundColor = "black";   
    head.style.color = "white";
    list.style.backgroundColor = "blue";
    list.style.color = "white";
    list.style.border = "1px solid white";
    subhead.style.color = "beige";
    para.style.color = "beige";
    college.style.color = "pink";
    contact.style.color = "beige";
    copy.style.color = "pink";
});

light.addEventListener("click", function(){
    light.style.display = "none";
    dark.style.display = "block";
    body.style.backgroundColor = "beige";   
    head.style.color = "black";
    list.style.backgroundColor = "rgb(236, 12, 136)";
    list.style.color = "black";
    list.style.border = "1px solid black";
    subhead.style.color = "black";
    para.style.color = "black";
    college.style.color = "black";
    contact.style.color = "black";
    copy.style.color = "black";
});



















































    // let icon = document.getElementById("themeIcon");

    // icon.addEventListener("click", function() {

    //     document.body.classList.toggle("dark");

    //     if (document.body.classList.contains("dark")) {
    //         icon.src = "moon.png";
    //     }
    //     else {
    //         icon.src = "sun.png";
    //     }

    // });