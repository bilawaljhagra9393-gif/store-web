const username = document.getElementById("Username");
const showbtn = document.getElementById("showbtn");
const result = document.getElementById ("result");

showbtn.addEventListener("click", function(){
    event.preventDefault();

    let name = username.value.trim();
    if (name === "") {
        alert("Please fill username field");

        return;
        
    }
    if (name.length < 4 || name.length < 12)  {
        alert("username length should b/w 4 to 12 char");
        return; 
        
    }
    result.textContent = username.value;    
});
let Gender = "Gender.value";
showbtn.addEventListener("click" , function(){
    event.preventDefault();
    const Gender = document.querySelector("input"[name = "Gender:checked"]);
})
result.textContent = Gender.value;
console.log(Gender.result);


