// Home page copy for the application cards rail.
// Application names, icons, plans, colours and statuses come from src/content/apps and
// src/lib/app-color.ts; this file only holds the category definitions, display order,
// target persona label, verified concise description and screenshot alt text.

export type Category = 'all' | 'sales' | 'business' | 'team' | 'ai';

export interface HomeApp {
	persona: string;
	desc: string;
	cats: Category[];
	screenAlt: string;
}

export const CATEGORIES: { key: Category; label: string; tone: string }[] = [
	{ key: 'all', label: 'الكل', tone: 'var(--accent)' },
	{ key: 'sales', label: 'المبيعات والعملاء', tone: 'var(--app-crm)' },
	{ key: 'business', label: 'إدارة الشركة', tone: 'var(--app-finance)' },
	{ key: 'team', label: 'تطبيقات الفريق', tone: 'var(--app-inbox-action)' },
	{ key: 'ai', label: 'ليوان AI', tone: 'var(--info)' },
];

// Display order showcases the specialized apps, then Liwan AI, then the daily team apps.
export const HOME_ORDER = [
	'crm',
	'inbox',
	'projects',
	'hr',
	'finance',
	'sales',
	'appointments',
	'helpdesk',
	'telephony',
	'ai',
	'tasks',
	'meetings',
	'documents',
	'chat',
	'operations',
];

export const HOME_APPS: Record<string, HomeApp> = {
	crm: {
		persona: 'لفريق المبيعات',
		desc: 'فرص البيع بمراحلها وسجل المكالمات وضوابط الخصم.',
		cats: ['all', 'sales'],
		screenAlt: 'لوحة الفرص والمراحل في تطبيق إدارة العملاء ضمن منصة ليوان',
	},
	inbox: {
		persona: 'لخدمة العملاء والمبيعات',
		desc: 'صندوق مشترك لواتساب وتيك توك بربط رسمي معتمد.',
		cats: ['all', 'sales'],
		screenAlt: 'صندوق رسائل العملاء المشترك في منصة ليوان يعرض محادثة واتساب وملاحظة داخلية للفريق',
	},
	projects: {
		persona: 'لإدارة المشاريع وPMO',
		desc: 'مشاريعك ومهامها والمخاطر وطلبات التغيير وخطوط الأساس.',
		cats: ['all', 'business'],
		screenAlt: 'لوحة المشاريع والمهام والمخاطر وطلبات التغيير في تطبيق المشاريع ضمن منصة ليوان',
	},
	hr: {
		persona: 'للموارد البشرية والموظفين',
		desc: 'التوظيف، الورديات، الإجازات، العهد، التأمين ومسيّرات الرواتب.',
		cats: ['all', 'business'],
		screenAlt: 'لوحة شؤون الموظفين والإجازات ومسيّرات الرواتب في تطبيق الموارد البشرية ضمن منصة ليوان',
	},
	finance: {
		persona: 'للمالية والمحاسبة',
		desc: 'الفواتير والمشتريات والبنوك والشيكات والميزانيات والتقارير المالية.',
		cats: ['all', 'business'],
		screenAlt: 'فواتير المبيعات وحالات الدفع والترحيل في تطبيق المالية ضمن منصة ليوان',
	},
	sales: {
		persona: 'لفريق المبيعات',
		desc: 'عروض أسعار بروابط دفع وأوامر بيع وتقارير مندوبين.',
		cats: ['all', 'sales'],
		screenAlt: 'شاشة عروض الأسعار وأوامر البيع في تطبيق المبيعات ضمن منصة ليوان',
	},
	appointments: {
		persona: 'للحجوزات والمواعيد',
		desc: 'صفحة حجز للعملاء وتقويم الموارد ومتابعة الحضور.',
		cats: ['all', 'sales'],
		screenAlt: 'تقويم الحجوزات والموارد وصفحة حجز العملاء في تطبيق المواعيد ضمن منصة ليوان',
	},
	helpdesk: {
		persona: 'للدعم الفني وخدمة العملاء',
		desc: 'تذاكر الدعم وبوابة العميل ومواعيد الاستجابة وتقارير الفريق.',
		cats: ['all', 'sales'],
		screenAlt: 'قائمة التذاكر المفتوحة مع المرحلة والأولوية والمسند إليه في تطبيق الدعم الفني ضمن منصة ليوان',
	},
	telephony: {
		persona: 'لمراكز الاتصال والمبيعات',
		desc: 'الخطوط والتحويلات والرد الآلي IVR وطوابير الانتظار والتسجيل.',
		cats: ['all', 'sales'],
		screenAlt: 'سجل المكالمات الواردة والصادرة مع الموظف ومدة الانتظار في تطبيق الاتصالات ضمن منصة ليوان',
	},
	ai: {
		persona: 'لكل موظف بصلاحياته',
		desc: 'يجيب من تطبيقاتك بالعربية ويضبط إعداداتك بموافقتك.',
		cats: ['all', 'ai'],
		screenAlt: 'واجهة محادثة ليوان AI داخل منصة ليوان تعرض إجابة عن المهام القريبة مع مصادرها من تطبيقات المنصة',
	},
	tasks: {
		persona: 'لكل موظف وفريق',
		desc: 'وزّع المهام بمسؤول وموعد وتابع يومك من «أعمالي».',
		cats: ['all', 'team'],
		screenAlt: 'شاشة المهام في منصة ليوان تعرض قائمة المهام ومواعيدها وحالاتها والمسؤولين عنها',
	},
	meetings: {
		persona: 'للفرق والإدارات',
		desc: 'جدولة بلا تعارض ومحاضر PDF وتوصيات بمسؤول وموعد.',
		cats: ['all', 'team'],
		screenAlt: 'قائمة الاجتماعات القادمة والمنتهية وحالاتها في تطبيق الاجتماعات ضمن منصة ليوان',
	},
	documents: {
		persona: 'لحفظ ملفات الشركة',
		desc: 'عقود ورخص بإصدارات متعاقبة وصلاحيات وتواريخ انتهاء.',
		cats: ['all', 'team'],
		screenAlt: 'واجهة تطبيق المستندات في منصة ليوان تعرض مكتبة مستندات الشركة ونطاق الوصول وتواريخ الانتهاء',
	},
	chat: {
		persona: 'لتواصل الفريق الداخلي',
		desc: 'محادثات وقنوات ومرفقات فريقك داخل النظام نفسه.',
		cats: ['all', 'team'],
		screenAlt: 'واجهة تطبيق المحادثات في منصة ليوان تعرض قائمة المحادثات والقنوات ومحادثة مجموعة مشروع',
	},
	operations: {
		persona: 'للطلبات والموافقات',
		desc: 'مسارات اعتماد حتى 20 مرحلة بسجل تدقيق كامل.',
		cats: ['all', 'team'],
		screenAlt: 'شاشة طلب في تطبيق العمليات داخل منصة ليوان تعرض تفاصيل الطلب ومراحل الموافقة وسجل الطلب',
	},
};

// Compatibility exports using strictly product tokens from src/styles/tokens.css (zero hardcoded hexes).
export const HOME_TINT: Record<string, string> = {
	crm: 'var(--app-crm)',
	inbox: 'var(--app-inbox)',
	projects: 'var(--app-projects)',
	hr: 'var(--app-hr)',
	finance: 'var(--app-finance)',
	sales: 'var(--app-sales)',
	appointments: 'var(--app-appointments)',
	helpdesk: 'var(--app-helpdesk)',
	telephony: 'var(--app-telephony)',
	tasks: 'var(--ink)',
	meetings: 'var(--ink)',
	documents: 'var(--ink)',
	chat: 'var(--ink)',
	operations: 'var(--ink)',
	ai: 'var(--info)',
};

export const HOME_AI_END = 'var(--app-crm)';
