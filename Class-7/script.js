localStorage.setItem("theme", "light")
localStorage.setItem("username" , "Bilawal")

const updatebtn = document.getElementById("updatebtn");
const clearallbtn = document.getElementById("clearallbtn")
const clearbtn = document.getElementById("clearbtn");
clearbtn.addEventListener("click" , function(){
    localStorage.removeItem("theme")
});
updatebtn.addEventListener("click" , function(){
    localStorage.setItem("theme" , "dark");
})
clearallbtn.addEventListener("click", function(){
    localStorage.clear();
})
localStorage.setItem(
    "userDetails",
    JSON.stringify({
        username: "Bilawal",
        age: 18, 
        admin: false,
        city: "Peshawar"
    })
)

inner.addEventListener("click" , () => {
    console.log("inner bubbling");
    
}
) 