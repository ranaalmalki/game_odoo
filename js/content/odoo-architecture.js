/* ========================================
   Content: Odoo Architecture
   ======================================== */

const odooArchitectureContent = {
    id: 'odoo-architecture',
    title: 'معمارية Odoo',
    icon: '🏛️',
    description: 'فهم بنية Odoo والطبقات الأساسية',

    quiz: [
        {
            text: 'ما هو نمط التصميم (Design Pattern) الذي يستخدمه Odoo؟',
            options: ['MVC (Model-View-Controller)', 'MVVM', 'MVP', 'Singleton'],
            correct: 0,
            explanation: 'Odoo يستخدم نمط MVC حيث: Models = نماذج البيانات، Views = واجهات XML، Controllers = منطق الأعمال',
            concept: 'نمط MVC'
        },
        {
            text: 'ما هي قاعدة البيانات التي يستخدمها Odoo؟',
            options: ['MySQL', 'PostgreSQL', 'SQLite', 'MongoDB'],
            correct: 1,
            explanation: 'Odoo يستخدم PostgreSQL حصرياً كقاعدة بيانات',
            concept: 'قاعدة بيانات PostgreSQL'
        },
        {
            text: 'ما هو ORM في Odoo؟',
            options: [
                'نظام لربط النماذج بقاعدة البيانات تلقائياً',
                'نظام لإدارة الملفات',
                'نظام لإدارة المستخدمين',
                'نظام لإدارة الشبكات'
            ],
            correct: 0,
            explanation: 'ORM (Object-Relational Mapping) يحوّل الكلاسات Python إلى جداول في قاعدة البيانات تلقائياً',
            concept: 'ORM'
        },
        {
            text: 'ما هي لغات البرمجة الأساسية المستخدمة في Odoo؟',
            options: [
                'Python و Java',
                'Python و JavaScript و XML',
                'PHP و JavaScript',
                'Ruby و XML'
            ],
            correct: 1,
            explanation: 'Python للخلفية (Backend)، JavaScript للواجهة الأمامية (Frontend)، XML لتعريف الواجهات والبيانات',
            concept: 'لغات Odoo'
        },
        {
            text: 'ما هو الـ Web Client في Odoo؟',
            options: [
                'خادم الويب',
                'واجهة المستخدم المبنية بـ JavaScript/OWL',
                'قاعدة البيانات',
                'نظام الأمان'
            ],
            correct: 1,
            explanation: 'Web Client هو التطبيق الذي يعمل في المتصفح ويتواصل مع الخادم عبر RPC',
            concept: 'Web Client'
        },
        {
            text: 'ما هو RPC في سياق Odoo؟',
            options: [
                'لغة برمجة',
                'نداء إجراء عن بُعد للتواصل بين العميل والخادم',
                'نوع من قواعد البيانات',
                'إطار عمل CSS'
            ],
            correct: 1,
            explanation: 'RPC (Remote Procedure Call) يسمح لـ JavaScript في المتصفح بتنفيذ دوال Python على الخادم',
            concept: 'RPC'
        },
        {
            text: 'ما هو OWL في Odoo؟',
            options: [
                'إطار عمل Python',
                'قاعدة بيانات',
                'إطار عمل JavaScript للواجهات (مثل React/Vue)',
                'أداة نشر'
            ],
            correct: 2,
            explanation: 'OWL (Odoo Web Library) هو إطار عمل JavaScript حديث طوّرته Odoo للواجهات الأمامية',
            concept: 'OWL Framework'
        }
    ],

    trueFalse: [
        {
            text: 'Odoo يعمل كتطبيق Client-Server',
            correct: true,
            explanation: 'الخادم يعالج المنطق والبيانات، والعميل (المتصفح) يعرض الواجهة',
            concept: 'Client-Server'
        },
        {
            text: 'يمكن استخدام MySQL بدلاً من PostgreSQL في Odoo',
            correct: false,
            correction: 'Odoo مصمم حصرياً للعمل مع PostgreSQL ولا يدعم قواعد بيانات أخرى',
            concept: 'حصرية PostgreSQL'
        },
        {
            text: 'Odoo مبني على إطار عمل Werkzeug للويب',
            correct: true,
            explanation: 'Odoo يستخدم Werkzeug كخادم WSGI وللتوجيه (Routing)',
            concept: 'Werkzeug'
        },
        {
            text: 'في Odoo، كل جدول في قاعدة البيانات يقابل نموذج (Model) في Python',
            correct: true,
            explanation: 'هذا هو مبدأ ORM - كل كلاس Model ينشئ جدولاً مقابلاً',
            concept: 'علاقة Model-Table'
        },
        {
            text: 'Odoo Community و Enterprise يستخدمان نفس الكود بالكامل',
            correct: false,
            correction: 'Enterprise يبني على Community ويضيف موديولات وميزات إضافية مدفوعة',
            concept: 'Community vs Enterprise'
        },
        {
            text: 'يمكن تشغيل عدة قواعد بيانات على نفس خادم Odoo',
            correct: true,
            explanation: 'Odoo يدعم Multi-Database حيث كل قاعدة بيانات تعمل كتطبيق منفصل',
            concept: 'Multi-Database'
        },
        {
            text: 'Odoo يستخدم Jinja2 كمحرك قوالب',
            correct: false,
            correction: 'Odoo يستخدم QWeb كمحرك قوالب خاص به، وليس Jinja2',
            concept: 'QWeb Templates'
        },
        {
            text: 'Controller في Odoo يتعامل مع HTTP Requests',
            correct: true,
            explanation: 'Controllers تستقبل طلبات HTTP وتعيد استجابات (صفحات ويب أو JSON)',
            concept: 'Controllers'
        }
    ],

    codeCompletion: [
        {
            text: 'أكمل تعريف Controller في Odoo:',
            codeLines: [
                { text: 'from odoo import http' },
                { text: '' },
                { blank: true, before: 'class MyController(http.', placeholder: '...', answer: ['Controller', 'Controller):'], after: '):' },
                { text: '' },
                { text: '    @http.route("/my/page", auth="public")' },
                { text: '    def my_page(self):' },
                { text: '        return "Hello Odoo!"' }
            ],
            explanation: 'Controllers في Odoo ترث من http.Controller',
            concept: 'تعريف Controller'
        },
        {
            text: 'أكمل استيراد ORM في Odoo:',
            codeLines: [
                { blank: true, before: 'from odoo import ', placeholder: '...', answer: ['models, fields, api', 'models,fields,api', 'models, fields'] },
                { text: '' },
                { text: 'class MyModel(models.Model):' },
                { text: '    _name = "my.model"' }
            ],
            explanation: 'الاستيرادات الأساسية: models لتعريف النماذج، fields للحقول، api للمزخرفات',
            concept: 'استيرادات Odoo الأساسية'
        }
    ],

    conceptMatching: [
        {
            text: 'اربط كل طبقة بدورها في معمارية Odoo:',
            pairs: [
                { term: 'ORM Layer', definition: 'ربط النماذج بقاعدة البيانات' },
                { term: 'Web Client', definition: 'واجهة المستخدم في المتصفح' },
                { term: 'Controllers', definition: 'معالجة طلبات HTTP' },
                { term: 'QWeb', definition: 'محرك القوالب لتوليد HTML' },
                { term: 'PostgreSQL', definition: 'تخزين البيانات' }
            ],
            concept: 'طبقات معمارية Odoo'
        },
        {
            text: 'اربط كل تقنية باستخدامها في Odoo:',
            pairs: [
                { term: 'Python', definition: 'منطق الأعمال والنماذج' },
                { term: 'JavaScript', definition: 'واجهة المستخدم التفاعلية' },
                { term: 'XML', definition: 'تعريف الواجهات والبيانات' },
                { term: 'SCSS/CSS', definition: 'تنسيق المظهر' }
            ],
            concept: 'تقنيات Odoo'
        }
    ],

    flashcards: [
        { front: 'ما هو نمط MVC في Odoo؟', back: 'Model: نماذج Python\nView: واجهات XML\nController: منطق الأعمال والتوجيه', concept: 'MVC' },
        { front: 'ما هو ORM؟', back: 'Object-Relational Mapping\nيحوّل كلاسات Python إلى جداول في قاعدة البيانات تلقائياً', concept: 'ORM' },
        { front: 'ما هو QWeb؟', back: 'محرك قوالب Odoo الخاص\nيستخدم في: واجهات الويب، التقارير، البريد الإلكتروني', concept: 'QWeb' },
        { front: 'ما الفرق بين Community و Enterprise؟', back: 'Community: مفتوح المصدر ومجاني\nEnterprise: يضيف ميزات مدفوعة فوق Community', concept: 'Community vs Enterprise' },
        { front: 'كيف يتواصل المتصفح مع خادم Odoo؟', back: 'عبر RPC (Remote Procedure Call)\nJSON-RPC يرسل طلبات من JavaScript إلى Python', concept: 'RPC' },
        { front: 'ما هو OWL؟', back: 'Odoo Web Library\nإطار عمل JavaScript حديث للواجهات\nمشابه لـ React/Vue لكن خاص بـ Odoo', concept: 'OWL' }
    ],

    debugChallenge: [
        {
            text: 'اكتشف الخطأ في تعريف الـ Controller:',
            codeLines: [
                'from odoo import http',
                '',
                'class MyController(http.controller):',
                '',
                '    @http.route("/hello", auth="public")',
                '    def hello(self):',
                '        return "Hello!"'
            ],
            errorLines: [2],
            needsCorrection: true,
            correctCode: ['http.Controller', 'class MyController(http.Controller):'],
            explanation: 'الحرف الأول يجب أن يكون كبيراً: Controller وليس controller',
            concept: 'تعريف Controller صحيح'
        }
    ],

    scenario: [
        {
            title: 'فهم تدفق البيانات في Odoo',
            description: 'المستخدم يفتح صفحة "قائمة العملاء" في المتصفح. رتّب الخطوات التي تحدث:',
            tasks: [
                {
                    label: 'ما أول شيء يحدث عندما يضغط المستخدم على "العملاء"؟',
                    placeholder: 'اكتب الخطوة الأولى...',
                    keywords: ['request', 'http', 'rpc', 'طلب', 'متصفح', 'client'],
                    minKeywords: 1,
                    sampleAnswer: 'المتصفح يرسل طلب RPC/HTTP إلى الخادم'
                },
                {
                    label: 'كيف يحصل الخادم على بيانات العملاء؟',
                    placeholder: 'اكتب كيف...',
                    keywords: ['orm', 'model', 'search', 'read', 'postgresql', 'قاعدة', 'بيانات', 'نموذج'],
                    minKeywords: 1,
                    sampleAnswer: 'ORM يترجم الطلب إلى استعلام SQL ويجلب البيانات من PostgreSQL'
                }
            ],
            explanation: 'تدفق البيانات: متصفح → RPC → Controller → ORM → PostgreSQL → ORM → JSON → متصفح',
            concept: 'تدفق البيانات'
        }
    ],

    finalBoss: [
        {
            type: 'quiz',
            text: '👾 ما هي الطبقات الثلاث في نمط MVC لـ Odoo؟',
            options: [
                'HTML, CSS, JavaScript',
                'Models, Views, Controllers',
                'Database, Server, Client',
                'Python, XML, SQL'
            ],
            correct: 1,
            explanation: 'MVC = Models (نماذج البيانات) + Views (الواجهات) + Controllers (المتحكمات)',
            concept: 'MVC'
        },
        {
            type: 'true-false',
            text: '👾 ORM في Odoo يتيح التعامل مع قاعدة البيانات بدون كتابة SQL مباشرة',
            correct: true,
            explanation: 'هذا هو الهدف الأساسي من ORM - تجريد SQL وتوفير واجهة Python بديلة',
            concept: 'ORM'
        },
        {
            type: 'quiz',
            text: '👾 أي من التالي ليس من مكونات Odoo الأساسية؟',
            options: ['ORM', 'QWeb', 'Django Templates', 'OWL'],
            correct: 2,
            explanation: 'Django Templates ليس جزءاً من Odoo. Odoo يستخدم QWeb كمحرك قوالب خاص به',
            concept: 'مكونات Odoo'
        }
    ]
};
