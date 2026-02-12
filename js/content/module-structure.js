/* ========================================
   Content: Module Structure
   ======================================== */

const moduleStructureContent = {
    id: 'module-structure',
    title: 'هيكل الموديول',
    icon: '📁',
    description: 'تركيبة ملفات ومجلدات موديول Odoo',

    quiz: [
        {
            text: 'ما هو الملف الذي يُعتبر "بطاقة هوية" الموديول في Odoo؟',
            options: ['__init__.py', '__manifest__.py', 'models.py', 'views.xml'],
            correct: 1,
            explanation: '__manifest__.py يحتوي على جميع المعلومات التعريفية للموديول مثل الاسم والوصف والاعتماديات',
            concept: 'ملف __manifest__.py'
        },
        {
            text: 'أين يتم تعريف نماذج البيانات (Models) في موديول Odoo؟',
            options: ['مجلد views/', 'مجلد models/', 'مجلد data/', 'مجلد security/'],
            correct: 1,
            explanation: 'مجلد models/ يحتوي على ملفات Python التي تُعرّف نماذج البيانات',
            concept: 'مجلد models'
        },
        {
            text: 'ما وظيفة ملف __init__.py في مجلد الموديول؟',
            options: ['تعريف الواجهات', 'استيراد ملفات Python الفرعية', 'تعريف البيانات الأولية', 'إعدادات الأمان'],
            correct: 1,
            explanation: '__init__.py يجعل المجلد حزمة Python ويستورد الملفات الفرعية',
            concept: 'ملف __init__.py'
        },
        {
            text: 'في أي مجلد توضع ملفات XML الخاصة بالواجهات؟',
            options: ['models/', 'views/', 'data/', 'static/'],
            correct: 1,
            explanation: 'مجلد views/ يحتوي على تعريفات الواجهات مثل Tree و Form و Search views',
            concept: 'مجلد views'
        },
        {
            text: 'ما هو المفتاح في __manifest__.py الذي يحدد الموديولات المطلوبة؟',
            options: ['requirements', 'depends', 'imports', 'needs'],
            correct: 1,
            explanation: 'depends يحدد قائمة الموديولات التي يعتمد عليها الموديول الحالي',
            concept: 'الاعتماديات depends'
        },
        {
            text: 'أين يتم وضع ملفات CSS و JavaScript الخاصة بالموديول؟',
            options: ['views/', 'static/', 'data/', 'lib/'],
            correct: 1,
            explanation: 'مجلد static/ يحتوي على الملفات الثابتة مثل CSS و JS والصور',
            concept: 'مجلد static'
        },
        {
            text: 'ما هو ملف ir.model.access.csv؟',
            options: ['ملف البيانات الأولية', 'ملف صلاحيات الوصول للنماذج', 'ملف ترجمة', 'ملف إعدادات'],
            correct: 1,
            explanation: 'ir.model.access.csv يحدد صلاحيات القراءة والكتابة والإنشاء والحذف لكل مجموعة مستخدمين',
            concept: 'ملف الصلاحيات'
        }
    ],

    trueFalse: [
        {
            text: 'ملف __manifest__.py إلزامي في كل موديول Odoo',
            correct: true,
            explanation: 'بدونه لن يتعرف Odoo على المجلد كموديول',
            concept: 'إلزامية __manifest__.py'
        },
        {
            text: 'يمكن أن يعمل موديول Odoo بدون ملف __init__.py',
            correct: false,
            correction: '__init__.py ملف إلزامي لأنه يجعل المجلد حزمة Python صالحة ويستورد الملفات الفرعية',
            concept: '__init__.py إلزامي'
        },
        {
            text: 'مجلد security/ يحتوي على ملفات تعريف النماذج',
            correct: false,
            correction: 'مجلد security/ يحتوي على ملفات الصلاحيات مثل ir.model.access.csv وقواعد السجلات',
            concept: 'وظيفة مجلد security'
        },
        {
            text: 'يمكن تحديد إصدار الموديول في __manifest__.py عبر المفتاح version',
            correct: true,
            explanation: 'مثال: "version": "16.0.1.0.0"',
            concept: 'إصدار الموديول'
        },
        {
            text: 'مجلد data/ يُستخدم لوضع البيانات الأولية (Demo/Initial Data)',
            correct: true,
            explanation: 'data/ يحتوي على ملفات XML أو CSV للبيانات التي تُحمّل عند تثبيت الموديول',
            concept: 'مجلد data'
        },
        {
            text: 'المفتاح "installable" في __manifest__.py يكون False افتراضياً',
            correct: false,
            correction: 'يكون True افتراضياً، ويُستخدم False فقط إذا أردت منع تثبيت الموديول',
            concept: 'المفتاح installable'
        },
        {
            text: 'يمكن وضع ملفات الواجهات (Views) في أي مجلد داخل الموديول',
            correct: true,
            explanation: 'تقنياً يمكن ذلك طالما تم إدراج المسار في data أو assets في __manifest__.py، لكن الممارسة الأفضل هي مجلد views/',
            concept: 'مرونة مكان الملفات'
        },
        {
            text: 'كل ملف Python في مجلد models/ يجب استيراده في __init__.py الخاص بمجلد models',
            correct: true,
            explanation: 'بدون الاستيراد في __init__.py لن يتم تحميل النموذج',
            concept: 'استيراد النماذج'
        }
    ],

    codeCompletion: [
        {
            text: 'أكمل ملف __manifest__.py التالي:',
            codeLines: [
                { text: '{' },
                { blank: true, before: '    "name": ', placeholder: '"اسم الموديول"', answer: ['"اسم الموديول"', '"My Module"'], after: ',' },
                { text: '    "version": "16.0.1.0.0",' },
                { blank: true, before: '    "', placeholder: 'المفتاح', answer: ['depends', 'depends"'], after: '": ["base"],' },
                { text: '    "data": [' },
                { text: '        "security/ir.model.access.csv",' },
                { text: '        "views/my_view.xml",' },
                { text: '    ],' },
                { text: '}' }
            ],
            explanation: 'ملف __manifest__.py يجب أن يحتوي على name و depends كحد أدنى',
            concept: 'كتابة __manifest__.py'
        },
        {
            text: 'أكمل ملف __init__.py لاستيراد مجلد models:',
            codeLines: [
                { blank: true, before: '', placeholder: 'أمر الاستيراد', answer: ['from . import models', 'from.import models'] },
            ],
            explanation: 'نستخدم from . import للاستيراد النسبي من نفس الحزمة',
            concept: 'استيراد في __init__.py'
        },
        {
            text: 'أكمل __init__.py داخل مجلد models/ لاستيراد ملف student.py:',
            codeLines: [
                { blank: true, before: '', placeholder: 'أمر الاستيراد', answer: ['from . import student', 'from.import student'] },
            ],
            explanation: 'كل ملف Python جديد في models/ يحتاج استيراد في __init__.py',
            concept: 'استيراد ملفات النماذج'
        },
        {
            text: 'أكمل تعريف مسار البيانات في __manifest__.py:',
            codeLines: [
                { text: '{' },
                { text: '    "name": "School Management",' },
                { text: '    "depends": ["base"],' },
                { blank: true, before: '    "', placeholder: 'المفتاح', answer: ['data', 'data"'], after: '": [' },
                { text: '        "security/ir.model.access.csv",' },
                { text: '        "views/student_views.xml",' },
                { text: '    ],' },
                { text: '}' }
            ],
            explanation: 'المفتاح data يحدد الملفات التي تُحمّل عند تثبيت أو تحديث الموديول',
            concept: 'مفتاح data في manifest'
        }
    ],

    debugChallenge: [
        {
            text: 'اكتشف الخطأ في ملف __manifest__.py التالي:',
            codeLines: [
                '{',
                '    "name": "My Module",',
                '    "version": "16.0.1.0.0",',
                '    "depend": ["base"],',
                '    "data": [',
                '        "views/my_view.xml",',
                '    ],',
                '}'
            ],
            errorLines: [3],
            needsCorrection: true,
            correctCode: ['"depends": ["base"],', '"depends"', 'depends'],
            explanation: 'المفتاح الصحيح هو "depends" وليس "depend" - يجب أن يكون بصيغة الجمع',
            concept: 'أخطاء شائعة في manifest'
        },
        {
            text: 'اكتشف الخطأ في هيكل الملفات:',
            codeLines: [
                'my_module/',
                '├── __manifest__.py',
                '├── models/',
                '│   ├── student.py',
                '│   └── __init__(py)',
                '├── views/',
                '│   └── student_views.xml',
                '└── __init__.py'
            ],
            errorLines: [4],
            needsCorrection: true,
            correctCode: ['__init__.py', '│   └── __init__.py'],
            explanation: 'اسم الملف الصحيح هو __init__.py وليس __init__(py)',
            concept: 'تسمية الملفات'
        },
        {
            text: 'اكتشف الخطأ في __init__.py:',
            codeLines: [
                '# __init__.py in root',
                'import models',
                ''
            ],
            errorLines: [1],
            needsCorrection: true,
            correctCode: ['from . import models'],
            explanation: 'في Odoo يجب استخدام الاستيراد النسبي: from . import models',
            concept: 'الاستيراد النسبي'
        }
    ],

    conceptMatching: [
        {
            text: 'اربط كل ملف/مجلد بوظيفته:',
            pairs: [
                { term: '__manifest__.py', definition: 'معلومات تعريفية للموديول' },
                { term: '__init__.py', definition: 'استيراد ملفات Python' },
                { term: 'models/', definition: 'تعريف نماذج البيانات' },
                { term: 'views/', definition: 'تعريف الواجهات' },
                { term: 'security/', definition: 'صلاحيات الوصول' },
                { term: 'static/', definition: 'ملفات CSS و JS والصور' }
            ],
            concept: 'وظائف الملفات والمجلدات'
        },
        {
            text: 'اربط كل مفتاح في __manifest__.py بوظيفته:',
            pairs: [
                { term: 'name', definition: 'اسم الموديول' },
                { term: 'depends', definition: 'الموديولات المطلوبة' },
                { term: 'data', definition: 'ملفات تُحمّل عند التثبيت' },
                { term: 'version', definition: 'رقم إصدار الموديول' },
                { term: 'installable', definition: 'هل يمكن تثبيت الموديول' }
            ],
            concept: 'مفاتيح __manifest__.py'
        }
    ],

    scenario: [
        {
            title: 'إنشاء موديول جديد لإدارة المكتبة',
            description: 'تريد إنشاء موديول "library_management" لإدارة الكتب في مكتبة. الموديول يحتاج نموذج لتخزين بيانات الكتب وواجهة لعرضها.',
            tasks: [
                {
                    label: 'اكتب محتوى ملف __manifest__.py',
                    placeholder: 'اكتب الملف كاملاً...',
                    keywords: ['name', 'depends', 'base', 'data', 'version'],
                    minKeywords: 3,
                    sampleAnswer: '{"name": "Library Management", "depends": ["base"], "data": ["views/book_views.xml"], "version": "16.0.1.0.0"}'
                },
                {
                    label: 'اكتب محتوى __init__.py الرئيسي',
                    placeholder: 'from ...',
                    acceptedAnswers: ['from . import models'],
                    sampleAnswer: 'from . import models'
                }
            ],
            explanation: 'كل موديول Odoo يحتاج __manifest__.py و __init__.py كحد أدنى',
            concept: 'إنشاء موديول من الصفر'
        }
    ],

    flashcards: [
        { front: 'ما هو دور ملف __manifest__.py؟', back: 'بطاقة هوية الموديول - يحتوي على الاسم والوصف والاعتماديات والإصدار', concept: '__manifest__.py' },
        { front: 'ما هو الحد الأدنى من الملفات لإنشاء موديول Odoo؟', back: '__manifest__.py و __init__.py', concept: 'الحد الأدنى للموديول' },
        { front: 'ماذا يحتوي مجلد security/؟', back: 'ملفات الصلاحيات مثل ir.model.access.csv وقواعد السجلات (Record Rules)', concept: 'مجلد security' },
        { front: 'ما الفرق بين data و demo في __manifest__.py؟', back: 'data: بيانات تُحمّل دائماً عند التثبيت\ndemo: بيانات تجريبية تُحمّل فقط في وضع العرض', extra: 'البيانات التجريبية مفيدة للاختبار والتطوير', concept: 'data vs demo' },
        { front: 'ما هو الاستيراد النسبي (Relative Import) في Odoo؟', back: 'from . import models\nنستخدم النقطة (.) للإشارة إلى المجلد الحالي', concept: 'الاستيراد النسبي' },
        { front: 'أين توضع ملفات JavaScript في موديول Odoo؟', back: 'في static/src/js/ داخل مجلد الموديول', concept: 'ملفات JavaScript' },
        { front: 'ما صيغة رقم الإصدار في Odoo؟', back: 'MAJOR.MINOR.PATCH مثل 16.0.1.0.0\nأول رقمين = إصدار Odoo، الباقي = إصدار الموديول', concept: 'صيغة الإصدار' },
        { front: 'ما هو المفتاح license في __manifest__.py؟', back: 'يحدد رخصة الموديول مثل LGPL-3 أو AGPL-3', concept: 'رخصة الموديول' }
    ],

    finalBoss: [
        {
            type: 'quiz',
            text: '👾 السؤال 1: أي من التالي ليس ملفاً إلزامياً في موديول Odoo؟',
            options: ['__manifest__.py', '__init__.py', 'ir.model.access.csv', 'models.py'],
            correct: 2,
            explanation: 'ir.model.access.csv مهم لكنه ليس إلزامياً تقنياً. الملفات الإلزامية هي __manifest__.py و __init__.py',
            concept: 'الملفات الإلزامية'
        },
        {
            type: 'true-false',
            text: '👾 السؤال 2: يمكن لموديول Odoo أن يعتمد على نفسه في depends',
            correct: false,
            explanation: 'لا يمكن لموديول أن يعتمد على نفسه - هذا سيسبب حلقة لا نهائية',
            correctAnswer: 'خطأ - الاعتماد الدائري غير مسموح',
            concept: 'الاعتماد الدائري'
        },
        {
            type: 'code',
            text: '👾 السؤال 3: أكمل هيكل الملف:',
            codeLines: [
                { text: '# models/__init__.py' },
                { blank: true, before: '', placeholder: 'استيراد ملف book.py', answer: ['from . import book', 'from.import book'] }
            ],
            explanation: 'كل نموذج جديد يحتاج استيراد في __init__.py الخاص بمجلد models',
            concept: 'استيراد النماذج'
        },
        {
            type: 'quiz',
            text: '👾 السؤال 4: ما الترتيب الصحيح لتحميل الملفات في Odoo؟',
            options: [
                'views → security → data',
                'security → views → data',
                'data → views → security',
                'الترتيب المحدد في data في __manifest__.py'
            ],
            correct: 3,
            explanation: 'Odoo يحمّل الملفات بالترتيب المحدد في قائمة data في __manifest__.py، لذلك security يجب أن يكون قبل views',
            concept: 'ترتيب تحميل الملفات'
        },
        {
            type: 'open',
            text: '👾 السؤال 5: اكتب قائمة بأهم 4 مجلدات في هيكل موديول Odoo',
            keywords: ['models', 'views', 'security', 'static', 'data', 'controllers'],
            minKeywords: 3,
            correctAnswer: 'models/, views/, security/, static/ (أو data/, controllers/)',
            explanation: 'المجلدات الأساسية: models (النماذج)، views (الواجهات)، security (الصلاحيات)، static (الملفات الثابتة)',
            concept: 'هيكل المجلدات'
        }
    ]
};
