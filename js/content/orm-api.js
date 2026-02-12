/* ========================================
   Content: ORM & API
   ======================================== */

const ormApiContent = {
    id: 'orm-api',
    title: 'ORM و API',
    icon: '⚙️',
    description: 'التعامل مع قاعدة البيانات عبر ORM ومزخرفات API',

    quiz: [
        {
            text: 'ما هي الدالة المستخدمة للبحث عن سجلات في Odoo ORM؟',
            options: ['self.find()', 'self.env[model].search()', 'self.query()', 'self.get()'],
            correct: 1,
            explanation: 'search() تأخذ domain كمعامل وتُرجع recordset',
            concept: 'search()'
        },
        {
            text: 'ما هو self.env في Odoo؟',
            options: [
                'متغيرات البيئة للنظام',
                'كائن البيئة الذي يحتوي على المستخدم الحالي وقاعدة البيانات والسياق',
                'إعدادات الخادم',
                'ملف التكوين'
            ],
            correct: 1,
            explanation: 'self.env يوفر الوصول للنماذج الأخرى والمستخدم الحالي والسياق',
            concept: 'self.env'
        },
        {
            text: 'ما الفرق بين @api.depends و @api.onchange؟',
            options: [
                'لا يوجد فرق',
                'depends للحقول المحسوبة، onchange لتحديث الواجهة فوراً',
                'depends للواجهة، onchange للقاعدة',
                'depends أسرع من onchange'
            ],
            correct: 1,
            explanation: 'depends يُعيد حساب الحقل المحسوب، onchange يُنفّذ كود عند تغيير حقل في الواجهة (قبل الحفظ)',
            concept: 'depends vs onchange'
        },
        {
            text: 'كيف تُنشئ سجلاً جديداً عبر ORM؟',
            options: [
                'self.env["model"].insert({})',
                'self.env["model"].create({})',
                'self.env["model"].new({})',
                'self.env["model"].add({})'
            ],
            correct: 1,
            explanation: 'create() تأخذ dictionary بقيم الحقول وتُنشئ سجلاً في قاعدة البيانات',
            concept: 'create()'
        },
        {
            text: 'ما هو domain في Odoo؟',
            options: [
                'اسم النطاق للموقع',
                'قائمة من الشروط للتصفية بصيغة tuples',
                'نوع من الحقول',
                'تعريف قاعدة البيانات'
            ],
            correct: 1,
            explanation: 'domain = [(\'field\', \'operator\', value)] مثل: [(\'age\', \'>\', 18)]',
            concept: 'domain'
        },
        {
            text: 'ما هو الفرق بين write() و create()؟',
            options: [
                'لا يوجد فرق',
                'create ينشئ سجلاً جديداً، write يُعدّل سجلاً موجوداً',
                'write أسرع من create',
                'create للقراءة و write للكتابة'
            ],
            correct: 1,
            explanation: 'create() = INSERT جديد، write() = UPDATE سجل موجود',
            concept: 'create vs write'
        },
        {
            text: 'ما هو @api.constrains؟',
            options: [
                'يُحدد قيود على الواجهة',
                'يُنفّذ تحقق (validation) عند حفظ السجل',
                'يمنع حذف السجل',
                'يُحدد الحقول الإلزامية'
            ],
            correct: 1,
            explanation: 'constrains يفحص البيانات عند الحفظ ويرمي خطأ إذا كانت غير صالحة',
            concept: '@api.constrains'
        }
    ],

    trueFalse: [
        {
            text: 'search() تُرجع قائمة من IDs',
            correct: false,
            correction: 'search() تُرجع recordset (مجموعة سجلات). للحصول على IDs استخدم search().ids',
            concept: 'search() recordset'
        },
        {
            text: 'يمكن استخدام self.env["res.partner"] للوصول لنموذج الشركاء من أي نموذج',
            correct: true,
            explanation: 'self.env[model_name] يوفر الوصول لأي نموذج مُثبّت في النظام',
            concept: 'الوصول عبر env'
        },
        {
            text: '@api.onchange يحفظ التغييرات في قاعدة البيانات فوراً',
            correct: false,
            correction: 'onchange يُنفّذ في الذاكرة فقط (على الواجهة). التغييرات تُحفظ فقط عند ضغط "حفظ"',
            concept: 'onchange لا يحفظ'
        },
        {
            text: 'unlink() هي دالة حذف السجلات في ORM',
            correct: true,
            explanation: 'record.unlink() يحذف السجل من قاعدة البيانات',
            concept: 'unlink()'
        },
        {
            text: 'يمكن تكرار (loop) على recordset مباشرة بـ for',
            correct: true,
            explanation: 'for record in self: يمر على كل سجل في المجموعة',
            concept: 'تكرار recordset'
        },
        {
            text: 'sudo() يُنفّذ العملية بصلاحيات المستخدم الحالي',
            correct: false,
            correction: 'sudo() يُنفّذ العملية بصلاحيات admin (يتجاوز Access Rights و Record Rules)',
            concept: 'sudo()'
        },
        {
            text: 'browse() تأخذ ID وتُرجع سجلاً واحداً',
            correct: true,
            explanation: 'self.env["model"].browse(5) يُرجع السجل ذو ID = 5',
            concept: 'browse()'
        },
        {
            text: '@api.model تُشير إلى أن الدالة تعمل على مستوى النموذج وليس السجل',
            correct: true,
            explanation: 'api.model مثل @classmethod - لا تحتاج سجل محدد (self يكون فارغاً)',
            concept: '@api.model'
        }
    ],

    codeCompletion: [
        {
            text: 'أكمل دالة البحث وإنشاء سجل:',
            codeLines: [
                { text: '# البحث عن كتب منشورة' },
                { blank: true, before: 'books = self.env["library.book"].', placeholder: '...', answer: ['search', "search([('state', '=', 'published')])"], after: "([('state', '=', 'published')])" },
                { text: '' },
                { text: '# إنشاء كتاب جديد' },
                { blank: true, before: 'new_book = self.env["library.book"].', placeholder: '...', answer: ['create', "create({'name': 'كتاب جديد'})"], after: "({'name': 'كتاب جديد'})" },
            ],
            explanation: 'search للبحث مع domain، create لإنشاء سجل جديد مع dictionary القيم',
            concept: 'search و create'
        },
        {
            text: 'أكمل دالة onchange:',
            codeLines: [
                { blank: true, before: '    @api.', placeholder: '...', answer: ['onchange', "onchange('partner_id')"], after: "('partner_id')" },
                { text: '    def _onchange_partner(self):' },
                { text: '        if self.partner_id:' },
                { blank: true, before: '            self.phone = self.partner_id.', placeholder: '...', answer: ['phone', 'phone'] },
            ],
            explanation: 'onchange يُنفّذ عند تغيير partner_id ويملأ حقل الهاتف تلقائياً',
            concept: '@api.onchange'
        },
        {
            text: 'أكمل دالة constrains:',
            codeLines: [
                { blank: true, before: '    @api.', placeholder: '...', answer: ['constrains', "constrains('age')"], after: "('age')" },
                { text: '    def _check_age(self):' },
                { text: '        for rec in self:' },
                { text: '            if rec.age < 0:' },
                { blank: true, before: '                raise ', placeholder: '...', answer: ['ValidationError', "ValidationError('العمر لا يمكن أن يكون سالباً')"], after: "('العمر لا يمكن أن يكون سالباً')" },
            ],
            explanation: 'constrains يفحص البيانات ويرمي ValidationError إذا كانت غير صالحة',
            concept: '@api.constrains'
        }
    ],

    debugChallenge: [
        {
            text: 'اكتشف الخطأ في استخدام ORM:',
            codeLines: [
                'def update_books(self):',
                '    books = self.env["library.book"].search()',
                '    for book in books:',
                '        book.state = "published"'
            ],
            errorLines: [1],
            needsCorrection: true,
            correctCode: ['self.env["library.book"].search([])', 'search([])'],
            explanation: 'search() تحتاج domain كمعامل إلزامي. استخدم search([]) للبحث عن كل السجلات',
            concept: 'search يحتاج domain'
        },
        {
            text: 'اكتشف الخطأ في دالة create:',
            codeLines: [
                'def create_book(self):',
                '    new_book = self.env["library.book"].create(',
                '        "name": "Python Guide",',
                '        "pages": 200',
                '    )'
            ],
            errorLines: [1, 2, 3],
            needsCorrection: true,
            correctCode: ['create({"name": "Python Guide", "pages": 200})', '{"name": "Python Guide", "pages": 200}'],
            explanation: 'create() تحتاج dictionary بأقواس {}. الصحيح: create({"name": "Python Guide", "pages": 200})',
            concept: 'create يحتاج dict'
        }
    ],

    conceptMatching: [
        {
            text: 'اربط كل دالة ORM بوظيفتها:',
            pairs: [
                { term: 'search()', definition: 'البحث عن سجلات بشرط' },
                { term: 'create()', definition: 'إنشاء سجل جديد' },
                { term: 'write()', definition: 'تعديل سجل موجود' },
                { term: 'unlink()', definition: 'حذف سجل' },
                { term: 'browse()', definition: 'جلب سجل بالـ ID' }
            ],
            concept: 'دوال CRUD'
        },
        {
            text: 'اربط كل مزخرف API بوظيفته:',
            pairs: [
                { term: '@api.depends', definition: 'إعادة حساب حقل محسوب' },
                { term: '@api.onchange', definition: 'تنفيذ كود عند تغيير حقل' },
                { term: '@api.constrains', definition: 'التحقق من البيانات عند الحفظ' },
                { term: '@api.model', definition: 'دالة على مستوى النموذج' }
            ],
            concept: 'مزخرفات API'
        }
    ],

    flashcards: [
        { front: 'ما هو domain في Odoo؟', back: 'قائمة شروط للتصفية\nصيغة: [(field, operator, value)]\nمثال: [(\'age\', \'>\', 18), (\'state\', \'=\', \'active\')]', concept: 'domain' },
        { front: 'ما الفرق بين search و browse؟', back: 'search(domain): بحث بشرط → recordset\nbrowse(ids): جلب بالـ ID مباشرة → recordset', concept: 'search vs browse' },
        { front: 'ما هو sudo()؟', back: 'يُنفّذ العملية بصلاحيات admin\nيتجاوز Access Rights و Record Rules\nاستخدمه بحذر!', concept: 'sudo()' },
        { front: 'كيف تحصل على المستخدم الحالي؟', back: 'self.env.user → سجل المستخدم\nself.env.uid → ID المستخدم\nself.env.user.name → اسم المستخدم', concept: 'المستخدم الحالي' },
        { front: 'ما هو @api.constrains؟', back: 'مزخرف للتحقق من صحة البيانات\nيُنفّذ عند create و write\nيرمي ValidationError عند الخطأ', concept: 'constrains' },
        { front: 'كيف تحذف سجلاً؟', back: 'record.unlink()\nأو: records.unlink() لحذف عدة سجلات\nلا يمكن التراجع عن الحذف!', concept: 'حذف unlink' }
    ],

    scenario: [
        {
            title: 'CRUD كامل لنموذج المهام',
            description: 'اكتب الدوال اللازمة لإدارة نموذج todo.task: إنشاء مهمة، البحث عن المهام المفتوحة، وإغلاق مهمة',
            tasks: [
                {
                    label: 'اكتب دالة لإنشاء مهمة جديدة',
                    placeholder: 'def create_task(self)...',
                    keywords: ['create', 'env', 'todo.task', 'name'],
                    minKeywords: 2,
                    sampleAnswer: 'self.env["todo.task"].create({"name": "مهمة جديدة", "state": "open"})'
                },
                {
                    label: 'اكتب كود للبحث عن المهام المفتوحة',
                    placeholder: 'tasks = ...',
                    keywords: ['search', 'state', 'open', 'env', 'todo.task'],
                    minKeywords: 2,
                    sampleAnswer: 'tasks = self.env["todo.task"].search([(\'state\', \'=\', \'open\')])'
                }
            ],
            explanation: 'create لإنشاء سجل، search مع domain للبحث، write لتعديل الحالة',
            concept: 'عمليات CRUD'
        }
    ],

    finalBoss: [
        {
            type: 'quiz',
            text: '👾 ماذا يُرجع search_count()؟',
            options: ['recordset', 'قائمة IDs', 'عدد صحيح (Integer)', 'dictionary'],
            correct: 2,
            explanation: 'search_count() يُرجع عدد السجلات المطابقة بدون تحميلها (أكفأ من len(search()))',
            concept: 'search_count()'
        },
        {
            type: 'code',
            text: '👾 أكمل دالة تحديث الحالة:',
            codeLines: [
                { text: 'def close_task(self):' },
                { text: '    for rec in self:' },
                { blank: true, before: '        rec.', placeholder: '...', answer: ['write', "write({'state': 'done'})"], after: "({'state': 'done'})" },
            ],
            explanation: 'write() يُعدّل السجل الحالي بالقيم المحددة في الـ dictionary',
            concept: 'write()'
        },
        {
            type: 'true-false',
            text: '👾 search([]) بدون شروط يُرجع كل السجلات',
            correct: true,
            explanation: 'domain فارغ [] يعني بدون تصفية = كل السجلات',
            concept: 'domain فارغ'
        },
        {
            type: 'quiz',
            text: '👾 ما هو الفرق بين write() و assignment مباشر (rec.field = value)؟',
            options: [
                'لا يوجد فرق',
                'write يُنفّذ SQL مباشرة، assignment لا',
                'كلاهما يُعدّل السجل لكن write يقبل عدة حقول معاً',
                'assignment لا يحفظ في قاعدة البيانات'
            ],
            correct: 2,
            explanation: 'write({"a": 1, "b": 2}) يُعدّل عدة حقول في استعلام واحد. rec.field = value يُعدّل حقلاً واحداً',
            concept: 'write vs assignment'
        }
    ]
};
