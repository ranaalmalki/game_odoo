/* ========================================
   Content: Views & XML
   ======================================== */

const viewsXmlContent = {
    id: 'views-xml',
    title: 'الواجهات و XML',
    icon: '🖼️',
    description: 'تعريف واجهات المستخدم في Odoo باستخدام XML',

    quiz: [
        {
            text: 'ما هي أنواع الواجهات (Views) الأساسية في Odoo؟',
            options: [
                'Table, Card, Grid',
                'Tree, Form, Search, Kanban',
                'List, Detail, Filter',
                'Index, Show, Edit'
            ],
            correct: 1,
            explanation: 'Odoo يوفر عدة أنواع: Tree (قائمة)، Form (نموذج)، Search (بحث)، Kanban (بطاقات)، وغيرها',
            concept: 'أنواع الواجهات'
        },
        {
            text: 'ما هو العنصر الجذري (Root Element) لتعريف واجهة في Odoo؟',
            options: ['<view>', '<odoo>', '<record>', '<template>'],
            correct: 1,
            explanation: '<odoo> هو العنصر الجذري لملفات XML في Odoo',
            concept: 'عنصر odoo الجذري'
        },
        {
            text: 'ما هو model الـ record المستخدم لتعريف واجهة؟',
            options: ['ir.ui.view', 'ir.actions.view', 'base.view', 'res.view'],
            correct: 0,
            explanation: 'ir.ui.view هو النموذج الذي يُخزّن جميع تعريفات الواجهات',
            concept: 'ir.ui.view'
        },
        {
            text: 'ما هو الـ Action الذي يربط الواجهة بالقائمة (Menu)؟',
            options: ['ir.actions.client', 'ir.actions.act_window', 'ir.actions.server', 'ir.actions.report'],
            correct: 1,
            explanation: 'act_window يفتح نافذة تعرض واجهة أو أكثر للنموذج المحدد',
            concept: 'act_window'
        },
        {
            text: 'كيف تُضيف حقلاً في واجهة Form؟',
            options: [
                '<input name="field_name"/>',
                '<field name="field_name"/>',
                '<column name="field_name"/>',
                '<data name="field_name"/>'
            ],
            correct: 1,
            explanation: '<field name="..."/> هو العنصر الأساسي لعرض حقول النموذج في الواجهة',
            concept: 'عنصر field'
        },
        {
            text: 'ما هو عنصر <group> في واجهة Form؟',
            options: [
                'يُنشئ مجموعة من الأزرار',
                'يُنشئ تجميعة بصرية للحقول (عمود أو عمودين)',
                'يُنشئ مجموعة مستخدمين',
                'يُنشئ مجموعة بيانات'
            ],
            correct: 1,
            explanation: '<group> ينظم الحقول في أعمدة ويضيف عناوين (labels) تلقائياً',
            concept: 'عنصر group'
        },
        {
            text: 'كيف تُنشئ علامة تبويب (Tab) في واجهة Form؟',
            options: [
                '<tabs><tab>...</tab></tabs>',
                '<notebook><page>...</page></notebook>',
                '<tabset><tab>...</tab></tabset>',
                '<panel><section>...</section></panel>'
            ],
            correct: 1,
            explanation: '<notebook> يُنشئ مجموعة تبويبات و<page> لكل تبويب',
            concept: 'notebook و page'
        }
    ],

    trueFalse: [
        {
            text: 'كل نموذج يحتاج تعريف واجهة يدوياً وإلا لن يظهر',
            correct: false,
            correction: 'Odoo يُنشئ واجهات تلقائية (Auto-generated views) إذا لم تُعرّف واجهة مخصصة',
            concept: 'واجهات تلقائية'
        },
        {
            text: 'يمكن تعريف عدة واجهات لنفس النموذج',
            correct: true,
            explanation: 'يمكن وجود أكثر من Form View أو Tree View لنفس النموذج مع أولويات مختلفة',
            concept: 'تعدد الواجهات'
        },
        {
            text: 'عنصر <tree> يُستخدم لعرض البيانات في شكل قائمة (جدول)',
            correct: true,
            explanation: 'Tree View يعرض السجلات كصفوف في جدول مع أعمدة للحقول',
            concept: 'Tree View'
        },
        {
            text: 'attrs في عنصر field يُستخدم فقط للتنسيق البصري',
            correct: false,
            correction: 'attrs يتحكم في السلوك الديناميكي: الإخفاء، الإلزامية، القراءة فقط، بناءً على شروط',
            concept: 'attrs ديناميكي'
        },
        {
            text: 'menuitem يمكن أن يكون بدون parent ليظهر في القائمة الرئيسية',
            correct: true,
            explanation: 'menuitem بدون parent يظهر في شريط القوائم العلوي',
            concept: 'menuitem بدون parent'
        },
        {
            text: 'Search View يُعرّف الحقول المتاحة للبحث والتصفية',
            correct: true,
            explanation: 'يحدد حقول البحث، الفلاتر المسبقة، والتجميع (Group By)',
            concept: 'Search View'
        }
    ],

    codeCompletion: [
        {
            text: 'أكمل تعريف Tree View:',
            codeLines: [
                { text: '<odoo>' },
                { blank: true, before: '    <record id="book_tree" model="', placeholder: '...', answer: ['ir.ui.view', 'ir.ui.view"'], after: '">' },
                { text: '        <field name="name">Book Tree</field>' },
                { text: '        <field name="model">library.book</field>' },
                { text: '        <field name="arch" type="xml">' },
                { blank: true, before: '            <', placeholder: '...', answer: ['tree', 'tree>'], after: '>' },
                { text: '                <field name="name"/>' },
                { text: '                <field name="author_id"/>' },
                { text: '            </tree>' },
                { text: '        </field>' },
                { text: '    </record>' },
                { text: '</odoo>' }
            ],
            explanation: 'كل واجهة تُعرّف كـ record في ir.ui.view مع تحديد model والعمارة (arch)',
            concept: 'تعريف Tree View'
        },
        {
            text: 'أكمل تعريف Action و Menu:',
            codeLines: [
                { text: '<odoo>' },
                { blank: true, before: '    <record id="book_action" model="ir.actions.', placeholder: '...', answer: ['act_window', 'act_window"'], after: '">' },
                { text: '        <field name="name">الكتب</field>' },
                { text: '        <field name="res_model">library.book</field>' },
                { text: '        <field name="view_mode">tree,form</field>' },
                { text: '    </record>' },
                { text: '' },
                { blank: true, before: '    <menuitem id="book_menu" action="', placeholder: '...', answer: ['book_action', 'book_action"'], after: '" name="الكتب"/>' },
                { text: '</odoo>' }
            ],
            explanation: 'Action يحدد النموذج والواجهات، Menu يربط Action بالقائمة',
            concept: 'Action و Menu'
        }
    ],

    debugChallenge: [
        {
            text: 'اكتشف الخطأ في تعريف الواجهة:',
            codeLines: [
                '<odoo>',
                '    <record id="book_form" model="ir.ui.view">',
                '        <field name="name">Book Form</field>',
                '        <field name="model">library.book</field>',
                '        <field name="arch" type="xml">',
                '            <form>',
                '                <field name"title"/>',
                '            </form>',
                '        </field>',
                '    </record>',
                '</odoo>'
            ],
            errorLines: [6],
            needsCorrection: true,
            correctCode: ['<field name="title"/>', 'name="title"'],
            explanation: 'ينقص علامة = بعد name. الصحيح: name="title"',
            concept: 'أخطاء XML شائعة'
        },
        {
            text: 'اكتشف الخطأ في view_mode:',
            codeLines: [
                '<record id="book_action" model="ir.actions.act_window">',
                '    <field name="name">Books</field>',
                '    <field name="res_model">library.book</field>',
                '    <field name="view_mode">tree, form</field>',
                '</record>'
            ],
            errorLines: [3],
            needsCorrection: true,
            correctCode: ['tree,form', '<field name="view_mode">tree,form</field>'],
            explanation: 'view_mode لا يقبل مسافات بين الأنواع. الصحيح: "tree,form" بدون مسافة',
            concept: 'view_mode بدون مسافات'
        }
    ],

    conceptMatching: [
        {
            text: 'اربط كل نوع واجهة بوظيفتها:',
            pairs: [
                { term: 'Tree View', definition: 'عرض السجلات كجدول (قائمة)' },
                { term: 'Form View', definition: 'عرض وتحرير سجل واحد' },
                { term: 'Search View', definition: 'تحديد حقول البحث والفلاتر' },
                { term: 'Kanban View', definition: 'عرض السجلات كبطاقات' },
                { term: 'Calendar View', definition: 'عرض السجلات في تقويم' }
            ],
            concept: 'أنواع الواجهات'
        }
    ],

    flashcards: [
        { front: 'ما هو عنصر <group> في Form View؟', back: 'ينظم الحقول في أعمدة\nيضيف labels تلقائياً\nيمكن تداخله لعمل أعمدة متعددة', concept: 'group' },
        { front: 'كيف تُخفي حقلاً بناءً على شرط؟', back: 'باستخدام attrs:\ninvisible="state == \'draft\'"', concept: 'attrs invisible' },
        { front: 'ما الفرق بين tree و form في view_mode؟', back: 'tree: واجهة القائمة (عدة سجلات)\nform: واجهة النموذج (سجل واحد)', concept: 'tree vs form' },
        { front: 'ما هو ir.actions.act_window؟', back: 'الإجراء الذي يفتح نافذة تعرض واجهة\nيحدد: النموذج، أنواع الواجهات، الفلاتر', concept: 'act_window' },
        { front: 'كيف تُنشئ تبويبات في Form View؟', back: '<notebook>\n  <page string="تبويب 1">...</page>\n  <page string="تبويب 2">...</page>\n</notebook>', concept: 'notebook/page' },
        { front: 'ما هو widget في field؟', back: 'يغير طريقة عرض الحقل\nمثال: widget="image" لعرض صورة\nwidget="many2many_tags" لعرض وسوم', concept: 'widget' }
    ],

    scenario: [
        {
            title: 'إنشاء واجهة قائمة ونموذج للكتب',
            description: 'لديك نموذج library.book يحتوي على: name, author_id, pages, published_date. أنشئ الواجهات اللازمة.',
            tasks: [
                {
                    label: 'اكتب Tree View يعرض الاسم والمؤلف وعدد الصفحات',
                    placeholder: '<tree>...',
                    keywords: ['<tree', 'field', 'name', 'author_id', 'pages'],
                    minKeywords: 3,
                    sampleAnswer: '<tree>\n  <field name="name"/>\n  <field name="author_id"/>\n  <field name="pages"/>\n</tree>'
                },
                {
                    label: 'اكتب Action لعرض الكتب',
                    placeholder: '<record id="..." ...',
                    keywords: ['act_window', 'library.book', 'tree,form', 'res_model'],
                    minKeywords: 2,
                    sampleAnswer: '<record id="book_action" model="ir.actions.act_window">\n  <field name="res_model">library.book</field>\n  <field name="view_mode">tree,form</field>\n</record>'
                }
            ],
            explanation: 'كل نموذج يحتاج Tree View للقائمة، Form View للتفاصيل، و Action لربطها بالقائمة',
            concept: 'إنشاء واجهات كاملة'
        }
    ],

    finalBoss: [
        {
            type: 'quiz',
            text: '👾 ما الفرق بين <group> و <notebook> في Form View؟',
            options: [
                'لا يوجد فرق',
                'group ينظم الحقول في أعمدة، notebook يُنشئ تبويبات',
                'group للأزرار، notebook للحقول',
                'group للبحث، notebook للعرض'
            ],
            correct: 1,
            explanation: '<group> يجمع الحقول في تخطيط أعمدة، <notebook> يُنشئ تبويبات مع <page>',
            concept: 'group vs notebook'
        },
        {
            type: 'code',
            text: '👾 أكمل Search View:',
            codeLines: [
                { text: '<search>' },
                { blank: true, before: '    <field name="', placeholder: '...', answer: ['name', 'name"', 'name"/>'], after: '"/>' },
                { text: '    <filter name="published" string="منشور"' },
                { blank: true, before: '            domain="[(\'state\', \'=\', \'', placeholder: '...', answer: ['published', "published')]\""], after: "')]\"" },
                { text: '    />' },
                { text: '</search>' },
            ],
            explanation: 'Search View يحتوي على <field> للبحث و <filter> للفلاتر المسبقة',
            concept: 'Search View'
        },
        {
            type: 'true-false',
            text: '👾 يمكن استخدام domain في Action لتصفية السجلات المعروضة',
            correct: true,
            explanation: 'domain في act_window يُحدد شرط تصفية دائم، مثل: domain="[(\'active\', \'=\', True)]"',
            concept: 'domain في Action'
        }
    ]
};
