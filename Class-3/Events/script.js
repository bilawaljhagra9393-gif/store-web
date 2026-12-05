/* DOM Events */
let clickbtn = document.querySelector("#clickbtn")
let message = document.querySelector("#message")
 clickbtn.addEventListener ("click", function(){
    message.textContent = "Button Clicked";
 });

 let DarkMD = document.getElementById("#DarkMD")
 let LightMDMD = document.getElementById("#LightMD")

 DarkMD.addEventListener("DarkMD", function(){
    document.body.style.backgroundColor = "Black";
 });

const handleLightMD = function (){
    document.body.style.backgroundColor = "white"
};

LightMD.addEventListener("click",);

