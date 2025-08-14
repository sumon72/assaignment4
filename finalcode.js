function totalFine(fare) {

    if (typeof fare !== 'number' || isNaN(fare) || fare === 0 || fare < 0) {
        return "Invalid";
    } else {
        const sarCharge = (fare * 20) / 100;
        const fine = fare + sarCharge + 30;
        return fine;
    }

}


function onlyCharacter(str) {
    if (typeof str === 'string') {
        const removeSpace = str.replace(/\s+/g, '');
        const result = removeSpace.toUpperCase();
        return result;
    } else {
        return "Invalid";
    }
}



function bestTeam(player1, player2) {

    if ((player1 !== null && typeof player1 === 'object' && player1.constructor === Object && Object.keys(player1).length > 0)
        && (player2 !== null && typeof player2 === 'object' && player2.constructor === Object && Object.keys(player2).length > 0)) {

        const team1_Point = player1.foul + player1.cardY + player1.cardR;
        const team2_Point = player2.foul + player2.cardY + player2.cardR;

        if (parseInt(team1_Point) < parseInt(team2_Point)) {
            const result = player1.name;
            return result;
        } else if (parseInt(team1_Point) > parseInt(team2_Point)) {
            const result = player2.name;
            return result;
        } else {
            return "Tie";
        }
    } else {
        return "Invalid";
    }
}


function isSame(arr1, arr2) {
    if (Array.isArray(arr1) && Array.isArray(arr2)) {
        if (arr1.length !== arr2.length) {
            return false;
        } {
            for (let i = 0; i < arr1.length; i++) {
                if (arr1[i] !== arr2[i]) {
                    return false;
                }
            }
            return true;
        }
    } else {
        return "Invalid";
    }
}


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