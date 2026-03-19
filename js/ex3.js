// studentList array contains each student's first name, last name, and an array of their scores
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

// pure function to compute min, max, and average from an array of scores
const computeStats = scores => {    // scores = parameter holding array
  const initial = {
    min: scores[0],     //lowest score starts as 1st element
    max: scores[0],     //highest score starts as 1st element
    sum: 0
  };


    /*   reduce() loops through the array and builds up a result.
    Syntax: array.reduce((accumulator, currentValue) => { ... }, initialValue)   */

  const result = scores.reduce((acc, score) => {

    // reminder for ternary operator:condition ? valueIfTrue : valueIfFalse

    const newMin = score < acc.min ? score : acc.min;
    const newMax = score > acc.max ? score : acc.max;
    const newSum = acc.sum + score;

    return {
      min: newMin,
      max: newMax,
      sum: newSum
    };
  }, initial);

  const avg = result.sum / scores.length;

  return {
    min: result.min,
    max: result.max,
    avg: avg
  };
};


// filter, map, reduce chain to build a new array of students whose last name starts with "c", along with their min, max, and average scores

const cLastNameResults = studentList
  // filter() syntax: array.filter(element => condition)
  .filter(student => student.lastName.startsWith("C"))
  .map(student => {
    const stats = computeStats(student.scores);
    return {
      firstName: student.firstName,
      lastName: student.lastName,
      minScore: stats.min,
      maxScore: stats.max,
      averageScore: stats.avg
    };
  });

//Output
console.log(cLastNameResults);