let students = [];

function addStudent(){

let name = document.getElementById("name").value;
let m1 = Number(document.getElementById("m1").value);
let m2 = Number(document.getElementById("m2").value);
let m3 = Number(document.getElementById("m3").value);

let marks = [m1, m2, m3];

let student = {
name: name,
marks: marks
};

students.push(student);

displayStudents();

clearInputs();
}

function calculateAverage(marks){

let sum = 0;

for(let i=0;i<marks.length;i++){
sum += marks[i];
}

return (sum/marks.length).toFixed(2);
}

function displayStudents(){

let table = document.getElementById("studentTable");

table.innerHTML = "";

students.forEach((student,index) => {

let row = `
<tr>
<td>${student.name}</td>
<td>${student.marks.join(", ")}</td>
<td>${calculateAverage(student.marks)}</td>
<td><button onclick="deleteStudent(${index})">Delete</button></td>
</tr>
`;

table.innerHTML += row;

});
}

function deleteStudent(index){

students.splice(index,1);

displayStudents();

}

function clearInputs(){

document.getElementById("name").value="";
document.getElementById("m1").value="";
document.getElementById("m2").value="";
document.getElementById("m3").value="";

}