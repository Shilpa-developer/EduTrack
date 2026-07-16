fetch("http://localhost:8080/exams")
.then(response=>response.json())
.then(data=>{

const table=document.getElementById("studentExamTable");

table.innerHTML="";

if (data.length === 0) {
    table.innerHTML = `<tr><td colspan="4" class="empty-state"><i class="fa-solid fa-file-pen"></i> No exams available</td></tr>`;
    return;
}

data.forEach(exam=>{

table.innerHTML+=`

<tr>

<td>${exam.subject}</td>

<td>${exam.examDate}</td>

<td>${exam.examTime}</td>

<td>${exam.room}</td>

</tr>

`;

});

});