

function totalFine(fare) {

    if (typeof fare !== 'number' || isNaN(fare) || fare === 0 || fare < 0) {
        return "Invalid";
    } else {
        const sarCharge = (fare * 20) / 100;
        const fine = fare + sarCharge + 30;
        return fine;
    }

}


console.log(totalFine(200));
console.log(totalFine(0));
console.log(totalFine(50));
console.log(totalFine(552));
console.log(totalFine(-35));
console.log(totalFine("65"));
console.log(totalFine("Gorib tai ticket katinai"));