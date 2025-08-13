

// function totalFine(fare) {

//     if (typeof fare !== 'number' || isNaN(fare) || fare === 0 || fare < 0) {
//         return "Invalid";
//     } else {
//         const sarCharge = (fare * 20) / 100;
//         const fine = fare + sarCharge + 30;
//         return fine;
//     }

// }


//console.log(totalFine(270));
// console.log(totalFine(0));
// console.log(totalFine(50));
// console.log(totalFine(552));
// console.log(totalFine(-35));
// console.log(totalFine("65"));
// console.log(totalFine("Gorib tai ticket katinai"));


// function onlyCharacter(str) {
//     if (typeof str === 'string') {
//         const removeSpace = str.replace(/\s+/g, '');
//         const result = removeSpace.toUpperCase();
//         return result;
//     } else {
//         return "Invalid";
//     }
// }


// console.log(onlyCharacter("  h e llo wor   ld"));
// console.log(onlyCharacter("Cy   bar- At  tac k  "));
// console.log(onlyCharacter(" ha ck m e 1 @ru.c  n  "));
// console.log(onlyCharacter("Serv er : : Do wn"));
// console.log(onlyCharacter(["hack", "me"]));
// console.log(onlyCharacter(true));


// function bestTeam(player1, player2) {

//     if ((player1 !== null && typeof player1 === 'object' && player1.constructor === Object && Object.keys(player1).length > 0) 
//         && (player2 !== null && typeof player2 === 'object' && player2.constructor === Object && Object.keys(player2).length > 0)) {

//         const team1_Point = player1.foul + player1.cardY + player1.cardR;
//         const team2_Point = player2.foul + player2.cardY + player2.cardR;

//         if (parseInt(team1_Point) < parseInt(team2_Point)) {
//             const result = player1.name;
//             return result;
//         } else if (parseInt(team1_Point) > parseInt(team2_Point)) {
//             const result = player2.name;
//             return result;
//         } else {
//             return "Tie";
//         }
//     } else {
//         return "Invalid";
//     }
// }

// console.log(bestTeam({ name: "Brazil", foul: 5, cardY: 1, cardR: 0 },
//     { name: "Argentina", foul: 7, cardY: 0, cardR: 0 }));

// console.log(bestTeam({ name: "Germany", foul: 12, cardY: 0, cardR: 0 },
//     { name: "Sweden", foul: 7, cardY: 4, cardR: 1 }));

// console.log(bestTeam({ name: "Germany", foul: 10, cardY: 1, cardR: 1 },
// { name: "France", foul: 10, cardY: 2, cardR: 1 }));

// console.log(bestTeam([]));


function  isSame(arr1 , arr2 ) {
         
    
}

console.log(isSame([1,9,4,7,3],[9,7,3,4,1]));

