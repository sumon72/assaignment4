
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

console.log(bestTeam({ name: "Brazil", foul: 5, cardY: 1, cardR: 0 },
    { name: "Argentina", foul: 7, cardY: 0, cardR: 0 }));

console.log(bestTeam({ name: "Germany", foul: 12, cardY: 0, cardR: 0 },
    { name: "Sweden", foul: 7, cardY: 4, cardR: 1 }));

console.log(bestTeam({ name: "Germany", foul: 10, cardY: 1, cardR: 1 },
    { name: "France", foul: 10, cardY: 2, cardR: 1 }));

console.log(bestTeam({mm:"rrrrrrrr",kk:66,nn:6,rr:8}));