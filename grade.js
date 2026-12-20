// შეფასება

const score = 51;
let grade;

if (score >= 91) {
    grade = "A";
} else if (score >= 81) {
    grade = "B";
} else if (score >= 71) {
    grade = "C";
} else if (score >= 61) {
    grade = "D";
} else if (score >= 51) {
    grade = "E";
} else {
    grade = "F";
}

const result = score >= 51 ? "passed" : "not passed";

console.log(`ქულა: ${score}`);
console.log(`შეფასება: ${grade}`);
console.log(`შედეგი: ${result}`);

switch (grade) {
    case "A":
        console.log("შესანიშნავია!");
        break;
    case "B":
        console.log("ძალიან კარგი!");
        break;
    case "C":
        console.log("კარგია!");
        break;
    case "D":
        console.log("დამაკმაყოფილებელია!");
        break;
    case "E":
        console.log("ჩააბარე!");
        break;
    case "F":
        console.log("მეტი უნდა იმეცადინო!");
        break;
    default:
        console.log("უცნობი შეფასება");
        break;
}