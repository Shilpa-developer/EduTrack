let editingExamId = null;

const API = "http://localhost:8080/exams";

loadExams();

function loadExams(){

    fetch(API)
    .then(res=>res.json())
    .then(data=>{

        const table=document.getElementById("examTable");

        table.innerHTML="";
        
        if (data.length === 0) {
            table.innerHTML = `<tr><td colspan="5" class="empty-state"><i class="fa-solid fa-file-pen"></i> No upcoming exams scheduled</td></tr>`;
            return;
        }

        data.forEach(exam=>{

            table.innerHTML+=`
            <tr>

                <td>${exam.subject}</td>
                <td>${exam.examDate}</td>
                <td>${exam.examTime}</td>
                <td>${exam.room}</td>

                <td>

                    <button onclick="editExam(${exam.id})">Edit</button>

                    <button onclick="deleteExam(${exam.id})">Delete</button>

                </td>

            </tr>
            `;

        });

    });

}

function saveExam(){

    const exam={

        subject:document.getElementById("subject").value,
        examDate:document.getElementById("examDate").value,
        examTime:document.getElementById("examTime").value,
        room:document.getElementById("room").value

    };

    const url = editingExamId == null ? API : API + "/" + editingExamId;

    const method = editingExamId == null ? "POST" : "PUT";

    fetch(url,{

        method:method,

        headers:{
            "Content-Type":"application/json"
        },

        body:JSON.stringify(exam)

    })
    .then(()=>{

        editingExamId=null;

        document.getElementById("subject").value="";
        document.getElementById("examDate").value="";
        document.getElementById("examTime").value="";
        document.getElementById("room").value="";

        loadExams();

    });

}

function editExam(id){

    fetch(API)
    .then(res=>res.json())
    .then(data=>{

        const exam=data.find(e=>e.id===id);

        editingExamId=id;

        document.getElementById("subject").value=exam.subject;
        document.getElementById("examDate").value=exam.examDate;
        document.getElementById("examTime").value=exam.examTime;
        document.getElementById("room").value=exam.room;

    });

}

function deleteExam(id){

    fetch(API+"/"+id,{

        method:"DELETE"

    })
    .then(()=>loadExams());

}