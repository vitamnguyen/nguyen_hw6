//Declare studentList Array
const studentList = [
  {
    firstName: "Allan",
    lastName: "Able",
    scores: [95, 85, 92, 98]
  },
  {
    firstName: "Amy",
    lastName: "Alexander",
    scores: [80, 88, 100]
  },
  {
    firstName: "Betty",
    lastName: "Barns",
    scores: [70, 80, 90, 100]
  },
  {
    firstName: "Bob",
    lastName: "Bones",
    scores: [75, 85, 95, 85]
  },
  {
    firstName: "Cindy",
    lastName: "Chase",
    scores: [95, 90, 92, 98]
  },
  {
    firstName: "Charles",
    lastName: "Chips",
    scores: [88, 99, 90]
  }
];

// add 5 extra credit points to each score (update in place)
studentList.forEach(student => {
  student.scores = student.scores.map(score => score + 5);
});

// add average score as a new score for each student (update in place)
studentList.forEach(student => {
  const scores = student.scores;
  const sum = scores.reduce((acc, score) => acc + score, 0);
  const avg = sum / scores.length;
  student.scores.push(avg);
});

// display results
studentList.forEach(student => {
  console.log("Student:", `${student.lastName}, ${student.firstName}`);
  console.log("Scores:", student.scores.join(", "));
  console.log("---------------------------");
});