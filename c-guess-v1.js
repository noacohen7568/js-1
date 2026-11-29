// ג שלב 2 - לולאה חיצונית למשחק חוזר
let playAgain = true;
while (playAgain) {
    const secret = Math.floor(Math.random() * 20) + 1;
    let guesses = 0;
    let won = false;

    while (!won) {
        const input = prompt("נחשי מספר שלם בין 1 ל-20");
        if (input === null) {
            break; // לחיצה על ביטול מסיימת את הסיבוב.
        }
        const guess = Number(input);
        if (input.trim() === "" || !Number.isInteger(guess) || guess < 1 || guess > 20) {
            alert("יש להזין מספר שלם בין 1 ל-20");
            continue; // קלט לא תקין אינו נספר כניחוש.
        }
        guesses++;
        if (guess < secret) {
            alert("נמוך מדי");
        } else if (guess > secret) {
            alert("גבוה מדי");
        } else {
            won = true;
        }
    }

    if (won) {
        let feedback;
        if (guesses <= 3) {
            feedback = "מדהים!";
        } else if (guesses <= 6) {
            feedback = "יפה מאוד";
        } else {
            feedback = "אפשר לשפר";
        }
        const message = `${feedback} ניחשת אחרי ${guesses} ניסיונות`;
        alert(message);
        console.log(message);
    }
    playAgain = confirm("לשחק שוב?");
}
