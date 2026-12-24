
// א1
const months = ["ינואר", "פברואר", "מרץ", "אפריל", "מאי", "יוני", "יולי", "אוגוסט", "ספטמבר", "אוקטובר", "נובמבר", "דצמבר"];
const days = ["ראשון", "שני", "שלישי", "רביעי", "חמישי", "שישי", "שבת"];
function formatHebrewDate(date) {   // הפונקציה שכתבנו בכיתה
  return `${days[date.getDay()]}, ${date.getDate()} ב${months[date.getMonth()]} ${date.getFullYear()}`;
}
function addDays(date, count) {
  // להחזיר תאריך חדש: count ימים אחרי date. התאריך המקורי לא ישתנה
  const date1= date
  date.setDate(date.getDate()+count)
  return date;

}
function isWeekend(date) {
  // להחזיר true אם התאריך הוא שישי או שבת
  if (date.getDay() == 5 || date.getDay() == 6)
    return true ;
return false;
}
console.log(formatHebrewDate(addDays(new Date(2026, 10 -1, 2),5)))
console.log(isWeekend(new Date(2026,11,17)))
console.log(formatHebrewDate(new Date()))
console.log(formatHebrewDate(addDays(new Date(),30)) )
console.log(isWeekend(addDays(new Date(),30)))
console.log(formatHebrewDate(new Date()))


// א2
const list = ["חלב", "לחם", "ביצים"];

list.push("גבינה");
list.unshift("מים");
console.log(list.join(", "));
const first = list.shift();
const last = list.pop();
console.log(`הוצאתי: ${first} , ${last}`);
console.log(list);
const num= list.indexOf("לחם");
if(num!=-1){list.splice(num,1)}
const eggs= list.indexOf("ביצים");
if(eggs!=-1){list.splice(eggs+1,0,"שוקולד")}
console.log(list);

const sortedList=list.toSorted();
const reversedList = list.toReversed();
const copy = [...list];
copy.push("עוגיות");
console.log(list.length);
console.log(copy.length);


const newlist = list.with(0, "מלפפון");

console.log(list);
console.log(newlist);


function  addItem(items, item){
 const list = [...items]
 list.push(item)
  return list
}
let shopping = ["לחם", "ביצים"];
shopping = addItem(shopping, "חלב");
shopping = addItem(shopping, "גבינה");

console.log(shopping);
