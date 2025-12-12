// array of objects : Array that stores multiple objects.
let arr = [
    {
        team: "CSK",
        primary: "yellow",
        secondary: "blue",
    },
    {
        team: "RCB",
        primary: "red",
        secondary: "black",
    },
    {
        team: "MI",
        primary: "blue",
        secondary: "gold",
    },
    {
        team: "KKR",
        primary: "purple",
        secondary: "gold",
    },
    {
        team: "SRH",
        primary: "orange",
        secondary: "black",
    },
    {
        team: "PBKS",
        primary: "crimson",
        secondary: "white",
    },
]

let btn = document.querySelector("button");
let h1 = document.querySelector("h1");
let main = document.querySelector("main");

btn.addEventListener("click", function(){
    let index  = Math.floor(Math.random()*arr.length);
    h1.innerHTML = arr[index].team;
    h1.style.backgroundColor = arr[index].primary;
    h1.style.color = arr[index].secondary;
})