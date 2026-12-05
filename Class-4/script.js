// const heading1 = document.createElement("h1")
// heading1.textContent = "Hello World";
// heading1.setAttribute ("class" , "head");
// // document.body.appendChild(heading1);
// document.body.prepend(heading1);

// heading1.addEventListener.
// console.log(heading1);


const students = ["Bilawal", "Aman", "Ahmad", "Furqan", "Aqib"];

const studentsList = document.getElementById("students");

for(const student of students){
    const createStudent = document.createElement("li");
    createStudent.textContent = `Welcome : ${student}`;
    studentsList.appendChild[createStudent];
}
// console.log(students);


const item1 = document.getElementById("item1")
