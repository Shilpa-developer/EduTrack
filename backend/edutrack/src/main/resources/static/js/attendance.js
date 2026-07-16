let attendanceEditingId=null;

const API="http://localhost:8080/attendance";

loadAttendance();

function loadAttendance(){

fetch(API)
.then(res=>res.json())
.then(data=>{

const table=document.getElementById("attendanceTable");

table.innerHTML="";

if (data.length === 0) {
    table.innerHTML = `<tr><td colspan="3" class="empty-state"><i class="fa-solid fa-clipboard-user"></i> No attendance records found</td></tr>`;
    return;
}

data.forEach(att=>{

table.innerHTML+=`
<tr>

<td>${att.studentId}</td>

<td>${att.attendancePercentage}%</td>

<td>

<button onclick="editAttendance(${att.id})">Edit</button>

<button onclick="deleteAttendance(${att.id})">Delete</button>

</td>

</tr>
`;

});

});

}

function saveAttendance(){

const attendance={

studentId:document.getElementById("studentId").value,

attendancePercentage:document.getElementById("attendancePercentage").value

};

const url=attendanceEditingId==null?API:API+"/"+attendanceEditingId;

const method=attendanceEditingId==null?"POST":"PUT";

fetch(url,{

method:method,

headers:{
"Content-Type":"application/json"
},

body:JSON.stringify(attendance)

})
.then(()=>{

attendanceEditingId=null;

document.getElementById("studentId").value="";
document.getElementById("attendancePercentage").value="";

loadAttendance();

});

}

function editAttendance(id){

fetch(API)
.then(res=>res.json())
.then(data=>{

const a=data.find(x=>x.id===id);

attendanceEditingId=id;

document.getElementById("studentId").value=a.studentId;
document.getElementById("totalClasses").value="";
document.getElementById("classesAttended").value="";
document.getElementById("attendancePercentage").value=a.attendancePercentage;

});

}

function deleteAttendance(id){

fetch(API+"/"+id,{
method:"DELETE"
})
.then(()=>loadAttendance());

}
function calculateAttendance(){

const total=parseInt(document.getElementById("totalClasses").value);

const attended=parseInt(document.getElementById("classesAttended").value);

if(!total || total<=0){

document.getElementById("attendancePercentage").value="";

return;

}

const percentage=Math.round((attended/total)*100);

document.getElementById("attendancePercentage").value=percentage;
document.getElementById("attendanceDisplay").innerText=percentage+"%";

}
