/* ===============================
   SECTION NAVIGATION
================================ */
function showSection(id) {
    document.querySelectorAll(".section").forEach(sec => {
        sec.classList.remove("active");
    });
    document.getElementById(id).classList.add("active");
}

/* ===============================
   NAME POOL
================================ */
const names = [
 "Amina Hassan","Naima Hamad","Abdulrahman Ali","Fatma Suleiman","Mohamed Salim","Zainab Omar",
 "Hassan Juma","Mariam Abdalla","Yusuf Ahmed","Halima Bakari","Said Rashid",
 "Asha Mohammed","Bilal Hassan","Khadija Suleiman","Ibrahim Noor","Rahma Ali",
 "Salman Jaffar","Nafisa Omar","Hamza Said","Safiya Bakari","Mustafa Ali",
 "Sumaiya Hassan","Abdullah Mohamed","Hawa Salim","Yahya Omar","Asma Rashid",
 "Kassim Ali","Najma Suleiman","Ridwan Hassan","Latifa Ahmed","Ismail Noor",
 "Fauzia Bakari","Anas Juma","Zahra Ali","Mahmoud Salim","Ruqayya Hassan"
];

/* ===============================
   CLASSES, STREAMS & TEACHERS
================================ */
const classes = [
    { name: "Class 1", streams: [
        { name:"A", teacher:"Mr. Ali Juma", color:"#FFB6C1"},
        { name:"B", teacher:"Mrs. Amina Omar", color:"#FF69B4"}
    ]},
    { name: "Class 2", streams: [
        { name:"A", teacher:"Mr. Hassan Salim", color:"#87CEFA"},
        { name:"B", teacher:"Mrs. Fatma Suleiman", color:"#4682B4"}
    ]},
    { name: "Class 3", streams: [
        { name:"A", teacher:"Mr. Yusuf Ahmed", color:"#98FB98"},
        { name:"B", teacher:"Mrs. Khadija Ali", color:"#32CD32"}
    ]},
    { name: "Class 4", streams: [
        { name:"A", teacher:"Mr. Ibrahim Noor", color:"#FFD700"},
        { name:"B", teacher:"Mrs. Mariam Abdalla", color:"#FFA500"}
    ]},
    { name: "Class 5", streams: [
        { name:"A", teacher:"Mr. Mohamed Salim", color:"#FFA07A"},
        { name:"B", teacher:"Mrs. Nafisa Omar", color:"#FF6347"}
    ]},
    { name: "Class 6", streams: [
        { name:"A", teacher:"Mr. Abdul Ali", color:"#9370DB"},
        { name:"B", teacher:"Mrs. Khadija Noor", color:"#8A2BE2"}
    ]},
    { name: "Class 7", streams: [
        { name:"A", teacher:"Mr. Hamza Juma", color:"#00CED1"},
        { name:"B", teacher:"Mrs. Asha Salim", color:"#20B2AA"}
    ]},
    { name: "Class 8", streams: [
        { name:"A", teacher:"Mr. Bilal Ahmed", color:"#FF1493"},
        { name:"B", teacher:"Mrs. Rahma Ali", color:"#FF69B4"}
    ]},
    { name: "Class 9", streams: [
        { name:"A", teacher:"Mr. Mahmoud Salim", color:"#8FBC8F"},
        { name:"B", teacher:"Mrs. Ruqayya Hassan", color:"#3CB371"}
    ]}
];

/* ===============================
   SUBJECTS
================================ */
const subjects = ["Mathematics","English","Science","Social Studies","ICT","Kiswahili","CRE","Art"];

/* ===============================
   PERFORMANCE LEVEL FUNCTION
================================ */
function getPerformanceLevel(percentage) {
    if (percentage < 30) return "Below Expectations";
    else if (percentage < 50) return "Approaching Expectations";
    else if (percentage < 70) return "Meeting Expectations";
    else return "Exceeding Expectations";
}

/* ===============================
   GENERATE STUDENTS
================================ */
const students = [];
let admNo = 1001;

classes.forEach(cls => {
    cls.streams.forEach(stream => {
        for (let i = 0; i < 10; i++) { // 10 students per stream → 20 per class
            const name = names[(i + admNo) % names.length];

            // Random marks
            let performance = {};
            let total = 0;
            subjects.forEach(sub => {
                const mark = 60 + Math.floor(Math.random() * 40);
                performance[sub] = mark;
                total += mark;
            });

            const percentage = total / subjects.length;
            const level = getPerformanceLevel(percentage);

            students.push({
                adm: admNo.toString(),
                name: name,
                class: cls.name,
                stream: stream.name,
                teacher: stream.teacher,
                age: 6 + parseInt(cls.name.split(" ")[1]),
                performance: performance,
                total: total,
                percentage: percentage.toFixed(2),
                level: level,
                color: stream.color
            });
            admNo++;
        }
    });
});

/* ===============================
   DISPLAY STUDENTS PAGE (basic info only)
================================ */
const studentsList = document.getElementById("studentsList");
if (studentsList) {
    classes.forEach(cls => {
        const classHeader = document.createElement("h2");
        classHeader.textContent = cls.name;
        classHeader.style.borderBottom = `3px solid #333`;
        studentsList.appendChild(classHeader);

        cls.streams.forEach(stream => {
            const streamHeader = document.createElement("h3");
            streamHeader.textContent = `Stream ${stream.name} - Teacher: ${stream.teacher}`;
            streamHeader.style.color = stream.color;
            studentsList.appendChild(streamHeader);

            const grid = document.createElement("div");
            grid.className = "grid";

            students.filter(s => s.class === cls.name && s.stream === stream.name)
                .forEach(student => {
                    const card = document.createElement("div");
                    card.className = "card";
                    card.style.borderTop = `5px solid ${stream.color}`;
                    card.innerHTML = `
                        <h3>${student.name}</h3>
                        <p>Adm No: ${student.adm}</p>
                        <p>${student.class} ${student.stream}</p>
                    `;
                    card.onclick = () => openStudent(student.adm);
                    grid.appendChild(card);
                });

            studentsList.appendChild(grid);
        });
    });
}

/* ===============================
   STUDENT DETAILS PAGE
================================ */
function openStudent(adm) {
    const student = students.find(s => s.adm === adm);
    if (!student) return;

    showSection("studentDetails");

    let performanceHTML = `<h3>Academic Performance</h3>`;
    subjects.forEach(sub => {
        performanceHTML += `<p>${sub}: ${student.performance[sub]}%</p>`;
    });

    document.getElementById("detailsContent").innerHTML = `
        <div class="card" style="border-top: 5px solid ${student.color};">
            <h2>${student.name}</h2>
            <p><strong>Admission No:</strong> ${student.adm}</p>
            <p><strong>Class:</strong> ${student.class}</p>
            <p><strong>Stream:</strong> ${student.stream}</p>
            <p><strong>Teacher:</strong> ${student.teacher}</p>
            <p><strong>Age:</strong> ${student.age}</p>
            ${performanceHTML}
        </div>
    `;
}

/* ===============================
   RESULTS PAGE (full details with performance)
================================ */
const resultsList = document.getElementById("resultsList");
if (resultsList) {
    students.forEach(student => {
        const card = document.createElement("div");
        card.className = "card";
        card.style.borderTop = `5px solid ${student.color}`;

        let performanceHTML = "";
        subjects.forEach(sub => {
            performanceHTML += `<p>${sub}: ${student.performance[sub]}%</p>`;
        });
        performanceHTML += `<p><strong>Total Marks:</strong> ${student.total}</p>`;
        performanceHTML += `<p><strong>Percentage:</strong> ${student.percentage}%</p>`;
        performanceHTML += `<p><strong>Performance Level:</strong> ${student.level}</p>`;

        card.innerHTML = `
            <h3>${student.name}</h3>
            <p>${student.class} ${student.stream} - Teacher: ${student.teacher}</p>
            ${performanceHTML}
        `;
        resultsList.appendChild(card);
    });
}
