
let degree=90;
console.log('The Degree ='+degree)
if(degree>=90)
    {
    console.log('exellant');
}
    else if(degree>=80)
    {
        console.log('very good');}
        else if(degree>=70)
        {
        console.log('good')}
        else if(degree>=60)
        {
        console.log('medium');}
        else if(degree>=50)
        {
        console.log('Acceptiple');
    }
   else if(degree<50)
        {
        console.log('Fall');
    }
    

for(let i=10;i>=1;i--)
{
    console.log(i);
    if(i==1){
 console.log('The Exercise is Over');
    }
    if(i==5)
    {
        console.log("middle of the distance");}
    }
   for(let i=1;i<=20;i++){
    console.log('number='+i);
    if(i%2==0)
    {
        console.log('Even');
    }
    else
        {
            console.log('Odd');
        }
   }





   // 1. فنكشن تعيد مجموع رقمين
function sum(a, b) {
  return a + b;
}

// 2. فنكشن تعيد حاصل ضرب رقمين
function multiply(a, b) {
  return a * b;
}

// 3. فنكشن تتحقق إذا كان الرقم زوجياً (تعيد true أو false)
function isEven(n) {
  return n % 2 === 0;
}

// 4. فنكشن تتحقق إذا كان الرقم فردياً
function isOdd(n) {
  return n % 2 !== 0;
}

// 5. فنكشن تحول السنوات إلى أيام (بافتراض السنة 365 يوم)
function yearsToDays(years) {
  return years * 365;
}

// 6. فنكشن تأخذ العمر وتعيد "Adult" إذا كان 18 فما فوق، وغير ذلك "Minor"
function checkAge(age) {
  return age >= 18 ? "Adult" : "Minor";
}

// 7. فنكشن تعيد القيمة المطلقة لرقم (Absolute Value)
function getAbs(n) {
  return Math.abs(n);
}

// 8. فنكشن تحول الساعات إلى ثوانٍ
function hoursToSeconds(hours) {
  return hours * 3600;
}

// 9. فنكشن تحسب مساحة المثلث (القاعدة * الارتفاع / 2)
function triangleArea(base, height) {
  return (base * height) / 2;
}

// 10. فنكشن تعيد باقي قسمة رقمين
function remainder(a, b) {
  return a % b;
}

// 11. فنكشن تتحقق إذا كان الرقم يقبل القسمة على 10
function isDivisibleByTen(n) {
  return n % 10 === 0;
}

// 12. فنكشن تعيد مكعب الرقم (n^3)
function cube(n) {
  return n ** 3; // أو Math.pow(n, 3)
}

// 13. فنكشن تأخذ الاسم وتعيد رسالة ترحيب "Hello [name]"
function greet(name) {
  return `Hello ${name}`;
}

// 14. فنكشن تتحقق إذا كان النص فارغاً
function isEmpty(str) {
  return str === "";
}

// 15. فنكشن تعيد طول النص (عدد الحروف)
function strLength(str) {
  return str.length;
}

// 16. فنكشن تقارن بين نصين وتعيد true إذا كانا متطابقين
function compareStrings(str1, str2) {
  return str1 === str2;
}

// 17. فنكشن تعيد الرقم الأصغر بين رقمين
function getMin(a, b) {
  return a < b ? a : b; // أو Math.min(a, b)
}

// 18. فنكشن تعيد الرقم الأكبر بين رقمين
function getMax(a, b) {
  return a > b ? a : b; // أو Math.max(a, b)
}

// 19. فنكشن تحول الكيلومتر إلى متر
function kmToMeters(km) {
  return km * 1000;
}

// 20. فنكشن تحول السليزيوس إلى فهرنهايت
function celsiusToFahrenheit(c) {
  return (c * 9/5) + 32;
}

// 21. تعيد أول عنصر في المصفوفة
function getFirstElement(arr) {
  return arr[0];
}

// 22. تعيد آخر عنصر في المصفوفة
function getLastElement(arr) {
  return arr[arr.length - 1];
}

// 23. مجموع كل الأرقام في المصفوفة
function sumArray(arr) {
  return arr.reduce((sum, num) => sum + num, 0);
}

// 24. متوسط أرقام المصفوفة
function averageArray(arr) {
  return sumArray(arr) / arr.length;
}

// 25. تبحث عن عنصر داخل المصفوفة
function findElement(arr, elem) {
  return arr.includes(elem);
}

// 26. تعيد الأرقام الزوجية فقط
function filterEvens(arr) {
  return arr.filter(num => num % 2 === 0);
}

// 27. تعكس ترتيب المصفوفة
function reverseArray(arr) {
  return arr.slice().reverse();
}

// 28. تعكس النص
function reverseString(str) {
  return str.split("").reverse().join("");
}

// 29. تحول النص إلى حروف كبيرة
function toUpper(str) {
  return str.toUpperCase();
}

// 30. تحذف المسافات من بداية ونهاية النص
function trimString(str) {
  return str.trim();
}

// 31. تدمج مصفوفتين
function mergeArrays(arr1, arr2) {
  return arr1.concat(arr2);
}

// 32. أكبر رقم في مصفوفة
function findMax(arr) {
  return Math.max(...arr);
}

// 33. أصغر رقم في مصفوفة
function findMin(arr) {
  return Math.min(...arr);
}

// 34. تحسب عدد مرات تكرار حرف معين
function countChar(str, char) {
  return str.split("").filter(c => c === char).length;
}

// 35. تحول النص إلى مصفوفة كلمات
function splitToWords(str) {
  return str.split(" ");
}

// 36. تتحقق إذا كانت المصفوفة تحتوي على رقم سالب
function hasNegative(arr) {
  return arr.some(num => num < 0);
}

// 37. تعيد مصفوفة تحتوي على أطوال الكلمات
function wordsLengths(arr) {
  return arr.map(word => word.length);
}

// 38. تحول مصفوفة من الأرقام إلى نصوص
function numsToStrings(arr) {
  return arr.map(num => num.toString());
}

// 39. تعيد النص مكرر n مرات
function repeatStr(str, n) {
  return str.repeat(n);
}

// 40. تحذف العنصر الأخير من المصفوفة
function removeLast(arr) {
  return arr.slice(0, -1);
}

// 41. تحسب مضروب الرقم (Factorial)
function factorial(n) {
  if (n === 0) return 1;
  let result = 1;
  for (let i = 1; i <= n; i++) result *= i;
  return result;
}

// 42. تولد رقم عشوائي بين 1 و 10
function randomTen() {
  return Math.floor(Math.random() * 10) + 1;
}

// 43. تتحقق إذا كان النص ينتهي بحرف معين
function endsWith(str, char) {
  return str.endsWith(char);
}

// 44. تحسب عدد حروف العلة في نص
function countVowels(str) {
  return (str.match(/[aeiouAEIOU]/g) || []).length;
}

// 45. تحذف العناصر المكررة من المصفوفة
function removeDuplicates(arr) {
  return [...new Set(arr)];
}

// 46. ترتب المصفوفة تصاعدياً
function sortAsc(arr) {
  return arr.slice().sort((a, b) => a - b);
}

// 47. ترتب المصفوفة تنازلياً
function sortDesc(arr) {
  return arr.slice().sort((a, b) => b - a);
}

// 48. تتحقق إذا كانت الكلمة Palindrome
function isPalindrome(str) {
  let s = str.toLowerCase().replace(/[^a-z0-9]/g, "");
  return s === s.split("").reverse().join("");
}

// 49. تحول أول حرف من كل كلمة إلى حرف كبير
function capitalizeWords(str) {
  return str.split(" ").map(word => word[0].toUpperCase() + word.slice(1)).join(" ");
}

// 50. تعيد الأرقام المشتركة بين مصفوفتين
function getIntersection(arr1, arr2) {
  return arr1.filter(num => arr2.includes(num));
}

// 51. تحول الرقم إلى نظام الثنائي
function decimalToBinary(n) {
  return n.toString(2);
}

// 52. تحسب عدد الكلمات في جملة
function wordCount(str) {
  return str.trim() === "" ? 0 : str.trim().split(/\s+/).length;
}

// 53. تستبدل كلمة بكلمة أخرى في نص
function replaceWord(str, oldW, newW) {
  return str.replace(new RegExp(oldW, "g"), newW);
}

// 54. تتحقق إذا كان الرقم أولياً
function isPrime(n) {
  if (n < 2) return false;
  for (let i = 2; i <= Math.sqrt(n); i++) {
    if (n % i === 0) return false;
  }
  return true;
}

// 55. تعيد مصفوفة بأسماء المستخدمين من مصفوفة كائنات
function getNames(users) {
  return users.map(user => user.name);
}

// 56. تحسب العمر بناءً على سنة الميلاد
function calcAge(birthYear) {
  const currentYear = new Date().getFullYear();
  return currentYear - birthYear;
}

// 57. تولد كود لون سداسي عشري عشوائي
function randomHexColor() {
  return "#" + Math.floor(Math.random()*16777215).toString(16).padStart(6,"0");
}

// 58. تتحقق إذا كانت المصفوفة مرتبة
function isSorted(arr) {
  for (let i = 1; i < arr.length; i++) {
    if (arr[i] < arr[i - 1]) return false;
  }
  return true;
}

// 59. تدمج كائنين في كائن واحد
function mergeObjects(obj1, obj2) {
  return {...obj1, ...obj2};
}

// 60. تحسب مجموع أرقام عدد معين
function sumDigits(n) {
  return n.toString().split("").reduce((sum, digit) => sum + Number(digit), 0);
}

// 61. Flatten لمصفوفة ثنائية الأبعاد
function flattenArray(arr) {
  return arr.flat();
  // أو بدالة قديمة: return [].concat(...arr);
}

// 62. تأخير زمني (Promise)
function delay(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

// 63. سحب بيانات من رابط (API) باستخدام Async/Await
async function fetchData(url) {
  try {
    let res = await fetch(url);
    let data = await res.json();
    return data;
  } catch (error) {
    console.error(error);
  }
}

// 64. تحويل كائن إلى Query String
function objectToQueryString(obj) {
  return Object.entries(obj).map(([k,v]) => `${encodeURIComponent(k)}=${encodeURIComponent(v)}`).join("&");
}

// 65. التحقق من مساواة كائنان (Deep Comparison)
function deepEqual(obj1, obj2) {
  if (obj1 === obj2) return true;
  if (typeof obj1 !== "object" || typeof obj2 !== "object" || obj1 == null || obj2 == null) return false;
  let keys1 = Object.keys(obj1), keys2 = Object.keys(obj2);
  if (keys1.length !== keys2.length) return false;
  return keys1.every(key => deepEqual(obj1[key], obj2[key]));
}

// 66. أرقام فريدة لمرة واحدة فقط
function uniqueOnly(arr) {
  return arr.filter(item => arr.indexOf(item) === arr.lastIndexOf(item));
}

// 67. تقسيم مصفوفة إلى أجزاء صغيرة (Chunking)
function chunkArray(arr, size) {
  let result = [];
  for (let i = 0; i < arr.length; i += size) {
    result.push(arr.slice(i, i + size));
  }
  return result;
}

// 68. الفرق بالأيام بين تاريخين
function daysBetween(date1, date2) {
  const diffTime = Math.abs(new Date(date2) - new Date(date1));
  return Math.floor(diffTime / (1000 * 60 * 60 * 24));
}

// 69. Debounce لفنكشن أخرى
function debounce(func, wait) {
  let timeout;
  return function(...args) {
    clearTimeout(timeout);
    timeout = setTimeout(() => func.apply(this, args), wait);
  };
}

// 70. تحويل camelCase إلى snake_case
function camelToSnake(str) {
  return str.replace(/([A-Z])/g, "_$1").toLowerCase();
}

// 71. أكثر عنصر تكراراً في مصفوفة
function mostFrequent(arr) {
  const counts = {};
  arr.forEach(x => counts[x] = (counts[x] || 0) + 1);
  return Object.keys(counts).reduce((a, b) => counts[a] > counts[b] ? a : b);
}

// 72. إخفاء أرقام البطاقة عدا آخر 4
function maskCard(number) {
  let str = number.toString();
  return "*".repeat(str.length - 4) + str.slice(-4);
}

// 73. التحقق إذا كان النص يحتوي على أرقام فقط
function isNumeric(str) {
  return /^[0-9]+$/.test(str);
}

// 74. عكس حالة الحروف (كبيرة -> صغيرة والعكس)
function swapCase(str) {
  return str.split("").map(c => c === c.toUpperCase() ? c.toLowerCase() : c.toUpperCase()).join("");
}

// 75. حساب الفائدة البسيطة
function simpleInterest(p, r, t) {
  return (p * r * t) / 100;
}

// 76. مصفوفة بأسماء المفاتيح
function getKeys(obj) {
  return Object.keys(obj);
}

// 77. مصفوفة بالقيم
function getValues(obj) {
  return Object.values(obj);
}

// 78. تحويل مصفوفة إلى كائن (Index كمفتاح)
function arrayToObject(arr) {
  return Object.fromEntries(arr.map((v,i) => [i, v]));
}

// 79. توليد سلسلة فيبوناتشي حتى الرقم n
function fibonacci(n) {
  let fib = [0,1];
  while (fib[fib.length-1] + fib[fib.length-2] <= n) {
    fib.push(fib[fib.length-1] + fib[fib.length-2]);
  }
  return fib.filter(num => num <= n);
}

// 80. التحقق إذا كان الرقم Perfect Square
function isPerfectSquare(n) {
  return Number.isInteger(Math.sqrt(n));
}

// 81. حذف القيم "Falsy" من المصفوفة
function compact(arr) {
  return arr.filter(Boolean);
}

// 82. الفرق بين مصفوفتين
function arrayDiff(arr1, arr2) {
  return arr1.filter(x => !arr2.includes(x));
}

// 83. تحويل الوقت من 12 ساعة إلى 24 ساعة
function timeConvert12to24(timeStr) {
  let [time, modifier] = timeStr.split(" ");
  let [hours, minutes] = time.split(":").map(Number);
  if (modifier.toLowerCase() === "pm" && hours !== 12) hours += 12;
  if (modifier.toLowerCase() === "am" && hours === 12) hours = 0;
  return `${hours.toString().padStart(2,"0")}:${minutes.toString().padStart(2,"0")}`;
}

// 84. عدد الأيام المتبقية حتى نهاية السنة
function daysUntilYearEnd() {
  const today = new Date();
  const end = new Date(today.getFullYear(), 11, 31);
  const diff = end - today;
  return Math.ceil(diff / (1000*60*60*24));
}

// 85. أصغر رقم موجب مفقود في مصفوفة أرقام
function firstMissingPositive(arr) {
  const s = new Set(arr.filter(x => x > 0));
  let i = 1;
  while(s.has(i)) i++;
  return i;
}

// 86. تكرار الكلمات في نص
function wordFrequency(str) {
  const words = str.toLowerCase().match(/\b\w+\b/g) || [];
  return words.reduce((acc, w) => (acc[w] = (acc[w]||0)+1, acc), {});
}

// 87. Shuffle (تبديل عشوائي) لعناصر المصفوفة
function shuffle(arr) {
  let a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    let j = Math.floor(Math.random()*(i+1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

// 88. التحقق إذا كان النص بصيغة إيميل صحيح
function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

// 89. تحويل مصفوفة كائنات إلى CSV
function toCSV(data) {
  if (data.length === 0) return "";
  const keys = Object.keys(data[0]);
  const rows = data.map(obj => keys.map(k => obj[k]).join(","));
  return [keys.join(","), ...rows].join("\n");
}

// 90. رقم مع فواصل الآلاف
function formatNumber(n) {
  return n.toLocaleString();
}

// 91. مصفوفة من أرقام عشوائية غير مكررة
function uniqueRandoms(count, min, max) {
  const set = new Set();
  while(set.size < count) {
    set.add(Math.floor(Math.random()*(max-min+1)+min));
  }
  return Array.from(set);
}

// 92. التحقق إذا كانت السنة كبيسة
function isLeapYear(year) {
  return (year % 4 === 0 && year % 100 !== 0) || (year % 400 === 0);
}

// 93. اسم اليوم من تاريخ معين
function getDayName(date) {
  const days = ["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"];
  return days[new Date(date).getDay()];
}

// 94. تقليص النص إذا زاد عن حد معين
function truncate(str, limit) {
  return str.length > limit ? str.slice(0, limit) + "..." : str;
}

// 95. المسافة بين نقطتين في المستوى الإحداثي
function distance(x1, y1, x2, y2) {
  return Math.hypot(x2-x1, y2-y1);
}

// 96. الحرف الأكثر تكراراً في نص
function maxChar(str) {
  const counts = {};
  for (let c of str) counts[c] = (counts[c]||0)+1;
  return Object.keys(counts).reduce((a,b)=>counts[a]>counts[b]?a:b);
}

// 97. التحقق إذا كانت المصفوفة تحتوي على مصفوفات فرعية
function hasSubArray(arr) {
  return arr.some(Array.isArray);
}

// 98. مجموع الأرقام الفردية فقط في مصفوفة
function sumOdds(arr) {
  return arr.filter(x => x%2!==0).reduce((a,b)=>a+b,0);
}

// 99. تحويل النص إلى URL Slug
function toSlug(str) {
  return str.toLowerCase().trim().replace(/\s+/g, "-").replace(/[^\w-]/g,"");
}

// 100. رقم عشوائي كمعرف (UUID بسيط)
function generateId() {
  return ''.replace(/x/g,()=>Math.floor(Math.random()*16).toString(16));
}
    
/*
التحدي الأول: آلة حاسبة لدرجات الطلاب (مستوى بسيط)
المطلوب: اكتب كود يطلب درجة الطالب (كمتغير) ويطبع تقديره بناءً على الشروط التالية:

إذا كانت الدرجة 90 أو أكثر -> يطبع "امتياز".

إذا كانت بين 80 و 89 -> يطبع "جيد جداً".

إذا كانت بين 50 و 79 -> يطبع "ناجح".

أقل من 50 -> يطبع "راسب".





التحدي الثاني: مدرب اللياقة البدنية (مستوى متوسط)
المطلوب: باستخدام حلقة تكرار (for loop) أو (while loop):

اجعل الكود يطبع عدداً تنازلياً من الرقم 10 إلى 1.

وعند الوصول للرقم 1، يطبع جملة "انتهى التمرين! عاشت ايدك".

إضافة: اجعل الكود يطبع كلمة "نصف المسافة" فقط عندما يصل للرقم 5.

التحدي الثالث: فحص الأرقام الزوجية والفردية (مستوى متقدم)
المطلوب: اكتب برنامجاً يمر على الأرقام من 1 إلى 20، ويقوم بالتالي:

إذا كان الرقم زوجياً: يطبع "الرقم [X] هو رقم زوجي".

إذا كان الرقم فردياً: يطبع "الرقم [X] هو رقم فردي".
*/