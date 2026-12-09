
document.getElementById("myButton").addEventListener("click", () =>{
 let grade = document.getElementById("gradeInput").value;
 let total = 100;
 
 if (grade >= 3/4 * total) {
     document.getElementById("result").innerHTML = "Student has passed.";
 } else {
     document.getElementById("result").innerHTML = "Student has failed.";
 }
})