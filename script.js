function submitForm() {

    let name = document.getElementById("name").value;
    let course = document.getElementById("course").value;

    if (name === "" || course === "") {
        alert("Please fill all fields");
        return;
    }

    document.getElementById("result").innerHTML = `
        <div class="student-card">
            <div class="card-header">
                <h2>Student Profile</h2>
            </div>

            <div class="card-body">
                <p><strong>Name:</strong> ${name}</p>
                <p><strong>Course:</strong> ${course}</p>
            </div>
        </div>
    `;
}