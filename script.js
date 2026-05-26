let students = JSON.parse(localStorage.getItem("students")) || [];
let editIndex = null;

document.getElementById("studentForm")
.addEventListener("submit", function(e){

  e.preventDefault();

  let studentId = document.getElementById("studentId").value;
  let fullName = document.getElementById("fullName").value;
  let age = document.getElementById("age").value;
  let email = document.getElementById("email").value;
  let course = document.getElementById("course").value;
  let contact = document.getElementById("contact").value;
  let address = document.getElementById("address").value;

  let student = {
    studentId,
    fullName,
    age,
    email,
    course,
    contact,
    address
  };


  let duplicate = students.find((s, index) => {
    return s.studentId === studentId && index !== editIndex;
  });

  if(duplicate){
    alert("Student ID already exists");
    return;
  }

  
  if(editIndex !== null){

    students[editIndex] = student;
    editIndex = null;

  }else{

    students.push(student);

  }

  localStorage.setItem(
    "students",
    JSON.stringify(students)
  );

  displayStudents(students);

  document.getElementById("studentForm").reset();

});

function displayStudents(data){

  let table = document.getElementById("studentTable");

  table.innerHTML = "";

  data.forEach((student, index)=>{

    table.innerHTML += `
      <tr>
        <td>${student.studentId}</td>
        <td>${student.fullName}</td>
        <td>${student.age}</td>
        <td>${student.email}</td>
        <td>${student.course}</td>
        <td>${student.contact}</td>
        <td>${student.address}</td>

        <td>
          <button 
            class="edit-btn"
            onclick="editStudent(${index})"
          >
            Edit
          </button>

          <button 
            class="delete-btn"
            onclick="deleteStudent(${index})"
          >
            Delete
          </button>
        </td>

      </tr>
    `;

  });

}


function editStudent(index){

  let student = students[index];

  document.getElementById("studentId").value =
  student.studentId;

  document.getElementById("fullName").value =
  student.fullName;

  document.getElementById("age").value =
  student.age;

  document.getElementById("email").value =
  student.email;

  document.getElementById("course").value =
  student.course;

  document.getElementById("contact").value =
  student.contact;

  document.getElementById("address").value =
  student.address;

  editIndex = index;

}



function deleteStudent(index){

  let confirmDelete = confirm(
    "Are you sure to delete this student?"
  );

  if(confirmDelete){

    students.splice(index, 1);

    localStorage.setItem(
      "students",
      JSON.stringify(students)
    );

    displayStudents(students);

  }

}



document.getElementById("search")
.addEventListener("keyup", function(){

  let value = this.value.toLowerCase();

  let filtered = students.filter(student => {

    return (
      student.studentId.toLowerCase().includes(value)
      ||
      student.fullName.toLowerCase().includes(value)
      ||
      student.course.toLowerCase().includes(value)
    );

  });

  displayStudents(filtered);

});



function clearAll(){

  let confirmClear = confirm(
    "Delete all student records?"
  );

  if(confirmClear){

    localStorage.removeItem("students");

    students = [];

    displayStudents(students);

  }

}


displayStudents(students);