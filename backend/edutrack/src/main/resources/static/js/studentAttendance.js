const id = localStorage.getItem("studentId");

fetch("http://localhost:8080/attendance/student/" + id)
.then(res => res.json())
.then(data => {

const table = document.getElementById("attendanceTable");

table.innerHTML = "";

data.forEach(attendance => {

table.innerHTML += `

<tr>

<td>${attendance.attendancePercentage}%</td>

</tr>

`;

});

});