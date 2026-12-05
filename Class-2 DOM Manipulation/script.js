let paragraph = document.getElementById

paragraph.textContent = "Welcome to DOM"
paragraph.innerText = "Welocome to React.Js"

paragraph.innerHTML = "React.Js" 
console.log(paragraph.textContent);
console.log(paragraph.innerHTML);
console.log(paragraph.innerText);

// paragraph.


let container = document.querySelector(".container")
console.log(container.innerHTML);
// console.log(container.innerHTML);
console.log(container.textContent);
console.log(paragraph.textContent);
console.log(paragraph.innerHTML);
console.log(paragraph.innerText);

paragraph


let image = document.getElementById("image");
console.log(image.getAttribute("src"));
console.log(image.getAttribute("alt"));

// let imageAttributeValue = image.getAttribute("alt")

// if (imageAttributeValue){
//     image.setAttribute("alt", "image")
// }
// else{
//     alert("Alt attribute value already exist")
// }
// image.removeAttribute("src");




let description = document.getElementById("desc")
console.log(description.classList);
description.classList.add("jkl")
// description.classList.replace("hkl")
// description.classList.toggle("relgk")

let togglebtn = document.getElementById("toggle-btn");
togglebtn.addEventListener("click" , function(){
   description.classList.toggle("highlight")
})