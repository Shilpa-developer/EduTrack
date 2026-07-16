const id = localStorage.getItem("studentId");

fetch("http://localhost:8080/students/" + id)
.then(res => res.json())
.then(student => {

document.getElementById("studentName").innerText = student.name;
document.getElementById("avatar").innerText =
student.name.charAt(0).toUpperCase();
document.getElementById("registerNumber").innerText = student.registerNumber;
document.getElementById("department").innerText = student.department;
document.getElementById("year").innerText = student.year;
document.getElementById("email").innerText = student.email;
document.getElementById("phone").innerText = student.phone;

});