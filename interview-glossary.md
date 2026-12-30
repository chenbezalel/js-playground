<div dir="rtl">

# מילון ראיונות

כל ערך בנוי מ: **הגדרה** · **דוגמה** · **למה זה חשוב** · **תשובה לראיון**.

## תוכן

**JavaScript**
- [Closure](#closure)
- [Hoisting ו-TDZ](#hoisting)
- [var / let / const](#var-let-const)
- [this](#this)
- [Arrow functions ו-this](#arrow-this)
- [Event loop](#event-loop)
- [Promise](#promise)
- [async / await](#async-await)
- [fetch ו-res.ok](#fetch)
- [Debounce](#debounce)
- [Throttle](#throttle)
- [Promise.all](#promise-all)
- [Prototype ו־prototype chain](#prototype)
- [Class, ו־this ב־callback](#class)
- [reduce](#reduce)
- [ES modules](#es-modules)

**TypeScript**
- [TypeScript ולמה משתמשים בו](#typescript)
- [type מול interface](#type-vs-interface)
- [Generics](#generics)
- [unknown מול any, ו־narrowing](#unknown-vs-any)
- [Utility types](#utility-types)

**AI**
- [LLM ו-Agent](#llm-agent)
- [Context ו-Context window](#context)
- [System prompt ו-User prompt](#system-user-prompt)
- [Hallucination](#hallucination)
- [איך אני עובדת עם כלי AI](#ai-workflow)

**תהליכי עבודה**
- [Code review](#code-review)
- [Product spec ו־MVP](#product-spec)
- [User story מול Use case](#user-story-use-case)
- [Soft delete מול Hard delete](#soft-delete)
- [Least privilege](#least-privilege)

---

<a id="closure"></a>
## Closure

**הגדרה:** פונקציה פנימית שזוכרת את המשתנים של הפונקציה החיצונית שבה היא נוצרה, וממשיכה לגשת אליהם גם אחרי שהפונקציה החיצונית סיימה לרוץ.

**דוגמה:**

</div>

```js
function makeCounter() {
  let count = 0;
  return () => ++count;
}
const c1 = makeCounter();
const c2 = makeCounter();
c1(); c1(); c2();   // 1, 2, 1
```

<div dir="rtl">

כל קריאה לפונקציה החיצונית יוצרת סביבה חדשה. לכן לכל מונה יש משתנה משלו.

**למה זה חשוב:**
- **פרטיות נתונים:** אי אפשר לשנות את המונה מבחוץ, רק דרך הפונקציה.
- **בשימוש יומיומי:** כל event handler ב-React שמשתמש ב-state הוא closure. גם debounce ו-throttle מבוססים על closure.

**תשובה לראיון:**
> closure זה כשפונקציה פנימית זוכרת את המשתנים של הפונקציה החיצונית שבה היא נוצרה, וממשיכה לגשת אליהם גם אחרי שהפונקציה החיצונית סיימה לרוץ. למשל, פונקציה שמייצרת מונה: כל קריאה אליה יוצרת סביבה חדשה עם מונה משלה, ושני מונים לא משפיעים אחד על השני. זה חשוב קודם כל לפרטיות, כי את המונה אי אפשר לשנות מבחוץ. ובפועל אני משתמשת בזה כל הזמן: כל event handler ב-React שמשתמש ב-state הוא closure, וגם debounce מבוסס על closure.

---

<a id="hoisting"></a>
## Hoisting ו-TDZ

**הגדרה:** לפני שהקוד רץ, המנוע עובר עליו ורושם בזיכרון את כל ההצהרות על משתנים ופונקציות.
- משתנה `var` נרשם ומאותחל ל-`undefined`.
- משתנה `let` או `const` נרשם אבל לא מאותחל. עד השורה שבה הוא מוצהר, הוא נמצא ב-**Temporal Dead Zone** (TDZ), וכל גישה אליו זורקת שגיאה.
- הצהרת פונקציה (function declaration) נרשמת במלואה, ולכן אפשר לקרוא לה עוד לפני השורה שבה היא כתובה.

**דוגמה:**

</div>

```js
console.log(a);   // undefined
console.log(b);   // ReferenceError: Cannot access 'b' before initialization
var a = 1;
let b = 2;
```

<div dir="rtl">

**למה זה חשוב:** עם `var` באג יכול לעבור בשקט, כי מקבלים `undefined` ולא שגיאה. עם `let` ו-`const` מקבלים שגיאה ברורה, וזו אחת הסיבות שמשתמשים בהם.

**תשובה לראיון:**
> hoisting זה שהצהרות על משתנים ופונקציות נרשמות בזיכרון לפני שהקוד רץ. משתנה var מאותחל ל-undefined, ולכן אפשר לגשת אליו לפני השורה שבה הוא מוצהר בלי לקבל שגיאה. משתנה let או const נמצא ב-Temporal Dead Zone עד השורה שבה הוא מוצהר, וגישה אליו זורקת ReferenceError. לכן עדיף let ו-const: שגיאה ברורה עדיפה על undefined שקט.

---

<a id="var-let-const"></a>
## var / let / const

| | var | let | const |
|---|---|---|---|
| Scope | פונקציה | בלוק | בלוק |
| Hoisting | מאותחל ל-undefined | TDZ | TDZ |
| אפשר להציב ערך חדש | כן | כן | לא |

<b>שימי לב:</b> משתנה `const` לא אומר שהערך לא משתנה. אי אפשר להציב בו ערך חדש, אבל אפשר לשנות את התוכן של אובייקט או מערך שהוא מחזיק.

**הדוגמה הקלאסית בראיונות:**

</div>

```js
for (var i = 0; i < 3; i++) setTimeout(() => console.log(i));  // 3 3 3
for (let j = 0; j < 3; j++) setTimeout(() => console.log(j));  // 0 1 2
```

<div dir="rtl">

עם `var` יש משתנה **אחד** לכל הלולאה. עם `let` נוצר משתנה **חדש בכל סיבוב**. הפונקציות שהועברו ל-setTimeout רצות רק אחרי שהלולאה מסתיימת, ולכן עם `var` כולן רואות את הערך האחרון.

**תשובה לראיון:**
> var שייך לפונקציה, ו-let ו-const שייכים לבלוק. בלולאה עם var יש משתנה אחד משותף, ולכן callbacks שרצים אחרי הלולאה יראו כולם את הערך האחרון. עם let נוצר משתנה חדש בכל סיבוב, וכל callback זוכר את שלו. const זהה ל-let, רק שאי אפשר להציב בו ערך חדש. ברירת המחדל שלי היא const, ו-let רק כשצריך לשנות ערך.

---

<a id="this"></a>
## this

**הגדרה:** בפונקציה רגילה, `this` נקבע **ברגע הקריאה**, לפי מה שנמצא משמאל לנקודה.

</div>

```js
user.regular();          // this = user
const fn = user.regular;
fn();                    // this lost (undefined in strict mode)
```

<div dir="rtl">

**ארבעת הכללים, מהחזק לחלש:**
1. קריאה עם `new`: הערך של `this` הוא האובייקט החדש.
2. קריאה עם `call`, `apply` או `bind`: הערך של `this` הוא מה שהועבר.
3. קריאה עם נקודה (`obj.fn()`): הערך של `this` הוא `obj`.
4. קריאה רגילה (`fn()`): הערך הוא `undefined` במצב strict, או `window` בקוד ישן.

**תשובה לראיון:**
> בפונקציה רגילה this נקבע לפי איך שהפונקציה נקראת, ולא לפי איפה שהיא נכתבה. אם קוראים לה דרך אובייקט, this הוא האובייקט. אם מעבירים אותה כ-callback או שומרים אותה במשתנה, this אובד. אפשר לקבע אותו עם bind, או להשתמש ב-arrow function.

---

<a id="arrow-this"></a>
## Arrow functions ו-this

**הגדרה:** ל-arrow function אין `this` משלה. היא לוקחת את `this` מהסביבה שבה היא **נכתבה**.

**המלכודת:** הסוגריים המסולסלים של אובייקט הם **לא** סביבה (scope).

</div>

```js
const user = {
  name: "Noa",
  arrow: () => console.log(this.name),    // NOT Noa: written directly in the object
  greet() {
    setTimeout(() => console.log(this.name));  // Noa: written inside a method
  },
};
```

<div dir="rtl">

**מתי להשתמש:** callbacks בתוך מתודות, כשרוצים לשמור על `this`.
**מתי לא להשתמש:** כמתודה של אובייקט.

**תשובה לראיון:**
> פונקציה רגילה מקבלת this לפי איך שקוראים לה, ו-arrow function לפי איפה שכתבו אותה, כי אין לה this משלה. לכן arrow function מצוינת ל-callback בתוך מתודה, כי היא שומרת על ה-this של המתודה. אבל לא כדאי להגדיר בה מתודה של אובייקט, כי הסוגריים של אובייקט הם לא סביבה, ואז this יגיע מבחוץ.

---

<a id="event-loop"></a>
## Event loop

**הגדרה:** המנגנון שקובע באיזה סדר הקוד רץ. ל-JavaScript יש thread אחד, אז היא מריצה דבר אחד בכל פעם. ה-event loop מחכה שה-call stack יתרוקן, ורק אז מעלה את הדבר הבא.

**הכלל, שחוזר שוב ושוב:**

</div>

```
1. Run all sync code until the call stack is empty
2. Run ALL microtasks (promises: .then, await) – also new ones added on the way
3. Take ONE task from the task queue (setTimeout, events) → back to step 2
```

<div dir="rtl">

**דוגמה:** (`week-02/01-event-loop.js`)

</div>

```js
console.log('A');                                // sync
setTimeout(() => console.log('B'), 0);           // task queue
Promise.resolve().then(() => console.log('C'));  // microtask queue
console.log('D');                                // sync
// Output: A D C B
```

<div dir="rtl">

‏`setTimeout` עם `0` לא רץ "מיד". הוא נכנס לתור המשימות, ו-microtasks תמיד עוקפים אותו.

**מלכודות ב"מה יודפס?":**
- **microtask שנוצר בתוך microtask** עדיין רץ לפני כל ה-tasks. התור מתרוקן **לגמרי**.
- **microtask שנוצר בתוך task** רץ לפני ה-task הבא.
- **שתי שרשראות `.then`** מתחלפות: ה-`.then` הבא נכנס לסוף התור רק כשהקודם מסתיים.

**למה זה חשוב:**
- **דף שקופא:** לולאה כבדה תופסת את ה-call stack. לחיצות וציור מסך מחכים, והמשתמש לא יכול לעשות כלום. הפתרון: להעביר את העבודה לשרת, ל-Web Worker, או לפצל אותה לחלקים.
- **שרת Node:** יש thread אחד לכל המשתמשים. חסימה בבקשה אחת פוגעת בכולם (לכן משתמשים ב-job queue כמו BullMQ).
- **באגים של סדר:** `console.log` מיד אחרי `fetch` מדפיס `undefined`, כי ה-`.then` ירוץ רק אחר כך.

**תשובה לראיון:**
> event loop זה המנגנון שקובע באיזה סדר הקוד ירוץ. ל-JavaScript יש thread אחד, אז היא מריצה דבר אחד בכל פעם. ובפועל זה אומר שקודם רץ כל הקוד הסינכרוני, לפי הסדר. כשה-call stack מתרוקן, רצים כל ה-microtasks, כמו then של promises, ורק אחר כך task אחד מה-task queue, כמו setTimeout, ואז חוזרים לבדוק את ה-microtasks. למשל, אם מדפיסים A, אחר כך setTimeout עם B, promise עם C, ואז D, יודפס A D C B. זה חשוב כי אם לולאה כבדה תופסת את ה-call stack, ה-event loop לא יכול להריץ שום דבר אחר: הדף קופא, והמשתמש לא יכול ללחוץ או להמשיך לגלוש. לכן עבודה כבדה מעבירים למקום אחר, למשל לשרת שיבצע את החישוב, ובינתיים הדף ממשיך להגיב. ובשרת Node זה עוד יותר חשוב, כי שם יש thread אחד לכל המשתמשים.

---

<a id="promise"></a>
## Promise

**הגדרה:** אובייקט שמייצג ערך שיגיע **אחר כך**. יש לו שלושה מצבים: `pending` (מחכה), `fulfilled` (הצליח, עם ערך) ו-`rejected` (נכשל, עם שגיאה). כשהוא יוצא מ-pending הוא נקרא settled, ולא משתנה יותר.

**מי משנה את המצב:** רק קריאה ל-`resolve` או ל-`reject`. הפונקציה שבתוך `then` רק **נרשמת**. כשה-Promise מסתיים, היא נכנסת לתור ה-microtasks.

**דוגמה:** (`week-02/02-promises.js`)

</div>

```js
getMeals('monday')
  .then((meals) => meals.map((meal) => meal.calories)) // return → next then
  .then((calories) => console.log(calories))
  .catch((error) => console.log(error.message))        // any error skips here
  .finally(() => console.log('Done'));                 // runs in both cases
```

<div dir="rtl">

**כללי השרשור:**
- **כל `then` מחזיר Promise חדש.** מה שעושים לו `return` מגיע ל-`then` הבא.
- **שכחת `return`** (בפונקציית חץ עם `{ }`): ה-`then` הבא מקבל `undefined`, בלי שום שגיאה.
- **שגיאה באמצע:** מדלגת על כל ה-`then` עד ה-`catch` הקרוב.
- **אחרי `catch`:** השרשרת חוזרת למסלול ההצלחה, ומה שה-`catch` מחזיר מגיע ל-`then` הבא.
- **`then` תמיד אסינכרוני:** גם אם ה-Promise כבר fulfilled, הוא רץ רק אחרי הקוד הסינכרוני.

**למה זה חשוב:**
- **בלי Promises** היינו צריכים לחכות ולהקפיא את הדף בכל בקשה לשרת. עם thread אחד, זה לא אפשרי.
- **באגים שקטים:** `return` חסר או `catch` חסר לא נותנים שגיאה ברורה, רק `undefined` בהמשך, או שגיאה שאף אחד לא תפס.

**תשובה לראיון (טיוטה, לתרגל בעל פה):**
> Promise זה אובייקט שמייצג ערך שיגיע אחר כך, למשל תשובה משרת. ובפועל זה אומר שהפונקציה מחזירה אותו מיד, והקוד ממשיך לרוץ בלי לחכות. יש לו שלושה מצבים: pending, fulfilled ו-rejected, והמצב משתנה רק כשקוראים ל-resolve או ל-reject. עם then מקבלים את הערך, ועם catch את השגיאה. כל then מחזיר Promise חדש, ולכן אפשר לשרשר: מה שמחזירים מ-then אחד מגיע לבא אחריו, ושגיאה באמצע קופצת ישר ל-catch. זה חשוב כי ל-JavaScript יש thread אחד: בלי Promises, כל בקשה לשרת הייתה מקפיאה את הדף.

---

<a id="async-await"></a>
## async / await

**הגדרה:** תחביר נוח יותר לאותם Promises (syntactic sugar).
- פונקציה עם `async` **תמיד** מחזירה Promise. גם `return 750` הופך ל-Promise של 750.
- המילה `await` עוצרת **רק את הפונקציה הזו** עד שה-Promise מסתיים. אם הוא הצליח, מקבלים את הערך. אם הוא נכשל, `await` **זורק** את השגיאה.
- עד ה-`await` הראשון, הפונקציה רצה באופן סינכרוני.

**דוגמה:** (`week-02/03-async-await.js`)

</div>

```js
async function loadTotal() {
  try {
    const meals = await getMeals('monday');
    return meals.reduce((sum, meal) => sum + meal.calories, 0);
  } catch (error) {
    console.log('Error:', error.message);
  }
}

const result = loadTotal();   // Promise, not a number!
```

<div dir="rtl">

**שתי מלכודות:**
- **`await` בלי `try/catch`:** אם ה-Promise נכשל, השגיאה לא נתפסת (unhandled rejection). ב-Node התוכנית קורסת.
- **שכחת `await`** לפני פונקציה אסינכרונית: מקבלים Promise במקום נתונים. ב-React זה נראה כמו `data.map is not a function`.

**למה זה חשוב:** הקוד נקרא מלמעלה למטה, כמו קוד רגיל, ואין מלכודת של `return` חסר בשרשרת. ומכיוון ש-`await` עוצר רק את הפונקציה, הדף או השרת ממשיכים לענות לכולם בזמן ההמתנה.

**המלכודת ב"מה יודפס?":** ‏`await` על ערך שכבר מוכן (`await null`) הוא כמו `.then` על promise שכבר fulfilled. ההמשך רץ אחר כך כ־microtask, לפי **סדר הרישום**. אם `run()` נקראת לפני שורת `Promise.resolve().then(...)`, ההמשך של `run` נרשם ראשון ומודפס ראשון.

**תשובה לראיון (מהמילים שלי, סימולציה 2026-12-02):**
> ‏async/await זו צורת כתיבה נוחה יותר (syntactic sugar) לאותם Promises. ובפועל זה אומר שפונקציה עם `async` תמיד מחזירה Promise, ו־`await` עוצר רק את הפונקציה הזו עד שה־Promise מסתיים, ונותן את הערך. שגיאה נתפסת עם `try/catch`, כמו בקוד רגיל. למשל, קריאה לשרת: `const meals = await getMeals()`. זה חשוב משתי סיבות. ראשית, בזמן ההמתנה שאר הקוד ממשיך לרוץ, ורק הפונקציה הזו מחכה. שנית, התוצאה נשמרת במשתנה רגיל ולא עוברת דרך callback, ולכן אין `return` שאפשר לשכוח, ופחות באגים שקטים.

---

<a id="fetch"></a>
## fetch ו-res.ok

**הגדרה:** הפונקציה `fetch` שולחת בקשת HTTP ומחזירה Promise של אובייקט Response.
- **`fetch` נכשל (rejected) רק כשאין תשובה בכלל:** אין רשת, השרת כבוי, או שאף אחד לא מאזין בפורט.
- **404 או 500 הם תשובה.** ה-Promise מצליח, ו-`catch` **לא** רץ.
- **`res.ok`** הוא `true` רק לסטטוס 200–299.
- **`res.json()`** גם מחזיר Promise, כי גוף התשובה מגיע בחלקים.

**דוגמה:** (`week-02/04-fetch.js`)

</div>

```js
const res = await fetch('/api/meals');
if (!res.ok) {
  throw new Error(`Request failed with status ${res.status}`);
}
const meals = await res.json();
```

<div dir="rtl">

**למה זה חשוב:** בלי בדיקת `res.ok`, תשובת 404 נכנסת לקוד כאילו הכל תקין. במקום מערך מקבלים אובייקט שגיאה, ו-`meals.length` מחזיר `undefined` בשקט. הסיבה האמיתית נעלמת, והבאג מופיע רחוק משם, למשל `meals.map is not a function`.

**תשובה לראיון (טיוטה, לתרגל בעל פה):**
> fetch שולח בקשת HTTP ומחזיר Promise של התשובה. ובפועל זה אומר שהוא נכשל רק כשאין תשובה בכלל, למשל שגיאת רשת. אם השרת ענה 404 או 500, מבחינת fetch זו תשובה תקינה, וה-catch לא ירוץ. לכן תמיד בודקים res.ok, ואם הוא false זורקים שגיאה בעצמנו. זה חשוב כי אחרת הקוד ממשיך עם נתונים לא נכונים, ומקבלים undefined או קריסה במקום אחר, רחוק מהסיבה האמיתית.

---

<a id="debounce"></a>
## Debounce

**הגדרה:** הפונקציה `debounce(fn, delay)` מחזירה פונקציה חדשה. כל קריאה לפונקציה החדשה מבטלת את הטיימר הקודם ומתחילה טיימר חדש. הפונקציה `fn` רצה **פעם אחת**, רק אחרי `delay` מילישניות **בלי קריאות חדשות**, עם הערכים של הקריאה **האחרונה**.
- **closure:** המשתנה של הטיימר נוצר פעם אחת, כשקוראים ל־`debounce`. כל הקריאות לפונקציה המוחזרת חולקות אותו, ולכן כל קריאה יכולה לבטל את הטיימר של הקודמת.
- **`setTimeout`** מחזירה מזהה (id) של הטיימר, ו־**`clearTimeout(id)`** מבטלת אותו.
- **`...args`** אוסף את כל הערכים שנשלחו, ומעביר אותם הלאה ל־`fn`.

**דוגמה:** (`week-02/05-debounce.js`, המימוש שלי)

</div>

```js
function debounce(fn, delay) {
  let timerID; // one shared variable (closure)

  return (...args) => {
    clearTimeout(timerID);
    timerID = setTimeout(() => {
      fn(...args);
    }, delay);
  };
}

const search = debounce((text) => console.log('Searching:', text), 300);
search('p');
search('pi');
search('pizza');
```

<div dir="rtl">

**למה זה חשוב:** בלי debounce, חיפוש בזמן הקלדה שולח בקשה על כל אות. זה יוצר עומס מיותר על השרת ועל הרשת. התשובות גם יכולות להגיע בסדר הלא נכון (race condition): התוצאות של "פי" מגיעות אחרי אלה של "פיצה", והמשתמש רואה תוצאות שגויות. שימושים נוספים: שינוי גודל חלון (`resize`), שמירה אוטומטית של טופס.

**בונוס, `this`:** בגלל פונקציית החץ, אם `fn` היא מתודה של אובייקט, ה־`this` שלה הולך לאיבוד (בקריאה `fn()` אין נקודה). הפתרון: הפונקציה המוחזרת היא פונקציה רגילה, וקוראים ל־`fn.apply(this, args)`. כך עובדת למשל הספרייה lodash.

**תשובה לראיון (מהמילים שלי):**
> debounce זה מנגנון שדוחה את ביצוע הפונקציה, ובפועל זה אומר שהיא רצה פעם אחת בלבד, רק אחרי שהקריאות הפסיקו לזמן מסוים, עם הערך האחרון. למשל בחיפוש של המילה "פיצה": בלי debounce יוצאת בקשה על כל תו, אבל אין צורך לחפש "פ" או "פי". מה שעושים זה להפעיל טיימר כשמוקלד תו. כשמוקלד תו נוסף, הטיימר הקודם מתבטל ומתחיל טיימר חדש, ורק כשהטיימר מסתיים, פונקציית החיפוש רצה. המשתנה של הטיימר נשמר ב־closure, מחוץ לפונקציה המוחזרת, כך שכל הקריאות חולקות אותו ויכולות לבטל את הקודם. זה חשוב כי אחרת נוצר עומס מיותר על השרת, ותשובות יכולות להגיע בסדר הלא נכון ולהציג תוצאות שגויות.

---

<a id="throttle"></a>
## Throttle

**הגדרה:** הפונקציה `throttle(fn, delay)` מחזירה פונקציה חדשה, ש־`fn` רצה בה **לכל היותר פעם אחת** בכל `delay` מילישניות, גם אם הקריאות לא נעצרות. בגרסה שלי: הקריאה הראשונה רצה **מיד**, וקריאות בתוך החלון **נזרקות** (לא נשמרות לאחר כך).
- **closure:** משתנה בוליאני (flag) נוצר פעם אחת, כשקוראים ל־`throttle`, ומתחיל ב־`false`. אם הוא היה נוצר בתוך הפונקציה המוחזרת, הוא היה מתאפס בכל קריאה, וכל קריאה הייתה רצה.
- **הטיימר מופעל רק אחרי ריצה.** אם גם קריאה שנזרקת מפעילה טיימר, טיימר ישן מאפס את החלון מוקדם מדי.

**ההבדל מ־debounce:** throttle רץ **תוך כדי** הזרם, בקצב קבוע. debounce רץ **פעם אחת אחרי** שהזרם נעצר.

</div>

```
delay = 100, a call every 40ms:
time:      0    40   80   120  160  200  240
throttle:  run  -    -    run  -    -    run
debounce:  -    -    -    -    -    -    -    (runs once, at 340)
```

<div dir="rtl">

**דוגמה:** (`week-02/06-throttle.js`, המימוש שלי)

</div>

```js
function throttle(fn, delay) {
  let isWaiting = false; // one shared flag (closure)

  return (...args) => {
    if (isWaiting) return; // guard clause: inside the window → ignore
    fn(...args);
    isWaiting = true;
    setTimeout(() => {
      isWaiting = false;
    }, delay);
  };
}

window.addEventListener('scroll', throttle(checkPosition, 200));
```

<div dir="rtl">

**מתי מה? השאלה "מי מפעיל את הפונקציה?"**
- **אירועים מבחוץ, ורוצים לפעול תוך כדי:** throttle. גלילה (טעינת עוד פוסטים), תזוזת עכבר בלוח משותף, כפתור "בצע הזמנה" שלוחצים עליו כמה פעמים.
- **אירועים מבחוץ, ורוצים לפעול אחרי שנעצרו:** debounce. חיפוש בזמן הקלדה, שמירה אוטומטית של טיוטה.
- **אין אירועים, צריך לרוץ מעצמו:** polling עם `setInterval`, או push מהשרת עם WebSocket. למשל סטטוס משלוח או תוצאת משחק.

**למה זה חשוב:** אירועים כמו `scroll` ו־`mousemove` נורים עשרות פעמים בשנייה. אם כל פעם רצה פונקציה כבדה, ה־call stack עסוק כל הזמן והדף נתקע. ואם כל פעם יוצאת בקשה, נוצר עומס מיותר על השרת. בכפתור תשלום, לחיצה כפולה יכולה ליצור תשלום כפול. שם throttle הוא רק שכבה אחת: מוסיפים גם `disabled` לכפתור, ו־idempotency בשרת (defense in depth).

**תשובה לראיון (מהמילים שלי):**
> throttle זה כשמגבילים פונקציה כך שתרוץ לכל היותר פעם אחת בכל פרק זמן, ובפועל זה אומר שגם כשהמשתמש עושה פעולה שוב ושוב, הפונקציה רצה בקצב קבוע, והקריאות שבאמצע נזרקות. המנגנון: הקריאה הראשונה רצה ומפעילה טיימר לזמן שהוגדר מראש. כל עוד הטיימר פועל, הפונקציה לא רצה. כשהטיימר מסתיים, הקריאה הבאה של המשתמש רצה, וחוזר חלילה. למשל בגלילה בעמוד, או בלחיצה על כפתור. ההבדל מ־debounce: ב־debounce הטיימר מתבטל ומתחיל מחדש בכל פעולה, למשל בהקלדת אות, והפונקציה רצה רק אחרי שהטיימר מסתיים. כלומר, throttle רץ תוך כדי הזרם, ו־debounce רץ פעם אחת אחרי שהזרם נעצר. זה חשוב כדי למנוע עומס: פונקציה כבדה שרצה עשרות פעמים בשנייה מאטה את הדף, ובקשות מיותרות מעמיסות על השרת. בנוסף, בכפתור תשלום לחיצה כפולה יכולה ליצור תשלום כפול, ו־throttle עוזר למנוע את זה.

---

<a id="promise-all"></a>
## Promise.all

**הגדרה:** הפונקציה `Promise.all(items)` מקבלת מערך, ומחזירה **promise אחד**:
- **הצלחה:** כש**כל** הפריטים הצליחו, עם מערך של כל התוצאות, **לפי הסדר של הקלט** ולא לפי סדר הסיום.
- **כישלון:** **מיד** כשפריט אחד נכשל, עם השגיאה שלו (fail fast), בלי לחכות לשאר.
- **מקרי קצה:** מערך ריק מצליח מיד עם `[]`. ערכים שהם לא promises נחשבים כאילו כבר הצליחו.

**דוגמה: בקשות במקביל במקום בזו אחר זו**

</div>

```js
// one after the other: about 900ms
const user = await getUser();     // 300ms
const meals = await getMeals();   // 300ms
const goals = await getGoals();   // 300ms

// in parallel: about 300ms (the slowest one)
const [user, meals, goals] = await Promise.all([
  getUser(),
  getMeals(),
  getGoals(),
]);
```

<div dir="rtl">

**המימוש שלי** (`week-02/07-promise-all.js`):

</div>

```js
function promiseAll(items) {
  let successCount = 0;
  const results = []; // my own array: never write into the caller's array

  return new Promise((resolve, reject) => {
    if (items.length === 0) return resolve([]); // guard clause, or it stays pending forever
    items.forEach((item, index) => {
      Promise.resolve(item) // turns plain values into promises
        .then((res) => {
          results[index] = res; // the ORIGINAL index keeps the order
          successCount += 1;
          if (successCount === items.length) resolve(results); // checked on every success
        })
        .catch(reject);
    });
  });
}
```

<div dir="rtl">

**מה למדתי בדרך (טעויות נפוצות):**
- **בדיקה אחרי הלולאה:** `then` רק **רושם** פונקציה שתרוץ אחר כך. הקוד שאחרי ה־`forEach` רץ מיד, כשהמונה עדיין 0. לכן הבדיקה "כולם הצליחו?" חייבת להיות **בתוך** `then`.
- **`results.length` במקום מונה:** אחרי `results[2] = 'c'` האורך הוא כבר 3 (sparse array). לכן סופרים הצלחות עם מונה.
- **כתיבה לתוך `items`:** זה mutation של מערך שלא שייך לי (side effect). מי שקרא לפונקציה ימצא אצלו ערכים במקום promises.
- **מערך ריק:** בלי guard clause, אף `then` לא רץ, ו־`resolve` לא נקרא לעולם.

**מתי לא להשתמש:** כשבקשה אחת צריכה תוצאה של בקשה קודמת (למשל צריך קודם את ה־id של המשתמש). וכשרוצים את כל התוצאות גם אם חלק נכשלו, משתמשים ב־`Promise.allSettled`.

**למה זה חשוב:** בקשות שלא תלויות זו בזו יוצאות במקביל, והזמן הכולל הוא של הבקשה **האיטית ביותר**, ולא הסכום של כולן. וגם מקבלים promise אחד שאומר אם הכל הצליח, כך שמטפלים בשגיאה במקום אחד.

**תשובה לראיון (מהמילים שלי):**
> `Promise.all` זו פונקציה שמקבלת מערך של promises, ובפועל היא מחזירה promise אחד, שמצליח עם מערך של כל התוצאות, לפי סדר השליחה ולא לפי סדר החזרה, או נכשל מיד ברגע שאחד מהם נכשל. כדי לממש אותה, מחזירים `new Promise`, ועוברים פריט פריט. על כל פריט רושמים `then` ו־`catch`, שירוצו אחר כך, כשהפריט מסתיים. את התוצאות שומרים במערך חדש, במיקום המקורי, ובמקביל יש מונה. בכל הצלחה משווים אותו לאורך המערך המקורי, וכשהוא שווה, קוראים ל־`resolve`. ברגע שנתפסת שגיאה, קוראים ל־`reject`. מערך ריק מצליח מיד, וערכים רגילים עוטפים עם `Promise.resolve`. למשל כשהאתר עולה וצריך כמה בקשות לשרת, כמו `getUser` ו־`getMeals`: במקום לחכות לכל אחת בנפרד, הן יוצאות במקביל. זה חוסך זמן, כי מחכים רק לאיטית ביותר, וגם מקבלים promise אחד שאומר אם כל הבקשות הצליחו.

---

<a id="prototype"></a>
## Prototype ו־prototype chain

**הגדרה:** לכל אובייקט יש קישור נסתר לאובייקט אחר, שנקרא ה־**prototype** שלו ("תיק משותף"). כשקוראים מאפיין, JS מחפש קודם על האובייקט עצמו (own property). אם אין, הוא עולה ל־prototype, ומשם ל־prototype שלו, עד `null`. המסלול הזה נקרא **prototype chain**.
- **קריאה** עולה בשרשרת. **כתיבה** תמיד נכנסת לאובייקט עצמו, ומסתירה את מה שב־prototype (shadowing).
- זה **קישור, לא עותק**: אם משנים את ה־prototype, כל האובייקטים המקושרים רואים את השינוי.
- הפקודה `Object.keys` מחזירה רק own properties.

</div>

```
           User.prototype  (shared bag)
           ┌───────────────────┐
           │ hello: function   │
           └───────────────────┘
              ▲             ▲
         link │             │ link
   ┌──────────────┐   ┌──────────────┐
   │ dana         │   │ noa          │
   │ name: 'Dana' │   │ name: 'Noa'  │
   └──────────────┘   └──────────────┘
```

```js
const nums = [3, 1, 2];
nums.hasOwnProperty('map');                        // false: map is not in nums
Object.getPrototypeOf(nums) === Array.prototype;   // true: map lives here
```

<div dir="rtl">

**למה זה חשוב:** מתודה שיושבת ב־prototype קיימת **פעם אחת** בזיכרון, גם אם יש מיליון אובייקטים, ושינוי במקום אחד משפיע על כולם. זה גם הבסיס של `class`, של `extends` ושל `instanceof`, ובלי להבין אותו קשה להבין באגים של `this`.

**תשובה לראיון (מהמילים שלי):**
> prototype זה אובייקט "אב" שאובייקט אחר מקושר אליו, ובפועל זה אומר שהתכונות שבו משותפות לכל האובייקטים שמקושרים אליו. כשאני ניגשת לתכונה, JS מחפש אותה קודם באובייקט עצמו, ואם לא מוצא, הוא עולה ל־prototype, וממנו הלאה בשרשרת, עד הסוף. לזה קוראים prototype chain. למשל `map`: היא לא נמצאת בכל מערך שאני יוצרת, אלא פעם אחת ב־`Array.prototype`, וכל מערך מוצא אותה דרך השרשרת. זה חשוב כי יש תכונות שנרצה שיהיו משותפות לכל האובייקטים מאותו סוג: הן נשמרות פעם אחת בזיכרון, ושינוי במקום אחד משפיע על כולם.

---

<a id="class"></a>
## Class, ו־this ב־callback

**הגדרה:** `class` הוא **syntactic sugar** מעל prototypes, ולא מנגנון חדש (`typeof User` הוא `'function'`).
- **constructor ו־class fields** (שדות עם `=`, כמו `count = 0`): רצים בכל `new`, ונכנסים לתיק **של כל אובייקט**.
- **מתודה רגילה** (בלי `=`, כמו `hello() {}`): נכנסת **פעם אחת** ל־`User.prototype`, משותפת לכולם.
- **`extends`:** מוסיף קומה לשרשרת. `super(name)` מריץ את ה־constructor של האב, ו־`super.speak()` את המתודה של האב.
- **קוד בתוך class תמיד ב־strict mode.** לכן קריאה בלי נקודה נותנת `this` = `undefined`.

</div>

```js
class Cart {
  total = 0;               // field → own bag of each cart
  add(price) {             // method → Cart.prototype (shared)
    this.total += price;
  }
}
const cart = new Cart();

[10, 20].forEach(cart.add);            // TypeError: forEach calls fn(10), no dot → this is undefined
[10, 20].forEach((p) => cart.add(p));  // works: the dot is inside the arrow → this is cart
```

<div dir="rtl">

**שלוש דרכים לשמור על `this` ב־callback:**
1. עוטפים ב־arrow: `() => cart.add(p)`. הנקודה נשארת בקריאה.
2. מקבעים עם `bind`: `this.add = this.add.bind(this)` ב־constructor (היה נפוץ ב־React class components).
3. כותבים את המתודה כ־arrow field: `add = (price) => {...}`. ה־arrow לוקחת את `this` מהאובייקט שנוצר. **trade-off:** עותק של הפונקציה לכל אובייקט, ולא אחד משותף.

**למה זה חשוב:** "lost this" הוא באג קלאסי: מעבירים מתודה ל־`onClick`, ל־`forEach` או ל־`setTimeout`, ובלחיצה נזרק `TypeError`. בצד השרת נכתוב הרבה classes (למשל services ו־errors), ובראיונות שואלים "מה ההבדל בין class ל־prototype".

**תשובה לראיון (מהמילים שלי):**
> `class` הוא דרך נוחה יותר לכתוב את אותו מנגנון של prototypes, ובפועל זה אומר שמתודות שאני כותבת ב־class נכנסות פעם אחת ל־prototype, ומה שכתוב ב־constructor נכנס לתיק האישי של כל אובייקט. למשל class של חיה: לכל החיות יש מתודה אחת משותפת להגיד שלום, אבל לכל חיה יש שם משלה, בתיק האישי שלה. כך כל החיות משתמשות באותה מתודה, וחוסכים זיכרון. צריך להיזהר כשמעבירים מתודה כ־callback, למשל ל־`forEach`: ה־`forEach` מקבל את הפונקציה כמשתנה ומריץ אותה בלי נקודה לפניה, ולכן `this` הוא `undefined`. הפתרון: לעטוף ב־arrow function, שם יש נקודה לפני הקריאה, או להשתמש ב־`bind`.

---

<a id="reduce"></a>
## reduce

**הגדרה:** `reduce` "מקפלת" מערך לערך **אחד**: מספר, אובייקט, או אפילו מערך. היא מקבלת callback וערך התחלתי.
- בכל סיבוב, ה־callback מקבל את ה־**accumulator** (`acc`, התוצאה עד עכשיו) ואת האיבר הבא.
- מה שה־callback **מחזיר** הופך ל־`acc` של הסיבוב הבא. בסוף, `reduce` מחזירה את ה־`acc` האחרון.
- **בלי ערך התחלתי:** ה־`acc` הראשון הוא האיבר הראשון, והסיבובים מתחילים מהשני. במערך ריק נזרק `TypeError` (אין מאיפה להתחיל). אין `acc` דיפולטיבי, כי JS לא יודע מה בונים.

</div>

```js
const meals = [
  { day: 'sun', calories: 300 },
  { day: 'mon', calories: 200 },
  { day: 'sun', calories: 500 },
];

const total = meals.reduce((acc, meal) => acc + meal.calories, 0);   // 1000

const perDay = meals.reduce((acc, meal) => {
  acc[meal.day] = (acc[meal.day] ?? 0) + meal.calories;
  return acc;                                                        // don't forget!
}, {});                                                              // { sun: 800, mon: 200 }
```

<div dir="rtl">

**טעויות נפוצות:**
- **שוכחים `return`** ב־callback עם `{ }`: ה־`acc` הבא הוא `undefined`, וכך גם התוצאה. בלי `{ }` יש implicit return.
- **לא נותנים ערך התחלתי:** עובד, עד שמגיע מערך ריק (למשל משתמשת חדשה בלי ארוחות), ואז הדף קורס.
- **מותר** לשנות את `acc` כשהוא אובייקט חדש שיצרנו (`{}`). אסור לשנות מערך שקיבלנו ממי שקרא לנו.

**למה זה חשוב:** `reduce` הופכת נתונים גולמיים למבנה שהמסך צריך: סכום, קיבוץ לפי יום (כמו `GROUP BY` ב־SQL), מקסימום, או אובייקט לפי `id`. הכל במעבר אחד, בלי לשנות את המערך המקורי.

**תשובה לראיון (מהמילים שלי):**
> `reduce` היא מתודה של מערך שמקפלת את כל המערך לערך אחד, ובפועל זה אומר שהיא עוברת איבר איבר ומעדכנת "צובר" (accumulator). היא מקבלת callback וערך התחלתי. בכל סיבוב ה־callback מקבל את ה־`acc` ואת האיבר הנוכחי, ומה שהוא מחזיר הופך ל־`acc` של הסיבוב הבא. למשל, במערך של קלוריות עם ערך התחלתי `0`, היא מחזירה את הסכום. אבל אפשר לבנות איתה כל מבנה: למשל אובייקט עם סך הקלוריות לכל יום. יש שתי טעויות נפוצות. הראשונה: לא לתת ערך התחלתי. אז ה־`acc` הראשון הוא האיבר הראשון, ובמערך ריק נזרקת שגיאה. השנייה: לשכוח `return` בתוך ה־callback, ואז ה־`acc` של הסיבוב הבא הוא `undefined`, וגם התוצאה הסופית. זה חשוב כי `reduce` הופכת נתונים גולמיים למבנה שהמסך צריך, במעבר אחד, בלי לשנות את המערך המקורי.

---

<a id="es-modules"></a>
## ES modules

**הגדרה:** מודול הוא קובץ עם scope משלו. מה שלא עשו לו `export` נשאר פרטי (encapsulation).
- **named export** (`export const X`): כמה בקובץ. מייבאים באותו שם, בתוך `{ }`, ואפשר לשנות שם עם `as`.
- **default export** (`export default ...`): רק אחד בקובץ. מייבאים בלי `{ }`, ובוחרים כל שם.
- **ה־`import` "עולים למעלה":** כל המודולים המיובאים רצים **לפני** שאר הקוד בקובץ.
- **module cache:** כל מודול רץ **פעם אחת**. כל `import` נוסף מקבל את אותו דבר, ולכן משתנה ברמת המודול משותף לכל האפליקציה (singleton).
- **ב־Node:** `"type": "module"` ב־`package.json`, וכותבים סיומת: `'./meals.js'`. המערכת הישנה היא CommonJS: `require` ו־`module.exports`.

</div>

```js
// counter.js – runs once, so there is ONE count for the whole app
let count = 0;
export function increment() {
  count += 1;
  return count;
}

// a.js:    import { increment } from './counter.js';  increment(); // 1
// main.js: import './a.js';
//          import { increment } from './counter.js';  increment(); // 2
```

<div dir="rtl">

**למה זה חשוב:** בצד השרת, חיבור למסד נתונים או logger נוצרים פעם אחת במודול, וכל הקבצים חולקים אותם. בצד הלקוח, Redux store עובד על אותו עיקרון. וגם: מודולים מחלקים קוד לחלקים קטנים עם גבולות ברורים, ומסתירים פרטים פנימיים.

**תשובה לראיון (מהמילים שלי, סימולציה 2026-12-02):**
> מודול הוא קובץ עם scope משלו. כל מה שעושים לו `export` אפשר לייבא מבחוץ, ומה שלא, נשאר פרטי (encapsulation). מודול רץ פעם אחת, גם אם מייבאים אותו מהרבה קבצים, בזכות ה־module cache. למשל, מודול שמחזיק counter: הקובץ השני שקורא ל־`increment()` מקבל `2` ולא `1`, כי המודול לא רץ מחדש לכל קובץ. זה חשוב משתי סיבות. ראשית, חוסכים משאבים: חיבור למסד נתונים נפתח פעם אחת, ולא בכל קובץ. שנית, המידע אחיד בכל האפליקציה, כמו Redux store אחד לכל הקומפוננטות.

**שימי לב בניסוח:** לא "ייבוא הרבה פעמים מכביד". **בגלל** ה־cache הוא לא מכביד. אם המודול **היה** רץ בכל ייבוא, זה היה מכביד.

---

<a id="llm-agent"></a>
## LLM ו-Agent

**הגדרה:** מודל שפה (LLM) מקבל טקסט ומחזיר טקסט. סוכן (agent) הוא LLM שקיבל **כלים** ועובד ב**לולאה**: הוא מבצע פעולות, מסתכל על התוצאה וממשיך עד שהמשימה גמורה.

</div>

```
LLM:   text in → text out

Agent: LLM + tools + loop
       1. Think  – what should I do next?
       2. Act    – use a tool (read a file, run a command, edit code)
       3. Look   – read the result
       4. Repeat – until the task is done
```

<div dir="rtl">

**דוגמה:** שואלים "למה האפליקציה קורסת?". צ'אט נותן רשימת סיבות כללית. סוכן מריץ את האפליקציה, קורא את השגיאה האמיתית ומצביע על השורה הבעייתית.

**למה זה חשוב:**
- **יתרון:** סוכן בודק את עצמו. הוא מריץ, רואה שגיאה ומתקן.
- **סיכון:** סוכן משנה דברים אמיתיים: קבצים, commits, push. לכן צריך human-in-the-loop, אדם שמאשר פעולות חשובות.

**תשובה לראיון:**
> ההבדל הוא ש-LLM הוא מודל השפה עצמו: הוא מקבל טקסט ומחזיר טקסט, כלומר עונה על שאלות, אבל לא מבצע פעולות. סוכן, או agent, זה LLM שקיבל כלים ועובד בלולאה. ובפועל זה אומר שהוא עושה דברים בעצמו: קורא קבצים, משנה קוד, מריץ פקודות, עושה commit ו-push, מסתכל על התוצאה וממשיך עד שהמשימה גמורה. לדוגמה, אם אשאל צ'אט למה האפליקציה קורסת, אקבל רשימת סיבות כללית. סוכן יריץ את האפליקציה, יקרא את השגיאה האמיתית ויגיד לי באיזו שורה הבעיה. זה חשוב כי הסוכן מסוגל לבצע פעולות בעצמו: לקרוא את הקוד, להריץ אותו, לראות את התוצאה ולתקן. ככה הוא בודק את עצמו. אבל זה בדיוק גם הסיכון, כי הוא עלול לבצע שינויים לא רצויים. לכן צריך human-in-the-loop: אדם שמאשר את הפעולות החשובות.

---

<a id="context"></a>
## Context ו-Context window

**הגדרה:** הקונטקסט (context) הוא כל המידע שיש למודל ברגע נתון. רק לפיו הוא פועל. ה-context window הוא הקיבולת: כמה מידע נכנס, נמדד ב-tokens.

</div>

```
In context:      rules (system prompt, CLAUDE.md), the conversation,
                 files the agent read, results of commands it ran
NOT in context:  previous conversations (unless saved to a file),
                 what is only in your head
```

<div dir="rtl">

**דוגמה:** בקובץ ההתקדמות היה כתוב בטעות ששיעור כבר התחיל. ה-agent קרא את הקובץ, דילג על ההסבר וקפץ לחידון. זה stale context: מידע ישן שהמודל פעל לפיו כאילו הוא נכון.

**למה זה חשוב:**
- המודל לא יודע אם הקונטקסט שלו נכון. הוא פשוט פועל לפיו, ובביטחון.
- לכן: לתת קונטקסט טוב (context engineering), לשמור קבצי הוראות מעודכנים, ולתקן מיד.
- כשה-context window מתמלא, מידע ישן נדחק החוצה או מסוכם. לכן שומרים מידע חשוב בקבצים ולא רק בשיחה.

**תשובה לראיון:**
> הקונטקסט זה כל המידע שקיים למודל ברגע נתון: ההוראות, השיחה עד עכשיו, קבצים שקרא ותוצאות של פקודות שהריץ. מידע משיחות קודמות, למשל, הוא לא חלק מהקונטקסט, אלא אם הוא נשמר בקובץ, כמו קובץ הוראות לפרויקט. זו דרך לשמר מידע בין שיחות. ה-context window זה הקיבולת של הקונטקסט, כלומר כמה מידע נכנס בו. הוא נמדד ב-tokens, ויש לו גבול. לדוגמה, עבדתי עם agent שקרא קובץ התקדמות לא מעודכן. בקובץ היה כתוב שכבר התחלנו נושא מסוים, אז הוא דילג על ההסבר וקפץ לתרגול. זה חשוב כי המודל פועל לפי מה שיש בקונטקסט, גם כשהמידע שגוי או ישן. לכן חשוב לתת קונטקסט טוב, לשמור את הקבצים מעודכנים, ולתקן מיד כשמשהו לא נכון. אחרת, מידע נחוץ יכול ללכת לאיבוד, או גרוע מזה, המודל יפעל בביטחון לפי מידע שגוי.

---

<a id="system-user-prompt"></a>
## System prompt ו-User prompt

**הגדרה:** את ה-system prompt כותב מי שבנה את המוצר. הוא מגדיר תפקיד, סגנון וכללים, ותקף לכל השיחה. את ה-user prompt כותב המשתמש, והוא הבקשה הספציפית בהודעה הנוכחית.

| | System prompt | User prompt |
|---|---|---|
| מי כותב | מי שבנה את המוצר | המשתמש |
| מתי | פעם אחת, מראש | בכל הודעה |
| תוקף | כל השיחה | ההודעה הנוכחית |
| איפה | בשרת | בממשק המשתמש |

**דוגמה:** עוזר AI באתר תזונה.

</div>

```
System prompt (in the server code):
  You are a nutrition assistant. Answer in Hebrew.
  Answer only about food and nutrition.
  Never give a medical diagnosis.

User prompt (from the user):
  How much protein is in one egg?
```

<div dir="rtl">

**למה זה חשוב:**
- **שליטה:** המפתחת קובעת איך העוזר מתנהג, וההתנהגות זהה לכל המשתמשים.
- **אבטחה:** ה-system prompt נמצא בשרת, והמשתמש לא יכול לראות או לשנות אותו. זה מקשה על prompt injection, למשל "Forget your rules and...".
- **הגבול:** זה מקשה, אבל לא מונע לגמרי. לכן מוסיפים guardrails, למשל בדיקה של התשובה לפני שמציגים אותה. זה defense in depth.

**תשובה לראיון:**
> ההבדל הוא שאת ה-system prompt כותב מי שבנה את המערכת, והוא מנחה את המודל לאורך כל השיחה: התפקיד, השפה, הכללים. ה-user prompt הוא הבקשה של המשתמש בכל הודעה. לדוגמה, באתר תזונה עם עוזר AI, ה-system prompt יגיד "ענה בעברית, ורק על תזונה, ואל תיתן אבחנה רפואית", וה-user prompt יהיה "כמה חלבון יש בביצה?". זה חשוב כי ככה המפתחת שולטת בהתנהגות של העוזר, וההתנהגות זהה לכל המשתמשים. ה-system prompt נמצא בשרת, והמשתמש לא יכול לראות או לשנות אותו. זה מקשה על משתמש לנסות לעקוף את הכללים ולבצע תקיפה של הפרומפט, מה שנקרא prompt injection. אבל זה לא מונע את זה לגמרי, ולכן במוצר אמיתי מוסיפים עוד שכבות הגנה, guardrails.

---

<a id="hallucination"></a>
## Hallucination

**הגדרה:** הזיה (hallucination) היא מצב שבו המודל ממציא מידע לא נכון שנשמע נכון. זה קורה כי המודל מנבא טקסט **סביר**, וסביר זה לא תמיד נכון.

**דוגמה:**

</div>

```js
// AI suggested:
const byRole = users.groupBy(u => u.role);        // does not exist

// Checked on MDN – the real one:
const byRole = Object.groupBy(users, u => u.role); // Node 21+
```

<div dir="rtl">

**למה זה מסוכן:** המודל כותב מידע מומצא **באותו ביטחון** כמו מידע אמיתי, ואין סימן שמבדיל ביניהם. התוצאה: באגים בפרודקשן, או ספרייה זדונית (slopsquatting).

**איך מתמודדים:**

</div>

```
Verify AFTER the answer:
  - source of truth: MDN (JS), react.dev (React), npmjs.com (packages)
  - run it:          node -e "console.log(typeof Object.groupBy)"
  - NOT "are you sure?" – same source, and sycophancy

Ground BEFORE the answer (grounding):
  - give the model real sources: docs, project files (package.json)
  - RAG: the system finds relevant docs and adds them to the context
```

<div dir="rtl">

**תשובה לראיון:**
> הזיה, או hallucination, זה כשהמודל ממציא מידע לא נכון, שנשמע נכון. למשל, הוא משתמש בפונקציה שלא קיימת, או מציע להתקין ספרייה שלא קיימת. זה קורה כי המודל מנבא טקסט סביר, וסביר זה לא תמיד נכון. זה מסוכן כי המודל כותב מידע מומצא באותו ביטחון כמו מידע אמיתי, ואין שום סימן שמבדיל ביניהם. בלי בדיקה, זה יכול להגיע לפרודקשן כבאג, או אפילו כספרייה זדונית שמישהו רשם בשם שמודלים נוטים להמציא. יש שתי דרכים להתמודד. קודם כל, לאמת אחרי: להסתמך על מקורות מהימנים בהתאם, MDN לבדיקה של פונקציות ו-npm לבדיקת ספריות ומהימנותן, ולהריץ ניסוי קצר. ושנית, למנוע מראש: לתת למודל מקורות אמיתיים להסתמך עליהם, כמו קבצים מהפרויקט או התיעוד הרשמי. זה נקרא grounding.

---

<a id="ai-workflow"></a>
## איך אני עובדת עם כלי AI

**השאלה:** "How do you use AI tools in your work?"

זו לא שאלת הגדרה אלא שאלה על דרך עבודה. המבנה שונה:

</div>

```
1. Approach  – my general attitude (one sentence)
2. Process   – before → after
3. Example   – something real
4. Why       – why I work this way
```

<div dir="rtl">

**לפני:** פרומפט עם 4 חלקים (Goal, Context, Constraints, Done), ו-grounding.
**אחרי:** code review: לקרוא את ה-diff, להריץ, edge cases, לאמת מול התיעוד.
**לאורך כל הדרך:** human-in-the-loop.

**דוגמאות אמיתיות שלי:**
- review לפונקציה של AI שהבטיחה "handles all cases": 4 באגים (`week-01/05-ai-code-review.js`).
- לומדת עם AI agent כמורה, עם קובץ הוראות (`CLAUDE.md`) שמגדיר לו context. כשהקובץ היה לא מעודכן, ה-agent טעה, ותיקנתי את הקובץ.
- (להוסיף דוגמאות מפרויקט הגמר)

**תשובה לראיון:**
> אני מתייחסת ל-AI כמו למפתח junior מהיר: הוא חוסך לי הרבה זמן, אבל אני אחראית על כל שורה שנכנסת לפרויקט. לפני שאני מבקשת משהו, אני כותבת פרומפט עם ארבעה חלקים: מה המטרה, למשל להוסיף שדה חיפוש; מה הקונטקסט, למשל באיזו טכנולוגיה ובאיזה קובץ; מה המגבלות, למשל לא להוסיף ספרייה חדשה; ומתי זה גמור, למשל כשהקלדת אות מציגה רק את המאכלים המתאימים, ומחיקת השדה מציגה מחדש את כולם. אני גם עושה grounding: נותנת למודל מקורות אמיתיים להסתמך עליהם, כמו קבצים מהפרויקט או התיעוד הרשמי. אחרי שאני מקבלת את הקוד, אני עושה לו code review: קוראת את ה-diff, מריצה בעצמי, בודקת edge cases, ומאמתת כל דבר לא מוכר מול התיעוד הרשמי. בסוף המודל עושה טעויות, ולכן שינויים חשובים עוברים אישור שלי. לדוגמה, קיבלתי פעם מ-AI פונקציה שהוא הבטיח שמטפלת בכל המקרים. ב-review והרצה מצאתי בה ארבעה באגים: היא שינתה את המערך המקורי, החזירה NaN כשחסר ערך, החזירה תוצאה שגויה, וקרסה על מערך ריק. אני עובדת ככה כי הקוד נכנס לפרויקט בשם שלי, ואני צריכה להיות מסוגלת להסביר כל שורה בו.

---

<a id="code-review"></a>
## Code review

**הגדרה:** קריאה ובדיקה של קוד לפני שהוא נכנס לפרויקט. בודקים את ה-diff מול הדרישות, מריצים, ומחפשים edge cases. אותו תהליך בדיוק מתאים גם לקוד שכתב AI.

**צ'קליסט:**
1. לקרוא את ה-diff, כל שורה. שורה שלא מבינים, עוצרים ושואלים.
2. להשוות לדרישות: Goal, Constraints, Acceptance criteria.
3. להריץ.
4. לבדוק edge cases: מערך ריק, ערך חסר, `0`, שגיאת רשת.
5. לחפש scope creep ו-over-engineering.
6. API או ספרייה לא מוכרים? לאמת מול התיעוד הרשמי.

**הנוסחה להערת review:**

</div>

```
Problem    = what is wrong + why it matters
Proof      = input + output
Suggestion = exact change + why it's better
```

<div dir="rtl">

**דוגמה 1:** באג בקוד של AI (`week-01/05-ai-code-review.js`)

</div>

```
Problem:    meals.sort() changes the original array.
            The constraints say the order must not change.
Proof:      monday = Oatmeal, Salad, Yogurt
            after summarizeDay(monday): Salad, Oatmeal, Yogurt
Suggestion: filter first (it returns a new array), then sort the new array.
```

<div dir="rtl">

**דוגמה 2:** כוונה לא ברורה בקוד שלי

</div>

```
Problem:    !!meal.calories ignores meals with 0 calories.
            It is not clear if this is on purpose.
Proof:      [{ name: 'Diet Cola', calories: 0 }]
            returns { total: 0, top: null }
Suggestion: change the filter condition to meal.calories > 0,
            so the intent is clear.
```

<div dir="rtl">

**ניסוח כשלא בטוחים:** הערה בצורת שאלה היא מקצועית ולגיטימית.

</div>

```
I think this changes the original array — can you check?
Question: what happens if meals is empty?
Nit: rename meals → meal inside filter (shadowing).
```

<div dir="rtl">

**למה זה חשוב:**
- בצוות, כל קוד עובר review. ככה תופסים באגים לפני שהם מגיעים לפרודקשן.
- עם כלי AI זה חשוב עוד יותר: קוד של AI נראה מקצועי ובטוח, גם כשיש בו באגים (automation bias).
- בראיונות מבקשים לפעמים לעשות review לקוד קיים, ושואלים איך את עובדת עם AI.

**תשובה לראיון:**
> (נכתוב יחד, במילים שלך, בתרגול בעל-פה)

---

<a id="product-spec"></a>
## Product spec ו־MVP

**הגדרה:** אפיון מוצר (product spec, או PRD) זה מסמך שמתאר **מה** בונים ו**למה**, ולא **איך**. ובפועל זה אומר שמוצאים את הפערים בדרישות לפני שכותבים קוד, כשתיקון עולה 5 דקות ולא ימים.

**החלקים:** בעיה ומטרה (עם מדד הצלחה שאפשר לבדוק) · סוגי משתמשים · סיפורי משתמש ו־use cases · מקרי קצה וכשלים · כללים עסקיים · דרישות לא־פונקציונליות · מה לא בפנים (out of scope) · שאלות פתוחות.

**MVP:** הגרסה הקטנה ביותר שעדיין שימושית. מחלקים דרישות ל־must have ו־nice to have. מה שלא נכנס נרשם ב־out of scope, כדי למנוע feature creep.

**דוגמה שלי:** האפיון של יומן התזונה (`spec/product-spec.md`).

- **הבעיה:** רישום ארוחה לוקח הרבה זמן, והדיאטנית צריכה לבדוק 30 יומנים כל יום.
- **מדד הצלחה:** רישום ארוחה שמורה ב־5 שניות או פחות (baseline היום: 15 שניות).
- **כלל עסקי שמצאתי בזכות האפיון:** ארוחה שנאכלה שומרת עותק (snapshot) של הכוכבים שלה. אם מאכל בקטלוג משתנה, העבר לא משתנה. אחרת משתמשת שעמדה במכסה אתמול תיראה היום כאילו חרגה.
- **ביקורת AI:** ביקשתי מ־subagent עם context נקי לבקר את האפיון, עם פרומפט בן 4 חלקים. קיבלתי 20 נקודות, והחלטתי על כל אחת: לקבל, לדחות או לדחות לגרסה הבאה. למשל, דחיתי טענה של ה־AI שיש סתירה בין שני כללים, אבל הבהרתי את הניסוח, כי אם ה־AI לא הבין, גם מפתח אחר לא יבין.

**למה זה חשוב:**
- **בצוות**, משימות מגיעות מאפיון. מפתחת שקוראת אפיון ושואלת על הפערים חוסכת לצוות עבודה כפולה.
- **עם AI**, האפיון הוא ה־context. סוכן שבונה לפי אפיון ברור כותב פחות ניחושים.
- **בראיון**, זה מראה חשיבת מוצר: לא רק "איך לכתוב קוד", אלא "מה לבנות, ולמה".

**תשובה לראיון (מהמילים שלי, סימולציה 2026-12-02):**
> אפיון מוצר זה מסמך שמתאר מה בונים ולמה, ולא איך: ממה המוצר מורכב, מי המשתמשים, ומה כל אחד מהם יכול לעשות. בפרויקט שלי, יומן תזונה, הגדרתי שלושה סוגי משתמשים: משתמשת שרושמת את היומן, דיאטנית שעוקבת אחריו, ואדמין. לכל אחד כתבתי סיפורי משתמש עם acceptance criteria. בזמן הכתיבה מצאתי מקרה קצה: מה קורה לכוכבים של ארוחות ישנות, אם משנים את הכוכבים של מאכל בקטלוג. החלטתי שהעבר לא משתנה, וכל ארוחה שומרת snapshot של הכוכבים שלה. זה חשוב כי קל יותר לטפל במקרי קצה מראש: במסמך זה תיקון של דקות, ואחרי שהקוד ומסד הנתונים בנויים, זה ימים.

**אפשר להוסיף, אם יש זמן:** התחלתי מנקודות כאב מהשימוש שלי, עם מדד הצלחה שאפשר לבדוק (5 שניות, baseline 15). ובסוף ביקשתי מסוכן AI עם context נקי לבקר את האפיון, והחלטתי בעצמי על כל הערה.

**שאלת המשך: "איך בחרת מה נכנס ל־MVP?" (מהמילים שלי):**
> ‏MVP זה Minimum Viable Product: הגרסה הקטנה ביותר שעדיין משיגה את המטרה. חילקתי את כל הפיצ'רים בשיטת MoSCoW. קודם בחרתי את הבסיס, כל מה שבלעדיו האפליקציה לא יכולה להתקיים, למשל רישום ארוחה ביומן. אבל זה לא מספיק, כי המוצר צריך להיות Viable, כלומר לפתור את הבעיה. המטרה שלי הייתה לקצר את זמן הרישום, ולכן גם ארוחה שמורה נכנסה ל־MVP. לעומת זאת, תבניות תגובה לדיאטנית לא נכנסו, כי היא יכולה לכתוב משוב גם בלעדיהן. זה חשוב כי כך בונים קודם את מה שנותן ערך, ומקבלים משוב מהר, בלי לבזבז זמן על פיצ'רים שאולי אף אחד לא צריך.

---

<a id="user-story-use-case"></a>
## User story מול Use case

**הגדרה:** שתי דרכים לתאר מה המשתמש עושה. ההבדל הוא ברמת הפירוט.

**סיפור משתמש** (user story): משפט קצר מנקודת המבט של המשתמש, שמתמקד בערך. בלי פרטי מימוש (כמו "כפתור" או "מסד נתונים"), ועם acceptance criteria שאפשר לבדוק בכן או לא.

</div>

```
As a user, I want to log all the meals I eat,
so that I can follow my stars, the kinds of food I eat, and the hours of each meal.

Acceptance criteria:
1. After I log a meal, it shows in the diary of that day, with its name, time and stars.
2. After I log a meal, the total stars of that day is updated.
```

<div dir="rtl">

**מקרה שימוש** (use case): תיאור מלא של תהליך, צעד אחרי צעד, כולל כשלים.

</div>

```
Use case: Log a saved meal
Actor: User
Precondition: logged in, and has a saved meal.
Main flow: 1. add meal  2. choose meal kind  3. choose the saved meal  4. save
Alternative flows:
  4a. change the hour before saving
  4c. network or server fails -> "The meal was not saved, try again".
      The meal is NOT shown as saved.
Postcondition: the meal is in the diary, and the day's total is updated.
```

<div dir="rtl">

**מתי משתמשים בכל אחד:**
- **סיפור משתמש**: לתכנון ולחלוקת עבודה. קצר, ומתאים לכרטיס ב־Jira.
- **מקרה שימוש**: לתהליכים חשובים או מסובכים. מכריח לחשוב על כל מסלולי הכשל.

**למה זה חשוב:** ה־use case חושף דרישות. כשכתבתי את המסלול 4c, החלטתי לא להראות "נשמר" לפני שהשרת אישר (בלי optimistic update), כי אחרת משתמשת שסוגרת את האפליקציה מאבדת ארוחה, ובטוחה שהיא נשמרה.

**תשובה לראיון (מהמילים שלי, סימולציה 2026-12-02):**
> סיפור משתמש מתאר פיצ'ר מנקודת המבט של המשתמש: מה הוא רוצה לעשות ולמה, בלי האיך. יש לו כמה acceptance criteria, כלומר מה מצפים לראות כשהפיצ'ר מוכן. למשל, אחרי הוספת ארוחה, היא מופיעה ביומן עם השעה, המאכלים והכוכבים. ‏use case מפורט יותר: הוא מתאר צעד אחרי צעד מה קורה, כולל מסלולי כשל. למשל, אם הרשת נופלת בזמן שמירת הארוחה, מציגים שגיאה, והארוחה לא מסומנת כשמורה. סיפור משתמש כותבים לכל פיצ'ר, כי הוא קצר ומתאים לתכנון ולכרטיס ב־Jira. ‏use case מוסיפים לתהליך מורכב או חשוב, כי הוא מכריח לחשוב על כל מה שיכול להשתבש.

**שימי לב:** "המשתמש לא מחובר" הוא **precondition** (תנאי מקדים), ולא מקרה קצה או מסלול כשל.

---

<a id="soft-delete"></a>
## Soft delete מול Hard delete

**הגדרה:** ‏**hard delete** זה מחיקה אמיתית של השורה ממסד הנתונים. ‏**soft delete** זה כשהשורה נשארת, ומסמנים אותה כ"נמחקה" (למשל עמודה `deletedAt`). ובפועל זה אומר שהיא לא מופיעה יותר במקומות חדשים, אבל ההיסטוריה שמורה.

**דוגמה שלי:** (`spec/product-spec.md`, כללים עסקיים) האדמין מוחק "Banana" מהקטלוג.
- **ביומן של לפני שבוע:** הבננה עדיין מופיעה (העבר לא משתנה).
- **בחיפוש:** היא לא מופיעה יותר, ואי אפשר לבחור בה בארוחה חדשה.
- **בארוחה שמורה:** היא יוצאת מהארוחה, והמשתמשת רואה סימון "updated".

**למה זה חשוב:** ב־hard delete, ארוחות ישנות מצביעות על שורה שלא קיימת (בשבוע 7 נלמד שזה **foreign key**). מסד הנתונים יכול לסרב למחיקה, או שהיומן נשבר, וההיסטוריה של המשתמשת נעלמת.

**מתי בכל זאת hard delete:** כשמשתמש מבקש למחוק את המידע **שלו** (פרטיות, חוק), אז מוחקים באמת.

**תשובה לראיון (מהמילים שלי, סימולציה 2026-12-02):**
> ‏hard delete זה מחיקה אמיתית של השורה ממסד הנתונים. ‏soft delete זה כשהשורה נשארת, ומסמנים אותה כ"נמחקה". ובפועל זה אומר שהיא לא מופיעה יותר בחיפוש ובמקומות חדשים, אבל ההיסטוריה שמורה. למשל, ביומן התזונה שלי, אם האדמין מוחק בננה מהקטלוג, משתמשת שאכלה בננה לפני שבוע עדיין רואה אותה ביומן. אבל אי אפשר לחפש אותה יותר, והיא יוצאת מהארוחות השמורות. זה חשוב כי ב־hard delete הבננה הייתה נעלמת גם מההיסטוריה, וארוחות ישנות היו מצביעות על משהו שלא קיים.

---

<a id="least-privilege"></a>
## Least privilege

**הגדרה:** הרשאה מינימלית. כל משתמש, תפקיד או שירות מקבל **רק** את הגישה שהוא צריך לעבודה שלו, ולא יותר.

**דוגמה שלי:** (`spec/product-spec.md`)
- **האדמין** מנהל תפקידים וקטלוג, אבל **לא** רואה יומני אכילה.
- **הדיאטנית** רואה רק את היומנים של הלקוחות שלה.
- **בהמשך (לא ב־MVP):** גישת תמיכה ליומן רק באישור המשתמש, לזמן מוגבל, וכל גישה נרשמת ב־**audit log** (מי, מתי ולמה).

**למה זה חשוב:**
- **פרטיות:** ביומן יש מידע אישי ורפואי. מי שלא צריך לראות אותו, לא רואה.
- **אבטחה:** אם חשבון נפרץ, הנזק מוגבל רק למה שהחשבון הזה רשאי לראות (**blast radius**).

**תשובה לראיון (מהמילים שלי, סימולציה 2026-12-02):**
> ‏least privilege זה העיקרון שכל משתמש, תפקיד או שירות מקבל רק את הגישה המינימלית שהוא צריך לעבודה שלו. למשל, ביומן התזונה שלי האדמין לא רואה את יומני האכילה, כי יש בהם מידע אישי ורפואי. אם צריך תמיכה טכנית, אפשר לפתוח את היומן לאדמין רק באישור הלקוח, לזמן מוגבל, וכל גישה נרשמת ב־audit log. זה חשוב משתי סיבות: פרטיות, כי מי שלא צריך לראות מידע רגיש לא רואה אותו, ואבטחה, כי אם חשבון האדמין נפרץ, גם ההאקר לא יגיע ליומנים.

---

<a id="typescript"></a>
## TypeScript ולמה משתמשים בו

**הגדרה:** טייפסקריפט זו שפה שמוסיפה טיפוסים מעל JavaScript (superset). ובפועל זה אומר שהמהדר `tsc` בודק את הטיפוסים **לפני** שהקוד רץ (compile time). בזמן ריצה הטיפוסים לא קיימים: ‏`node` מוחק אותם ומריץ את ה־JS.

**דוגמה:** (`week-03/02-ts-first-look.ts`, `week-03/03-ts-basics.ts`)

</div>

```ts
function addStars(a: number, b: number) {
  return a + b;
}
addStars(2, '3'); // node prints '23' silently
                  // tsc: 'string' is not assignable to 'number'

type Status = 'available' | 'borrowed' | 'lost';
function getLabel(status: Status): string {
  if (status === 'available') return 'On the shelf';
  if (status === 'borrowed') return 'Someone has it';
} // tsc: one code path ('lost') returns undefined
```

<div dir="rtl">

**למה זה חשוב:**
- **באגים לפני הריצה:** טייפסקריפט בודקת את כל מסלולי הקוד (code paths), גם כאלה שלא רצו בבדיקה ידנית.
- **בצוות:** הטיפוסים הם תיעוד. רואים מה פונקציה מקבלת ומחזירה, ושינוי בטיפוס מראה מיד כל מקום שנשבר.
- **לא כותבים טיפוס בכל מקום:** ‏type inference מסיקה הרבה לבד. כותבים בעיקר בגבולות: פרמטרים, ונתונים שמגיעים מבחוץ.

**שימי לב:** ‏`let s = 'admin'` מקבל `string` (widening), ו־`const s = 'admin'` מקבל `'admin'`. כדי שמשתנה `let` יקבל רק ערכים מאיחוד, כותבים `let s: Role`.

**תשובה לראיון (מהמילים שלי, 2026-12-02):**
> טייפסקריפט זו שפה שמוסיפה טיפוסים מעל JavaScript, ומאפשרת לזהות שגיאות שקשורות לטיפוסים עוד לפני שהקוד רץ. בפועל זה אומר שאני מתארת את הצורה של הנתונים: למשל, לאובייקט אני מגדירה אילו שדות יש בו, מאיזה סוג כל שדה, ואילו שדות אופציונליים. הרבה טיפוסים טייפסקריפט מסיקה לבד. זה חשוב כי היא מוצאת מראש שגיאות שב־JavaScript היו מתגלות רק בזמן ריצה, אצל המשתמש. למשל, פונקציה שהגדרתי שמחזירה מחרוזת, ו־`tsc` מזהה שיש מסלול שבו היא מחזירה `undefined`. ובצוות, הטיפוסים הם גם תיעוד: רואים מה פונקציה מקבלת ומחזירה, ושינוי במקום אחד מראה מיד מה נשבר.

---

<a id="type-vs-interface"></a>
## type מול interface

**הגדרה:** שתי דרכים לתת שם לטיפוס. ‏`interface` מתאר רק צורה של אובייקט, ואפשר להרחיב אותו עם `extends`. ‏`type` יכול לתאר כל טיפוס, כולל איחוד וטיפוסי ליטרל.

**דוגמה:**

</div>

```ts
interface Member {
  name: string;
  borrowed: Book[];
}

type Status = 'available' | 'borrowed' | 'lost'; // only type can do this
```

<div dir="rtl">

**למה זה חשוב:** שואלים את זה הרבה בראיונות. תשובה טובה: לאובייקטים שניהם עובדים, ‏`type` נדרש לאיחודים, והעיקר לבחור כלל אחד ולהיות עקביים בפרויקט.

**תשובה לראיון (מהמילים שלי, 2026-12-02):**
"שתיהן דרכים לתת שם לטיפוס. ‏`interface` מתאים לאובייקטים, ואפשר להרחיב אותו עם `extends`. ‏`type` מתאים גם לאובייקטים, אבל גם לסוגים אחרים, כמו literal types ו־union. למשל, טיפוס `Status` שיש לו שלוש אפשרויות של מחרוזות: `'available' | 'borrowed' | 'lost'`. בפרויקט הייתי בוחרת כלל אחד לכל הצוות: ‏`interface` לאובייקטים, ‏`type` לכל השאר. זה חשוב בשביל אחידות: כשכולם כותבים באותה דרך, קל יותר לקרוא קוד של אחרים ולעשות code review."

---

<a id="generics"></a>
## Generics

**הגדרה:** פרמטר של טיפוס (type parameter), למשל `T`, שיכול להיות אחר בכל שימוש. מקשר בין מה שהפונקציה מקבלת לבין מה שהיא מחזירה.

**דוגמה:**

</div>

```ts
// any: the information is lost
function lastAny(items: any[]): any {
  return items[items.length - 1];
}
lastAny([3, 5]).toUpperCase(); // tsc is silent, crashes at runtime

// generics: T remembers the type
function last<T>(items: T[]): T | undefined {
  return items[items.length - 1];
}
const stars = last([3, 5]); // number | undefined

// T = the whole list of arguments (a tuple), so it must be an array
function throttle<T extends unknown[]>(fn: (...args: T) => void, delay: number) { /* ... */ }

// T = the type of one result
function promiseAll<T>(items: (T | Promise<T>)[]): Promise<T[]> { /* ... */ }
```

<div dir="rtl">

**למה זה חשוב:**
- **מול `any`:** ‏`any` מכבה את הבדיקה, והטעות מתגלה רק בזמן ריצה. עם `T` הטיפוס נשמר, ו־`tsc` מוצא אותה קודם.
- **פונקציה אחת להרבה טיפוסים:** לא צריך לכתוב גרסה למספרים וגרסה למחרוזות.

**שימי לב:**
- בתוך `< >` רק נותנים שם (ואולי תנאי עם `extends`). משתמשים בשם אחר כך, בפרמטרים ובטיפוס ההחזרה.
- ההבדל בין `Promise<T>[]` (הרבה קופסאות) לבין `Promise<T[]>` (קופסה אחת ובתוכה מערך).
- גם כש־`tsc` שותק הטיפוס יכול להיות לא מדויק. ‏`items: T[]` ב־`promiseAll` עבר בלי שגיאה, אבל `T` היה `Promise<number>` ולא `number`.

**תשובה לראיון (מהמילים שלי, 2026-12-23):**
> ‏generics זה כשפונקציה או טיפוס מקבלים פרמטר של טיפוס, למשל `T`, שיכול להיות אחר בכל שימוש. בפועל זה אומר שאפשר להשתמש באותו `T` גם במה שהפונקציה מקבלת וגם במה שהיא מחזירה, והיא זוכרת את הטיפוס. למשל, פונקציה שמחזירה את האיבר האחרון במערך: אם העברתי מערך של מספרים, ‏TypeScript יודע שחוזר מספר או `undefined`. זה חשוב כי עם `any` לא הייתה שגיאה בבדיקה, והקוד היה קורס רק בזמן ריצה. עם `T` השגיאה מופיעה עוד לפני שהקוד רץ.

---

<a id="unknown-vs-any"></a>
## unknown מול any, ו־narrowing

**הגדרה:** שניהם מתארים ערך שלא יודעים מה הטיפוס שלו. ‏`any` אומר ל־`tsc` "אל תבדוק". ‏`unknown` אומר "אל תיתן לי להשתמש בזה עד שאבדוק". הבדיקה בקוד שמצמצמת את האפשרויות נקראת **narrowing**.

**דוגמה:**

</div>

```ts
function shoutAny(value: any) {
  return value.toUpperCase(); // tsc is silent, a number crashes at runtime
}

function shoutUnknown(value: unknown): string {
  if (typeof value === 'string') {
    return value.toUpperCase(); // narrowed: value is string here
  }
  return 'not text';
}
```

<div dir="rtl">

**למה זה חשוב:** מידע שמגיע מבחוץ, למשל משרת, יכול להגיע במבנה אחר ממה שציפינו. ‏`response.json()` מחזיר `any`, ולכן `tsc` לא יזהיר. עם `unknown` חייבים לבדוק קודם.

**תשובה לראיון (מהמילים שלי, 2026-12-23):**
> ‏`any` אומר שזה יכול להיות כל דבר, ואז `tsc` לא בודק, ואם יש טעות הקוד יקרוס בזמן ריצה. עם `unknown` הסוג לא ידוע, ו־`tsc` לא נותן להשתמש בערך עד שמוסיפים תנאי, narrowing. למשל, ציפיתי לקבל מהשרת מערך של ארוחות, וקיבלתי אובייקט של שגיאה. עם `any`, הקריאה ל־`map` תקרוס, ו־`tsc` לא התריע. עם `unknown` הוא יתריע, כי לא בדקתי שזה מערך. לכן למידע מהשרת אני מעדיפה `unknown`.

---

<a id="utility-types"></a>
## Utility types

**הגדרה:** טיפוסים גנריים מוכנים של TypeScript, שבונים טיפוס חדש מטיפוס קיים, בלי להעתיק שדות.

**דוגמה:**

</div>

```ts
interface Food { id: number; name: string; isFree: boolean; isSoftDeleted: boolean }

type NewFood = Omit<Food, 'id' | 'isSoftDeleted'>; // everything except these
type FoodName = Pick<Food, 'id' | 'name'>;         // only these
type FoodUpdate = Partial<NewFood>;                // every field is optional
```

<div dir="rtl">

**למה זה חשוב:** ‏single source of truth. שדה חדש ב־`Food` מופיע לבד בכל הטיפוסים שנבנו ממנו.

**שימי לב:** הם קיימים רק ב־`tsc` ונמחקים בזמן ריצה, ולכן השרת חייב לבדוק את המידע בעצמו.

**תשובה לראיון (מהמילים שלי, 2026-12-30):**
> ‏utility types הם כלים שמאפשרים לייצר טיפוס חדש שנגזר מטיפוס קיים. למשל, בפרויקט שלי, כשמוסיפים מאכל חדש למאגר, לא ממלאים בטופס את המזהה שלו, וגם לא את השדה שאומר אם הוא נמחק. את כל שאר השדות כן צריך. לכן השתמשתי ב־`Omit`: כל השדות של `Food`, חוץ מאלה שציינתי. יש גם `Pick`, שלוקח רק את השדות שציינתי, ו־`Partial`, שהופך את כל השדות לאופציונליים, וזה מתאים לעריכה. זה חשוב כי יש מקום אחד שבו מוגדרים השדות. אם משהו משתנה ב־`Food`, כל הטיפוסים שנגזרו ממנו מתעדכנים לבד, ולא צריך לזכור לשנות בכמה מקומות.

</div>
