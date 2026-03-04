// Course data - updated from Excel file
const coursesData = {
    'ai-workshop': {
        title: 'סדנת בינה מלאכותית AI',
        subtitle: 'למד כיצד לנצל את כוח הבינה המלאכותית בעבודה היומיומית',
        price: '₪4,800',
        digitalPrice: null,
        duration: '8 שעות אקדמאיות',
        modules: [
            { title: 'יסודות הבינה המלאכותית', desc: 'איך עובדת בינה מלאכותית, מגמות עכשוויות ותחומי יישום' },
            { title: 'כלי בינה מלאכותית טקסטואלית', desc: 'ChatGPT, Claude, Gemini ועוד - שימוש מתקדם ויעיל' },
            { title: 'כלי בינה מלאכותית ויזואלית', desc: 'יצירת תמונות, עיצובים ומצגות עם AI' },
            { title: 'יצירת מסמכים ומצגות', desc: 'אוטומציה של כתיבה, עריכה ויצירת תוכן מקצועי' },
            { title: 'ניהול פגישות בעזרת AI', desc: 'סיכום פגישות אוטומטי, יצירת דוחות ומעקב משימות' },
            { title: 'תרשימים וויזואליזציה', desc: 'יצירת גרפים, תרשימים ונתונים ויזואליים בעזרת AI' }
        ]
    },
    'power-bi': {
        title: 'Power BI Desktop',
        subtitle: 'בנה דשבורדים מתקדמים וחזותיים לניתוח נתונים עסקיים',
        price: '₪14,400',
        digitalPrice: null,
        duration: '24 שעות אקדמאיות',
        modules: [
            { title: 'היכרות עם Power BI', desc: 'ממשק המשתמש, יבוא נתונים ממקורות שונים' },
            { title: 'Power Query - ניקוי וטרנספורמציה', desc: 'עיבוד נתונים, ניקוי וטרנספורמציה מתקדמת' },
            { title: 'מודלים ויחסים', desc: 'יצירת מודל נתונים, הגדרת יחסים בין טבלאות' },
            { title: 'DAX - שפת הנוסחאות', desc: 'נוסחאות מתקדמות לחישובים עסקיים מורכבים' },
            { title: 'ויזואליזציות מתקדמות', desc: 'גרפים, תרשימים ואלמנטים ויזואליים מתקדמים' },
            { title: 'דשבורדים אינטראקטיביים', desc: 'בניית דוחות דינמיים עם פילטרים וSlicers' }
        ]
    },
    'python-beginners': {
        title: 'Python למתחילים',
        subtitle: 'למד תכנות Python מהיסודות - ללא ידע קודם נדרש',
        price: '₪14,400',
        digitalPrice: '₪1,000',
        duration: '24 שעות אקדמאיות',
        modules: [
            { title: 'יסודות התכנות', desc: 'מושגי יסוד, התקנת סביבת פיתוח, תחביר בסיסי' },
            { title: 'משתנים וטיפוסי נתונים', desc: 'מחרוזות, מספרים, רשימות ומבני נתונים בסיסיים' },
            { title: 'תנאים ולולאות', desc: 'if-else, for, while ולוגיקה של תכנות' },
            { title: 'פונקציות', desc: 'יצירת פונקציות, פרמטרים ובנייה מודולרית' },
            { title: 'קבצים ומידע', desc: 'קריאה וכתיבה לקבצים, עיבוד נתונים בסיסי' },
            { title: 'פרויקט סיום', desc: 'בניית אפליקציה קטנה המשלבת את כל הנושאים' }
        ]
    },
    'sap-bo': {
        title: 'SAP Business Objects',
        subtitle: 'פתרונות BI ארגוניים עם SAP BO',
        price: '₪14,400',
        digitalPrice: null,
        duration: '24 שעות אקדמאיות',
        modules: [
            { title: 'ארכיטקטורת SAP BusinessObjects', desc: 'מבנה המערכת ורכיבים' },
            { title: 'Web Intelligence (WebI)', desc: 'יצירת דוחות ושאילתות' },
            { title: 'Crystal Reports', desc: 'דוחות מפורטים ומעוצבים' },
            { title: 'Universe Design Tool', desc: 'יצירת מודלים עסקיים' },
            { title: 'Dashboard Design', desc: 'דשבורדים אינטראקטיביים' },
            { title: 'הרשאות ואבטחת מידע', desc: 'ניהול גישות ואבטחה' }
        ]
    },
    'project-management': {
        title: 'ניהול פרויקטים',
        subtitle: 'מתודולוגיות Agile ו-Waterfall לניהול פרויקטים מוצלח',
        price: '₪19,200',
        digitalPrice: null,
        duration: '32 שעות אקדמאיות',
        modules: [
            { title: 'יסודות ניהול פרויקטים', desc: 'עקרונות בסיסיים ומחזור חיי פרויקט' },
            { title: 'מתודולוגיית Waterfall', desc: 'תכנון ליניארי ושלבי' },
            { title: 'עבודה לפי Agile ו-Scrum', desc: 'פיתוח איטרטיבי וגמיש' },
            { title: 'כלים וטכניקות לתכנון', desc: 'WBS, גנט ותכנון משאבים' },
            { title: 'ניהול סיכונים ותקציבים', desc: 'ניתוח סיכונים ובקרת עלויות' },
            { title: 'תקשורת ועבודת צוות', desc: 'מיומנויות רכות לניהול' }
        ]
    },
    'microsoft-project': {
        title: 'Microsoft Project',
        subtitle: 'תכנון וניהול פרויקטים עם Microsoft Project',
        price: '₪9,600',
        digitalPrice: '₪1,000',
        duration: '16 שעות אקדמאיות',
        modules: [
            { title: 'ממשק Microsoft Project', desc: 'היכרות עם הכלי ותפריטים' },
            { title: 'יצירת תכנית פרויקט', desc: 'הגדרת פרויקט חדש ומאפיינים' },
            { title: 'הגדרת משימות ותלויות', desc: 'קישורים בין משימות ותזמון' },
            { title: 'ניהול משאבים ועלויות', desc: 'הקצאת עובדים ותקציבים' },
            { title: 'מעקב התקדמות', desc: 'עדכון סטטוס ומדידת ביצועים' },
            { title: 'דוחות וגרפי גנט', desc: 'יצירת דוחות מקצועיים' }
        ]
    },
    'systems-analysis': {
        title: 'ניתוח מערכות',
        subtitle: 'UML, UX/UI ועיצוב מסדי נתונים',
        price: '₪19,200',
        digitalPrice: null,
        duration: '32 שעות אקדמאיות',
        modules: [
            { title: 'יסודות ניתוח מערכות', desc: 'מושגי יסוד ומתודולוגיות' },
            { title: 'UML - תרשימי מקרי שימוש', desc: 'דיאגרמות UML וניתוח דרישות' },
            { title: 'עיצוב UX/UI', desc: 'חוויית משתמש וממשק' },
            { title: 'ERD ועיצוב מסדי נתונים', desc: 'מודלים של בסיסי נתונים' },
            { title: 'מפרטי מערכת', desc: 'תיעוד טכני ומפרטים' },
            { title: 'בדיקות ואבטחת איכות', desc: 'תהליכי QA ובדיקות' }
        ]
    },
    'python-advanced': {
        title: 'Python מתקדם',
        subtitle: 'תכנות Python ברמה מקצועית למפתחים',
        price: '₪14,400',
        digitalPrice: '₪1,000',
        duration: '24 שעות אקדמאיות',
        modules: [
            { title: 'תכנות מונחה עצמים מתקדם', desc: 'מחלקות, ירושה ופולימורפיזם' },
            { title: 'Decorators ו-Context Managers', desc: 'תכנות מתקדם ודפוסי עיצוב' },
            { title: 'עבודה עם APIs', desc: 'REST APIs ו-JSON' },
            { title: 'Threading ו-Asyncio', desc: 'תכנות מקבילי ואסינכרוני' },
            { title: 'טיפול בשגיאות מתקדם', desc: 'ניהול חריגות ודיבוג' },
            { title: 'פרויקט גמר מורכב', desc: 'פיתוח אפליקציה מלאה' }
        ]
    },
    'python-data': {
        title: 'Python לניתוח נתונים',
        subtitle: 'עיבוד וניתוח נתונים עם Pandas, NumPy ו-Matplotlib',
        price: '₪9,600',
        digitalPrice: null,
        duration: '16 שעות אקדמאיות',
        modules: [
            { title: 'NumPy למערכי נתונים', desc: 'מערכים רב-ממדיים וחישובים' },
            { title: 'Pandas לעיבוד נתונים', desc: 'DataFrames וניפוי נתונים' },
            { title: 'Matplotlib ו-Seaborn לויזואליזציה', desc: 'גרפים ותרשימים' },
            { title: 'סטטיסטיקה עם Python', desc: 'ניתוח סטטיסטי בסיסי' },
            { title: 'Machine Learning בסיסי', desc: 'אלגוריתמים פשוטים' },
            { title: 'פרויקט ניתוח נתונים אמיתי', desc: 'עבודה על נתוני אמת' }
        ]
    },
    'sql-server': {
        title: 'SQL Server',
        subtitle: 'שאילתות מתקדמות ואופטימיזציה ב-SQL Server',
        price: '₪14,400',
        digitalPrice: null,
        duration: '24 שעות אקדמאיות',
        modules: [
            { title: 'סינטקס SQL בסיסי ומתקדם', desc: 'SELECT, JOIN, GROUP BY ועוד' },
            { title: 'Joins ו-Subqueries מורכבים', desc: 'שאילתות מתקדמות ומורכבות' },
            { title: 'Stored Procedures ו-Functions', desc: 'תכנות מסד נתונים' },
            { title: 'אינדקסים ואופטימיזציה', desc: 'שיפור ביצועי שאילתות' },
            { title: 'ניהול רשאות ואבטחה', desc: 'אבטחת מסדי נתונים' },
            { title: 'גיבוי ושחזור נתונים', desc: 'תחזוקה ושחזור מידע' }
        ]
    },
    'oracle-sql': {
        title: 'Oracle PL/SQL',
        subtitle: 'פיתוח מסדי נתונים מתקדמים עם Oracle',
        price: '₪14,400',
        digitalPrice: null,
        duration: '24 שעות אקדמאיות',
        modules: [
            { title: 'ארכיטקטורת Oracle Database', desc: 'מבנה ותכונות המסד' },
            { title: 'PL/SQL בסיסי ומתקדם', desc: 'תכנות במסד הנתונים' },
            { title: 'Cursors ו-Exception Handling', desc: 'ניהול נתונים ושגיאות' },
            { title: 'Packages ו-Triggers', desc: 'ארגון קוד ואירועים' },
            { title: 'אופטימיזציה וביצועים', desc: 'שיפור מהירות עיבוד' },
            { title: 'ניהול מסד נתונים', desc: 'תחזוקה וניהול שוטף' }
        ]
    },
    'vba': {
        title: 'VBA - אוטומציות לאקסל',
        subtitle: 'בניית אוטומציות ליישומי Office עם VBA',
        price: '₪19,200',
        digitalPrice: '₪1,000',
        duration: '32 שעות אקדמאיות',
        modules: [
            { title: 'יסודות VBA ו-Macro Recording', desc: 'הקלטת פעולות ועריכת קוד' },
            { title: 'עבודה עם Worksheets ו-Ranges', desc: 'מניפולציה של נתונים' },
            { title: 'לולאות ותנאים ב-VBA', desc: 'לוגיקת תכנות באקסל' },
            { title: 'UserForms ופקדי משתמש', desc: 'יצירת ממשקי משתמש' },
            { title: 'טיפול בשגיאות', desc: 'ניהול שגיאות וחריגות' },
            { title: 'פרויקט אוטומציה מלא', desc: 'בניית כלי אוטומציה מלא' }
        ]
    },
    'excel-advanced': {
        title: 'אקסל מתקדם',
        subtitle: 'שליטה מלאה באקסל - נוסחאות מתקדמות, pivot ויזואליזציה',
        price: '₪14,400',
        digitalPrice: '₪1,000',
        duration: '24 שעות אקדמאיות',
        modules: [
            { title: 'נוסחאות מתקדמות', desc: 'INDEX, MATCH, VLOOKUP ועוד' },
            { title: 'Pivot Tables מתקדמים', desc: 'ניתוח נתונים וסיכומים' },
            { title: 'תרשימים וויזואליזציה', desc: 'יצירת גרפים מקצועיים' },
            { title: 'ניתוח נתונים', desc: 'Data Analysis Toolpak' },
            { title: 'עבודה עם בסיסי נתונים', desc: 'חיבור ויבוא נתונים חיצוניים' },
            { title: 'אוטומציה בסיסית', desc: 'מאקרו פשוט וחיסכון זמן' }
        ]
    }
};

// Page navigation with SEO improvements
function showPage(pageId) {
    // Hide all pages
    document.querySelectorAll('.page').forEach(page => {
        page.classList.remove('active');
    });
    
    // Show selected page
    const targetPage = document.getElementById(pageId);
    if (targetPage) {
        targetPage.classList.add('active');
        
        // Update page title and meta description for SEO
        updatePageMeta(pageId);
        
        // Update URL without page reload (for better UX while maintaining SEO)
        if (history.pushState) {
            const newUrl = pageId === 'home' ? '/' : `/${pageId}`;
            history.pushState({page: pageId}, '', newUrl);
        }
    }
    
    // Scroll to top
    window.scrollTo(0, 0);
}

// Update page meta information for SEO
function updatePageMeta(pageId) {
    const pageMetaData = {
        'home': {
            title: 'מלניקום - קורסים מקצועיים לחברות ויחידים | הדרכות טכנולוגיה ובינה מלאכותית',
            description: 'מלניקום מציעה קורסים מקצועיים בבינה מלאכותית, Python, SQL, Power BI, ניהול פרויקטים ועוד. 20 שנות ניסיון בהדרכות לחברות ויחידים.'
        },
        'about': {
            title: 'אודות מלניקום - 20 שנות ניסיון בהדרכות מקצועיות',
            description: 'מלניקום היא חברה בעלת 20 שנות ניסיון בעבודה מול ארגונים מובילים, המספקת פתרונות להתייעלות ומצויינות ארגונית.'
        },
        'services': {
            title: 'קורסים מקצועיים - בינה מלאכותית, תכנות, BI | מלניקום',
            description: 'קורסים מתקדמים בבינה מלאכותית, Python, SQL, Power BI, Tableau, ניהול פרויקטים ועוד. הדרכות פרונטליות וקורסים דיגיטליים.'
        },
        'contact': {
            title: 'יצירת קשר - מלניקום | דוד מלניק 050-7288800',
            description: 'צרו קשר עם מלניקום לקבלת פרטים על קורסים מקצועיים והדרכות. דוד מלניק - 050-7288800, david@melnicom.com'
        },
        'ai-workshop': {
            title: 'סדנת בינה מלאכותית AI - מלניקום | 4,800₪',
            description: 'סדנת בינה מלאכותית מתקדמת ב-8 שעות אקדמאיות. למד כיצד לנצל AI בעבודה היומיומית - ChatGPT, Claude ועוד.'
        },
        'power-bi': {
            title: 'Power BI Desktop - מלניקום | 14,400₪',
            description: 'קורס Power BI Desktop ב-24 שעות אקדמאיות. בנה דשבורדים מתקדמים וחזותיים לניתוח נתונים עסקיים.'
        },
        'python-beginners': {
            title: 'Python למתחילים - מלניקום | 14,400₪',
            description: 'קורס Python למתחילים ב-24 שעות אקדמאיות. למד תכנות Python מהיסודות ללא ידע קודם נדרש.'
        },
        'sap-bo': {
            title: 'SAP Business Objects - מלניקום | 14,400₪',
            description: 'קורס SAP Business Objects ב-24 שעות אקדמאיות. פתרונות BI ארגוניים מתקדמים.'
        },
        'project-management': {
            title: 'ניהול פרויקטים - מלניקום | 19,200₪',
            description: 'קורס ניהול פרויקטים ב-32 שעות אקדמאיות. מתודולוגיות Agile ו-Waterfall לניהול מוצלח.'
        },
        'microsoft-project': {
            title: 'Microsoft Project - מלניקום | 9,600₪',
            description: 'קורס Microsoft Project ב-16 שעות אקדמאיות. תכנון וניהול פרויקטים מקצועי.'
        },
        'systems-analysis': {
            title: 'ניתוח מערכות - מלניקום | 19,200₪',
            description: 'קורס ניתוח מערכות ב-32 שעות אקדמאיות. UML, UX/UI ועיצוב מסדי נתונים.'
        },
        'python-advanced': {
            title: 'Python מתקדם - מלניקום | 14,400₪',
            description: 'קורס Python מתקדם ב-24 שעות אקדמאיות. תכנות Python ברמה מקצועית למפתחים.'
        },
        'python-data': {
            title: 'Python לניתוח נתונים - מלניקום | 9,600₪',
            description: 'קורס Python לניתוח נתונים ב-16 שעות אקדמאיות. Pandas, NumPy ו-Matplotlib.'
        },
        'sql-server': {
            title: 'SQL Server - מלניקום | 14,400₪',
            description: 'קורס SQL Server ב-24 שעות אקדמאיות. שאילתות מתקדמות ואופטימיזציה.'
        },
        'oracle-sql': {
            title: 'Oracle PL/SQL - מלניקום | 14,400₪',
            description: 'קורס Oracle PL/SQL ב-24 שעות אקדמאיות. פיתוח מסדי נתונים מתקדמים.'
        },
        'vba': {
            title: 'VBA אוטומציות לאקסל - מלניקום | 19,200₪',
            description: 'קורס VBA ב-32 שעות אקדמאיות. בניית אוטומציות ליישומי Office.'
        },
        'excel-advanced': {
            title: 'אקסל מתקדם - מלניקום | 14,400₪',
            description: 'קורס אקסל מתקדם ב-24 שעות אקדמאיות. שליטה מלאה באקסל - נוסחאות מתקדמות, Pivot Tables וויזואליזציה.'
        }
    };
    
    const meta = pageMetaData[pageId] || pageMetaData['home'];
    document.title = meta.title;
    
    // Update meta description
    let metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
        metaDesc.setAttribute('content', meta.description);
    }
}

// Show specific course
function showCourse(courseId) {
    console.log('Trying to show course:', courseId);
    console.log('Available courses:', Object.keys(coursesData));
    
    // Check if course exists in data
    if (!coursesData[courseId]) {
        console.error('Course not found:', courseId);
        console.error('Available courses are:', Object.keys(coursesData));
        alert('הקורס לא נמצא במערכת: ' + courseId);
        return;
    }
    
    console.log('Course found, creating page...');
    createCoursePage(courseId);
    console.log('Showing page...');
    showPage(courseId);
}

// Create course page dynamically
function createCoursePage(courseId) {
    // Check if page already exists (except for ai-workshop which is in HTML)
    if (document.getElementById(courseId) && courseId !== 'ai-workshop') {
        return;
    }

    const course = coursesData[courseId];
    if (!course) {
        console.error('Course data not found for:', courseId);
        return;
    }

    // If it's ai-workshop, it already exists in HTML, so just return
    if (courseId === 'ai-workshop') {
        return;
    }

    const modulesList = course.modules.map(module => `
        <li>
            <h4>${module.title}</h4>
            <p>${module.desc}</p>
        </li>
    `).join('');

    const pageHTML = `
        <div id="${courseId}" class="page">
            <div class="course-detail">
                <div class="container">
                    <a href="#" onclick="showPage('home')" class="back-button">← חזרה לדף הראשי</a>
                    
                    <div class="course-header">
                        <h1 class="course-title">${course.title}</h1>
                        <p class="course-subtitle">${course.subtitle}</p>
                    </div>

                    <div class="course-content">
                        <div class="course-info">
                            <h3>תכנית הלימודים</h3>
                            <ul class="course-modules">
                                ${modulesList}
                            </ul>
                        </div>

                        <div class="course-sidebar">
                            <div class="course-price">
                                <div class="price-label">מחיר הקורס הפרונטאלי</div>
                                <div class="price-value">${course.price}</div>
                            </div>

                            <ul class="course-features">
                                <li><span class="feature-icon">⏱️</span> משך: ${course.duration}</li>
                                <li><span class="feature-icon">👥</span> קבוצות קטנות</li>
                                <li><span class="feature-icon">💻</span> תרגול מעשי</li>
                                <li><span class="feature-icon">📚</span> חומרי לימוד</li>
                                <li><span class="feature-icon">🏆</span> תעודת סיום</li>
                                <li><span class="feature-icon">📞</span> תמיכה לאחר הקורס</li>
                                ${course.digitalPrice ? '<li><span class="feature-icon">💰</span> זמין גם דיגיטלי: ' + course.digitalPrice + '</li>' : ''}
                            </ul>

                            <div class="action-buttons">
                                <a href="#" onclick="contactForCourse('${courseId}')" class="btn-primary">רכישת קורס דיגיטלי</a>
                                <a href="#" onclick="contactForCourse('${courseId}')" class="btn-secondary">הזמנת הדרכה פרונטלית</a>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    `;

    document.body.insertAdjacentHTML('beforeend', pageHTML);
}

// Course purchase function (no longer used but kept for compatibility)
function buyCourse(courseId) {
    // Redirect to contact form instead
    contactForCourse(courseId);
}

// Contact for course function
function contactForCourse(courseId) {
    // Pre-fill contact form with course info
    showPage('contact');
    setTimeout(() => {
        const subjectField = document.getElementById('subject');
        const messageField = document.getElementById('message');
        
        if (subjectField && messageField) {
            if (courseId === 'consulting') {
                subjectField.value = 'בקשה לייעוץ והצעת מחיר';
                messageField.value = 'שלום, אני מעוניין/ת לקבל ייעוץ והצעת מחיר לשירותיכם. אנא צרו איתי קשר לתיאום פגישה.';
            } else {
                subjectField.value = 'בקשה לקורס - ' + getCourseTitle(courseId);
                messageField.value = 'שלום, אני מעוניין/ת בקורס ' + getCourseTitle(courseId) + ' (קורס דיגיטלי או הדרכה פרונטלית). אנא צרו איתי קשר לקבלת פרטים נוספים ותיאום.';
            }
        }
    }, 100);
}

// Get course title by ID - updated list
function getCourseTitle(courseId) {
    const titles = {
        'ai-workshop': 'סדנת בינה מלאכותית AI',
        'power-bi': 'Power BI Desktop',
        'sap-bo': 'SAP Business Objects',
        'project-management': 'ניהול פרויקטים',
        'microsoft-project': 'Microsoft Project',
        'systems-analysis': 'ניתוח מערכות',
        'python-beginners': 'Python למתחילים',
        'python-advanced': 'Python מתקדם',
        'python-data': 'Python לניתוח נתונים',
        'sql-server': 'SQL Server',
        'oracle-sql': 'Oracle PL/SQL',
        'vba': 'VBA - אוטומציות לאקסל',
        'excel-advanced': 'אקסל מתקדם'
    };
    return titles[courseId] || 'קורס';
}

// Create category pages
function createCategoryPages() {
    // Management courses category
    const managementCoursesHTML = `
        <div id="management-courses" class="page">
            <section class="services" style="margin-top: 80px;">
                <div class="container">
                    <a href="#" onclick="showPage('home')" class="back-button">← חזרה לדף הראשי</a>
                    <h2 class="section-title">קורסים למנהלים</h2>
                    <p style="text-align: center; font-size: 1.2rem; color: #4a5568; margin-bottom: 3rem;">הדרכות מתקדמות בתחומי הבינה המלאכותית, בינה עסקית וניהול פרויקטים</p>
                    <div class="services-grid">
                        <div class="service-card" onclick="showCourse('ai-workshop')">
                            <div class="service-icon">🤖</div>
                            <h3>סדנת בינה מלאכותית AI</h3>
                            <p>למד כיצד לנצל את כוח הבינה המלאכותית</p>
                            <div style="margin-top: 1rem; font-weight: bold; color: #834ad4;">₪4,800</div>
                            <div style="margin-top: 0.5rem; color: #4a5568;">8 שעות אקדמאיות</div>
                        </div>
                        <div class="service-card" onclick="showCourse('power-bi')">
                            <div class="service-icon">📊</div>
                            <h3>Power BI Desktop</h3>
                            <p>בנה דשבורדים מתקדמים וחזותיים</p>
                            <div style="margin-top: 1rem; font-weight: bold; color: #834ad4;">₪14,400</div>
                            <div style="margin-top: 0.5rem; color: #4a5568;">24 שעות אקדמאיות</div>
                        </div>
                        <div class="service-card" onclick="showCourse('sap-bo')">
                            <div class="service-icon">🏢</div>
                            <h3>SAP Business Objects</h3>
                            <p>פתרונות BI ארגוניים</p>
                            <div style="margin-top: 1rem; font-weight: bold; color: #834ad4;">₪14,400</div>
                            <div style="margin-top: 0.5rem; color: #4a5568;">24 שעות אקדמאיות</div>
                        </div>
                        <div class="service-card" onclick="showCourse('project-management')">
                            <div class="service-icon">📋</div>
                            <h3>ניהול פרויקטים</h3>
                            <p>Agile ו-Waterfall</p>
                            <div style="margin-top: 1rem; font-weight: bold; color: #834ad4;">₪19,200</div>
                            <div style="margin-top: 0.5rem; color: #4a5568;">32 שעות אקדמאיות</div>
                        </div>
                        <div class="service-card" onclick="showCourse('microsoft-project')">
                            <div class="service-icon">📅</div>
                            <h3>Microsoft Project</h3>
                            <p>תכנון וניהול פרויקטים</p>
                            <div style="margin-top: 1rem; font-weight: bold; color: #834ad4;">₪9,600</div>
                            <div style="margin-top: 0.5rem; color: #4a5568;">16 שעות אקדמאיות</div>
                            <div style="margin-top: 0.5rem; color: #00d4aa; font-weight: 500;">קורס דיגיטלי: ₪1,000</div>
                        </div>
                        <div class="service-card" onclick="showCourse('systems-analysis')">
                            <div class="service-icon">🎯</div>
                            <h3>ניתוח מערכות</h3>
                            <p>UML, UX/UI ועיצוב מסדי נתונים</p>
                            <div style="margin-top: 1rem; font-weight: bold; color: #834ad4;">₪19,200</div>
                            <div style="margin-top: 0.5rem; color: #4a5568;">32 שעות אקדמאיות</div>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    `;

    // Programming courses category  
    const programmingCoursesHTML = `
        <div id="programming-courses" class="page">
            <section class="services" style="margin-top: 80px;">
                <div class="container">
                    <a href="#" onclick="showPage('home')" class="back-button">← חזרה לדף הראשי</a>
                    <h2 class="section-title">שפות תכנות ואקסל</h2>
                    <p style="text-align: center; font-size: 1.2rem; color: #4a5568; margin-bottom: 3rem;">קורסי תכנות מקצועיים וכלי עבודה מתקדמים - ממתחילים ועד מתקדמים</p>
                    <div class="services-grid">
                        <div class="service-card" onclick="showCourse('python-beginners')">
                            <div class="service-icon">🐍</div>
                            <h3>Python למתחילים</h3>
                            <p>למד תכנות Python מהיסודות</p>
                            <div style="margin-top: 1rem; font-weight: bold; color: #834ad4;">₪14,400</div>
                            <div style="margin-top: 0.5rem; color: #4a5568;">24 שעות אקדמאיות</div>
                            <div style="margin-top: 0.5rem; color: #00d4aa; font-weight: 500;">קורס דיגיטלי: ₪1,000</div>
                        </div>
                        <div class="service-card" onclick="showCourse('python-advanced')">
                            <div class="service-icon">🔥</div>
                            <h3>Python מתקדם</h3>
                            <p>תכנות ברמה מקצועית</p>
                            <div style="margin-top: 1rem; font-weight: bold; color: #834ad4;">₪14,400</div>
                            <div style="margin-top: 0.5rem; color: #4a5568;">24 שעות אקדמאיות</div>
                            <div style="margin-top: 0.5rem; color: #00d4aa; font-weight: 500;">קורס דיגיטלי: ₪1,000</div>
                        </div>
                        <div class="service-card" onclick="showCourse('python-data')">
                            <div class="service-icon">📊</div>
                            <h3>Python לניתוח נתונים</h3>
                            <p>Pandas, NumPy ו-Matplotlib</p>
                            <div style="margin-top: 1rem; font-weight: bold; color: #834ad4;">₪9,600</div>
                            <div style="margin-top: 0.5rem; color: #4a5568;">16 שעות אקדמאיות</div>
                        </div>
                        <div class="service-card" onclick="showCourse('sql-server')">
                            <div class="service-icon">🗄️</div>
                            <h3>SQL Server</h3>
                            <p>שאילתות מתקדמות ואופטימיזציה</p>
                            <div style="margin-top: 1rem; font-weight: bold; color: #834ad4;">₪14,400</div>
                            <div style="margin-top: 0.5rem; color: #4a5568;">24 שעות אקדמאיות</div>
                        </div>
                        <div class="service-card" onclick="showCourse('oracle-sql')">
                            <div class="service-icon">🏛️</div>
                            <h3>Oracle PL/SQL</h3>
                            <p>פיתוח מסדי נתונים מתקדמים</p>
                            <div style="margin-top: 1rem; font-weight: bold; color: #834ad4;">₪14,400</div>
                            <div style="margin-top: 0.5rem; color: #4a5568;">24 שעות אקדמאיות</div>
                        </div>
                        <div class="service-card" onclick="showCourse('vba')">
                            <div class="service-icon">⚙️</div>
                            <h3>VBA - אוטומציות לאקסל</h3>
                            <p>אוטומציות ליישומי Office</p>
                            <div style="margin-top: 1rem; font-weight: bold; color: #834ad4;">₪19,200</div>
                            <div style="margin-top: 0.5rem; color: #4a5568;">32 שעות אקדמאיות</div>
                            <div style="margin-top: 0.5rem; color: #00d4aa; font-weight: 500;">קורס דיגיטלי: ₪1,000</div>
                        </div>
                        <div class="service-card" onclick="showCourse('excel-advanced')">
                            <div class="service-icon">📈</div>
                            <h3>אקסל מתקדם</h3>
                            <p>שליטה מלאה באקסל - נוסחאות ו-Pivot</p>
                            <div style="margin-top: 1rem; font-weight: bold; color: #834ad4;">₪14,400</div>
                            <div style="margin-top: 0.5rem; color: #4a5568;">24 שעות אקדמאיות</div>
                            <div style="margin-top: 0.5rem; color: #00d4aa; font-weight: 500;">קורס דיגיטלי: ₪1,000</div>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    `;

    // Consulting page
    const consultingHTML = `
        <div id="consulting" class="page">
            <section class="services" style="margin-top: 80px;">
                <div class="container">
                    <a href="#" onclick="showPage('home')" class="back-button">← חזרה לדף הראשי</a>
                    <h2 class="section-title">ייעוץ והטמעה</h2>
                    <p style="text-align: center; font-size: 1.2rem; color: #4a5568; margin-bottom: 3rem;">פתרונות מותאמים אישית לארגונכם עם ליווי מקצועי מלא</p>
                    
                    <div class="services-grid">
                        <div class="service-card">
                            <div class="service-icon">🎯</div>
                            <h3>ייעוץ ארגוני</h3>
                            <p>אבחון צרכים, הגדרת מטרות ובניית אסטרטגיית התייעלות מותאמת לארגון</p>
                            <div style="margin-top: 1rem;">
                                <a href="#" onclick="contactForCourse('consulting')" class="btn-primary">בקש הצעת מחיר</a>
                            </div>
                        </div>
                        
                        <div class="service-card">
                            <div class="service-icon">🔧</div>
                            <h3>הטמעת מערכות</h3>
                            <p>ליווי מלא בהטמעת מערכות חדשות, הדרכת עובדים ויעוץ טכני</p>
                            <div style="margin-top: 1rem;">
                                <a href="#" onclick="contactForCourse('consulting')" class="btn-primary">בקש הצעת מחיר</a>
                            </div>
                        </div>
                        
                        <div class="service-card">
                            <div class="service-icon">⚙️</div>
                            <h3>פיתוח אוטומציות</h3>
                            <p>יצירת פתרונות אוטומטיים לתהליכים עסקיים וחיסכון בזמן ומשאבים</p>
                            <div style="margin-top: 1rem;">
                                <a href="#" onclick="contactForCourse('consulting')" class="btn-primary">בקש הצעת מחיר</a>
                            </div>
                        </div>
                        
                        <div class="service-card">
                            <div class="service-icon">📈</div>
                            <h3>תהליכים עסקיים</h3>
                            <p>ניתוח ושיפור תהליכים קיימים, מיפוי נהלים ואופטימיזציה</p>
                            <div style="margin-top: 1rem;">
                                <a href="#" onclick="contactForCourse('consulting')" class="btn-primary">בקש הצעת מחיר</a>
                            </div>
                        </div>
                        
                        <div class="service-card">
                            <div class="service-icon">👥</div>
                            <h3>סדנאות מותאמות</h3>
                            <p>סדנאות ייעודיות לפי הצרכים הספציפיים של הארגון והעובדים</p>
                            <div style="margin-top: 1rem;">
                                <a href="#" onclick="contactForCourse('consulting')" class="btn-primary">בקש הצעת מחיר</a>
                            </div>
                        </div>
                        
                        <div class="service-card">
                            <div class="service-icon">🤝</div>
                            <h3>ליווי אישי</h3>
                            <p>ליווי אישי לבעלי תפקידים במהלך הטמעת שינויים וחידושים</p>
                            <div style="margin-top: 1rem;">
                                <a href="#" onclick="contactForCourse('consulting')" class="btn-primary">בקש הצעת מחיר</a>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    `;

    // Add all category pages to the DOM
    document.body.insertAdjacentHTML('beforeend', managementCoursesHTML);
    document.body.insertAdjacentHTML('beforeend', programmingCoursesHTML);
    document.body.insertAdjacentHTML('beforeend', consultingHTML);
}

// Initialize the website
function initializeWebsite() {
    // Handle browser back/forward buttons
    window.addEventListener('popstate', function(event) {
        if (event.state && event.state.page) {
            showPage(event.state.page);
        } else {
            // Default to home page
            showPage('home');
        }
    });
    
    // Set initial page state
    history.replaceState({page: 'home'}, '', '/');
    
    // Create category pages
    createCategoryPages();
    
    // Add scroll animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    // Observe service cards for animation
    document.querySelectorAll('.service-card').forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(30px)';
        card.style.transition = 'all 0.6s ease';
        observer.observe(card);
    });
}

// Event listeners
document.addEventListener('DOMContentLoaded', function() {
    initializeWebsite();
});

// Handle navigation clicks
document.addEventListener('click', function(e) {
    if (e.target.matches('a[href^="#"]')) {
        e.preventDefault();
        const href = e.target.getAttribute('href');
        if (href !== '#') {
            const target = document.querySelector(href);
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        }
    }
});

// Mobile menu toggle (for future mobile menu implementation)
function toggleMobileMenu() {
    const menu = document.querySelector('.nav-menu');
    if (menu) {
        menu.classList.toggle('active');
    }
}