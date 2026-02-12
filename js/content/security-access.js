/* ========================================
   Content: Security & Access Rights
   ======================================== */

const securityAccessContent = {
    id: 'security-access',
    title: 'الأمان والصلاحيات',
    icon: '🔐',
    description: 'نظام الصلاحيات وقواعد الأمان في Odoo',

    quiz: [
        {
            text: 'ما هو الملف الذي يُحدد صلاحيات الوصول الأساسية في Odoo؟',
            options: ['security.xml', 'ir.model.access.csv', 'access_rules.py', 'permissions.xml'],
            correct: 1,
            explanation: 'ir.model.access.csv يُحدد صلاحيات CRUD (إنشاء، قراءة، تعديل، حذف) لكل مجموعة',
            concept: 'ملف الصلاحيات'
        },
        {
            text: 'ما هي أعمدة ملف ir.model.access.csv؟',
            options: [
                'name, model, read, write, delete',
                'id, name, model_id:id, group_id:id, perm_read, perm_write, perm_create, perm_unlink',
                'user, role, permission, model',
                'group, model, access_level'
            ],
            correct: 1,
            explanation: 'الأعمدة: id (معرف), name (اسم), model_id:id (النموذج), group_id:id (المجموعة), وأربع صلاحيات',
            concept: 'أعمدة CSV'
        },
        {
            text: 'ما هي Record Rules في Odoo؟',
            options: [
                'قواعد لتنسيق الحقول',
                'قواعد تُحدد أي سجلات يمكن للمستخدم الوصول إليها',
                'قواعد للتحقق من البيانات',
                'قواعد لتشغيل الأتمتة'
            ],
            correct: 1,
            explanation: 'Record Rules تُقيّد الوصول على مستوى السجل (مثل: المستخدم يرى فقط سجلاته)',
            concept: 'Record Rules'
        },
        {
            text: 'ما هي المجموعة (Group) في نظام أمان Odoo؟',
            options: [
                'تجميعة بصرية للحقول',
                'مجموعة مستخدمين لها صلاحيات محددة',
                'مجموعة نماذج',
                'مجموعة واجهات'
            ],
            correct: 1,
            explanation: 'Groups تجمع المستخدمين وتمنحهم صلاحيات محددة (مثل: مدير، مستخدم عادي)',
            concept: 'Groups'
        },
        {
            text: 'ماذا يعني perm_unlink في ir.model.access.csv؟',
            options: ['صلاحية القراءة', 'صلاحية الكتابة', 'صلاحية الإنشاء', 'صلاحية الحذف'],
            correct: 3,
            explanation: 'unlink في Odoo = حذف السجل. perm_unlink=1 يعني السماح بالحذف',
            concept: 'perm_unlink = حذف'
        },
        {
            text: 'كيف تُخفي زراً أو عنصراً عن مجموعة مستخدمين معينة؟',
            options: [
                'باستخدام خاصية hidden',
                'باستخدام خاصية groups',
                'باستخدام خاصية visible',
                'باستخدام خاصية access'
            ],
            correct: 1,
            explanation: 'groups="module.group_name" يُظهر العنصر فقط للمجموعة المحددة',
            concept: 'groups في XML'
        }
    ],

    trueFalse: [
        {
            text: 'بدون تعريف ir.model.access.csv، لا يمكن لأي مستخدم (غير Admin) الوصول للنموذج',
            correct: true,
            explanation: 'Odoo يمنع الوصول افتراضياً - يجب تحديد الصلاحيات صراحة',
            concept: 'منع الوصول الافتراضي'
        },
        {
            text: 'المستخدم admin يخضع لـ Record Rules مثل باقي المستخدمين',
            correct: false,
            correction: 'admin (المستخدم الأول) يتجاوز Record Rules ويمكنه رؤية كل السجلات',
            concept: 'admin يتجاوز القواعد'
        },
        {
            text: 'يمكن للمستخدم أن ينتمي لأكثر من مجموعة (Group) واحدة',
            correct: true,
            explanation: 'المستخدم يمكن أن يكون في عدة مجموعات والصلاحيات تتراكم (الأعلى تفوز)',
            concept: 'تعدد المجموعات'
        },
        {
            text: 'Record Rules تستخدم domain لتحديد السجلات المسموح بها',
            correct: true,
            explanation: 'مثال: [(\'user_id\', \'=\', user.id)] يسمح للمستخدم برؤية سجلاته فقط',
            concept: 'domain في Record Rules'
        },
        {
            text: 'إذا كان perm_read = 0 لمجموعة، لن يتمكن أعضاؤها من رؤية النموذج نهائياً',
            correct: true,
            explanation: 'perm_read = 0 يمنع القراءة تماماً لتلك المجموعة',
            concept: 'منع القراءة'
        },
        {
            text: 'يمكن تعريف Record Rules في ملف CSV',
            correct: false,
            correction: 'Record Rules تُعرّف في ملف XML لأنها تحتاج domain وخصائص إضافية لا يدعمها CSV',
            concept: 'Record Rules في XML'
        }
    ],

    codeCompletion: [
        {
            text: 'أكمل سطر في ir.model.access.csv يمنح مجموعة المستخدمين صلاحيات القراءة والكتابة فقط:',
            codeLines: [
                { text: 'id,name,model_id:id,group_id:id,perm_read,perm_write,perm_create,perm_unlink' },
                { blank: true, before: 'access_library_book_user,library.book.user,model_library_book,library.group_user,', placeholder: '1,1,0,0', answer: ['1,1,0,0'] },
            ],
            explanation: '1,1,0,0 = قراءة: نعم، كتابة: نعم، إنشاء: لا، حذف: لا',
            concept: 'كتابة صلاحيات CSV'
        },
        {
            text: 'أكمل تعريف Record Rule:',
            codeLines: [
                { text: '<record id="book_own_rule" model="ir.rule">' },
                { text: '    <field name="name">المستخدم يرى كتبه فقط</field>' },
                { blank: true, before: '    <field name="model_id" ref="', placeholder: '...', answer: ['model_library_book', 'model_library_book"'], after: '"/>' },
                { blank: true, before: '    <field name="domain_force">[(\'user_id\', \'=\', ', placeholder: '...', answer: ['user.id', 'user.id)]'], after: ')]</field>' },
                { text: '</record>' }
            ],
            explanation: 'Record Rule تحتاج model_id (النموذج) و domain_force (شرط التصفية)',
            concept: 'تعريف Record Rule'
        }
    ],

    debugChallenge: [
        {
            text: 'اكتشف الخطأ في ملف الصلاحيات:',
            codeLines: [
                'id,name,model_id:id,group_id:id,perm_read,perm_write,perm_create,perm_unlink',
                'access_book,book access,model_library_book,base.group_user,1,1,1,1',
                'access_book_manager,book manager,model_library_book,library.group_manager,1,1,1'
            ],
            errorLines: [2],
            needsCorrection: true,
            correctCode: ['access_book_manager,book manager,model_library_book,library.group_manager,1,1,1,1', '1,1,1,1'],
            explanation: 'السطر الثاني ينقصه عمود perm_unlink. يجب أن يكون 8 أعمدة في كل سطر',
            concept: 'أخطاء CSV'
        }
    ],

    conceptMatching: [
        {
            text: 'اربط كل مفهوم أمني بوظيفته:',
            pairs: [
                { term: 'ir.model.access', definition: 'صلاحيات CRUD على مستوى النموذج' },
                { term: 'ir.rule', definition: 'قواعد تصفية على مستوى السجل' },
                { term: 'res.groups', definition: 'تجميع المستخدمين بصلاحيات' },
                { term: 'groups="" في XML', definition: 'إظهار/إخفاء عناصر حسب المجموعة' }
            ],
            concept: 'مكونات نظام الأمان'
        }
    ],

    flashcards: [
        { front: 'ما هي الصلاحيات الأربع في ir.model.access.csv؟', back: 'perm_read: القراءة\nperm_write: التعديل\nperm_create: الإنشاء\nperm_unlink: الحذف', concept: 'CRUD permissions' },
        { front: 'ما الفرق بين Access Rights و Record Rules؟', back: 'Access Rights: هل يمكنك الوصول للنموذج؟ (مستوى النموذج)\nRecord Rules: أي سجلات يمكنك رؤيتها؟ (مستوى السجل)', concept: 'Access vs Rules' },
        { front: 'كيف تُنشئ مجموعة مستخدمين جديدة؟', back: '<record id="group_librarian" model="res.groups">\n  <field name="name">أمين المكتبة</field>\n</record>', concept: 'إنشاء Group' },
        { front: 'ما معنى global=True في Record Rule؟', back: 'القاعدة تُطبّق على جميع المستخدمين بدون استثناء\nبدونها تُطبّق فقط على المجموعة المحددة', concept: 'global Rule' },
        { front: 'ماذا يحدث إذا نسيت ملف ir.model.access.csv؟', back: 'المستخدمون (غير admin) لن يتمكنوا من الوصول للنموذج\nسيظهر خطأ: Access Denied', concept: 'نسيان ملف الصلاحيات' }
    ],

    scenario: [
        {
            title: 'نظام صلاحيات لإدارة المكتبة',
            description: 'لديك موديول مكتبة مع نموذج library.book. تريد: مجموعة "قارئ" (قراءة فقط) ومجموعة "أمين مكتبة" (كل الصلاحيات)',
            tasks: [
                {
                    label: 'اكتب سطر CSV لمجموعة القارئ (قراءة فقط)',
                    placeholder: 'access_book_reader,...',
                    keywords: ['access', 'model_library_book', '1,0,0,0', 'reader'],
                    minKeywords: 2,
                    sampleAnswer: 'access_book_reader,library.book.reader,model_library_book,library.group_reader,1,0,0,0'
                },
                {
                    label: 'اكتب سطر CSV لمجموعة أمين المكتبة (كل الصلاحيات)',
                    placeholder: 'access_book_librarian,...',
                    keywords: ['access', 'model_library_book', '1,1,1,1', 'librarian'],
                    minKeywords: 2,
                    sampleAnswer: 'access_book_librarian,library.book.librarian,model_library_book,library.group_librarian,1,1,1,1'
                }
            ],
            explanation: 'كل مجموعة تحتاج سطراً في CSV يُحدد صلاحياتها الأربع',
            concept: 'تطبيق صلاحيات مخصصة'
        }
    ],

    finalBoss: [
        {
            type: 'quiz',
            text: '👾 إذا كان لمستخدم صلاحية قراءة من مجموعتين مختلفتين، ماذا يحدث؟',
            options: [
                'تتعارض الصلاحيات ويُمنع الوصول',
                'تتراكم الصلاحيات والأعلى تفوز (OR)',
                'تُطبّق صلاحيات آخر مجموعة فقط',
                'يظهر خطأ'
            ],
            correct: 1,
            explanation: 'الصلاحيات تتراكم بمنطق OR - إذا سمحت أي مجموعة بالقراءة، يُسمح بها',
            concept: 'تراكم الصلاحيات'
        },
        {
            type: 'true-false',
            text: '👾 Record Rules تعمل بمنطق AND بين المجموعات المختلفة',
            correct: false,
            explanation: 'Record Rules تعمل بمنطق OR بين المجموعات وAND مع Global Rules',
            correctAnswer: 'خطأ - OR بين المجموعات، AND مع Global Rules',
            concept: 'منطق Record Rules'
        },
        {
            type: 'code',
            text: '👾 أكمل صلاحيات كاملة:',
            codeLines: [
                { text: 'id,name,model_id:id,group_id:id,perm_read,perm_write,perm_create,perm_unlink' },
                { blank: true, before: 'access_todo,todo.access,model_todo_task,base.group_user,', placeholder: 'الصلاحيات', answer: ['1,1,1,0', '1, 1, 1, 0'] },
            ],
            explanation: 'قراءة + كتابة + إنشاء بدون حذف = 1,1,1,0',
            concept: 'كتابة صلاحيات'
        }
    ]
};
