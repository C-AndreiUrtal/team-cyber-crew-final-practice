
document.getElementById("submit").addEventListener("click", () =>{
 let grade = document.getElementById("gradeInput").value;
 let grade2 = document.getElementById("gradeInput2").value;
 let grade3 = document.getElementById("gradeInput3").value;
 let grade4 = document.getElementById("gradeInput4").value;
 let grade5 = document.getElementById("gradeInput5").value;
 let total = 100;
  

(grade >= 3/4 * total ? document.getElementById("result").innerHTML = "Student has passed." : document.getElementById("result").innerHTML = "Student has failed.");
(grade2 >= 3/4 * total ? document.getElementById("result2").innerHTML = "Student has passed." : document.getElementById("result2").innerHTML = "Student has failed.");
(grade3 >= 3/4 * total ? document.getElementById("result3").innerHTML = "Student has passed." : document.getElementById("result3").innerHTML = "Student has failed.");
(grade4 >= 3/4 * total ? document.getElementById("result4").innerHTML = "Student has passed." : document.getElementById("result4").innerHTML = "Student has failed.");
(grade5 >= 3/4 * total ? document.getElementById("result5").innerHTML = "Student has passed." : document.getElementById("result5").innerHTML = "Student has failed.");


})