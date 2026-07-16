const id = localStorage.getItem("studentId");

fetch("http://localhost:8080/marks/student/" + id)
.then(res => res.json())
.then(data => {

const table = document.getElementById("studentMarksTable");

table.innerHTML = "";

if (data.length === 0) {
    table.innerHTML = `<tr><td colspan="4" class="empty-state"><i class="fa-solid fa-star"></i> No marks recorded yet</td></tr>`;
    return;
}

data.forEach(mark => {

table.innerHTML += `

<tr>

<td>${mark.subject}</td>
<td>${mark.internal1}</td>
<td>${mark.internal2}</td>
<td>${mark.semester}</td>

</tr>

`;

});

});