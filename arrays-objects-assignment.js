/* 
QUESTION 1: Create Student Objects
- 5+ students
- Each student has: id, name, age, grades
*/

const students = [
  { id: 1, name: "Alice Johnson", age: 20, grades: [85, 92, 78] },
  { id: 2, name: "Brian Smith", age: 22, grades: [55, 60, 58] },
  { id: 3, name: "Cynthia Lee", age: 19, grades: [90, 88, 95] },
  { id: 4, name: "Daniel Brown", age: 21, grades: [70, 65, 72] },
  { id: 5, name: "Eva Green", age: 23, grades: [40, 50, 45] }
];

console.log("All Students:", students);

/*
QUESTION 2: Calculate Averages
- Function takes grades array
- Returns average rounded to 2 decimal places
*/
function calculateAverage(grades) {
  const total = grades.reduce((sum, grade) => sum + grade, 0);
  return Number((total / grades.length).toFixed(2));
}

// Use map() to add average to each student (without mutating original)
const studentsWithAverage = students.map(student => ({
  ...student,
  average: calculateAverage(student.grades)
}));

console.log("Students With Averages:", studentsWithAverage);

/*
QUESTION 3: Filter Passing Students
- Average >= 60
- Uses filter()
*/
function getPassingStudents(students) {
  return students.filter(student => student.average >= 60);
}

const passingStudents = getPassingStudents(studentsWithAverage);
console.log("Passing Students:", passingStudents);

/*
QUESTION 4: Calculate Class Average
- Average of all student averages
- Uses reduce()
*/
function calculateClassAverage(students) {
  const total = students.reduce(
    (sum, student) => sum + student.average,
    0 // initial value
  );
  return Number((total / students.length).toFixed(2));
}

const classAverage = calculateClassAverage(studentsWithAverage);
console.log("Class Average:", classAverage);

/*
QUESTION 5: Find Student by ID
- Uses find()
- Returns null if not found
*/
function findStudentById(students, id) {
  return students.find(student => student.id === id) || null;
}

console.log("Find Student ID 3:", findStudentById(students, 3));
console.log("Find Student ID 99:", findStudentById(students, 99));