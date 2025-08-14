
function resultReport(marks) {
    if (Array.isArray(marks) && marks.every(item => typeof item === "number" && !isNaN(item))) {

        let TotalMarks = 0;
        let Passs = [];
        let Fail = [];

        for (let i = 0; i < marks.length; i++) {
            TotalMarks += marks[i];
            if (marks[i] >= 40) {
                Passs.push(marks[i]);
            } else {
                Fail.push(marks[i]);
            }
        }

        let FinalScore = 0;
        if (marks.length > 0) {
            FinalScore = Math.round(TotalMarks / marks.length);
        }
        let PassCount = Passs.length;
        let FailCount = Fail.length;
        let Result = { finalScore: FinalScore, pass: PassCount, fail: FailCount }
        return Result;

    } else {
        return "Invalid";
    }
}

console.log(resultReport([6,8,5,60,67,40]));
console.log(resultReport([98, 87, 67, 91, 92, 33, 87]));
console.log(resultReport([99, 87, 67, 12, 87]));
console.log(resultReport([99]));
console.log(resultReport());


