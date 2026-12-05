const heading = document.getElementById("heading");

heading.innerText = "Welcome to DOM."

console.log(heading.innerText);

const message = document.getElementsByClassName("message");

message[1].innerText = "Second Message with extra text"


const paras = document.getElementsByTagName("p");

for (let i = 0; i < paras.length; i++){
    paras[0].style.color = "white";
    paras[0].style.fontSize = "30px";
    paras[0].style.backgroundColor = "black";
    
}
console.log(paras.length);

for (let i = 0; i < paras.length; i++){
    paras[1].style.color = "white";
    paras[1].style.fontSize = "30px";
    paras[1].style.backgroundColor = "black";

}
console.log(paras.length);

for (let i = 0; i < paras.length; i++){
    paras[2].style.color = "white";
    paras[2].style.fontSize = "30px";
    paras[2].style.backgroundColor = "black";

}
console.log(paras.length);
