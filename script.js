let students = [];

// ======================
// Add Student
// ======================

document
.getElementById("studentForm")
.addEventListener("submit", function (e) {

    e.preventDefault();

    const name =
        document.getElementById("name").value;

    const id =
        Number(
            document.getElementById("studentId").value
        );

    const math =
        Number(
            document.getElementById("math").value
        );

    const science =
        Number(
            document.getElementById("science").value
        );

    const english =
        Number(
            document.getElementById("english").value
        );

    const programming =
        Number(
            document.getElementById("programming").value
        );

    const aptitude =
        Number(
            document.getElementById("aptitude").value
        );

    const average =
        (
            math +
            science +
            english
        ) / 3;

    students.push({
        id,
        name,
        math,
        science,
        english,
        programming,
        aptitude,
        average
    });

    updateTable();
    updateDashboard();

    this.reset();
});

// ======================
// Student Records Table
// ======================

function updateTable() {

    const table =
        document.getElementById(
            "studentTable"
        );

    table.innerHTML = "";

    students.forEach(student => {

        table.innerHTML += `
        <tr>
            <td>${student.id}</td>
            <td>${student.name}</td>
            <td>${student.average.toFixed(2)}</td>
        </tr>
        `;
    });
}

// ======================
// Dashboard
// ======================

function updateDashboard() {

    document.getElementById(
        "totalStudents"
    ).textContent = students.length;

    if (students.length === 0) {

        document.getElementById(
            "classAverage"
        ).textContent = "0";

        document.getElementById(
            "topPerformer"
        ).textContent = "-";

        return;
    }

    const classAverage =
        students.reduce(
            (sum, student) =>
                sum + student.average,
            0
        ) / students.length;

    document.getElementById(
        "classAverage"
    ).textContent =
        classAverage.toFixed(2);

    const topper =
        students.reduce(
            (a, b) =>
                a.average > b.average
                    ? a
                    : b
        );

    document.getElementById(
        "topPerformer"
    ).textContent =
        topper.name;
}

// ======================
// Binary Search
// ======================

function searchStudent() {

    const target =
        Number(
            document.getElementById(
                "searchId"
            ).value
        );

    const sorted =
        [...students].sort(
            (a, b) => a.id - b.id
        );

    let left = 0;
    let right = sorted.length - 1;

    while (left <= right) {

        let mid =
            Math.floor(
                (left + right) / 2
            );

        if (
            sorted[mid].id === target
        ) {

            document.getElementById(
                "searchResult"
            ).innerHTML = `
            ✅ Found Student<br>
            Name: ${sorted[mid].name}<br>
            Average: ${sorted[mid].average.toFixed(2)}
            `;

            return;
        }

        if (
            sorted[mid].id < target
        ) {
            left = mid + 1;
        }
        else {
            right = mid - 1;
        }
    }

    document.getElementById(
        "searchResult"
    ).innerHTML =
        "❌ Student Not Found";
}

// ======================
// Merge Sort
// ======================

function merge(left, right) {

    let result = [];

    while (
        left.length &&
        right.length
    ) {

        if (
            left[0].average >
            right[0].average
        ) {
            result.push(
                left.shift()
            );
        }
        else {
            result.push(
                right.shift()
            );
        }
    }

    return result
        .concat(left)
        .concat(right);
}

function mergeSort(arr) {

    if (arr.length <= 1)
        return arr;

    const mid =
        Math.floor(
            arr.length / 2
        );

    const left =
        mergeSort(
            arr.slice(0, mid)
        );

    const right =
        mergeSort(
            arr.slice(mid)
        );

    return merge(left, right);
}

// ======================
// Ranking
// ======================

function generateRanking() {

    const ranking =
        mergeSort([...students]);

    const list =
        document.getElementById(
            "rankingList"
        );

    list.innerHTML = "";

    ranking.forEach(
        (student, index) => {

            list.innerHTML += `
            <li>
                Rank ${index + 1}
                - ${student.name}
                (${student.average.toFixed(2)})
            </li>
            `;
        }
    );
}

// ======================
// Greedy Algorithm
// ======================

function selectHackathonTeam() {

    const selected =
        [...students]
            .sort((a, b) => {

                const scoreA =
                    (a.programming * 0.6) +
                    (a.aptitude * 0.4);

                const scoreB =
                    (b.programming * 0.6) +
                    (b.aptitude * 0.4);

                return scoreB - scoreA;
            })
            .slice(0, 5);

    const team =
        document.getElementById(
            "hackathonTeam"
        );

    team.innerHTML = "";

    selected.forEach(student => {

        const score =
            (student.programming * 0.6) +
            (student.aptitude * 0.4);

        team.innerHTML += `
        <li>
            <strong>${student.name}</strong>
            <br>
            Selection Score:
            ${score.toFixed(2)}
        </li>
        `;
    });
}