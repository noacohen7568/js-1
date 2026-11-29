// ב - תיקון חמש שגיאות
// 1. המשתנה משתנה בהמשך, ולכן let במקום const.
let userName = "רחל";
userName = "שרה";
let score = 10;
// 2. מוסיפים את המספר 5 במקום לחבר את המחרוזת "5".
score = score + 5;
console.log("הציון הוא: " + score);
// 3. השוואה עם === במקום השמה עם =.
if (score === 100) {
    console.log("מושלם!");
}
// 4. הוספת הסוגר העגול החסר אחרי i++.
for (let i = 0; i < 3; i++) {
    console.log(i);
}
// 5. תיקון שם המשתנה usrName לשם שהוגדר userName.
console.log(userName);
