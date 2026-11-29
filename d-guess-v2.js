// ד - משחק ניחושים עם 20 כפתורים
const secret = Math.floor(Math.random() * 20) + 1;
let html = "<h1>ניחוש המספר</h1><p>בחרי מספר בין 1 ל-20</p>";

for (let i = 1; i <= 20; i++) {
    let action;
    if (i < secret) {
        action = `alert('${i} קטן מהמספר הסודי. נסי מספר גדול יותר')`;
    } else if (i > secret) {
        action = `alert('${i} גדול מהמספר הסודי. נסי מספר קטן יותר')`;
    } else {
        action = `document.body.style.color = 'green'; document.body.innerHTML = '<h1>כל הכבוד! ניחשת נכון, המספר הסודי הוא ${i}</h1>'`;
    }
    html += `<button type="button" onclick="${action}">${i}</button> `;
}
// מציבים את התוכן פעם אחת, אחרי סיום הלולאה.
document.body.innerHTML = html;
