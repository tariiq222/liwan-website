// Concise, verified, outcome-driven English content for all 15 LiwanOS applications.
// Every capability, persona, cross-app integration, and AI governance detail mirrors the
// verified Arabic pages and respects src/config/claims.ts strictly.
// Strictly obeys claim states.
import type { IconName } from '../brand/icons';
import { claim, type ClaimName } from '../config/claims';

export interface EnValuePillar {
	icon: IconName;
	title: string;
	impact: string;
	detail: string;
}

export interface EnCapability {
	icon: IconName;
	title: string;
	points: string[];
}

export interface EnIntegration {
	to: string;
	role: string;
	benefit: string;
	claim?: ClaimName;
}

export interface EnSoonItem {
	claim: ClaimName;
	title: string;
	line: string;
}

export interface EnFaq {
	q: string;
	a: string;
}

export interface EnAppPageData {
	slug: string;
	personaBadge: string;
	roles: string[];
	seoDescription: string;
	subline: string;
	highlights: string[];
	screenLabel: string;
	screenAlt: string;
	detailScreenLabel: string;
	detailScreenAlt: string;
	pains: { title: string; lead: string; rows: { before: string; after: string }[] };
	valueTitle: string;
	valueLead: string;
	valuePillars: EnValuePillar[];
	capabilitiesTitle: string;
	capabilitiesLead: string;
	capabilities: EnCapability[];
	integrationsLead: string;
	integrations: EnIntegration[];
	soon?: EnSoonItem[];
	faqs: EnFaq[];
	closingTitle: string;
	closingLine: string;
}

const hostingPhrase = claim('saudiHosting') === 'available' ? ' hosted in Saudi Arabia' : '';

const APPS_EN: EnAppPageData[] = [
	{
		slug: 'crm',
		personaBadge: 'For sales teams & managers',
		roles: ['Sales Director', 'Account Executives', 'Business Owner'],
		seoDescription:
			'LiwanOS CRM: manage opportunities, custom stages, call logs, round-robin lead routing, discount limits, and live team dashboards in one isolated workspace.',
		subline:
			'Keep every deal, stage, call attempt, rep assignment, and discount rule inside one company-owned pipeline.',
		highlights: [
			'Custom sales stages, lead sources, and loss reasons tailored to your process',
			'Automated round-robin lead assignment with granular visibility per rep',
			'Call-attempt policies, follow-up tracking, and automatic lead recycling',
			'Daily focus dashboard for reps and live pipeline visibility for managers',
		],
		screenLabel: 'Opportunities & Pipeline Board',
		screenAlt: 'LiwanOS CRM opportunities board and pipeline stages',
		detailScreenLabel: 'Follow-up Dashboard & Lead Sources',
		detailScreenAlt: 'LiwanOS CRM dashboard showing calls due, team figures, and conversion by source',
		pains: {
			title: 'Before CRM, and with it',
			lead: 'From sales that depend on individual memory to a pipeline the company measures every day.',
			rows: [
				{
					before: 'Opportunities scattered across Excel and reps\' phones, lost when someone leaves.',
					after: 'One central record of every customer and opportunity, in your company\'s own database.',
				},
				{
					before: 'Follow-ups lost, with no view of call attempts or their results.',
					after: 'A call-attempt policy with set intervals, call logging and lead recycling.',
				},
				{
					before: 'No view of deal volume or each rep\'s load until month end.',
					after: 'A live dashboard for the sales manager showing closing, performance and bottlenecks at once.',
				},
			],
		},
		valueTitle: 'Turn individual effort into a repeatable sales engine',
		valueLead: 'Protect your customer relationships, enforce follow-up discipline, and safeguard margins.',
		valuePillars: [
			{
				icon: 'database',
				title: 'Company-owned customer data',
				impact: 'Zero data loss on turnover',
				detail: 'Every lead, note, and call log lives in your company database instead of personal spreadsheets or phones.',
			},
			{
				icon: 'target',
				title: 'Disciplined follow-up cadence',
				impact: 'No deal slips through',
				detail: 'Set structured call-attempt policies with timed intervals, manager escalations, and automatic lead recycling.',
			},
			{
				icon: 'shield-check',
				title: 'Controlled pricing & discounts',
				impact: 'Protected profit margins',
				detail: 'Define product packages, approved discount ceilings, and clear rules for selling above or below list price.',
			},
			{
				icon: 'trending-up',
				title: 'Live management visibility',
				impact: 'Real-time forecast clarity',
				detail: 'Give each rep an organized daily queue while managers see pipeline velocity, rep load, and loss reasons instantly.',
			},
		],
		capabilitiesTitle: 'Built for high-velocity sales teams',
		capabilitiesLead: 'Everything required from lead capture to closed-won handoff.',
		capabilities: [
			{
				icon: 'layers',
				title: 'Flexible pipeline & custom stages',
				points: [
					'Configure custom deal stages, probabilities, lead sources, and structured loss reasons.',
					'Switch seamlessly between Kanban board and filterable list views by stage, owner, or priority.',
				],
			},
			{
				icon: 'phone',
				title: 'Structured call tracking & follow-ups',
				points: [
					'Log every call attempt and outcome directly on the opportunity timeline.',
					'Trigger reminders, manager escalations, or automatic lead recycling when follow-ups stall.',
				],
			},
			{
				icon: 'users',
				title: 'Fair routing & role-based visibility',
				points: [
					'Distribute incoming leads automatically by round-robin rules across your sales team.',
					'Control whether each rep sees only assigned opportunities, team deals, or the full pipeline.',
				],
			},
			{
				icon: 'bar-chart-3',
				title: 'Dual dashboards & discount governance',
				points: [
					'Enforce package pricing and maximum discount caps right inside the opportunity form.',
					'Track rep conversion rates, deal velocity, and stage bottlenecks from the live manager dashboard.',
				],
			},
		],
		integrationsLead: 'CRM connects natively to quotations, customer conversations, support tickets, and Liwan AI.',
		integrations: [
			{
				to: 'sales',
				role: 'Quotations & sales orders',
				benefit: 'Generate branded quotations with share-and-pay links directly from an active opportunity.',
			},
			{
				to: 'inbox',
				role: 'Customer conversations',
				benefit: 'Soon: convert incoming customer conversations directly into tracked CRM opportunities.',
				claim: 'conversationToOpportunity',
			},
			{
				to: 'helpdesk',
				role: 'Commercial requests from support',
				benefit: 'Link support tickets to new upsell or renewal opportunities without duplicate data entry.',
			},
			{
				to: 'ai',
				role: 'Sales agent with your permissions',
				benefit: `Ask Liwan AI about pipeline status, overdue deals, and stage setup inside your isolated database${hostingPhrase}.`,
			},
		],
		soon: [
			{
				claim: 'conversationToOpportunity',
				title: 'Soon: Convert inbox conversations to deals',
				line: 'Soon: open a tracked CRM opportunity directly from a customer message in one click.',
			},
		],
		faqs: [
			{
				q: 'Can each sales rep see only their own opportunities?',
				a: 'Yes. Permissions let you restrict visibility per rep so team members only view their assigned deals while managers see the entire team pipeline.',
			},
			{
				q: 'Can we customize stages, lead sources, and discount limits?',
				a: 'Yes. Admins can tailor pipeline stages, lead sources, loss reasons, call-attempt policies, and maximum discount caps without engineering help.',
			},
			{
				q: 'How does Liwan AI work inside CRM?',
				a: 'Liwan AI searches opportunities and answers pipeline questions strictly within your user permissions, and only applies configuration suggestions after your explicit confirmation.',
			},
		],
		closingTitle: 'Bring discipline and clarity to every deal',
		closingLine: 'Contact our sales team to activate CRM for your company and set up your sales pipeline.',
	},
	{
		slug: 'inbox',
		personaBadge: 'For customer service & sales teams',
		roles: ['Customer Support Lead', 'Sales Manager', 'Messaging Agents'],
		seoDescription:
			'LiwanOS Customer messages: unify official WhatsApp Business and TikTok Business channels in one shared team inbox with routing, quick replies, and SLA visibility.',
		subline:
			'Answer official WhatsApp Business and TikTok Business messages from one shared inbox with clear ownership and measurable response speed.',
		highlights: [
			'100% official direct connections via Meta Cloud API and TikTok Business OAuth',
			'Shared department inbox with assignment, tags, internal notes, and collision prevention',
			'Canned replies, business hours routing, and after-hours auto-responses',
			'Response-time analytics and channel health monitoring in one view',
		],
		screenLabel: 'Shared Customer Inbox',
		screenAlt: 'LiwanOS Customer messages shared inbox with a WhatsApp conversation and an internal note',
		detailScreenLabel: 'Message Reports & Response Time',
		detailScreenAlt: 'LiwanOS Customer messages reports showing conversations, first response time, satisfaction, and volume',
		pains: {
			title: 'Before Customer messages, and with it',
			lead: 'From a phone passed around to an official, governed channel.',
			rows: [
				{
					before: 'One phone passed between staff, so replies are missed with no owner.',
					after: 'A shared inbox with routing to departments and one record for every customer.',
				},
				{
					before: 'An unofficial connection puts the WhatsApp number at risk of a ban.',
					after: 'A fully official connection through Meta and TikTok, with number health monitoring.',
				},
				{
					before: 'No measure of first reply time, and campaigns with no consent record.',
					after: 'First reply reports, and campaigns with a consent record and stop keywords.',
				},
			],
		},
		valueTitle: 'Turn scattered messaging into an official, measurable channel',
		valueLead: 'Protect your business numbers, speed up replies, and keep every customer conversation owned by the company.',
		valuePillars: [
			{
				icon: 'shield-check',
				title: 'Official API connections',
				impact: 'Zero risk of unofficial bans',
				detail: 'Connect WhatsApp through Meta Cloud API and TikTok through TikTok Business OAuth with direct account ownership.',
			},
			{
				icon: 'clock',
				title: 'Measurable response times',
				impact: 'Faster first response',
				detail: 'Route conversations to the right department, balance agent load, and monitor reply speed across shifts.',
			},
			{
				icon: 'message-circle',
				title: 'Built for conversational sales',
				impact: 'Campaigns & guided replies',
				detail: 'Use approved templates, quick replies, and structured customer tags to turn chats into revenue.',
			},
			{
				icon: 'database',
				title: 'Permanent company history',
				impact: 'Full continuity across staff changes',
				detail: 'Every customer thread stays archived in your company database instead of disappearing on an employee handset.',
			},
		],
		capabilitiesTitle: 'One shared workspace for every connected channel',
		capabilitiesLead: 'Organize high-volume customer messaging without losing the human touch.',
		capabilities: [
			{
				icon: 'messages-square',
				title: 'Official multi-channel inbox',
				points: [
					...(claim('whatsapp') === 'available'
						? ['Direct WhatsApp Business integration via Meta Cloud API; Meta bills marketing messages directly to your account.']
						: []),
					...(claim('tiktok') === 'available'
						? ['Official TikTok Business messaging connected securely through OAuth.']
						: []),
				],
			},
			{
				icon: 'users',
				title: 'Department routing & team collaboration',
				points: [
					'Assign conversations to departments or specific agents with tags and clear open/closed states.',
					'Coordinate internally using private notes inside the thread before sending a customer reply.',
				],
			},
			{
				icon: 'zap',
				title: 'Quick replies & business hours',
				points: [
					'Save standardized canned responses so agents answer recurring questions in seconds.',
					'Configure working hours and automatic greetings so customers always know when to expect a reply.',
				],
			},
			{
				icon: 'bar-chart-3',
				title: 'Performance & channel health reports',
				points: [
					'Track first-response time, resolution volume, and open load per department and agent.',
					'Monitor channel connection status and template delivery health from one screen.',
				],
			},
		],
		integrationsLead: 'Customer messages bridges support tickets, internal team chat, documents, and sales workflows.',
		integrations: [
			{
				to: 'helpdesk',
				role: 'Escalate to Support Desk',
				benefit: 'Open a linked support ticket directly from a customer conversation without losing context.',
			},
			{
				to: 'crm',
				role: 'Capture sales opportunities',
				benefit: 'Soon: turn qualified customer chats straight into CRM opportunities.',
				claim: 'conversationToOpportunity',
			},
			{
				to: 'chat',
				role: 'Internal team coordination',
				benefit: 'Collaborate with teammates across departments inside LiwanOS without leaving the workspace.',
			},
			{
				to: 'ai',
				role: 'AI summaries & reply suggestions',
				benefit: 'Soon: summarize long threads and draft replies for agent review before sending.',
				claim: 'aiReplySuggestion',
			},
		],
		soon: [
			{
				claim: 'telegram',
				title: 'Soon: Telegram channel',
				line: 'Soon: connect official Telegram bots straight into the same shared team inbox.',
			},
			{
				claim: 'email',
				title: 'Soon: Shared email channel',
				line: 'Soon: manage shared customer email mailboxes alongside your messaging channels.',
			},
			{
				claim: 'conversationToOpportunity',
				title: 'Soon: One-click deal creation',
				line: 'Soon: convert active customer conversations into CRM opportunities in one click.',
			},
			{
				claim: 'aiReplySuggestion',
				title: 'Soon: Liwan AI reply suggestions',
				line: 'Soon: get concise thread summaries and draft responses that agents approve before sending.',
			},
		],
		faqs: [
			{
				q: 'Does LiwanOS charge markup on WhatsApp messaging fees?',
				a: 'No. Your WhatsApp Business account connects directly through Meta Cloud API, and Meta bills marketing or template messages directly to your account with zero markup from LiwanOS.',
			},
			{
				q: 'Can multiple agents reply from the same WhatsApp number simultaneously?',
				a: 'Yes. Your entire team works from one shared inbox with clear conversation assignment, departments, and internal notes so two agents never send conflicting replies.',
			},
			{
				q: 'Are Telegram and Email channels available today?',
				a: 'WhatsApp Business and TikTok Business are available today. Telegram and shared email channels are coming soon to the same inbox.',
			},
		],
		closingTitle: 'Unify every customer conversation in one official inbox',
		closingLine: 'Contact our sales team to activate Customer messages and connect your official channels.',
	},
	{
		slug: 'projects',
		personaBadge: 'For project managers & PMOs',
		roles: ['Project Manager', 'PMO Director', 'Delivery Teams'],
		seoDescription:
			'LiwanOS Projects: govern projects end to end with milestones, timelines, risk & issue logs, change requests, baselines, Earned Value (EVM), and budgets.',
		subline:
			'Plan schedules, manage risks and change requests, lock baselines, and track Earned Value (EVM) and budgets in one PMO workspace.',
		highlights: [
			'Structured project charters, phases, milestones, and interactive timelines',
			'Stakeholder registers and RACI responsibility matrices per project',
			'Dedicated logs for risks, issues, and governed change requests',
			'Locked schedule baselines, Earned Value (EVM) metrics, and budget tracking',
		],
		screenLabel: 'Projects Portfolio',
		screenAlt: 'LiwanOS Projects portfolio showing health, progress, and time remaining',
		detailScreenLabel: 'Risk & Issue Register',
		detailScreenAlt: 'LiwanOS Projects risk and issue register with priority, score, and owner',
		pains: {
			title: 'Before Projects, and with it',
			lead: 'Move project follow-up from scattered sheets to clear governance and instant reports.',
			rows: [
				{
					before: 'Project scope and goals spread across files and change with no documented trail.',
					after: 'An approved project file and structured change requests that record the effect of each change on time and cost.',
				},
				{
					before: 'Delays and budget overruns are found only at the end of the project.',
					after: 'Baselines and earned value (EVM) indicators show time and cost variance early.',
				},
				{
					before: 'Project meetings, tasks and expenses sit in systems that do not connect.',
					after: 'Tasks, meetings, documents and actual cost are linked inside the project record itself.',
				},
			],
		},
		valueTitle: 'Deliver projects on schedule and within budget',
		valueLead: 'Give leadership early warning on slippage while keeping delivery teams focused on clear milestones.',
		valuePillars: [
			{
				icon: 'folder-kanban',
				title: 'Governance from kickoff to closure',
				impact: 'Standardized PMO lifecycle',
				detail: 'Run every project through defined stages, charters, stakeholder maps, and clear sign-off criteria.',
			},
			{
				icon: 'alert-triangle',
				title: 'Controlled risks & scope changes',
				impact: 'Zero unmanaged scope creep',
				detail: 'Log risks, escalate active issues, and route scope or budget adjustments through formal change requests.',
			},
			{
				icon: 'trending-up',
				title: 'Early performance indicators (EVM)',
				impact: 'Spot variance before deadlines slip',
				detail: 'Compare live progress against locked baselines using Earned Value Management (EVM) schedule and cost indicators.',
			},
			{
				icon: 'eye',
				title: 'Portfolio-wide PMO visibility',
				impact: 'Executive readiness at any moment',
				detail: 'Toggle optional governance tools per project while giving executives one consistent portfolio view.',
			},
		],
		capabilitiesTitle: 'Built for real PMO standards and delivery teams',
		capabilitiesLead: 'Enable only the tools each project needs, from agile delivery to full enterprise governance.',
		capabilities: [
			{
				icon: 'folder-kanban',
				title: 'Project charter, phases & RACI matrix',
				points: [
					'Define scope, phases, milestones, stakeholders, and clear RACI ownership matrices.',
					'Enable or hide optional project tools per engagement so small projects stay light.',
				],
			},
			{
				icon: 'calendar',
				title: 'Tasks, milestones & custom stages',
				points: [
					'Break deliverables into tasks with custom workflows, owners, dependencies, and due dates.',
					'Monitor milestone completion and critical delivery dates across the timeline.',
				],
			},
			{
				icon: 'shield',
				title: 'Risks, issues & change requests',
				points: [
					'Track risk probability, impact, mitigation owners, and active blockers in structured logs.',
					'Evaluate schedule and cost impact before approving any scope change request.',
				],
			},
			{
				icon: 'bar-chart-3',
				title: 'Baselines, EVM & budget control',
				points: [
					'Capture schedule and cost baselines to compare planned vs. actual execution.',
					'Monitor budgets, actual spend, and Earned Value (EVM) health metrics in real time.',
				],
			},
		],
		integrationsLead: 'Projects stays directly synchronized with Finance, Meetings, Operations approvals, Tasks, Documents, and Liwan AI.',
		integrations: [
			{
				to: 'finance',
				role: 'Budgets & project costs',
				benefit: 'Connect project budgets and cost centers directly with Finance reporting.',
			},
			{
				to: 'operations',
				role: 'Formal approvals',
				benefit: 'Route project change requests and phase gate sign-offs through auditable approval flows.',
			},
			{
				to: 'meetings',
				role: 'Steering committee minutes',
				benefit: 'Link project steering meetings and action recommendations straight to delivery tasks.',
			},
			{
				to: 'ai',
				role: 'Projects agent',
				benefit: `Query overdue milestones, active risks, and project health through Liwan AI within your permissions${hostingPhrase}.`,
			},
		],
		faqs: [
			{
				q: 'Can simple projects use a lighter setup than enterprise projects?',
				a: 'Yes. Each project lets you toggle optional governance modules such as risk logs, change requests, or EVM on or off so teams only see what fits that project.',
			},
			{
				q: 'Does Projects support baselines and Earned Value Management (EVM)?',
				a: 'Yes. You can lock project baselines and track planned value, earned value, and cost or schedule variance as tasks progress.',
			},
			{
				q: 'How do project tasks connect to everyday employee work?',
				a: 'Assigned project tasks roll into each team member’s unified Tasks view alongside daily work, so nothing is forgotten across separate tools.',
			},
		],
		closingTitle: 'Run every project with PMO clarity',
		closingLine: 'Contact our sales team to activate Projects and bring your schedules, risks, and budgets into one place.',
	},
	{
		slug: 'hr',
		personaBadge: 'For HR teams & every employee',
		roles: ['HR Director', 'Executive Management', 'All Employees via Self-Service'],
		seoDescription:
			'LiwanOS HR & Payroll: manage recruitment, employee directory, org chart, shifts, leave approvals, custody assets, medical insurance, payroll runs, and employee self-service.',
		subline:
			'Manage the complete employee lifecycle—from hiring and shifts to leave, custody assets, medical insurance, payroll runs, and self-service.',
		highlights: [
			'Central employee directory, org chart, recruitment, onboarding, and offboarding',
			'Flexible shift schedules, attendance tracking, and multi-stage leave approvals',
			'Asset custody tracking, disciplinary warnings, and medical insurance records',
			'Accurate payroll runs, GOSI calculations, and self-service portal for every employee',
		],
		screenLabel: 'Employee Directory',
		screenAlt: 'LiwanOS HR & Payroll employee directory with departments, managers, and status',
		detailScreenLabel: 'Monthly Payroll Run',
		detailScreenAlt: 'LiwanOS HR & Payroll approved monthly run showing net pay, deductions, and bank and WPS files',
		pains: {
			title: 'Before HR & Payroll, and with it',
			lead: 'Leave scattered Excel files, separate leave requests and monthly payroll errors behind.',
			rows: [
				{
					before: 'Employee data, custody items, insurance and warnings spread across separate files and folders.',
					after: 'One employee file holding data, contract, custody, insurance and leave in a single place.',
				},
				{
					before: 'Chasing leave requests and repeated questions about balances and payslips eats the team\'s time.',
					after: 'Self-service for each employee to see leave, payslips, custody and insurance without going to the office.',
				},
				{
					before: 'Preparing the monthly payroll by hand risks errors and late payment and posting.',
					after: 'Automated payroll runs with social insurance, bank files, wage protection and direct posting to accounting.',
				},
			],
		},
		valueTitle: 'Streamline HR operations while empowering every employee',
		valueLead: 'Eliminate spreadsheet payroll errors, speed up leave requests, and keep employee records audit-ready.',
		valuePillars: [
			{
				icon: 'user-check',
				title: 'Complete employee lifecycle',
				impact: 'Hire to offboard in one record',
				detail: 'Track recruitment, onboarding checklists, job history, custody items, and structured offboarding without scattered files.',
			},
			{
				icon: 'wallet',
				title: 'Accurate monthly payroll',
				impact: 'Repeatable, verified pay runs',
				detail: 'Calculate salaries, allowances, deductions, leave adjustments, and social insurance cleanly every cycle.',
			},
			{
				icon: 'users',
				title: 'Employee self-service',
				impact: 'Less manual HR back-and-forth',
				detail: 'Every employee checks leave balances, submits requests, and views payslips directly from their own account.',
			},
			{
				icon: 'shield-check',
				title: 'Strict confidentiality & governance',
				impact: 'Sensitive HR data protected',
				detail: 'Granular permissions keep salary and personal records strictly restricted, with automatic masking in Liwan AI.',
			},
		],
		capabilitiesTitle: 'Everything HR needs in one connected system',
		capabilitiesLead: 'Designed around real company policies, work schedules, and approval hierarchies.',
		capabilities: [
			{
				icon: 'users',
				title: 'Directory, org chart & recruitment',
				points: [
					'Maintain complete employee profiles, contracts, reporting lines, and department structure.',
					'Run recruitment pipelines, onboarding tasks, and offboarding clearances cleanly.',
				],
			},
			{
				icon: 'calendar',
				title: 'Shifts, attendance & leave policies',
				points: [
					'Configure work schedules, time zones, shift rotations, and attendance records.',
					'Customize leave types, accrual rules, and multi-step approval and cancellation flows.',
				],
			},
			{
				icon: 'clipboard-check',
				title: 'Custody assets, warnings & insurance',
				points: [
					'Log company laptops, vehicles, and custody handovers tied directly to each employee.',
					'Track medical insurance policies, dependents, and formal disciplinary records.',
				],
			},
			{
				icon: 'wallet',
				title: 'Payroll runs & self-service',
				points: [
					'Prepare and review monthly payroll runs with GOSI and deduction breakdowns.',
					'Let employees submit leave or HR requests and access their own records anytime.',
				],
			},
		],
		integrationsLead: 'HR & Payroll links seamlessly with Finance, Documents, Operations approvals, and Liwan AI.',
		integrations: [
			{
				to: 'finance',
				role: 'Payroll accounting entries',
				benefit: 'Keep approved payroll totals aligned cleanly with company financial records.',
			},
			{
				to: 'documents',
				role: 'Contracts & expiry dates',
				benefit: 'Store employee contracts and official certificates with permissions and expiry tracking.',
			},
			{
				to: 'operations',
				role: 'Multi-step HR approvals',
				benefit: 'Route custom HR requests through transparent, auditable approval stages.',
			},
			{
				to: 'ai',
				role: 'HR agent with automatic privacy masking',
				benefit: 'Answer leave balance and team attendance questions while automatically masking salaries, national IDs, and bank accounts.',
			},
		],
		faqs: [
			{
				q: 'Can employees check their own leave balances and submit requests?',
				a: 'Yes. Built-in employee self-service allows every staff member to view balances, request leave, and follow approval status within their account permissions.',
			},
			{
				q: 'How are salaries and sensitive employee details protected?',
				a: 'Role-based permissions restrict HR and payroll screens strictly to authorized personnel, and Liwan AI automatically masks ID numbers, bank accounts, and salaries before any outbound model call.',
			},
			{
				q: 'Can we configure custom approval stages for leave and requests?',
				a: 'Yes. HR administrators can define multi-stage approval workflows, cancellation rules, shift schedules, and company time zones.',
			},
		],
		closingTitle: 'Run HR and payroll with confidence',
		closingLine: 'Contact our sales team to activate HR & Payroll and centralize your employee records.',
	},
	{
		slug: 'finance',
		personaBadge: 'For CFOs, accountants & owners',
		roles: ['Finance Director', 'Accountant', 'Business Owner'],
		seoDescription:
			'LiwanOS Finance: unified accounting, customer invoices, vendor bills, bank reconciliation, cheques, budgets, cost centers, fixed assets, multi-currency, and financial statements.',
		subline:
			'Control invoices, vendor bills, bank reconciliation, cheques, budgets, cost centers, fixed assets, and real-time financial reports in one place.',
		highlights: [
			'Customer invoicing, vendor bills, receipts, payments, and credit limits',
			'Bank accounts, reconciliation rules, and full cheque lifecycle tracking',
			'Budgets, cost centers, fixed asset registers, and multi-currency support',
			'Journal entries, financial statements, approval policies, and period closing',
		],
		screenLabel: 'Customer Invoices',
		screenAlt: 'LiwanOS Finance customer invoices with posting and payment status',
		detailScreenLabel: 'Financial Overview',
		detailScreenAlt: 'LiwanOS Finance overview showing receivables, payables, and drafts that need attention',
		pains: {
			title: 'Before Finance, and with it',
			lead: 'Move from late accounts and manual matching to a live, controlled financial view.',
			rows: [
				{
					before: 'Invoices, payments, payroll and projects keyed in by hand more than once across separate systems.',
					after: 'Invoices, payroll and project cost centers share one ledger with no duplicate entry.',
				},
				{
					before: 'Bank reconciliation, cheque follow-up and receivables ageing take days every month.',
					after: 'Automatic bank matching rules, full cheque status tracking and instant ageing reports.',
				},
				{
					before: 'Posting documents or changing past periods without oversight disrupts the close.',
					after: 'Approval before posting, separation of duties, period locks and credit limits.',
				},
			],
		},
		valueTitle: 'Clear financial control without disconnected spreadsheets',
		valueLead: 'Give leadership real-time visibility into cash flow while enforcing accounting governance.',
		valuePillars: [
			{
				icon: 'eye',
				title: 'Real-time financial picture',
				impact: 'Live receivables, payables & P&L',
				detail: 'Review balances, aging receivables, cash position, and performance across cost centers whenever needed.',
			},
			{
				icon: 'shield-check',
				title: 'Governance & separation of duties',
				impact: 'Approval limits & period locks',
				detail: 'Enforce credit limits, multi-step payment approvals, and accounting period locks to prevent unauthorized edits.',
			},
			{
				icon: 'landmark',
				title: 'Clean bank & cheque reconciliation',
				impact: 'Faster month-end close',
				detail: 'Automate matching with bank rules and track issued and received cheques through every status change.',
			},
			{
				icon: 'layers',
				title: 'Modular depth as you scale',
				impact: 'Activate sections when needed',
				detail: 'Enable optional modules like fixed assets, budgets, or multi-currency as your organization grows.',
			},
		],
		capabilitiesTitle: 'Comprehensive accounting built for growing companies',
		capabilitiesLead: 'Six integrated pillars covering daily bookkeeping through executive reporting.',
		capabilities: [
			{
				icon: 'receipt',
				title: 'Customer invoices & vendor bills',
				points: [
					'Issue invoices, record partial or full payments, manage credit notes, and enforce customer credit limits.',
					'Track vendor bills, payment schedules, and payables aging from one ledger.',
				],
			},
			{
				icon: 'landmark',
				title: 'Banks, reconciliation & cheques',
				points: [
					'Reconcile bank statements rapidly using customizable matching rules.',
					'Monitor post-dated, deposited, cleared, and bounced cheques with full audit history.',
				],
			},
			{
				icon: 'bar-chart-3',
				title: 'Budgets, cost centers & fixed assets',
				points: [
					'Compare planned budgets against actual spend by department, branch, or project cost center.',
					'Manage fixed assets, depreciation schedules, and multi-currency transactions cleanly.',
				],
			},
			{
				icon: 'lock',
				title: 'Financial reports & period governance',
				points: [
					'Generate trial balances, income statements, balance sheets, and journal entry audit trails.',
					'Apply approval policies and lock closed fiscal periods so historical figures stay intact.',
				],
			},
		],
		integrationsLead: 'Finance connects directly with Sales orders, HR payroll, Project budgets, and read-only Liwan AI insights.',
		integrations: [
			{
				to: 'sales',
				role: 'Direct invoicing from orders',
				benefit: 'Convert confirmed sales orders into customer invoices without re-typing line items.',
			},
			{
				to: 'hr',
				role: 'Payroll alignment',
				benefit: 'Keep monthly payroll costs cleanly reflected in your financial books.',
			},
			{
				to: 'projects',
				role: 'Project cost centers & budgets',
				benefit: 'Track project expenses and budget variance across every active delivery.',
			},
			{
				to: 'ai',
				role: 'Read-only Finance agent',
				benefit: 'Authorized users can ask Liwan AI for invoice, receivable, and report summaries—strictly read-only with zero automated posting.',
			},
		],
		faqs: [
			{
				q: 'Can Liwan AI modify journal entries or post financial transactions?',
				a: 'No. The Finance agent in Liwan AI operates strictly in read-only mode for authorized users, summarizing invoices, receivables, and reports without ever altering ledger records.',
			},
			{
				q: 'Can we enable only the accounting modules we need today?',
				a: 'Yes. Finance lets you turn optional sections such as budgets, fixed assets, cheques, or multi-currency on as your operations require them.',
			},
			{
				q: 'Does Finance support approval policies and closing accounting periods?',
				a: 'Yes. You can define approval thresholds, customer credit limits, and period locks so finalized financial periods cannot be overwritten.',
			},
		],
		closingTitle: 'Take complete control of your company finances',
		closingLine: 'Contact our sales team to activate Finance and unite your invoicing, reconciliation, and reporting.',
	},
	{
		slug: 'sales',
		personaBadge: 'For sales reps & commercial ops',
		roles: ['Sales Manager', 'Sales Representatives', 'Finance Team'],
		seoDescription:
			'LiwanOS Sales: create branded quotations with share-and-pay links, confirm sales orders, control discount caps, hand off directly to invoicing, and track rep performance.',
		subline:
			'Send clean quotations with instant share-and-pay links, confirm sales orders, enforce discount limits, and hand off directly to Finance.',
		highlights: [
			'Reusable quotation templates with validity dates and discount ceilings',
			'Shareable customer link for online review, formal acceptance, and online payment',
			'One-click conversion from accepted quotation to sales order and invoice',
			'Real-time sales rep performance and revenue reports',
		],
		screenLabel: 'Quotations & Sales Orders',
		screenAlt: 'LiwanOS Sales quotations list, statuses, and confirmed sales orders',
		detailScreenLabel: 'Sales Order Details',
		detailScreenAlt: 'LiwanOS Sales confirmed order showing lines, totals, and invoicing status',
		pains: {
			title: 'Before Sales, and with it',
			lead: 'Shorten the path from sending a quotation to confirming the order, collecting payment and issuing the invoice.',
			rows: [
				{
					before: 'Every quotation built from scratch from scattered files, with mistakes in prices and discounts.',
					after: 'Ready quotation templates with approved prices, a discount cap and a clear validity period.',
				},
				{
					before: 'Chasing the customer to approve the quote, then sending separate transfer details to confirm the order.',
					after: 'One link where the customer reads the quote, accepts or signs it, and pays through your company\'s gateway.',
				},
				{
					before: 'Re-entering sales order data into accounting, with no clear picture of each rep\'s performance.',
					after: 'Invoices and deposits issued straight from the sales order, with instant reports by rep and product.',
				},
			],
		},
		valueTitle: 'Close deals faster with zero handoff friction',
		valueLead: 'Shorten the distance from quote to payment while keeping pricing rules and invoicing aligned.',
		valuePillars: [
			{
				icon: 'link',
				title: 'Faster closing via one link',
				impact: 'Review, accept & pay online',
				detail: 'Send customers a clean web link where they review terms, accept the quotation, and complete payment seamlessly.',
			},
			{
				icon: 'shield-check',
				title: 'Pricing & credit discipline',
				impact: 'Controlled margins & exposure',
				detail: 'Enforce validity windows, rep discount caps, and customer credit limits before orders are confirmed.',
			},
			{
				icon: 'receipt',
				title: 'Direct handoff to invoicing',
				impact: 'Zero manual re-entry',
				detail: 'Turn confirmed sales orders straight into invoices inside Finance with every line item intact.',
			},
			{
				icon: 'bar-chart-3',
				title: 'Instant sales rep reporting',
				impact: 'Clear commercial visibility',
				detail: 'Measure quoted volume, acceptance rates, and closed revenue per rep and period.',
			},
		],
		capabilitiesTitle: 'End-to-end commercial execution',
		capabilitiesLead: 'From quote drafting to confirmed order and billing.',
		capabilities: [
			{
				icon: 'file-text',
				title: 'Quotations & reusable templates',
				points: [
					'Build branded quotations quickly from standardized templates and product catalogs.',
					'Set default validity durations, terms, and role-based maximum discount limits.',
				],
			},
			{
				icon: 'globe',
				title: 'Customer acceptance & online payment',
				points: [
					'Share a secure link so clients can review and approve quotations without creating an account.',
					'Enable online payment options through your connected payment gateway.',
				],
			},
			{
				icon: 'clipboard-check',
				title: 'Sales orders & direct invoicing',
				points: [
					'Convert accepted quotations into confirmed sales orders in one click.',
					'Hand orders directly to Finance for clean, accurate invoicing.',
				],
			},
			{
				icon: 'trending-up',
				title: 'Rep visibility & commercial analytics',
				points: [
					'Control whether reps view only their own quotations or team-wide orders.',
					'Track quote-to-order conversion and sales totals across every rep.',
				],
			},
		],
		integrationsLead: 'Sales bridges CRM opportunities, Support Desk billable work, Finance invoicing, and Liwan AI.',
		integrations: [
			{
				to: 'crm',
				role: 'Pipeline to quotation',
				benefit: 'Issue quotations directly from qualified CRM opportunities with customer details prefilled.',
			},
			{
				to: 'finance',
				role: 'Orders to invoices',
				benefit: 'Convert confirmed sales orders straight into customer invoices in Finance.',
			},
			{
				to: 'helpdesk',
				role: 'Billable support work',
				benefit: 'Create a quotation directly from a support ticket when out-of-scope or paid service is requested.',
			},
			{
				to: 'ai',
				role: 'Sales insights via Liwan AI',
				benefit: 'Search quotations, check pending acceptances, and summarize sales activity within your permissions.',
			},
		],
		faqs: [
			{
				q: 'Does a customer need a LiwanOS account to accept or pay a quotation?',
				a: 'No. Customers open a dedicated share link to review the quotation, confirm acceptance, and pay online if enabled.',
			},
			{
				q: 'Can we cap the discount percentage each sales rep can offer?',
				a: 'Yes. Sales administrators configure default validity periods, acceptance options, and maximum discount ceilings.',
			},
			{
				q: 'How do payment gateway fees work?',
				a: 'You connect your company payment gateway directly; the payment provider bills its transaction fees directly to your account with no hidden fees from LiwanOS.',
			},
		],
		closingTitle: 'Turn quotations into confirmed orders faster',
		closingLine: 'Contact our sales team to activate Sales and streamline your quotations, orders, and invoicing.',
	},
	{
		slug: 'appointments',
		personaBadge: 'For clinics, service centers & sales',
		roles: ['Booking Coordinator', 'Branch Manager', 'Specialists & Front Desk'],
		seoDescription:
			'LiwanOS Appointments: public customer booking page, appointment types, specialist and room resource scheduling, conflict prevention, and attendance tracking.',
		subline:
			'Publish a clean customer booking page, manage appointment types and resources, prevent double-bookings, and track attendance in one calendar.',
		highlights: [
			'Unified calendar and list view across branches, specialists, and rooms',
			'Self-service public booking page with configurable lead times and horizons',
			'Appointment types, durations, buffers, and resource availability rules',
			'Attendance statuses (confirmed, checked in, completed, no-show) and sector presets',
		],
		screenLabel: 'Appointments Calendar',
		screenAlt: 'LiwanOS Appointments monthly calendar showing customer bookings',
		detailScreenLabel: 'Appointment Types',
		detailScreenAlt: 'LiwanOS Appointments list of appointment types with duration, slot length, and location',
		pains: {
			title: 'Before Appointments, and with it',
			lead: 'Move from appointment books and scattered messages to one schedule for your team and resources.',
			rows: [
				{
					before: 'Arranging each appointment through separate messages takes reception time and causes clashes.',
					after: 'A booking page where the system shows the open slots and the customer picks their own time.',
				},
				{
					before: 'The same room or specialist booked twice because schedules are split across branches and staff.',
					after: 'One calendar that holds bookings, rooms and specialists in a single live record.',
				},
				{
					before: 'No clear record of who arrived, was late, missed or walked in.',
					after: 'Each appointment is tracked through its status (arrived, in service, completed, no-show), with walk-ins recorded.',
				},
			],
		},
		valueTitle: 'Zero double-bookings and effortless client scheduling',
		valueLead: 'Let clients book online within your exact rules while keeping front-desk operations calm and visible.',
		valuePillars: [
			{
				icon: 'calendar-clock',
				title: 'Conflict-free scheduling',
				impact: 'One truth for staff & rooms',
				detail: 'Coordinate specialists, rooms, and time slots automatically so two clients never book the same resource.',
			},
			{
				icon: 'globe',
				title: 'Self-service customer booking',
				impact: '24/7 bookings without phone tag',
				detail: 'Share a clean booking page where customers pick an appointment type, choose an open slot, and confirm.',
			},
			{
				icon: 'check-circle',
				title: 'Clear attendance visibility',
				impact: 'Reduce no-shows & bottlenecks',
				detail: 'Track every visit from scheduled and confirmed to checked in, completed, rescheduled, or no-show.',
			},
			{
				icon: 'zap',
				title: 'Fast industry-ready setup',
				impact: 'Live in minutes',
				detail: 'Start from ready-made sector templates and adjust booking windows, lead times, and required client fields.',
			},
		],
		capabilitiesTitle: 'Structured scheduling for teams that run on appointments',
		capabilitiesLead: 'Control every slot, resource, and booking policy from one interface.',
		capabilities: [
			{
				icon: 'calendar',
				title: 'Unified calendar & booking list',
				points: [
					'View daily, weekly, and list schedules filtered by resource, specialist, or status.',
					'Reschedule or update booking states smoothly from the front desk.',
				],
			},
			{
				icon: 'layers',
				title: 'Appointment types & resources',
				points: [
					'Define durations, buffer times, assigned staff or rooms, and archive retired types cleanly.',
					'Use ready sector templates to match clinic, consultation, or service-center flows.',
				],
			},
			{
				icon: 'globe',
				title: 'Direct public booking page',
				points: [
					'Set minimum notice periods, maximum booking horizons, and confirmation rules.',
					'Choose which applicant details are required before a slot is reserved.',
				],
			},
			{
				icon: 'clipboard-check',
				title: 'Attendance & operational statuses',
				points: [
					'Track confirmations, arrivals, completions, cancellations, and no-shows in one log.',
					'Monitor daily utilization across staff and service types.',
				],
			},
		],
		integrationsLead: 'Appointments fits directly alongside CRM, Customer messages, Meetings, and your shared company database.',
		integrations: [
			{
				to: 'crm',
				role: 'Sales consultations',
				benefit: 'Keep scheduled demos and discovery calls aligned with customer records.',
			},
			{
				to: 'inbox',
				role: 'Share booking links in chat',
				benefit: 'Send your booking page directly during WhatsApp or TikTok customer conversations.',
			},
			{
				to: 'meetings',
				role: 'Internal vs. external calendars',
				benefit: 'Keep client bookings organized separately from internal committee and team meetings.',
			},
			{
				to: 'platform',
				role: 'Unified permissions & isolated data',
				benefit: `Runs inside the same login, role permissions, and isolated company database${hostingPhrase}.`,
			},
		],
		faqs: [
			{
				q: 'Can customers book appointments without signing in?',
				a: 'Yes. Appointments provides a direct booking page where customers pick an available slot and submit only the details you require.',
			},
			{
				q: 'How does the system prevent double-booking a room or specialist?',
				a: 'Each appointment type maps to defined resources and availability rules, automatically blocking occupied slots across both public and staff bookings.',
			},
			{
				q: 'Can we enforce minimum notice times before an appointment?',
				a: 'Yes. Administrators configure minimum lead time, maximum booking horizon, confirmation mode, and custom client fields.',
			},
		],
		closingTitle: 'Keep every booking and resource in sync',
		closingLine: 'Contact our sales team to activate Appointments and launch your booking calendar.',
	},
	{
		slug: 'helpdesk',
		personaBadge: 'For support & customer success teams',
		roles: ['Support Manager', 'Support Agents', 'Operations Director'],
		seoDescription:
			'LiwanOS Support Desk: manage customer tickets, SLA first-response and resolution timers, customer portal without login, duplicate ticket merging, and team reports.',
		subline:
			'Manage customer tickets, SLA targets, duplicate merging, a no-login customer portal, and team workload reports from one desk.',
		highlights: [
			'Multi-team ticket queues with custom stages, categories, tags, and prefixes',
			'Configurable SLA targets for first response and resolution—with clock pause on waiting states',
			'Direct customer portal link to follow updates and reply without creating an account',
			'One-click duplicate ticket merging, auto-close rules, and agent workload reports',
		],
		screenLabel: 'Support Ticket Queue',
		screenAlt: 'LiwanOS Support Desk open tickets with stage, priority, and assignee',
		detailScreenLabel: 'Ticket Details',
		detailScreenAlt: 'LiwanOS Support Desk ticket page with details, duplicate merging, and follow-up tasks',
		pains: {
			title: 'Before Support Desk, and with it',
			lead: 'Turn scattered support requests into numbered tickets with clear deadlines and measurable ownership.',
			rows: [
				{
					before: 'Customer reports get lost between chats and email, with no reference number or owner.',
					after: 'Every request becomes a ticket with a number, a custom prefix, an owner, a team and a clear stage.',
				},
				{
					before: 'Tickets repeat for the same problem and replies run late with no warning before the deadline.',
					after: 'Duplicate tickets merge instantly, and SLA indicators flag tickets near or past their deadline.',
				},
				{
					before: 'Response speed and each agent\'s load are hard to measure without manual collation.',
					after: 'Ready-made support reports show first reply time, resolution time, SLA compliance and each agent\'s load.',
				},
			],
		},
		valueTitle: 'Meet every SLA and deliver calm, transparent support',
		valueLead: 'Eliminate lost tickets, merge duplicates cleanly, and give customers clear status at every step.',
		valuePillars: [
			{
				icon: 'clock',
				title: 'Enforced SLA commitments',
				impact: 'First-response & resolution timers',
				detail: 'Set clear response targets by team or category, pausing the SLA clock automatically when waiting on the customer.',
			},
			{
				icon: 'globe',
				title: 'Frictionless customer portal',
				impact: 'No account required for clients',
				detail: 'Share a dedicated link where customers read updates, upload attachments, reply, or close resolved tickets.',
			},
			{
				icon: 'layers',
				title: 'Clean queues with duplicate merging',
				impact: 'One unified thread per issue',
				detail: 'Merge duplicate tickets into the primary ticket while preserving attachments and full history.',
			},
			{
				icon: 'bar-chart-3',
				title: 'Actionable team analytics',
				impact: 'Balance load & spot trends',
				detail: 'Monitor agent workload, stage distribution, and SLA compliance using sector-ready templates.',
			},
		],
		capabilitiesTitle: 'Purpose-built for responsive service desks',
		capabilitiesLead: 'Adapt teams, categories, SLAs, and customer notifications without custom code.',
		capabilities: [
			{
				icon: 'life-buoy',
				title: 'Teams, queues & industry presets',
				points: [
					'Start quickly with presets for IT support, maintenance, after-sales, clinics, or education.',
					'Customize support teams, stages, request types, tags, and ticket numbering prefixes.',
				],
			},
			{
				icon: 'clock',
				title: 'SLA policies & auto-close rules',
				points: [
					'Define first-response and resolution goals with automatic pause states such as “Waiting on customer”.',
					'Configure automatic closing after inactivity and clear rules for ticket reopening.',
				],
			},
			{
				icon: 'message-square-text',
				title: 'Customer portal & ticket merging',
				points: [
					'Give clients a secure portal link to view the conversation and respond without registering.',
					'Merge duplicate submissions into one master ticket with all attachments carried over.',
				],
			},
			{
				icon: 'bar-chart-3',
				title: 'Workload & SLA performance reports',
				points: [
					'Track open load per agent, ticket distribution by stage, and SLA hit rates across periods.',
					'Send automatic status-change notifications so customers never have to chase updates.',
				],
			},
		],
		integrationsLead: 'Support Desk connects directly with Customer messages, CRM, Sales, Tasks, Documents, and Liwan AI.',
		integrations: [
			{
				to: 'inbox',
				role: 'Chat to ticket',
				benefit: 'Open a linked support ticket directly from a WhatsApp or TikTok conversation in Customer messages.',
			},
			{
				to: 'crm',
				role: 'Commercial opportunity link',
				benefit: 'Connect tickets to CRM opportunities whenever support uncovers an upgrade or renewal need.',
			},
			{
				to: 'sales',
				role: 'Quote billable service',
				benefit: 'Issue a quotation in Sales directly from a ticket to cover paid maintenance or extra work.',
			},
			{
				to: 'ai',
				role: 'Support Desk agent',
				benefit: `Review open tickets, statuses, and SLA deadlines with Liwan AI inside your isolated database${hostingPhrase}.`,
			},
		],
		faqs: [
			{
				q: 'Can customers track and reply to their ticket without creating an account?',
				a: 'Yes. Every ticket provides a private customer portal link showing status and conversation history so clients can reply or close the ticket without registering.',
			},
			{
				q: 'Does the SLA timer pause while we wait for the customer to reply?',
				a: 'Yes. You can configure pause stages such as “Waiting on customer” so SLA clocks stop until the ticket returns to your team.',
			},
			{
				q: 'How are duplicate tickets handled?',
				a: 'Agents can merge duplicate tickets straight into the primary ticket—moving attachments over and closing the duplicate while keeping a clean audit trail.',
			},
		],
		closingTitle: 'Deliver faster, SLA-backed customer support',
		closingLine: 'Contact our sales team to activate Support Desk and configure your teams and SLAs.',
	},
	{
		slug: 'telephony',
		personaBadge: 'For contact centers, sales & support',
		roles: ['Contact Center Supervisor', 'Sales & Support Agents', 'Operations Manager'],
		seoDescription:
			'LiwanOS Telephony: cloud company PBX inside LiwanOS with live call bar, caller ID cards, IVR menus, business hours, 6 queue routing strategies, call recordings, and supervisor reports.',
		subline:
			'Run your company PBX directly inside LiwanOS with a live call bar, IVR menus, call queues, governed call recordings, and supervisor dashboards.',
		highlights: [
			'Live call bar across the platform with caller card, mute, hold, and call transfer',
			'Automatic call logs linked directly to customer records and handling agents',
			'Visual IVR menus with pre-launch simulation, business hours, and holiday schedules',
			'Call queues with 6 routing methods, restricted recording playback, and scheduled reports',
		],
		screenLabel: 'Call Log',
		screenAlt: 'LiwanOS Telephony call log with direction, agent, wait time, and duration',
		detailScreenLabel: 'Queue Performance',
		detailScreenAlt: 'LiwanOS Telephony report showing queue and agent performance',
		pains: {
			title: 'Before Telephony, and with it',
			lead: 'Bring the company switchboard and sales and support calls into your work platform instead of separate systems.',
			rows: [
				{
					before: 'A customer calls and staff do not know who it is or their earlier calls with the company.',
					after: 'A live call strip shows the caller card and recent calls, and a log links each call to the customer and employee automatically.',
				},
				{
					before: 'Calls are lost at peak times or after hours, with no fair distribution or clear automatic routing.',
					after: 'An automatic attendant (IVR), a working-hours schedule and queues with 6 distribution methods, with turn-keeping and callback.',
				},
				{
					before: 'Supervisors struggle to follow waiting calls and staff status, or to control who hears recordings.',
					after: 'A supervision board for queue activity, scheduled performance reports, and recordings kept with restricted listening access.',
				},
			],
		},
		valueTitle: 'Your entire phone system unified with customer context',
		valueLead: 'Answer every caller with instant context, route peak traffic fairly, and govern recordings tightly.',
		valuePillars: [
			{
				icon: 'phone-call',
				title: 'Instant context on every call',
				impact: 'Live call bar on every screen',
				detail: 'Agents answer, mute, hold, and transfer from the top bar while seeing the caller card and recent call history.',
			},
			{
				icon: 'git-branch',
				title: 'Smart routing that cuts missed calls',
				impact: 'IVR, schedules & 6 queue modes',
				detail: 'Simulate IVR flows before going live, set holiday exceptions, and offer queue callbacks during peak hours.',
			},
			{
				icon: 'lock',
				title: 'Strict recording governance',
				impact: 'Restricted playback & retention',
				detail: 'Control recording announcements, retention periods, and exactly which roles have permission to listen.',
			},
			{
				icon: 'bar-chart-3',
				title: 'Live supervision & scheduled reports',
				impact: 'Real-time queue visibility',
				detail: 'Monitor agent availability, break states, and live queue wait times—plus automated performance reports.',
			},
		],
		capabilitiesTitle: 'Full cloud PBX & contact center capabilities',
		capabilitiesLead: 'Manage lines, routing, queues, and QA without separate telephony silos.',
		capabilities: [
			{
				icon: 'phone',
				title: 'Call logs & live call bar',
				points: [
					'Make and receive calls directly inside LiwanOS with mute, hold, and warm/cold transfer.',
					'Automatically match callers to existing customer profiles and log every call outcome.',
				],
			},
			{
				icon: 'git-branch',
				title: 'Lines, extensions & IVR builder',
				points: [
					'Manage company phone numbers, extensions, and custom multi-level IVR menus.',
					'Test IVR call flows in simulation mode and apply working hours and holiday overrides.',
				],
			},
			{
				icon: 'users',
				title: 'Call queues & agent states',
				points: [
					'Route calls using 6 distribution strategies with queue position handling and callback options.',
					'Track agent availability, wrap-up, and break codes in real time.',
				],
			},
			{
				icon: 'headset',
				title: 'Recordings, supervision & reports',
				points: [
					'Store call recordings with configurable retention windows and strict playback permissions.',
					'View live supervisor dashboards and schedule recurring call-center performance reports.',
				],
			},
		],
		integrationsLead: 'Telephony connects your voice channel directly to CRM, Support Desk, Customer messages, and unified permissions.',
		integrations: [
			{
				to: 'crm',
				role: 'Caller context for sales',
				benefit: 'Identify leads immediately when they ring and keep voice history alongside opportunities.',
			},
			{
				to: 'helpdesk',
				role: 'Faster support resolution',
				benefit: 'Link incoming support calls with active customer tickets for seamless follow-up.',
			},
			{
				to: 'inbox',
				role: 'Voice + messaging together',
				benefit: 'Combine voice calls with official WhatsApp and TikTok channels in one customer platform.',
			},
			{
				to: 'platform',
				role: 'Unified access & isolated storage',
				benefit: `Runs inside the same login, role permissions, and isolated company database${hostingPhrase}.`,
			},
		],
		faqs: [
			{
				q: 'Can agents answer and transfer calls without leaving their current screen?',
				a: 'Yes. A persistent live call bar sits at the top of LiwanOS, displaying the caller card along with mute, hold, and transfer controls.',
			},
			{
				q: 'Who can listen to recorded calls?',
				a: 'Recording access is strictly permission-gated. Administrators also control recording policies, caller notices, and retention duration.',
			},
			{
				q: 'Can we test our IVR menu before customers hear it?',
				a: 'Yes. Telephony includes an IVR simulation mode so supervisors can verify routing paths, working hours, and holiday exceptions before publishing.',
			},
		],
		closingTitle: 'Bring your company phone system inside LiwanOS',
		closingLine: 'Contact our sales team to activate Telephony and unite calls, queues, and customer records.',
	},
	{
		slug: 'tasks',
		personaBadge: 'For every employee & team',
		roles: ['Team Lead', 'Operations Manager', 'All Team Members'],
		seoDescription:
			'LiwanOS Tasks: assign work with clear owners, deadlines, priorities, subtasks, attachments, and a unified “My work” view across the platform.',
		subline:
			'Assign clear owners, due dates, priorities, and subtasks, and start every day from one unified “My work” view.',
		highlights: [
			'Every task has a clear owner, priority, status, and due date',
			'Subtasks, file attachments, and contextual comment threads',
			'Flexible views with instant overdue and progress indicators',
			'Unified “My work” hub combining daily tasks, approvals, and meetings',
		],
		screenLabel: 'Task List',
		screenAlt: 'LiwanOS task list showing due dates, status, and assignees',
		detailScreenLabel: 'My Work Page',
		detailScreenAlt: 'LiwanOS My work page gathering items to do, decide, and follow up across apps',
		pains: {
			title: 'Before Tasks, and with it',
			lead: 'Move assignments from passing messages to clear follow-up.',
			rows: [
				{
					before: 'Assignments lost in chats, with no owner and no due date.',
					after: 'Every task has an owner, a due date and a priority, with an instant notification when assigned.',
				},
				{
					before: 'Task files and notes scattered across messages and private devices.',
					after: 'Subtasks, attachments up to 10 MB and comments kept inside the task itself.',
				},
				{
					before: 'Each morning staff check several tools to learn their priorities for the day.',
					after: 'A My work page that gathers Do, Decide and Follow up on one screen.',
				},
			],
		},
		valueTitle: 'Clear accountability for every deliverable',
		valueLead: 'Replace scattered to-do lists and chat reminders with structured team execution.',
		valuePillars: [
			{
				icon: 'square-check',
				title: 'Single clear ownership',
				impact: 'Zero duplicated or forgotten work',
				detail: 'Every task carries one accountable owner, a clear due date, and visible progress for the team.',
			},
			{
				icon: 'layers',
				title: 'Break down complex work',
				impact: 'Subtasks, files & comments together',
				detail: 'Split larger deliverables into trackable subtasks with relevant documents and discussion attached.',
			},
			{
				icon: 'target',
				title: 'One daily hub in “My work”',
				impact: 'Start the day with focus',
				detail: 'Employees see assigned tasks, pending approvals, and upcoming commitments in one unified screen.',
			},
			{
				icon: 'check-circle',
				title: 'Connected to every department',
				impact: 'Same permissions and directory',
				detail: 'Runs inside your company workspace alongside meetings, approvals, and team chat with one login.',
			},
		],
		capabilitiesTitle: 'Simple enough for daily habits, structured enough for teams',
		capabilitiesLead: 'Everything teams need to plan and complete everyday work.',
		capabilities: [
			{
				icon: 'square-check',
				title: 'Tasks with owners, priorities & due dates',
				points: [
					'Create tasks in seconds with clear assignees, priorities, statuses, and deadlines.',
					'Filter instantly by assignee, status, priority, or overdue state.',
				],
			},
			{
				icon: 'clipboard-check',
				title: 'Subtasks, attachments & comments',
				points: [
					'Break multi-step tasks into checkable subtasks to track partial completion.',
					'Keep files and status updates directly inside the task thread instead of chat.',
				],
			},
			{
				icon: 'eye',
				title: 'Flexible views & live indicators',
				points: [
					'Switch smoothly between structured views to review team workload and deadlines.',
					'Spot overdue or blocked items immediately before they delay downstream work.',
				],
			},
			{
				icon: 'zap',
				title: 'Unified “My work” page',
				points: [
					'Brings together personal tasks, meeting recommendations, and pending approvals in one list.',
					'Helps every team member focus on what needs action today.',
				],
			},
		],
		integrationsLead: 'Tasks connects daily execution across Operations, Meetings, Team chat, Support Desk, and Liwan AI.',
		integrations: [
			{
				to: 'meetings',
				role: 'Meeting action items',
				benefit: 'Turn meeting recommendations into tracked tasks with owners and deadlines.',
			},
			{
				to: 'operations',
				role: 'Post-approval execution',
				benefit: 'Follow through on approved internal requests with clear follow-up tasks.',
			},
			{
				to: 'chat',
				role: 'Actionable team discussions',
				benefit: 'Coordinate in Team chat while keeping commitments tracked in Tasks.',
			},
			{
				to: 'ai',
				role: 'Personal work assistant',
				benefit: 'Ask Liwan AI to summarize your open tasks, upcoming deadlines, and pending items.',
			},
		],
		faqs: [
			{
				q: 'Can I see which of my tasks are overdue?',
				a: 'Yes. Each person sees the tasks assigned to them or created by them, with an overdue count. Team-wide filters by assignee, status, priority, and deadline come with Projects.',
			},
			{
				q: 'How does “My work” help employees stay organized?',
				a: '“My work” aggregates an employee’s assigned tasks, meeting follow-ups, and pending approval requests into one daily starting page.',
			},
			{
				q: 'Can tasks hold subtasks, files, and discussion?',
				a: 'Yes. Every task supports subtasks, attachments, and comment threads so all context stays in one place.',
			},
		],
		closingTitle: 'Organize your team’s tasks in one place',
		closingLine: 'Contact our sales team to activate Tasks and bring clarity to everyday work.',
	},
	{
		slug: 'chat',
		personaBadge: 'For internal team communication',
		roles: ['Team Manager', 'Business Owner', 'All Employees'],
		seoDescription:
			'LiwanOS Team chat: direct messages, group chats, and department channels inside your company workspace with admin governance and notification controls.',
		subline:
			'Keep direct messages, groups, and department channels inside your company workspace, separated cleanly from personal messaging apps.',
		highlights: [
			'Direct chats, project groups, and company or department channels',
			'Clear reactions, replies, file sharing, and fast search for past decisions',
			'Notification controls and filtering to protect deep focus',
			'Admin message-deletion policies aligned with company governance',
		],
		screenLabel: 'Channels & Direct Team Chat',
		screenAlt: 'LiwanOS Team chat workspace showing channels, groups, and direct conversations',
		detailScreenLabel: 'Conversation Info & Members',
		detailScreenAlt: 'LiwanOS Team chat conversation panel showing name, notifications, and members',
		pains: {
			title: 'Before Team chat, and with it',
			lead: 'Keep work discussions apart from personal chat groups.',
			rows: [
				{
					before: 'Work discussions mixed with personal conversations on outside apps.',
					after: 'A professional space inside LiwanOS, fully separate from personal phones.',
				},
				{
					before: 'Decisions and shared files lost when someone leaves or moves.',
					after: 'Conversations and attachments managed by the company, with membership control and a message deletion policy.',
				},
				{
					before: 'Notification noise and time wasted hunting for an old file.',
					after: 'Notification and mute controls, instant search, an attachment gallery and pinned messages.',
				},
			],
		},
		valueTitle: 'Faster team coordination without personal-phone noise',
		valueLead: 'Keep internal work conversations owned by the company and right beside your operational tools.',
		valuePillars: [
			{
				icon: 'shield-check',
				title: 'Separate work from personal phones',
				impact: 'Company-owned internal comms',
				detail: 'Move internal team chat off personal apps so work history stays inside your company database.',
			},
			{
				icon: 'messages-square',
				title: 'Faster context in one workspace',
				impact: 'Zero app switching',
				detail: 'Discuss tasks, deals, and customer threads inside the exact platform where work happens.',
			},
			{
				icon: 'search',
				title: 'Instant retrieval of decisions & files',
				impact: 'Nothing buried in chat groups',
				detail: 'Search channels, messages, and shared files in seconds when onboarding or reviewing decisions.',
			},
			{
				icon: 'lock',
				title: 'Admin-controlled governance',
				impact: 'Policy-aligned deletion rules',
				detail: 'Configure company-wide message deletion policies and keep employee offboarding clean.',
			},
		],
		capabilitiesTitle: 'Clean, focused messaging built for companies',
		capabilitiesLead: 'Direct messaging, group chats, and department channels inside your company workspace.',
		capabilities: [
			{
				icon: 'messages-square',
				title: 'Direct messages, groups & channels',
				points: [
					'Run 1-on-1 conversations, focused team groups, and open or private department channels.',
					'Automatically add or remove access as employees join or leave the company.',
				],
			},
			{
				icon: 'message-square-text',
				title: 'Clear, structured interactions',
				points: [
					'Reply directly to specific messages, react quickly, and share files with clear previews.',
					'Keep discussions readable even across busy cross-functional teams.',
				],
			},
			{
				icon: 'search',
				title: 'Fast search & notification control',
				points: [
					'Find past messages, shared attachments, and key decisions quickly.',
					'Filter unread threads and tailor notifications to keep work calm and focused.',
				],
			},
			{
				icon: 'settings',
				title: 'Administrative policy controls',
				points: [
					'Enforce company message-deletion policies directly from workspace settings.',
					'Keep all internal conversations isolated inside your company database.',
				],
			},
		],
		integrationsLead: 'Team chat works seamlessly alongside Tasks, CRM, Customer messages, Meetings, and your unified directory.',
		integrations: [
			{
				to: 'tasks',
				role: 'Align on deliverables',
				benefit: 'Discuss work in Team chat while tracking clear owners and deadlines in Tasks.',
			},
			{
				to: 'crm',
				role: 'Coordinate on active deals',
				benefit: 'Loop managers or finance into deal questions without switching platforms.',
			},
			{
				to: 'inbox',
				role: 'Back-office support for frontline agents',
				benefit: 'Resolve customer escalations internally while frontline agents reply in Customer messages.',
			},
			{
				to: 'meetings',
				role: 'Pre- and post-meeting coordination',
				benefit: 'Keep agenda prep and follow-up discussions organized right next to formal minutes.',
			},
		],
		faqs: [
			{
				q: 'Can we create channels for specific departments?',
				a: 'Yes. Team chat supports direct messages, groups, and named channels. Each one is visible only to its members.',
			},
			{
				q: 'What happens to company chat history when an employee leaves?',
				a: 'Because Team chat runs inside your company’s isolated database, revoking the user’s account removes their access while preserving company channels and history.',
			},
			{
				q: 'Can admins control whether users can delete messages?',
				a: 'Yes. Workspace administrators can configure the company’s message deletion policy directly in settings.',
			},
		],
		closingTitle: 'Move your team into a calm, company-owned workspace',
		closingLine: 'Contact our sales team to activate Team chat for your company workspace.',
	},
	{
		slug: 'meetings',
		personaBadge: 'For leadership, departments & committees',
		roles: ['Executive Leadership', 'Department Heads', 'Committee Secretaries'],
		seoDescription:
			'LiwanOS Meetings: conflict-free scheduling, recurring series, structured minutes with PDF export, tracked recommendations, and 8 notification types.',
		subline:
			'Schedule meetings and recurring series without conflicts, capture formal PDF minutes, and track every decision to completion.',
		highlights: [
			'Conflict-free scheduling and recurring committee or team series',
			'Flexible or structured meeting minutes with clean print and PDF export',
			'Action recommendations with assigned owners, due dates, and a dedicated tracking page',
			'8 notification types, configurable pre-meeting reminders, and custom reference prefixes',
		],
		screenLabel: 'Meetings List',
		screenAlt: 'LiwanOS Meetings list showing upcoming and completed meetings with their status',
		detailScreenLabel: 'Meeting Details',
		detailScreenAlt: 'LiwanOS Meetings page for a completed meeting with attendees, agenda, minutes, and recommendations tabs',
		pains: {
			title: 'Before Meetings, and with it',
			lead: 'Save meeting time and turn decisions into follow-up work.',
			rows: [
				{
					before: 'Appointments clash and sessions run with no agenda or secretary.',
					after: 'Scheduling that prevents clashes for the organizer, with attendees and a secretary under a reference number.',
				},
				{
					before: 'Minutes arrive late in scattered files, or are never formally recorded.',
					after: 'Free-form or structured minutes with up to 100 topics, saved as a fixed version and exported as PDF.',
				},
				{
					before: 'Recommendations are forgotten as soon as the meeting ends, until the next session.',
					after: 'Each recommendation has an owner, a date and a priority, with a follow-up page and overdue alerts.',
				},
			],
		},
		valueTitle: 'Turn meetings into documented decisions that actually get executed',
		valueLead: 'End forgotten verbal agreements with formal minutes and tracked follow-through.',
		valuePillars: [
			{
				icon: 'check-circle',
				title: 'Decisions become tracked actions',
				impact: 'Every recommendation has an owner',
				detail: 'Assign owners and deadlines to every meeting decision and monitor completion from one tracking view.',
			},
			{
				icon: 'file-text',
				title: 'Formal minutes ready for PDF',
				impact: 'Executive-grade documentation',
				detail: 'Write freeform or structured agenda minutes with custom reference numbers and export clean PDFs instantly.',
			},
			{
				icon: 'calendar',
				title: 'Disciplined recurring cadence',
				impact: 'Conflict-free committee schedules',
				detail: 'Set up weekly leadership or monthly committee series with automatic reminders ahead of every session.',
			},
			{
				icon: 'zap',
				title: 'Timely notifications and reminders',
				impact: '8 notification types built in',
				detail: 'Notify attendees on invitations, updates, minutes publication, and assigned recommendations automatically.',
			},
		],
		capabilitiesTitle: 'From agenda to signed-off execution',
		capabilitiesLead: 'Designed for leadership meetings, committees, and operational reviews.',
		capabilities: [
			{
				icon: 'calendar',
				title: 'Conflict-free scheduling & recurring series',
				points: [
					'Schedule one-off sessions or recurring series, and prevent double-booking the organizer.',
					'Configure scheduling permissions and automatic custom reference prefixes.',
				],
			},
			{
				icon: 'file-text',
				title: 'Flexible or structured minutes & PDF export',
				points: [
					'Document attendance, agenda topics, discussions, and formal resolutions clearly.',
					'Export clean, print-ready PDF minutes with consistent company formatting.',
				],
			},
			{
				icon: 'clipboard-check',
				title: 'Recommendations & follow-up page',
				points: [
					'Log recommendations with clear assignees and target dates directly inside the minutes.',
					'Track open, in-progress, and completed decisions across meetings from one dedicated page.',
				],
			},
			{
				icon: 'zap',
				title: '8 notification types & smart reminders',
				points: [
					'Keep attendees informed on invitations, updates, minutes publication, and recommendation assignments.',
					'Customize default pre-meeting reminder timing to fit your team culture.',
				],
			},
		],
		integrationsLead: 'Meetings connects directly with Tasks, Documents, Team chat, Projects, and Liwan AI.',
		integrations: [
			{
				to: 'tasks',
				role: 'Execute recommendations',
				benefit: 'Follow up on assigned meeting decisions directly inside everyday team task workflows.',
			},
			{
				to: 'documents',
				role: 'Archive formal records',
				benefit: 'Keep supporting presentations and reference files organized with permissions in Documents.',
			},
			{
				to: 'chat',
				role: 'Quick coordination',
				benefit: 'Coordinate agenda inputs and updates with attendees inside Team chat.',
			},
			{
				to: 'ai',
				role: 'Meetings & work agent',
				benefit: 'Ask Liwan AI about your upcoming meetings and open recommendations within your permissions.',
			},
		],
		faqs: [
			{
				q: 'Can we export official meeting minutes as PDF?',
				a: 'Yes. Meetings supports both flexible and structured minutes with custom reference numbers and clean print/PDF export.',
			},
			{
				q: 'How do we make sure meeting decisions don’t get forgotten?',
				a: 'Every decision is recorded as a recommendation with an owner and due date, tracked continuously on a dedicated follow-up page.',
			},
			{
				q: 'Does Meetings support recurring committee or team schedules?',
				a: 'Yes. Schedule recurring series of up to 60 meetings, prevent double-booking the organizer, and set how many hours ahead the reminder goes out.',
			},
		],
		closingTitle: 'Run meetings that end in real execution',
		closingLine: 'Contact our sales team to activate Meetings and bring structured minutes and follow-ups to your teams.',
	},
	{
		slug: 'documents',
		personaBadge: 'For company files, contracts & compliance',
		roles: ['Admin Manager', 'Compliance Officer', 'Department Heads'],
		seoDescription:
			'LiwanOS Documents: central company repository with per-document permissions, version history, edit locking, expiry dates and filters, and safe archiving.',
		subline:
			'Store company policies, contracts, and official files with per-document permissions, versions, edit locks, and expiry dates and filters.',
		highlights: [
			'Structured folders, tags, and fast search across company files',
			'Per-document access control: company-wide or named users (read-only / read & edit)',
			'Version history, edit locking to prevent conflicts, and safe archiving',
			'Expiry dates and filters for contracts, licenses, and official certificates',
		],
		screenLabel: 'Company Document Library',
		screenAlt: 'LiwanOS Documents library showing files, access scope, and expiry dates',
		detailScreenLabel: 'Document Page & Files',
		detailScreenAlt: 'LiwanOS Documents page showing content, attached files, and the manage access button',
		pains: {
			title: 'Before Documents, and with it',
			lead: 'Keep company files in one reference instead of conflicting copies.',
			rows: [
				{
					before: 'Conflicting copies, and two people editing the same file at once.',
					after: 'Upload an update as a new version, keep the previous one, and use edit locks to stop simultaneous changes.',
				},
				{
					before: 'Sensitive documents open to everyone or kept on personal devices.',
					after: 'Permissions per document: company-wide, or specific people with read-only or read and edit access.',
				},
				{
					before: 'Contracts, licences and records that expire without anyone watching.',
					after: 'An expiry date on each document, with indicators and filters for valid, expired and expiring soon.',
				},
			],
		},
		valueTitle: 'One trusted, governed source of truth for every file',
		valueLead: 'Stop hunting through email attachments and chat threads for the latest contract or license.',
		valuePillars: [
			{
				icon: 'file-text',
				title: 'One approved version',
				impact: 'Version history',
				detail: 'Keep every revision safely logged so teams always open the latest approved document.',
			},
			{
				icon: 'lock',
				title: 'Granular per-document access',
				impact: 'Read-only or read & edit',
				detail: 'Share a policy company-wide or restrict sensitive contracts to named individuals with exact permissions.',
			},
			{
				icon: 'clock',
				title: 'Expiry visibility',
				impact: 'Never miss a renewal date',
				detail: 'Attach expiry dates to commercial registrations, licenses, and contracts with clear status indicators.',
			},
			{
				icon: 'shield-check',
				title: 'Edit locking & safe archiving',
				impact: 'Zero overwrite conflicts',
				detail: 'Lock files during active edits to prevent clashes and archive outdated records without losing history.',
			},
		],
		capabilitiesTitle: 'Built for operational document control',
		capabilitiesLead: 'Centralized permissions, version control, edit locking, and expiry tracking.',
		capabilities: [
			{
				icon: 'search',
				title: 'Organized library, tags & fast search',
				points: [
					'Structure company documents by department, tags, and metadata for instant lookup.',
					'Find approved policies, templates, and contracts in seconds.',
				],
			},
			{
				icon: 'lock',
				title: 'Per-document permissions',
				points: [
					'Publish files to the entire company or restrict access to selected individuals.',
					'Assign “Read only” or “Read & edit” rights independently on every file.',
				],
			},
			{
				icon: 'file-pen',
				title: 'Version history, edit lock & archiving',
				points: [
					'Upload an update as a new version and the previous one stays available.',
					'Lock documents while editing to prevent simultaneous overwrite conflicts.',
				],
			},
			{
				icon: 'calendar',
				title: 'Expiry tracking & status indicators',
				points: [
					'Record expiration dates for official documents, vendor contracts, and certifications.',
					'Spot upcoming renewals early before compliance deadlines lapse.',
				],
			},
		],
		integrationsLead: 'Documents serves as the unified file repository across Operations, CRM, HR, Support Desk, Meetings, and Liwan AI.',
		integrations: [
			{
				to: 'operations',
				role: 'Attachments for approval requests',
				benefit: 'Link contracts, quotes, and official forms directly to internal approval workflows.',
			},
			{
				to: 'crm',
				role: 'Customer & deal files',
				benefit: 'Keep proposals and client paperwork organized in your company repository.',
			},
			{
				to: 'meetings',
				role: 'Minutes & board packs',
				benefit: 'Store supporting presentations and formal PDF records with clear permissions.',
			},
			{
				to: 'ai',
				role: 'PDF reading & summarization',
				benefit: 'Soon: read and summarize PDF documents directly inside Liwan AI.',
				claim: 'aiPdfReading',
			},
		],
		soon: [
			{
				claim: 'aiPdfReading',
				title: 'Soon: Read & summarize PDFs with Liwan AI',
				line: 'Soon: ask Liwan AI to read PDF documents, extract key points, and answer questions securely.',
			},
		],
		faqs: [
			{
				q: 'Can we restrict a sensitive contract to only two people?',
				a: 'Yes. Every document can be shared company-wide or restricted to specific named users with either “Read only” or “Read & edit” permissions.',
			},
			{
				q: 'What happens if two employees try to update the same file?',
				a: 'Documents supports edit locking during updates and keeps the previous version when you upload an update as a new version.',
			},
			{
				q: 'Can Documents track expiring licenses and contracts?',
				a: 'Yes. You can add expiry dates to any document and monitor upcoming expirations via clear status indicators.',
			},
		],
		closingTitle: 'Bring order and governance to every company file',
		closingLine: 'Contact our sales team to activate Documents and organize your company files and versions.',
	},
	{
		slug: 'operations',
		personaBadge: 'For internal requests & approvals',
		roles: ['Operations Director', 'General Manager', 'Department Heads & Staff'],
		seoDescription:
			'LiwanOS Operations: customizable multi-stage approval workflows up to 20 steps, no self-approval rule, full audit trail, and instant status notifications.',
		subline:
			'Run internal requests and multi-stage approvals up to 20 steps with no self-approval, instant status visibility, and a complete audit trail.',
		highlights: [
			'Custom approval workflows with up to 20 sequential stages and named reviewers',
			'Built-in no self-approval rule: no user can approve their own request',
			'Workflow versioning that lets you update flows without breaking in-flight requests',
			'Complete audit trail of approvals, rejections, returns, comments, and attachments',
		],
		screenLabel: 'Request & Approval Stages',
		screenAlt: 'LiwanOS Operations request page showing details, approval stages, and request history',
		detailScreenLabel: 'Request Tracking',
		detailScreenAlt: 'LiwanOS Operations tracking screen showing company requests and their status',
		pains: {
			title: 'Before Operations, and with it',
			lead: 'Move approvals from paper and messages into controlled workflows.',
			rows: [
				{
					before: 'Purchase requests and approvals get lost between chats and paper forms.',
					after: 'Every request is submitted in order, with a title, description and attachments, along the approved path.',
				},
				{
					before: 'Nobody knows where a request stopped, so hours go on chasing.',
					after: 'Live clarity on the stage and the reviewer through My requests, Awaiting me and Company tracking.',
				},
				{
					before: 'No audit trail showing who approved a request, when and why.',
					after: 'A full audit trail with comments and attachments, and automatic blocking of self-approval.',
				},
			],
		},
		valueTitle: 'Governance and speed for every internal request',
		valueLead: 'Replace paper forms, email chains, and verbal approvals with transparent, auditable workflows.',
		valuePillars: [
			{
				icon: 'shield-check',
				title: 'Enforced separation of duties',
				impact: 'Zero self-approval allowed',
				detail: 'The system enforces strict governance automatically—no employee or manager can approve their own submission.',
			},
			{
				icon: 'eye',
				title: 'Live status on every request',
				impact: 'No more chasing signatures',
				detail: 'Requesters and managers see immediately which stage a request sits in and whose decision is pending.',
			},
			{
				icon: 'clipboard-check',
				title: 'Complete audit trail',
				impact: 'Every decision documented',
				detail: 'Record every approval, rejection, return for revision, comment, and attachment with timestamps.',
			},
			{
				icon: 'zap',
				title: 'Safe workflow versioning',
				impact: 'Up to 20 stages per workflow',
				detail: 'Update approval stages as your policies evolve without interrupting requests already in progress.',
			},
		],
		capabilitiesTitle: 'Flexible approval engine built for real company policies',
		capabilitiesLead: 'Model procurement, administrative, HR, or operational sign-offs without coding.',
		capabilities: [
			{
				icon: 'git-branch',
				title: 'Custom flows up to 20 stages',
				points: [
					'Design multi-step approval workflows with named reviewers and flexible approval rules per stage.',
					'Publish new workflow versions safely without interrupting requests already in progress.',
				],
			},
			{
				icon: 'clipboard-check',
				title: 'Clear request lifecycle',
				points: [
					'Submit requests with structured details and attachments, and track every stage in real time.',
					'Approve, reject, or return requests for edits with mandatory context and comments.',
				],
			},
			{
				icon: 'shield-check',
				title: 'Auditable decisions & no self-approval',
				points: [
					'Enforces the no self-approval rule automatically across every role in the company.',
					'Maintains an immutable decision trail ready for internal and executive review.',
				],
			},
			{
				icon: 'zap',
				title: 'Unified notifications & follow-up',
				points: [
					'Alert reviewers instantly when a request reaches their stage.',
					'Surface pending approvals inside each reviewer’s “My work” queue so decisions never stall.',
				],
			},
		],
		integrationsLead: 'Operations connects formal approvals with Tasks, Documents, Team chat, HR, Projects, and Liwan AI.',
		integrations: [
			{
				to: 'tasks',
				role: 'Unified “My work” queue',
				benefit: 'Pending approval decisions appear right beside daily tasks so managers act promptly.',
			},
			{
				to: 'documents',
				role: 'Supporting files & contracts',
				benefit: 'Attach versioned company documents directly to requests for reviewer sign-off.',
			},
			{
				to: 'chat',
				role: 'Clarify requests rapidly',
				benefit: 'Coordinate with stakeholders in Team chat while keeping official decisions logged in Operations.',
			},
			{
				to: 'ai',
				role: 'Pending approvals overview',
				benefit: 'Ask Liwan AI which requests are awaiting your review or what status your submissions hold.',
			},
		],
		faqs: [
			{
				q: 'Can a manager accidentally approve their own request?',
				a: 'No. Operations enforces a strict no self-approval rule—no user, regardless of seniority, can approve a request they submitted.',
			},
			{
				q: 'What happens to active requests if we edit a workflow?',
				a: 'Workflow versioning ensures in-flight requests continue smoothly on the version they started with, while new submissions follow the updated flow.',
			},
			{
				q: 'How many stages can an approval workflow have?',
				a: 'You can build custom workflows with up to 20 sequential stages, complete with named reviewers, comments, attachments, and full audit logs.',
			},
		],
		closingTitle: 'Eliminate paper chases with auditable approvals',
		closingLine: 'Contact our sales team to activate Operations and launch structured approval workflows across your departments.',
	},
	{
		slug: 'ai',
		personaBadge: 'For every employee, with their permissions',
		roles: ['Every Employee & Team', 'Department Heads', 'System Administrator'],
		seoDescription:
			'Liwan AI: built-in Arabic and English assistant across LiwanOS apps. Works strictly within each user’s permissions, masks sensitive data, and requires confirmation before any change.',
		subline:
			'Built directly into LiwanOS for every authorized employee, answering from live company data with sources, respecting permissions, and masking sensitive fields.',
		highlights: [
			'Dedicated specialist agents across every enabled app, plus Setup & Guide assistants',
			'Strictly enforces each user’s exact permissions; never acts without explicit confirmation',
			'Automatic outbound masking of national IDs, bank accounts, and salaries before model calls',
			'Full admin control over agents, tools, activation consent, and action audit logs',
		],
		screenLabel: 'Liwan AI Conversation & Sources',
		screenAlt: 'Liwan AI answering a question about upcoming tasks with links to its source records',
		detailScreenLabel: 'Agent & Tool Controls',
		detailScreenAlt: 'Liwan AI agent settings showing the on/off switch, read-only mode, allowed roles, and each tool status',
		pains: {
			title: 'Before Liwan AI, and with it',
			lead: 'Generic tools with no context, or an assistant built in with your permissions.',
			rows: [
				{
					before: 'Switching between several screens to follow tasks, opportunities or projects.',
					after: 'One question in Arabic gathers the answer from your apps, with its sources.',
				},
				{
					before: 'Complicated settings and slow training for new staff.',
					after: 'The setup agent proposes a change for your approval, and the guide agent explains the steps.',
				},
				{
					before: 'Pasting company data into generic tools with no oversight.',
					after: 'An assistant inside your system, bound by your permissions, with sensitive data masked automatically.',
				},
			],
		},
		valueTitle: 'Practical, governed AI built for real company operations',
		valueLead: 'Empower every team with fast answers and setup guidance while IT keeps full control over permissions and privacy.',
		valuePillars: [
			{
				icon: 'sparkles',
				title: 'Instant answers with sources',
				impact: 'Works from any screen',
				detail: 'Query CRM deals, projects, HR balances, Finance summaries, tickets, and daily work directly inside your workspace.',
			},
			{
				icon: 'settings',
				title: 'Built-in Setup & Guide assistants',
				impact: 'Faster onboarding & configuration',
				detail: 'Check workspace readiness, learn platform workflows, and apply guided configuration changes only after your confirmation.',
			},
			{
				icon: 'shield-check',
				title: 'Privacy & governance by design',
				impact: 'Off by default · revocable consent',
				detail: 'Disabled until an authorized admin signs activation consent; enforces user permissions, masks sensitive fields, and keeps employee chats private.',
			},
			{
				icon: 'clipboard-check',
				title: 'Full admin control',
				impact: 'Agent switches and audit logs',
				detail: 'Enable or disable individual agents and tools by role, review the action audit log, or connect your own model provider API key.',
			},
		],
		capabilitiesTitle: 'Built into your daily workflow, never a bolted-on chatbot',
		capabilitiesLead: 'Specialist agents, enterprise guardrails, and clear governance controls.',
		capabilities: [
			{
				icon: 'layers',
				title: 'Specialist agents for every enabled app',
				points: [
					'Dedicated agents for Sales/CRM, Projects, HR, Finance (strictly read-only), Support Desk, and My work (Tasks, Meetings & Operations).',
					'Works seamlessly from any page inside LiwanOS with cited answers drawn from live records.',
				],
			},
			{
				icon: 'settings',
				title: 'Setup & Guide assistants included',
				points: [
					'Diagnose workspace readiness and explain features in plain language directly inside chat.',
					'Propose configuration updates clearly and apply changes only after your explicit approval.',
				],
			},
			{
				icon: 'shield-check',
				title: 'Security & privacy guardrails',
				points: [
					'Off by default until an authorized company representative signs activation consent (revocable anytime).',
					'Outbound screening masks national IDs, bank accounts, and salaries; employee chats remain private while admins see usage metrics and action audit logs.',
				],
			},
			{
				icon: 'clipboard-check',
				title: 'Granular agent controls and audit logs',
				points: [
					'Enable, disable, or restrict individual agents and tools by role with a full action audit log.',
					'Option to connect your company’s own model API key under the same governance controls.',
				],
			},
		],
		integrationsLead: 'Liwan AI spans every enabled module in your isolated workspace, strictly respecting each user’s access rights.',
		integrations: [
			{
				to: 'crm',
				role: 'Sales & setup agent',
				benefit: 'Search opportunities and quotations with sources, and propose stage configurations for your approval.',
			},
			{
				to: 'projects',
				role: 'Projects agent',
				benefit: 'Surface project health, upcoming milestones, overdue tasks, and delivery indicators.',
			},
			{
				to: 'hr',
				role: 'HR agent',
				benefit: 'Answer leave balance and team attendance queries with automatic sensitive-data masking.',
			},
			{
				to: 'finance',
				role: 'Finance agent (read-only)',
				benefit: 'Summarize invoices, receivables, and financial reports for authorized users without any automated edits.',
			},
			{
				to: 'helpdesk',
				role: 'Support Desk agent',
				benefit: 'Review open tickets, SLA timers, and response priorities for support teams.',
			},
			{
				to: 'tasks',
				role: 'My work agent (Tasks, Meetings & Operations)',
				benefit: 'Pull together your open tasks, upcoming meetings, and pending approvals in one answer.',
			},
		],
		soon: [
			{
				claim: 'aiReplySuggestion',
				title: 'Soon: Conversation summaries & reply suggestions',
				line: 'Soon: summarize Customer messages threads and suggest replies for agent review before sending.',
			},
			{
				claim: 'aiFormDrafts',
				title: 'Soon: Draft forms from natural descriptions',
				line: 'Soon: turn plain descriptions into draft records that you review and save yourself.',
			},
			{
				claim: 'aiReports',
				title: 'Soon: On-demand structured reports',
				line: 'Soon: generate clean analytical summaries across your enabled apps on request.',
			},
			{
				claim: 'aiPdfReading',
				title: 'Soon: Read & summarize PDF files',
				line: 'Soon: inspect PDF documents and answer questions securely inside chat.',
			},
			{
				claim: 'aiExcelImport',
				title: 'Soon: Assisted Excel data import',
				line: 'Soon: map Excel columns and flag errors before importing rows into your apps.',
			},
		],
		faqs: [
			{
				q: 'How do we activate Liwan AI for our company?',
				a: 'Agree Liwan AI activation with our sales team as part of your workspace setup. Once an authorized admin signs activation consent, your team controls which roles, agents, and tools are enabled.',
			},
			{
				q: 'Can admins read employees’ private AI chats?',
				a: 'No. Every employee’s conversations and personal memory stay private to them; administrators view aggregated usage statistics and the action audit log only.',
			},
			{
				q: 'Can Liwan AI change company settings or records on its own?',
				a: 'Never. Liwan AI presents its proposed change and impact, or prepares a draft, and applies nothing until you explicitly confirm.',
			},
		],
		closingTitle: 'Give every employee governed AI across their work',
		closingLine: 'Contact our sales team to activate Liwan AI across your apps with strict permissions and privacy.',
	},
];

const BY_SLUG = new Map(APPS_EN.map((item) => [item.slug, item]));

export function getAppPageEn(slug: string): EnAppPageData | undefined {
	return BY_SLUG.get(slug);
}

export function getAllAppPagesEn(): EnAppPageData[] {
	return APPS_EN;
}
