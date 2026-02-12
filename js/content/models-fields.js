/* ========================================
   Content: Models & Fields
   ======================================== */

const modelsFieldsContent = {
    id: 'models-fields',
    title: 'النماذج والحقول',
    icon: '🗃️',
    description: 'تعريف النماذج وأنواع الحقول في Odoo',

    quiz: [
        {
            text: 'ما هو الكلاس الأساسي لتعريف نموذج عادي في Odoo؟',
            options: ['models.Abstract', 'models.Model', 'models.Transient', 'models.Base'],
            correct: 1,
            explanation: 'models.Model هو الكلاس الأساسي للنماذج العادية التي تُخزّن في قاعدة البيانات',
            concept: 'models.Model'
        },
        {
            text: 'ما الفرق بين models.Model و models.TransientModel؟',
            options: [
                'لا يوجد فرق',
                'TransientModel لا يُخزّن بياناته بشكل دائم (مؤقت)',
                'TransientModel أسرع في القراءة',
                'TransientModel للقراءة فقط'
            ],
            correct: 1,
            explanation: 'TransientModel يُنشئ سجلات مؤقتة تُحذف تلقائياً - يُستخدم للـ Wizards',
            concept: 'TransientModel'
        },
        {
            text: 'ما هو الخاصية _name في النموذج؟',
            options: [
                'اسم العرض للمستخدم',
                'المعرف التقني الفريد للنموذج',
                'اسم الجدول في قاعدة البيانات',
                'اسم الملف'
            ],
            correct: 1,
            explanation: '_name يُحدد المعرف التقني مثل "library.book" ويُستخدم في كل مكان للإشارة للنموذج',
            concept: '_name'
        },
        {
            text: 'أي نوع حقل يُستخدم لتخزين نص طويل متعدد الأسطر؟',
            options: ['fields.Char', 'fields.Text', 'fields.Html', 'fields.String'],
            correct: 1,
            explanation: 'fields.Text للنصوص الطويلة، بينما fields.Char للنصوص القصيرة (سطر واحد)',
            concept: 'fields.Text'
        },
        {
            text: 'ما هو الحقل Many2one؟',
            options: [
                'حقل يربط سجل واحد بعدة سجلات',
                'حقل يربط عدة سجلات بسجل واحد',
                'حقل يربط سجل بسجل واحد في نموذج آخر',
                'حقل نصي'
            ],
            correct: 2,
            explanation: 'Many2one يُنشئ علاقة حيث السجل الحالي يرتبط بسجل واحد من نموذج آخر (مثل: كتاب → مؤلف واحد)',
            concept: 'Many2one'
        },
        {
            text: 'كيف تُنشئ حقل محسوب (Computed Field)؟',
            options: [
                'بإضافة compute=True',
                'بتحديد دالة compute="method_name"',
                'بإضافة calculated=True',
                'بتحديد formula'
            ],
            correct: 1,
            explanation: 'compute يُشير إلى اسم الدالة التي تحسب قيمة الحقل، مثل: compute="_compute_total"',
            concept: 'Computed Fields'
        },
        {
            text: 'ما الخاصية _rec_name؟',
            options: [
                'اسم أول حقل في النموذج',
                'الحقل المستخدم لعرض اسم السجل',
                'اسم الجدول',
                'اسم النموذج الأب'
            ],
            correct: 1,
            explanation: '_rec_name يُحدد أي حقل يُعرض عند الإشارة للسجل (افتراضياً: name)',
            concept: '_rec_name'
        }
    ],

    trueFalse: [
        {
            text: 'كل نموذج في Odoo يحصل تلقائياً على حقل id',
            correct: true,
            explanation: 'Odoo ينشئ حقل id (Integer, Primary Key) تلقائياً لكل نموذج',
            concept: 'حقل id التلقائي'
        },
        {
            text: 'يمكن استخدام fields.Char بدون تحديد الحد الأقصى للأحرف',
            correct: true,
            explanation: 'size اختياري في Char. بدونه يكون النص بلا حد (VARCHAR في PostgreSQL)',
            concept: 'fields.Char بدون حد'
        },
        {
            text: 'One2many يُنشئ عموداً في جدول قاعدة البيانات',
            correct: false,
            correction: 'One2many هو حقل افتراضي (virtual) - العمود الحقيقي في قاعدة البيانات يكون في الطرف Many2one',
            concept: 'One2many افتراضي'
        },
        {
            text: 'models.AbstractModel يُنشئ جدولاً في قاعدة البيانات',
            correct: false,
            correction: 'AbstractModel لا يُنشئ جدولاً - يُستخدم كقالب للوراثة فقط (مثل Mixin)',
            concept: 'AbstractModel'
        },
        {
            text: 'الحقل المحسوب (Computed) يُخزّن في قاعدة البيانات افتراضياً',
            correct: false,
            correction: 'الحقل المحسوب لا يُخزّن افتراضياً - يُحسب عند الطلب. لتخزينه أضف store=True',
            concept: 'Computed Field storage'
        },
        {
            text: 'يمكن تعريف عدة نماذج في ملف Python واحد',
            correct: true,
            explanation: 'يمكن ذلك لكن الممارسة الأفضل هي ملف منفصل لكل نموذج',
            concept: 'عدة نماذج في ملف'
        },
        {
            text: 'fields.Selection يقبل قائمة من tuples كخيارات',
            correct: true,
            explanation: 'مثال: selection=[(\'draft\', \'مسودة\'), (\'done\', \'منتهي\')]',
            concept: 'fields.Selection'
        },
        {
            text: 'Many2many يحتاج تحديد اسم جدول الربط يدوياً دائماً',
            correct: false,
            correction: 'Odoo يُنشئ جدول الربط تلقائياً. التحديد اليدوي اختياري',
            concept: 'Many2many auto table'
        }
    ],

    codeCompletion: [
        {
            text: 'أكمل تعريف نموذج كتاب:',
            codeLines: [
                { text: 'from odoo import models, fields' },
                { text: '' },
                { blank: true, before: 'class Book(models.', placeholder: '...', answer: ['Model', 'Model):'], after: '):' },
                { blank: true, before: '    _name = ', placeholder: '"..."', answer: ['"library.book"', "'library.book'"] },
                { text: '' },
                { text: '    name = fields.Char(string="عنوان الكتاب", required=True)' },
                { blank: true, before: '    pages = fields.', placeholder: '...', answer: ['Integer', 'Integer()', 'Integer(string="عدد الصفحات")'], after: '(string="عدد الصفحات")' },
            ],
            explanation: 'النموذج يرث من models.Model ويحتاج _name كمعرف تقني فريد',
            concept: 'تعريف نموذج أساسي'
        },
        {
            text: 'أكمل تعريف العلاقات:',
            codeLines: [
                { text: 'class Book(models.Model):' },
                { text: '    _name = "library.book"' },
                { text: '' },
                { blank: true, before: '    author_id = fields.', placeholder: '...', answer: ['Many2one', "Many2one('res.partner')"], after: "('res.partner', string='المؤلف')" },
                { blank: true, before: '    tag_ids = fields.', placeholder: '...', answer: ['Many2many', "Many2many('library.tag')"], after: "('library.tag', string='الوسوم')" },
            ],
            explanation: 'Many2one لعلاقة كتاب ← مؤلف واحد، Many2many لعلاقة كتاب ↔ عدة وسوم',
            concept: 'تعريف العلاقات'
        },
        {
            text: 'أكمل تعريف حقل محسوب:',
            codeLines: [
                { text: '    total = fields.Float(compute="_compute_total")' },
                { text: '' },
                { blank: true, before: '    @api.', placeholder: '...', answer: ['depends', "depends('price', 'quantity')"], after: "('price', 'quantity')" },
                { text: '    def _compute_total(self):' },
                { text: '        for rec in self:' },
                { blank: true, before: '            rec.total = rec.', placeholder: '...', answer: ['price * rec.quantity', 'price*rec.quantity'] },
            ],
            explanation: '@api.depends يُحدد الحقول التي يعتمد عليها الحساب لإعادة الحساب تلقائياً',
            concept: 'Computed Fields'
        }
    ],

    debugChallenge: [
        {
            text: 'اكتشف الخطأ في تعريف النموذج:',
            codeLines: [
                'class Student(models.Model):',
                '    _name = "school student"',
                '',
                '    name = fields.Char(required=True)',
                '    age = fields.Integer()'
            ],
            errorLines: [1],
            needsCorrection: true,
            correctCode: ['_name = "school.student"', '"school.student"', 'school.student'],
            explanation: '_name يجب أن يستخدم نقطة (.) كفاصل وليس مسافة. الصيغة: module.model',
            concept: 'تسمية _name'
        },
        {
            text: 'اكتشف الخطأ في الحقل المحسوب:',
            codeLines: [
                'total = fields.Float(compute="_compute_total")',
                '',
                'def _compute_total(self):',
                '    for rec in self:',
                '        rec.total = rec.price * rec.quantity'
            ],
            errorLines: [2],
            needsCorrection: true,
            correctCode: ['@api.depends(\'price\', \'quantity\')', '@api.depends'],
            explanation: 'الحقل المحسوب يحتاج @api.depends لتحديد الحقول التي يعتمد عليها',
            concept: '@api.depends مفقود'
        }
    ],

    conceptMatching: [
        {
            text: 'اربط كل نوع حقل بوظيفته:',
            pairs: [
                { term: 'fields.Char', definition: 'نص قصير (سطر واحد)' },
                { term: 'fields.Text', definition: 'نص طويل متعدد الأسطر' },
                { term: 'fields.Integer', definition: 'رقم صحيح' },
                { term: 'fields.Float', definition: 'رقم عشري' },
                { term: 'fields.Boolean', definition: 'صح أو خطأ' },
                { term: 'fields.Date', definition: 'تاريخ بدون وقت' }
            ],
            concept: 'أنواع الحقول الأساسية'
        },
        {
            text: 'اربط كل نوع علاقة بمعناها:',
            pairs: [
                { term: 'Many2one', definition: 'سجل واحد يرتبط بسجل واحد آخر' },
                { term: 'One2many', definition: 'سجل واحد يرتبط بعدة سجلات' },
                { term: 'Many2many', definition: 'عدة سجلات ترتبط بعدة سجلات' }
            ],
            concept: 'أنواع العلاقات'
        }
    ],

    flashcards: [
        { front: 'ما الفرق بين models.Model و models.TransientModel؟', back: 'Model: بيانات دائمة في قاعدة البيانات\nTransientModel: بيانات مؤقتة تُحذف تلقائياً (للـ Wizards)', concept: 'Model vs TransientModel' },
        { front: 'ما هو _name؟', back: 'المعرف التقني الفريد للنموذج\nيُستخدم بصيغة: module.model\nمثال: "library.book"', concept: '_name' },
        { front: 'ما هو @api.depends؟', back: 'مزخرف يُحدد الحقول التي يعتمد عليها الحقل المحسوب\nيُعيد حساب القيمة عند تغيير أي حقل مُعتمد عليه', concept: '@api.depends' },
        { front: 'ما الفرق بين Char و Text؟', back: 'Char: نص قصير (سطر واحد) - مثل الاسم\nText: نص طويل (متعدد الأسطر) - مثل الوصف', concept: 'Char vs Text' },
        { front: 'كيف تجعل حقل محسوب يُخزّن في قاعدة البيانات؟', back: 'بإضافة store=True\nمثال: fields.Float(compute="_compute_total", store=True)', concept: 'store=True' },
        { front: 'ما هو _rec_name؟', back: 'يُحدد الحقل المعروض كاسم للسجل\nافتراضياً = "name"\nمثال: _rec_name = "title"', concept: '_rec_name' },
        { front: 'ما هو fields.Selection؟', back: 'حقل اختيار من قائمة محددة\nselection=[(\'key\', \'Label\'), ...]\nيُخزّن المفتاح في قاعدة البيانات', concept: 'Selection' }
    ],

    scenario: [
        {
            title: 'نموذج إدارة الطلاب',
            description: 'أنشئ نموذج لإدارة الطلاب يحتوي على: اسم الطالب، عمره، صفه الدراسي، وعلاقة بنموذج المدرسة',
            tasks: [
                {
                    label: 'اكتب تعريف الكلاس مع _name',
                    placeholder: 'class Student...',
                    keywords: ['class', 'models.Model', '_name', 'school.student'],
                    minKeywords: 2,
                    sampleAnswer: 'class Student(models.Model):\n    _name = "school.student"'
                },
                {
                    label: 'اكتب حقل الاسم (إلزامي) وحقل العمر',
                    placeholder: 'name = fields...',
                    keywords: ['fields.Char', 'required', 'fields.Integer', 'name'],
                    minKeywords: 2,
                    sampleAnswer: 'name = fields.Char(required=True)\nage = fields.Integer()'
                },
                {
                    label: 'اكتب حقل المدرسة (Many2one)',
                    placeholder: 'school_id = ...',
                    keywords: ['Many2one', 'school_id', 'fields'],
                    minKeywords: 2,
                    sampleAnswer: 'school_id = fields.Many2one("school.school", string="المدرسة")'
                }
            ],
            explanation: 'كل نموذج يحتاج _name فريد وحقول تُعرّف كـ class attributes',
            concept: 'إنشاء نموذج كامل'
        }
    ],

    finalBoss: [
        {
            type: 'quiz',
            text: '👾 ما نوع الحقل الذي ينشئ عموداً فعلياً في قاعدة البيانات؟',
            options: ['One2many', 'Many2one', 'Computed (بدون store)', 'Related'],
            correct: 1,
            explanation: 'Many2one ينشئ عمود Foreign Key في الجدول. One2many و Computed بدون store لا ينشئان أعمدة',
            concept: 'أعمدة قاعدة البيانات'
        },
        {
            type: 'code',
            text: '👾 أكمل نموذج الطلب مع حقل محسوب:',
            codeLines: [
                { text: 'class Order(models.Model):' },
                { text: '    _name = "sale.order"' },
                { text: '    price = fields.Float()' },
                { text: '    qty = fields.Integer()' },
                { blank: true, before: '    total = fields.Float(compute="', placeholder: '...', answer: ['_compute_total', '_compute_total")'], after: '")' },
            ],
            explanation: 'اسم الدالة المحسوبة يتبع اصطلاح _compute_ + اسم الحقل',
            concept: 'Computed Fields'
        },
        {
            type: 'true-false',
            text: '👾 _description في النموذج يُستخدم كاسم معروض في واجهة المستخدم',
            correct: true,
            explanation: '_description يظهر في واجهة الإدارة وسجلات الخطأ',
            concept: '_description'
        }
    ]
};
