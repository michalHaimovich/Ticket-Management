# 🎫 מערכת לניהול קריאות שירות (Ticket Management System)

מערכת Full-Stack לניהול קריאות שירות (ASP.NET Core Web API + SQLite + React).

---

## 🚀 הוראות הרצה

יש להריץ את **צד השרת (Backend)** ואת **צד הלקוח (Frontend)** בשני חלונות טרמינל נפרדים במקביל.

### דרישות מקדימות
- [.NET SDK](https://dotnet.microsoft.com/download) (גרסה 8 ומעלה / 10)
- [Node.js](https://nodejs.org/) (גרסה 18 ומעלה) ו-`npm`

### שלב 1: שכפול הפרויקט (Clone)
```bash
git clone <repository-url>
cd ticket-management-system
```

### שלב 2: הפעלת צד השרת (Backend) – טרמינל 1
```bash
cd backend/TicketsApi
dotnet restore
dotnet run
```
- מסד הנתונים המקומי (**SQLite**) והטבלאות נוצרים אוטומטית בהרצה הראשונה – אין צורך בהתקנת SQL או בהרצת סקריפטים ידניים.
- השרת מאזין בכתובת: `http://localhost:5243`
- ממשק **Swagger** לבדיקת ה-API זמין בכתובת: `http://localhost:5243/swagger`

> **שימו לב:** אם בפלט הטרמינל (`Now listening on`) השרת עלה בפורט אחר, יש לעדכן בהתאם את `BASE_URL` בקובץ `frontend/src/api/ticketsApi.js`.

### שלב 3: הפעלת צד הלקוח (Frontend) – טרמינל 2
פתחו חלון טרמינל חדש בתיקיית השורש של הפרויקט והריצו:
```bash
cd frontend
npm install
npm run dev
```
- פתחו בדפדפן את הכתובת: `http://localhost:5173`

### סיכום כתובות בהרצה מקומית
| רכיב | כתובת |
| :--- |