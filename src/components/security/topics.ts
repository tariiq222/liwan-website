// Security page content. Every item is published only when its claim is available: hosting and
// channels are gated by src/config/claims.ts; application names come dynamically from
// src/content/apps. Hidden claims (backupsRiyadh, twoStepSignIn, privacyTools) appear nowhere here.
import { getCollection } from 'astro:content';
import { claim } from '../../config/claims';
import type { IconName } from '../../brand/icons';

export interface Pillar {
	icon: IconName;
	tag: string;
	title: string;
	line: string;
	show: boolean;
}

export interface SummaryRow {
	icon: IconName;
	domain: string;
	status: string;
	tone: 'active' | 'consent';
	mechanism: string;
	show: boolean;
}

export interface Topic {
	icon: IconName;
	tag: string;
	title: string;
	line: string;
	points: string[];
	show: boolean;
}

export interface LegalDoc {
	icon: IconName;
	route: string;
	key: 'page.privacy' | 'page.dpa' | 'page.terms' | 'page.refund';
	summary: string;
}

export interface FaqItem {
	q: string;
	a: string;
}

export const pillars: Pillar[] = [
	{
		icon: 'map-pin',
		tag: 'استضافة البيانات',
		title: 'استضافة داخل السعودية',
		line: 'تُستضاف قواعد البيانات والملفات داخل المملكة.',
		show: claim('saudiHosting') === 'available',
	},
	{
		icon: 'database',
		tag: 'عزل البيانات',
		title: 'قاعدة بيانات مستقلة لكل شركة',
		line: 'تتشارك تطبيقات المنشأة سجلاتها وفق صلاحيات المستخدمين.',
		show: true,
	},
	{
		icon: 'shield-check',
		tag: 'حوكمة ليوان AI',
		title: 'التفعيل بموافقة المنشأة',
		line: 'يتطلب التفعيل إقرارًا من ممثل مخوّل.',
		show: true,
	},
].filter((p) => p.show);

async function getAppNames() {
	const entries = await getCollection('apps');
	const bySlug = new Map(entries.map((entry) => [entry.data.slug, entry.data.name.ar]));
	return {
		operations: bySlug.get('operations'),
		documents: bySlug.get('documents'),
		inbox: bySlug.get('inbox'),
	};
}

// Executive IT Security Summary Matrix — strictly gated by claims.ts and dynamic app names.
export async function getSummaryMatrix(): Promise<SummaryRow[]> {
	const { operations, documents, inbox } = await getAppNames();
	const hasWhatsapp = claim('whatsapp') === 'available';
	const hasTiktok = claim('tiktok') === 'available';
	const officialApis = [hasWhatsapp ? 'Meta Cloud API' : '', hasTiktok ? 'TikTok Business API' : '']
		.filter(Boolean)
		.join(' و');

	return [
		{
			icon: 'map-pin',
			domain: 'الاستضافة',
			status: 'متاح',
			tone: 'active',
			mechanism: 'خوادم داخل السعودية لبياناتك وملفاتك.',
			show: claim('saudiHosting') === 'available',
		},
		{
			icon: 'database',
			domain: 'عزل البيانات',
			status: 'متاح',
			tone: 'active',
			mechanism: 'فصل سجلات كل منشأة عن سجلات غيرها.',
			show: true,
		},
		{
			icon: 'lock',
			domain: 'الصلاحيات',
			status: 'متاح',
			tone: 'active',
			mechanism: documents
				? `صلاحيات لكل تطبيق ولكل مستند في ${documents} مع حفظ الإصدارات.`
				: 'صلاحيات دقيقة لكل موظف على مستوى كل تطبيق.',
			show: true,
		},
		{
			icon: 'sparkles',
			domain: 'حوكمة ليوان AI',
			status: 'بإقرار رسمي',
			tone: 'consent',
			mechanism: 'مُعطّل افتراضيًا، ويحجب الهويات والرواتب قبل الإرسال.',
			show: true,
		},
		{
			icon: 'clipboard-check',
			domain: 'سجل التدقيق',
			status: 'متاح',
			tone: 'active',
			mechanism: `منع الاعتماد الذاتي وتوثيق كل موافقة داخل ${operations}.`,
			show: Boolean(operations),
		},
		{
			icon: 'shield',
			domain: 'القنوات الرسمية',
			status: 'متاح',
			tone: 'active',
			mechanism: `ربط مباشر عبر ${officialApis} داخل ${inbox}.`,
			show: Boolean(inbox) && (hasWhatsapp || hasTiktok),
		},
	].filter((row) => row.show);
}

// Every application name is read from src/content/apps instead of being retyped.
export async function getSections(): Promise<Topic[]> {
	const { operations, documents, inbox } = await getAppNames();
	const hasWhatsapp = claim('whatsapp') === 'available';
	const hasTiktok = claim('tiktok') === 'available';
	const channelDirectLine = [
		hasWhatsapp ? 'Meta Cloud API لواتساب للأعمال' : '',
		hasTiktok ? 'TikTok Business API بمصادقة OAuth' : '',
	]
		.filter(Boolean)
		.join(' و');

	return [
		{
			icon: 'map-pin',
			tag: 'الاستضافة والبيانات',
			title: 'نطاق الاستضافة والشفافية',
			line: 'خوادم داخل المملكة مع شفافية حول أي ربط خارجي.',
			points: [
				'قواعد بياناتك وملفاتك مستضافة داخل المملكة العربية السعودية.',
				'تخضع معالجة البيانات لدى المزودين الخارجيين لضوابط النقل والإفصاح.',
			],
			show: claim('saudiHosting') === 'available',
		},
		{
			icon: 'database',
			tag: 'العزل المعماري',
			title: 'عزل كامل بين الشركات',
			line: 'فصل تام على مستوى قاعدة البيانات لكل شركة.',
			points: [
				'تعمل جميع تطبيقاتك على قاعدة بيانات شركتك المعزولة نفسها.',
				'بياناتك ملك لشركتك وحدها؛ لا نبيعها ولا نستخدمها للإعلان.',
			],
			show: true,
		},
		{
			icon: 'lock',
			tag: 'الصلاحيات والوصول',
			title: 'صلاحيات التطبيقات والمستندات',
			line: 'كل موظف يرى ما يتطلبه دوره الوظيفي فقط.',
			points: [
				'صلاحيات مستقلة لكل موظف على مستوى كل تطبيق.',
				...(documents
					? [`في ${documents}: تحكم بالقراءة أو التحرير مع حفظ الإصدارات وقفل التعديل.`]
					: []),
			],
			show: true,
		},
		{
			icon: 'sparkles',
			tag: 'حوكمة الذكاء الاصطناعي',
			title: 'ضوابط ليوان AI',
			line: 'سيطرة تقنية وإدارية كاملة قبل التفعيل وأثناء التشغيل.',
			points: [
				'يحجب الهويات والحسابات البنكية والرواتب قبل الإرسال، ولا يعدّل إلا بموافقتك.',
				'سجل تدقيق كامل، ومفاتيح لكل أداة، وخيار ربط مفتاح مزودك الخاص.',
			],
			show: true,
		},
		{
			icon: 'clipboard-check',
			tag: 'التدقيق والمساءلة',
			title: 'موافقات وسجل تدقيق موثّق',
			line: `مساءلة كاملة لكل قرار داخل ${operations}.`,
			points: [
				'منع الاعتماد الذاتي: لا يعتمد أي موظف أو مسؤول طلبه بنفسه.',
				'توثيق كل اعتماد أو رفض أو إعادة مع المراجعين والتعليقات والمرفقات.',
			],
			show: Boolean(operations),
		},
		{
			icon: 'shield',
			tag: 'القنوات الرسمية',
			title: 'واجهات ربط معتمدة',
			line: `ربط القنوات عبر ${inbox} وفق شروط مزوّديها.`,
			points: [
				...(channelDirectLine ? [`ربط مباشر عبر ${channelDirectLine}.`] : []),
				'حسابات القنوات وبوابات الدفع باسم شركتك، ومحادثاتك محفوظة في قاعدتك المعزولة.',
			],
			show: Boolean(inbox) && (hasWhatsapp || hasTiktok),
		},
	].filter((s) => s.show);
}

export const legalDocs: LegalDoc[] = [
	{
		icon: 'eye',
		route: '/privacy/',
		key: 'page.privacy',
		summary: 'معالجة بيانات الحساب والمنصة وحقوقك.',
	},
	{
		icon: 'file-text',
		route: '/dpa/',
		key: 'page.dpa',
		summary: 'كيف نعالج بيانات عملائك نيابة عنك، والتزامات السرية والأمن.',
	},
	{
		icon: 'book-marked',
		route: '/terms/',
		key: 'page.terms',
		summary: 'قواعد الاستخدام والتعاقد ومسؤوليات الطرفين.',
	},
	{
		icon: 'receipt',
		route: '/refund/',
		key: 'page.refund',
		summary: 'حالات الاسترداد وتقديم الطلب ومتابعته.',
	},
];

export async function getFaq(): Promise<FaqItem[]> {
	const hasSaudiHosting = claim('saudiHosting') === 'available';

	return [
		hasSaudiHosting
			? {
					q: 'هل تغادر بياناتنا المملكة العربية السعودية؟',
					a: 'نستضيف قواعد البيانات في السعودية. وقد تتطلب بعض الخدمات الخارجية معالجة بيانات خارج المملكة وفق الضوابط النظامية.',
				}
			: {
					q: 'هل تتشارك الشركات قاعدة بيانات واحدة؟',
					a: 'لا؛ لكل شركة قاعدة بيانات مستقلة تعمل عليها جميع تطبيقاتها دون مشاركة مع أي شركة أخرى.',
				},
		{
			q: 'هل ليوان AI مفعّل افتراضيًا عند فتح الحساب؟',
			a: 'لا. يتطلب التفعيل توقيع ممثل مخوّل، ويمكن للإدارة إيقافه.',
		},
		{
			q: 'هل يطّلع ليوان AI على بيانات حساسة أو يعدّل السجلات؟',
			a: 'يلتزم بصلاحيات السائل فقط، ويحجب الهويات والرواتب والحسابات البنكية قبل الإرسال، ولا يعدّل دون موافقة صريحة.',
		},
		{
			q: 'هل يمكننا ربط مفتاح مزود الذكاء الاصطناعي الخاص بنا؟',
			a: 'نعم، يمكن ربط مفتاح المنشأة من لوحة الحوكمة.',
		},
	];
}
