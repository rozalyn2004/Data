const docx = require('docx');
const fs = require('fs');

const { Document, Paragraph, TextRun, HeadingLevel, AlignmentType, UnderlineType, BorderStyle } = docx;

// إنشاء المستند
const doc = new Document({
    sections: [{
        properties: {
            page: {
                margin: {
                    top: 1440,
                    right: 1440,
                    bottom: 1440,
                    left: 1440,
                },
            },
        },
        children: [
            // العنوان الرئيسي
            new Paragraph({
                text: "الجزء الثاني: وصف المكونات التفصيلي",
                heading: HeadingLevel.HEADING_1,
                alignment: AlignmentType.CENTER,
                spacing: {
                    after: 400,
                },
            }),

            new Paragraph({
                text: "تطبيق الهاتف الذكي لتشخيص الأمراض النباتية باستخدام الذكاء الاصطناعي",
                heading: HeadingLevel.HEADING_2,
                alignment: AlignmentType.CENTER,
                spacing: {
                    after: 600,
                },
            }),

            // المقدمة للجزء الثاني
            new Paragraph({
                children: [
                    new TextRun({
                        text: "بعد استعراض المكونات الأساسية للتطبيق (الواجهة الأمامية ونموذج الذكاء الاصطناعي)، نستكمل في هذا الجزء وصف باقي المكونات الحيوية التي تضمن عمل التطبيق بكفاءة وفعالية. تشمل هذه المكونات قاعدة البيانات، خادم الخلفية (Backend Server)، ونظام التخزين السحابي، بالإضافة إلى توضيح كيفية تكامل جميع هذه الأجزاء معاً لتقديم تجربة مستخدم سلسة ودقيقة.",
                        size: 24,
                    }),
                ],
                spacing: {
                    after: 300,
                },
                alignment: AlignmentType.RIGHT,
            }),

            // المكون الثالث: قاعدة البيانات
            new Paragraph({
                text: "3. قاعدة البيانات (Database)",
                heading: HeadingLevel.HEADING_2,
                spacing: {
                    before: 400,
                    after: 200,
                },
                alignment: AlignmentType.RIGHT,
            }),

            new Paragraph({
                children: [
                    new TextRun({
                        text: "الوصف والوظيفة:",
                        bold: true,
                        size: 24,
                    }),
                ],
                spacing: { after: 150 },
                alignment: AlignmentType.RIGHT,
            }),

            new Paragraph({
                children: [
                    new TextRun({
                        text: "قاعدة البيانات هي المستودع المركزي الذي يحفظ جميع المعلومات الضرورية لعمل التطبيق. تشمل هذه المعلومات بيانات المستخدمين (الأسماء، كلمات المرور المشفرة، سجل الاستخدام)، سجل الصور المرفوعة مع نتائج التشخيص، معلومات الأمراض النباتية وطرق علاجها، وإحصائيات الاستخدام. تستخدم قواعد بيانات علائقية مثل PostgreSQL أو MySQL، أو قواعد بيانات NoSQL مثل MongoDB حسب طبيعة البيانات.",
                        size: 24,
                    }),
                ],
                spacing: { after: 200 },
                alignment: AlignmentType.RIGHT,
            }),

            new Paragraph({
                children: [
                    new TextRun({
                        text: "المكونات الفرعية:",
                        bold: true,
                        size: 24,
                    }),
                ],
                spacing: { after: 150 },
                alignment: AlignmentType.RIGHT,
            }),

            new Paragraph({
                text: "• جداول المستخدمين (Users Table): تحتوي على معلومات تسجيل الدخول والملفات الشخصية",
                spacing: { after: 100 },
                alignment: AlignmentType.RIGHT,
            }),

            new Paragraph({
                text: "• جداول التشخيصات (Diagnoses Table): تخزن الصور المرفوعة مع نتائج التحليل والتاريخ",
                spacing: { after: 100 },
                alignment: AlignmentType.RIGHT,
            }),

            new Paragraph({
                text: "• جداول الأمراض (Diseases Table): قاعدة معرفية تحتوي على معلومات تفصيلية عن كل مرض وأعراضه وعلاجه",
                spacing: { after: 100 },
                alignment: AlignmentType.RIGHT,
            }),

            new Paragraph({
                text: "• جداول الإحصائيات (Analytics Table): تسجل أنماط الاستخدام والأمراض الأكثر شيوعاً",
                spacing: { after: 300 },
                alignment: AlignmentType.RIGHT,
            }),

            new Paragraph({
                children: [
                    new TextRun({
                        text: "الخصائص التقنية:",
                        bold: true,
                        size: 24,
                    }),
                ],
                spacing: { after: 150 },
                alignment: AlignmentType.RIGHT,
            }),

            new Paragraph({
                text: "• التشفير: جميع البيانات الحساسة مشفرة باستخدام خوارزميات قوية (AES-256)",
                spacing: { after: 100 },
                alignment: AlignmentType.RIGHT,
            }),

            new Paragraph({
                text: "• النسخ الاحتياطي: نظام نسخ احتياطي تلقائي يومي لضمان عدم فقدان البيانات",
                spacing: { after: 100 },
                alignment: AlignmentType.RIGHT,
            }),

            new Paragraph({
                text: "• الفهرسة: فهرسة متقدمة لتسريع عمليات البحث والاسترجاع",
                spacing: { after: 100 },
                alignment: AlignmentType.RIGHT,
            }),

            new Paragraph({
                text: "• التوسع: قابلية التوسع الأفقي لاستيعاب أعداد كبيرة من المستخدمين",
                spacing: { after: 400 },
                alignment: AlignmentType.RIGHT,
            }),

            // المكون الرابع: خادم الخلفية
            new Paragraph({
                text: "4. خادم الخلفية (Backend Server / API)",
                heading: HeadingLevel.HEADING_2,
                spacing: {
                    before: 400,
                    after: 200,
                },
                alignment: AlignmentType.RIGHT,
            }),

            new Paragraph({
                children: [
                    new TextRun({
                        text: "الوصف والوظيفة:",
                        bold: true,
                        size: 24,
                    }),
                ],
                spacing: { after: 150 },
                alignment: AlignmentType.RIGHT,
            }),

            new Paragraph({
                children: [
                    new TextRun({
                        text: "خادم الخلفية هو العقل المدبر للتطبيق، حيث يعمل كوسيط بين واجهة المستخدم وقاعدة البيانات ونموذج الذكاء الاصطناعي. يستقبل الطلبات من التطبيق (مثل رفع صورة، طلب تشخيص، تسجيل دخول)، يعالجها، يتواصل مع المكونات الأخرى، ثم يرسل الاستجابة المناسبة. يُبنى عادة باستخدام أطر عمل مثل Node.js مع Express، أو Python مع Flask/FastAPI، أو Java مع Spring Boot.",
                        size: 24,
                    }),
                ],
                spacing: { after: 200 },
                alignment: AlignmentType.RIGHT,
            }),

            new Paragraph({
                children: [
                    new TextRun({
                        text: "المكونات الفرعية:",
                        bold: true,
                        size: 24,
                    }),
                ],
                spacing: { after: 150 },
                alignment: AlignmentType.RIGHT,
            }),

            new Paragraph({
                text: "• واجهة برمجة التطبيقات (RESTful API): نقاط نهاية (endpoints) محددة لكل عملية:",
                spacing: { after: 100 },
                alignment: AlignmentType.RIGHT,
            }),

            new Paragraph({
                text: "  - POST /api/upload: لرفع الصور",
                spacing: { after: 80 },
                alignment: AlignmentType.RIGHT,
            }),

            new Paragraph({
                text: "  - POST /api/diagnose: لطلب التشخيص",
                spacing: { after: 80 },
                alignment: AlignmentType.RIGHT,
            }),

            new Paragraph({
                text: "  - GET /api/history: لاسترجاع سجل التشخيصات",
                spacing: { after: 80 },
                alignment: AlignmentType.RIGHT,
            }),

            new Paragraph({
                text: "  - POST /api/auth/login: لتسجيل الدخول",
                spacing: { after: 200 },
                alignment: AlignmentType.RIGHT,
            }),

            new Paragraph({
                text: "• نظام المصادقة والتفويض (Authentication & Authorization): يتحقق من هوية المستخدمين باستخدام JWT (JSON Web Tokens) أو OAuth",
                spacing: { after: 100 },
                alignment: AlignmentType.RIGHT,
            }),

            new Paragraph({
                text: "• معالج الصور (Image Processor): يقوم بمعالجة أولية للصور (تغيير الحجم، تحسين الجودة، إزالة الضوضاء) قبل إرسالها لنموذج AI",
                spacing: { after: 100 },
                alignment: AlignmentType.RIGHT,
            }),

            new Paragraph({
                text: "• نظام إدارة الطوابير (Queue Management): يدير طلبات التشخيص المتعددة باستخدام Redis أو RabbitMQ لضمان معالجة فعالة",
                spacing: { after: 100 },
                alignment: AlignmentType.RIGHT,
            }),

            new Paragraph({
                text: "• نظام التسجيل والمراقبة (Logging & Monitoring): يسجل جميع العمليات والأخطاء لتسهيل الصيانة والتطوير",
                spacing: { after: 300 },
                alignment: AlignmentType.RIGHT,
            }),

            new Paragraph({
                children: [
                    new TextRun({
                        text: "الخصائص التقنية:",
                        bold: true,
                        size: 24,
                    }),
                ],
                spacing: { after: 150 },
                alignment: AlignmentType.RIGHT,
            }),

            new Paragraph({
                text: "• الأمان: تشفير HTTPS لجميع الاتصالات، حماية ضد هجمات SQL Injection و XSS",
                spacing: { after: 100 },
                alignment: AlignmentType.RIGHT,
            }),

            new Paragraph({
                text: "• الأداء: استخدام التخزين المؤقت (Caching) لتسريع الاستجابات المتكررة",
                spacing: { after: 100 },
                alignment: AlignmentType.RIGHT,
            }),

            new Paragraph({
                text: "• التوافقية: يدعم صيغ متعددة للبيانات (JSON, XML) ويتوافق مع معايير REST",
                spacing: { after: 100 },
                alignment: AlignmentType.RIGHT,
            }),

            new Paragraph({
                text: "• قابلية التوسع: معمارية Microservices تسمح بتوسيع مكونات محددة حسب الحاجة",
                spacing: { after: 400 },
                alignment: AlignmentType.RIGHT,
            }),

            // المكون الخامس: نظام التخزين السحابي
            new Paragraph({
                text: "5. نظام التخزين السحابي (Cloud Storage)",
                heading: HeadingLevel.HEADING_2,
                spacing: {
                    before: 400,
                    after: 200,
                },
                alignment: AlignmentType.RIGHT,
            }),

            new Paragraph({
                children: [
                    new TextRun({
                        text: "الوصف والوظيفة:",
                        bold: true,
                        size: 24,
                    }),
                ],
                spacing: { after: 150 },
                alignment: AlignmentType.RIGHT,
            }),

            new Paragraph({
                children: [
                    new TextRun({
                        text: "نظام التخزين السحابي مسؤول عن حفظ الصور المرفوعة من المستخدمين بشكل آمن وفعال. بدلاً من تخزين الصور مباشرة في قاعدة البيانات (مما يبطئ الأداء)، يتم رفعها إلى خدمات تخزين سحابية متخصصة مثل Amazon S3، Google Cloud Storage، أو Azure Blob Storage. يوفر هذا النظام إمكانية الوصول السريع للصور، التوسع التلقائي، والنسخ الاحتياطي الموزع.",
                        size: 24,
                    }),
                ],
                spacing: { after: 200 },
                alignment: AlignmentType.RIGHT,
            }),

            new Paragraph({
                children: [
                    new TextRun({
                        text: "المكونات الفرعية:",
                        bold: true,
                        size: 24,
                    }),
                ],
                spacing: { after: 150 },
                alignment: AlignmentType.RIGHT,
            }),

            new Paragraph({
                text: "• مساحة التخزين (Storage Buckets): حاويات منظمة لتخزين الصور حسب المستخدم أو التاريخ",
                spacing: { after: 100 },
                alignment: AlignmentType.RIGHT,
            }),

            new Paragraph({
                text: "• شبكة توصيل المحتوى (CDN - Content Delivery Network): توزع الصور على خوادم متعددة جغرافياً لتسريع التحميل",
                spacing: { after: 100 },
                alignment: AlignmentType.RIGHT,
            }),

            new Paragraph({
                text: "• نظام إدارة الوصول (Access Control): يحدد من يمكنه رؤية أو تحميل كل صورة",
                spacing: { after: 100 },
                alignment: AlignmentType.RIGHT,
            }),

            new Paragraph({
                text: "• نظام ضغط الصور (Image Compression): يقلل حجم الصور تلقائياً دون التأثير على الجودة لتوفير المساحة والنطاق الترددي",
                spacing: { after: 300 },
                alignment: AlignmentType.RIGHT,
            }),

            new Paragraph({
                children: [
                    new TextRun({
                        text: "الخصائص التقنية:",
                        bold: true,
                        size: 24,
                    }),
                ],
                spacing: { after: 150 },
                alignment: AlignmentType.RIGHT,
            }),

            new Paragraph({
                text: "• التوافرية العالية: نسبة توافر 99.99% مع نسخ متعددة في مراكز بيانات مختلفة",
                spacing: { after: 100 },
                alignment: AlignmentType.RIGHT,
            }),

            new Paragraph({
                text: "• الأمان: تشفير البيانات أثناء النقل والتخزين، مع إمكانية تعيين صلاحيات دقيقة",
                spacing: { after: 100 },
                alignment: AlignmentType.RIGHT,
            }),

            new Paragraph({
                text: "• التكلفة: نموذج دفع حسب الاستخدام (Pay-as-you-go) يقلل التكاليف للمشاريع الصغيرة",
                spacing: { after: 100 },
                alignment: AlignmentType.RIGHT,
            }),

            new Paragraph({
                text: "• التكامل: واجهات برمجية سهلة للتكامل مع مختلف لغات البرمجة وأطر العمل",
                spacing: { after: 400 },
                alignment: AlignmentType.RIGHT,
            }),

            // المكون السادس: نظام الإشعارات
            new Paragraph({
                text: "6. نظام الإشعارات (Notification System)",
                heading: HeadingLevel.HEADING_2,
                spacing: {
                    before: 400,
                    after: 200,
                },
                alignment: AlignmentType.RIGHT,
            }),

            new Paragraph({
                children: [
                    new TextRun({
                        text: "الوصف والوظيفة:",
                        bold: true,
                        size: 24,
                    }),
                ],
                spacing: { after: 150 },
                alignment: AlignmentType.RIGHT,
            }),

            new Paragraph({
                children: [
                    new TextRun({
                        text: "نظام الإشعارات يبقي المستخدم على اطلاع بحالة طلباته ونتائج التشخيص. يرسل إشعارات فورية (Push Notifications) عند اكتمال تحليل الصورة، أو عند اكتشاف مرض خطير يتطلب تدخلاً سريعاً، أو لتذكير المزارع بمواعيد العلاج. يستخدم خدمات مثل Firebase Cloud Messaging (FCM) للأندرويد أو Apple Push Notification Service (APNS) لأجهزة iOS.",
                        size: 24,
                    }),
                ],
                spacing: { after: 200 },
                alignment: AlignmentType.RIGHT,
            }),

            new Paragraph({
                children: [
                    new TextRun({
                        text: "المكونات الفرعية:",
                        bold: true,
                        size: 24,
                    }),
                ],
                spacing: { after: 150 },
                alignment: AlignmentType.RIGHT,
            }),

            new Paragraph({
                text: "• خدمة الإشعارات الفورية (Push Service): ترسل الإشعارات مباشرة إلى الهاتف حتى لو كان التطبيق مغلقاً",
                spacing: { after: 100 },
                alignment: AlignmentType.RIGHT,
            }),

            new Paragraph({
                text: "• نظام الإشعارات داخل التطبيق (In-App Notifications): رسائل تظهر داخل التطبيق عند فتحه",
                spacing: { after: 100 },
                alignment: AlignmentType.RIGHT,
            }),

            new Paragraph({
                text: "• نظام البريد الإلكتروني (Email Service): لإرسال تقارير مفصلة أو تنبيهات مهمة عبر البريد",
                spacing: { after: 100 },
                alignment: AlignmentType.RIGHT,
            }),

            new Paragraph({
                text: "• جدولة الإشعارات (Notification Scheduler): لإرسال تذكيرات دورية حسب جدول زمني محدد",
                spacing: { after: 400 },
                alignment: AlignmentType.RIGHT,
            }),

            // العلاقة بين المكونات
            new Paragraph({
                text: "العلاقة بين المكونات وآلية العمل المتكاملة",
                heading: HeadingLevel.HEADING_1,
                spacing: {
                    before: 600,
                    after: 300,
                },
                alignment: AlignmentType.CENTER,
            }),

            new Paragraph({
                children: [
                    new TextRun({
                        text: "لفهم كيفية عمل التطبيق ككل، من الضروري توضيح كيف تتفاعل جميع المكونات السابقة معاً في سيناريو استخدام نموذجي. فيما يلي وصف تفصيلي لرحلة المستخدم من رفع الصورة حتى الحصول على النتيجة:",
                        size: 24,
                    }),
                ],
                spacing: { after: 300 },
                alignment: AlignmentType.RIGHT,
            }),

            new Paragraph({
                children: [
                    new TextRun({
                        text: "المرحلة الأولى: رفع الصورة",
                        bold: true,
                        underline: {
                            type: UnderlineType.SINGLE,
                        },
                        size: 24,
                    }),
                ],
                spacing: { after: 150 },
                alignment: AlignmentType.RIGHT,
            }),

            new Paragraph({
                text: "1. يفتح المزارع التطبيق على هاتفه الذكي (واجهة المستخدم - المكون 1)",
                spacing: { after: 100 },
                alignment: AlignmentType.RIGHT,
            }),

            new Paragraph({
                text: "2. يضغط على زر \"التقاط صورة\" أو \"اختيار من المعرض\"",
                spacing: { after: 100 },
                alignment: AlignmentType.RIGHT,
            }),

            new Paragraph({
                text: "3. بعد اختيار الصورة، يضغط على \"تشخيص\"",
                spacing: { after: 100 },
                alignment: AlignmentType.RIGHT,
            }),

            new Paragraph({
                text: "4. الواجهة الأمامية تضغط الصورة قليلاً لتقليل حجمها، ثم ترسلها عبر الإنترنت إلى خادم الخلفية (المكون 4) باستخدام طلب HTTP POST إلى /api/upload",
                spacing: { after: 300 },
                alignment: AlignmentType.RIGHT,
            }),

            new Paragraph({
                children: [
                    new TextRun({
                        text: "المرحلة الثانية: معالجة الطلب في الخادم",
                        bold: true,
                        underline: {
                            type: UnderlineType.SINGLE,
                        },
                        size: 24,
                    }),
                ],
                spacing: { after: 150 },
                alignment: AlignmentType.RIGHT,
            }),

            new Paragraph({
                text: "5. خادم الخلفية يستقبل الصورة ويتحقق من صحة الطلب (هل المستخدم مسجل دخول؟ هل الصورة بصيغة صحيحة؟)",
                spacing: { after: 100 },
                alignment: AlignmentType.RIGHT,
            }),

            new Paragraph({
                text: "6. إذا كان كل شيء صحيحاً، يرفع الصورة إلى نظام التخزين السحابي (المكون 5) ويحصل على رابط URL للصورة",
                spacing: { after: 100 },
                alignment: AlignmentType.RIGHT,
            }),

            new Paragraph({
                text: "7. يسجل معلومات الطلب في قاعدة البيانات (المكون 3): من رفع الصورة؟ متى؟ رابط الصورة؟ الحالة: \"قيد المعالجة\"",
                spacing: { after: 100 },
                alignment: AlignmentType.RIGHT,
            }),

            new Paragraph({
                text: "8. يرسل الصورة إلى معالج الصور لتحسينها (تعديل السطوع، إزالة الضوضاء، توحيد الحجم إلى 224×224 بكسل)",
                spacing: { after: 300 },
                alignment: AlignmentType.RIGHT,
            }),

            new Paragraph({
                children: [
                    new TextRun({
                        text: "المرحلة الثالثة: التشخيص بالذكاء الاصطناعي",
                        bold: true,
                        underline: {
                            type: UnderlineType.SINGLE,
                        },
                        size: 24,
                    }),
                ],
                spacing: { after: 150 },
                alignment: AlignmentType.RIGHT,
            }),

            new Paragraph({
                text: "9. الخادم يرسل الصورة المعالجة إلى نموذج الذكاء الاصطناعي (المكون 2)",
                spacing: { after: 100 },
                alignment: AlignmentType.RIGHT,
            }),

            new Paragraph({
                text: "10. النموذج يحلل الصورة باستخدام الشبكة العصبية المدربة، ويستخرج الخصائص المميزة للأوراق",
                spacing: { after: 100 },
                alignment: AlignmentType.RIGHT,
            }),

            new Paragraph({
                text: "11. يقارن هذه الخصائص مع أنماط الأمراض المخزنة في أوزانه",
                spacing: { after: 100 },
                alignment: AlignmentType.RIGHT,
            }),

            new Paragraph({
                text: "12. يُخرج النتيجة: اسم المرض (مثلاً: \"تبقع الأوراق البكتيري\") مع نسبة الثقة (مثلاً: 94.7%)",
                spacing: { after: 300 },
                alignment: AlignmentType.RIGHT,
            }),

            new Paragraph({
                children: [
                    new TextRun({
                        text: "المرحلة الرابعة: إثراء النتيجة وإرسالها",
                        bold: true,
                        underline: {
                            type: UnderlineType.SINGLE,
                        },
                        size: 24,
                    }),
                ],
                spacing: { after: 150 },
                alignment: AlignmentType.RIGHT,
            }),

            new Paragraph({
                text: "13. الخادم يستقبل نتيجة التشخيص من نموذج AI",
                spacing: { after: 100 },
                alignment: AlignmentType.RIGHT,
            }),

            new Paragraph({
                text: "14. يبحث في قاعدة البيانات (المكون 3) عن معلومات تفصيلية عن المرض المكتشف (الأعراض، الأسباب، طرق العلاج، الوقاية)",
                spacing: { after: 100 },
                alignment: AlignmentType.RIGHT,
            }),

            new Paragraph({
                text: "15. يجمع كل هذه المعلومات في استجابة واحدة شاملة",
                spacing: { after: 100 },
                alignment: AlignmentType.RIGHT,
            }),

            new Paragraph({
                text: "16. يحدّث حالة الطلب في قاعدة البيانات من \"قيد المعالجة\" إلى \"مكتمل\" ويحفظ النتيجة",
                spacing: { after: 100 },
                alignment: AlignmentType.RIGHT,
            }),

            new Paragraph({
                text: "17. يرسل الاستجابة إلى واجهة المستخدم (المكون 1)",
                spacing: { after: 100 },
                alignment: AlignmentType.RIGHT,
            }),

            new Paragraph({
                text: "18. في نفس الوقت، يُفعّل نظام الإشعارات (المكون 6) لإرسال إشعار فوري للمستخدم: \"اكتمل التشخيص! تم اكتشاف: تبقع الأوراق البكتيري\"",
                spacing: { after: 300 },
                alignment: AlignmentType.RIGHT,
            }),

            new Paragraph({
                children: [
                    new TextRun({
                        text: "المرحلة الخامسة: عرض النتيجة للمستخدم",
                        bold: true,
                        underline: {
                            type: UnderlineType.SINGLE,
                        },
                        size: 24,
                    }),
                ],
                spacing: { after: 150 },
                alignment: AlignmentType.RIGHT,
            }),

            new Paragraph({
                text: "19. واجهة المستخدم تستقبل الاستجابة وتعرضها بشكل جميل ومنظم:",
                spacing: { after: 100 },
                alignment: AlignmentType.RIGHT,
            }),

            new Paragraph({
                text: "    • الصورة المرفوعة",
                spacing: { after: 80 },
                alignment: AlignmentType.RIGHT,
            }),

            new Paragraph({
                text: "    • اسم المرض بخط كبير",
                spacing: { after: 80 },
                alignment: AlignmentType.RIGHT,
            }),

            new Paragraph({
                text: "    • نسبة الثقة مع مؤشر بصري",
                spacing: { after: 80 },
                alignment: AlignmentType.RIGHT,
            }),

            new Paragraph({
                text: "    • وصف الأعراض",
                spacing: { after: 80 },
                alignment: AlignmentType.RIGHT,
            }),

            new Paragraph({
                text: "    • توصيات العلاج (مبيدات، طرق عضوية، إجراءات وقائية)",
                spacing: { after: 80 },
                alignment: AlignmentType.RIGHT,
            }),

            new Paragraph({
                text: "    • أزرار لحفظ النتيجة أو مشاركتها",
                spacing: { after: 100 },
                alignment: AlignmentType.RIGHT,
            }),

            new Paragraph({
                text: "20. المستخدم يمكنه الآن اتخاذ إجراء بناءً على المعلومات المقدمة",
                spacing: { after: 400 },
                alignment: AlignmentType.RIGHT,
            }),

            // التنظيم المنطقي
            new Paragraph({
                text: "التنظيم المنطقي: من العام إلى الخاص",
                heading: HeadingLevel.HEADING_1,
                spacing: {
                    before: 600,
                    after: 300,
                },
                alignment: AlignmentType.CENTER,
            }),

            new Paragraph({
                children: [
                    new TextRun({
                        text: "يتبع تصميم التطبيق هيكلاً هرمياً منطقياً ينتقل من المستوى العام (النظام ككل) إلى المستوى الخاص (التفاصيل الدقيقة):",
                        size: 24,
                    }),
                ],
                spacing: { after: 300 },
                alignment: AlignmentType.RIGHT,
            }),

            new Paragraph({
                children: [
                    new TextRun({
                        text: "المستوى الأول - النظام الكلي:",
                        bold: true,
                        size: 24,
                    }),
                ],
                spacing: { after: 150 },
                alignment: AlignmentType.RIGHT,
            }),

            new Paragraph({
                text: "تطبيق هاتف ذكي متكامل لتشخيص الأمراض النباتية باستخدام الذكاء الاصطناعي، يهدف لمساعدة المزارعين في الكشف المبكر عن الأمراض وتوفير حلول علاجية فورية.",
                spacing: { after: 300 },
                alignment: AlignmentType.RIGHT,
            }),

            new Paragraph({
                children: [
                    new TextRun({
                        text: "المستوى الثاني - الطبقات الرئيسية:",
                        bold: true,
                        size: 24,
                    }),
                ],
                spacing: { after: 150 },
                alignment: AlignmentType.RIGHT,
            }),

            new Paragraph({
                text: "• طبقة العرض (Presentation Layer): واجهة المستخدم",
                spacing: { after: 100 },
                alignment: AlignmentType.RIGHT,
            }),

            new Paragraph({
                text: "• طبقة المنطق (Business Logic Layer): خادم الخلفية ونموذج AI",
                spacing: { after: 100 },
                alignment: AlignmentType.RIGHT,
            }),

            new Paragraph({
                text: "• طبقة البيانات (Data Layer): قاعدة البيانات والتخزين السحابي",
                spacing: { after: 100 },
                alignment: AlignmentType.RIGHT,
            }),

            new Paragraph({
                text: "• طبقة الخدمات (Service Layer): نظام الإشعارات والخدمات المساعدة",
                spacing: { after: 300 },
                alignment: AlignmentType.RIGHT,
            }),

            new Paragraph({
                children: [
                    new TextRun({
                        text: "المستوى الثالث - المكونات الأساسية:",
                        bold: true,
                        size: 24,
                    }),
                ],
                spacing: { after: 150 },
                alignment: AlignmentType.RIGHT,
            }),

            new Paragraph({
                text: "كل طبقة تحتوي على مكونات محددة (الستة مكونات المذكورة سابقاً)، كل منها له وظيفة واضحة ومحددة.",
                spacing: { after: 300 },
                alignment: AlignmentType.RIGHT,
            }),

            new Paragraph({
                children: [
                    new TextRun({
                        text: "المستوى الرابع - المكونات الفرعية:",
                        bold: true,
                        size: 24,
                    }),
                ],
                spacing: { after: 150 },
                alignment: AlignmentType.RIGHT,
            }),

            new Paragraph({
                text: "كل مكون رئيسي يتكون من أجزاء أصغر (مثل: نموذج AI يحتوي على طبقات الشبكة العصبية، قاعدة البيانات تحتوي على جداول متعددة).",
                spacing: { after: 300 },
                alignment: AlignmentType.RIGHT,
            }),

            new Paragraph({
                children: [
                    new TextRun({
                        text: "المستوى الخامس - التفاصيل التقنية:",
                        bold: true,
                        size: 24,
                    }),
                ],
                spacing: { after: 150 },
                alignment: AlignmentType.RIGHT,
            }),

            new Paragraph({
                text: "الخوارزميات المستخدمة، بروتوكولات الاتصال، صيغ البيانات، معايير الأمان، وغيرها من التفاصيل الدقيقة.",
                spacing: { after: 400 },
                alignment: AlignmentType.RIGHT,
            }),

            // الخلاصة
            new Paragraph({
                text: "الخلاصة",
                heading: HeadingLevel.HEADING_1,
                spacing: {
                    before: 600,
                    after: 300,
                },
                alignment: AlignmentType.CENTER,
            }),

            new Paragraph({
                children: [
                    new TextRun({
                        text: "في هذا الجزء، استكملنا وصف المكونات الأساسية لتطبيق تشخيص الأمراض النباتية، مع التركيز على قاعدة البيانات، خادم الخلفية، نظام التخزين السحابي، ونظام الإشعارات. كما أوضحنا كيف تتكامل جميع هذه المكونات معاً في سيناريو استخدام واقعي، مما يوضح التدفق الكامل من رفع الصورة حتى الحصول على التشخيص والتوصيات.",
                        size: 24,
                    }),
                ],
                spacing: { after: 200 },
                alignment: AlignmentType.RIGHT,
            }),

            new Paragraph({
                children: [
                    new TextRun({
                        text: "التنظيم الهرمي المنطقي من العام إلى الخاص يضمن فهماً شاملاً للنظام على جميع المستويات، من الرؤية الكلية وصولاً إلى أدق التفاصيل التقنية. هذا التصميم المعماري المتكامل يجعل التطبيق قابلاً للتوسع، سهل الصيانة، وفعالاً في تحقيق هدفه الأساسي: مساعدة المزارعين في حماية محاصيلهم من خلال التشخيص المبكر والدقيق للأمراض النباتية.",
                        size: 24,
                    }),
                ],
                spacing: { after: 400 },
                alignment: AlignmentType.RIGHT,
            }),

            // معلومات الطالبة
            new Paragraph({
                text: "───────────────────────────────────────",
                alignment: AlignmentType.CENTER,
                spacing: { before: 400, after: 200 },
            }),

            new Paragraph({
                children: [
                    new TextRun({
                        text: "إعداد: الطالبة الثالثة",
                        bold: true,
                        size: 24,
                    }),
                ],
                alignment: AlignmentType.CENTER,
                spacing: { after: 100 },
            }),

            new Paragraph({
                text: "الجزء الثاني من وصف المكونات + العلاقة بين الأجزاء + التنظيم المنطقي",
                alignment: AlignmentType.CENTER,
                spacing: { after: 200 },
            }),

            new Paragraph({
                text: "جامعة الملك فيصل",
                alignment: AlignmentType.CENTER,
                spacing: { after: 100 },
            }),

            new Paragraph({
                text: "كلية علوم الحاسب وتقنية المعلومات",
                alignment: AlignmentType.CENTER,
                spacing: { after: 100 },
            }),
        ],
    }],
});

// حفظ المستند
docx.Packer.toBuffer(doc).then(buffer => {
    fs.writeFileSync('/vercel/sandbox/Student3_Component_Description_Part2.docx', buffer);
    console.log('✅ تم إنشاء الملف بنجاح: Student3_Component_Description_Part2.docx');
    console.log('\n📄 محتوى التقرير:');
    console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
    console.log('✓ الجزء الثاني من وصف المكونات (Components 3-6)');
    console.log('✓ المكون الثالث: قاعدة البيانات');
    console.log('✓ المكون الرابع: خادم الخلفية (Backend Server)');
    console.log('✓ المكون الخامس: نظام التخزين السحابي');
    console.log('✓ المكون السادس: نظام الإشعارات');
    console.log('✓ العلاقة بين المكونات وآلية العمل المتكاملة (5 مراحل)');
    console.log('✓ التنظيم المنطقي من العام إلى الخاص (5 مستويات)');
    console.log('✓ الخلاصة');
    console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
});
