function login(){


const email = document.querySelector('input[type="email"]').value;
const password = document.querySelector('input[type="password"]').value;
const role = document.querySelector("select").value;

if(role==="Faculty"){

    if(email==="faculty@edu.in" && password==="faculty"){

        window.location.href="faculty.html";

    }else{

        alert("Invalid Faculty Credentials");

    }

}

else{
   fetch("http://localhost:8080/students/login?email=" + encodeURIComponent(email))
.then(res =>res.json()) 
.then(student => {



    if(student == null){
        alert("Invalid Student Credentials");
        return;
    }

    if(password.toLowerCase() !== student.name.toLowerCase()){
        alert("Invalid Student Credentials");
        return;
    }

    localStorage.setItem("studentId", student.id);
    localStorage.setItem("studentName", student.name);

    window.location.href = "student.html";

})
.catch(error => {
    alert("Error");
    console.error(error);
});

}
}