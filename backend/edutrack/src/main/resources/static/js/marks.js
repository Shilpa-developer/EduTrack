let editingId = null;
const API="http://localhost:8080/marks";

loadMarks();

function loadMarks(){

fetch(API)
.then(res=>res.json())
.then(data=>{

const table=document.getElementById("markTable");

table.innerHTML="";

if (data.length === 0) {
    table.innerHTML = `<tr><td colspan="6" class="empty-state"><i class="fa-solid fa-star"></i> No marks recorded</td></tr>`;
    return;
}

data.forEach(mark=>{

table.innerHTML+=`
<tr>
<td>${mark.studentId}</td>
<td>${mark.subject}</td>
<td>${mark.internal1}</td>
<td>${mark.internal2}</td>
<td>${mark.semester}</td>
<td>

<button onclick="editMark(${mark.id})">Edit</button>

<button onclick="deleteMark(${mark.id})">Delete</button>

</td>
</tr>
`;

});

});

}

function saveMark(){

const mark={

studentId:parseInt(document.getElementById("studentId").value),
subject:document.getElementById("subject").value,
internal1:parseInt(document.getElementById("internal1").value),
internal2:parseInt(document.getElementById("internal2").value),
semester:parseInt(document.getElementById("semester").value)

};

const url = editingId==null ? API : API+"/"+editingId;

const method = editingId==null ? "POST" : "PUT";

fetch(url,{

method:method,

headers:{
"Content-Type":"application/json"
},

body:JSON.stringify(mark)

})
.then(()=>{

editingId=null;

document.getElementById("studentId").value="";
document.getElementById("subject").value="";
document.getElementById("internal1").value="";
document.getElementById("internal2").value="";
document.getElementById("semester").value="";

loadMarks();

});

}
function editMark(id){

fetch(API)
.then(res=>res.json())
.then(data=>{

const mark=data.find(x=>x.id===id);

editingId=id;

document.getElementById("studentId").value=mark.studentId;
document.getElementById("subject").value=mark.subject;
document.getElementById("internal1").value=mark.internal1;
document.getElementById("internal2").value=mark.internal2;
document.getElementById("semester").value=mark.semester;

});

}

function deleteMark(id){

fetch(API+"/"+id,{
method:"DELETE"
}).then(()=>{
loadMarks();
});

}