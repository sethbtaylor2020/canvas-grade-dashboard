console.log("Canvas Grades Extension Loaded");

async function getGrades() {
  const response = await fetch("/api/v1/users/self/enrollments?type[]=StudentEnrollment&include[]=grades");
  const enrollments = await response.json();

  console.log("Enrollments:", enrollments);

  let grades = {};

  enrollments.forEach(enrollment => {
    const courseId = enrollment.course_id;
    const score = enrollment.grades?.current_score;
    const letter = enrollment.grades?.current_grade;

    console.log(courseId, score, letter);

    if (score !== null && score !== undefined) {
      grades[courseId] = `${score}%`;
    } else if (letter) {
      grades[courseId] = letter;
    }
  });

  console.log("Grades object:", grades);
  return grades;
}

function addGradesToDashboard(grades) {
  const cards = document.querySelectorAll(".ic-DashboardCard");

  console.log("Cards found:", cards.length);

  cards.forEach(card => {
    if (card.querySelector(".canvas-grade-box")) return;

    const link = card.querySelector("a[href*='/courses/']");
    if (!link) return;

    const match = link.href.match(/courses\/(\d+)/);
    if (!match) return;

    const courseId = match[1];
    const grade = grades[courseId];

    console.log("Card course:", courseId, "Grade:", grade);

    const gradeBox = document.createElement("div");
    gradeBox.className = "canvas-grade-box";
    gradeBox.textContent = grade !== undefined ? `Grade: ${grade}` : "Grade: not available";

    const content = card.querySelector(".ic-DashboardCard__box");
if (content) {
  content.appendChild(gradeBox);
} else {
  card.appendChild(gradeBox);
}
  });
}

async function run() {
  const grades = await getGrades();

  setTimeout(() => {
    addGradesToDashboard(grades);
  }, 2000);
}

run();
