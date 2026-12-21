// Concise, verified, outcome-driven English content for all 15 LiwanOS applications.
// Every capability, persona, cross-app integration, and AI governance detail mirrors the
// verified Arabic pages and respects src/config/claims.ts strictly.
// Strictly obeys claim states.
import type { IconName } from '../brand/icons';
import { claim, type ClaimName } from '../config/claims';

export interface EnCapability {
	icon: IconName;
	title: string;
	points: string[];
}

export interface EnIntegration {
	to: string;
	role: string;
	claim?: ClaimName;
}

export interface EnSoonItem {
	claim: ClaimName;
	title: string;
}

export interface EnFaq {
	q: string;
	a: string;
}

export interface EnAppPageData {
	slug: string;
	personaBadge: string;
	screenLabel: string;
	screenAlt: string;
	detailScreenLabel: string;
	detailScreenAlt: string;
	capabilities: EnCapability[];
	integrations: EnIntegration[];
	soon?: EnSoonItem[];
	faqs: EnFaq[];
}

const APPS_EN: EnAppPageData[] = [
	{
		slug: 'crm',
		personaBadge: 'For sales teams & managers',
		screenLabel: 'Opportunities & Pipeline Board',
		screenAlt: 'LiwanOS CRM opportunities board and pipeline stages',
		detailScreenLabel: 'Follow-up Dashboard & Lead Sources',
		detailScreenAlt: 'LiwanOS CRM dashboard showing calls due, team figures, and conversion by source',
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
		integrations: [
			{
				to: 'sales',
				role: 'Quotations & sales orders',
			},
			{
				to: 'inbox',
				role: 'Customer conversations',
				claim: 'conversationToOpportunity',
			},
			{
				to: 'helpdesk',
				role: 'Commercial requests from support',
			},
			{
				to: 'ai',
				role: 'Sales agent with your permissions',
			},
		],
		soon: [
			{
				claim: 'conversationToOpportunity',
				title: 'Convert inbox conversations to deals',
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
	},
	{
		slug: 'inbox',
		personaBadge: 'For customer service & sales teams',
		screenLabel: 'Shared Customer Inbox',
		screenAlt: 'LiwanOS Customer messages shared inbox with a WhatsApp conversation and an internal note',
		detailScreenLabel: 'Message Reports & Response Time',
		detailScreenAlt: 'LiwanOS Customer messages reports showing conversations, first response time, satisfaction, and volume',
		capabilities: [
			{
				icon: 'messages-square',
				title: 'Official multi-channel inbox',
				points: [
					...(claim('whatsapp') === 'available'
						? ['Connect WhatsApp Business through Meta Cloud API. Meta bills you for marketing messages.']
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
					'Save replies to common questions.',
					'Set business hours and automatic greetings.',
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
		integrations: [
			{
				to: 'helpdesk',
				role: 'Escalate to Support Desk',
			},
			{
				to: 'crm',
				role: 'Capture sales opportunities',
				claim: 'conversationToOpportunity',
			},
			{
				to: 'chat',
				role: 'Internal team coordination',
			},
			{
				to: 'ai',
				role: 'AI summaries & reply suggestions',
				claim: 'aiReplySuggestion',
			},
		],
		soon: [
			{
				claim: 'telegram',
				title: 'Telegram channel',
			},
			{
				claim: 'email',
				title: 'Shared email channel',
			},
			{
				claim: 'conversationToOpportunity',
				title: 'One-click deal creation',
			},
			{
				claim: 'aiReplySuggestion',
				title: 'Liwan AI reply suggestions',
			},
		],
		faqs: [
			{
				q: 'Who bills us for WhatsApp messages?',
				a: 'Meta bills your business account directly for applicable messaging fees.',
			},
			{
				q: 'Can multiple agents reply from the same WhatsApp number simultaneously?',
				a: 'Yes. Assign conversations by department and share internal notes in the inbox.',
			},
			{
				q: 'Are Telegram and Email channels available today?',
				a: 'WhatsApp Business and TikTok Business are available today. Telegram and shared email channels are coming soon to the same inbox.',
			},
		],
	},
	{
		slug: 'projects',
		personaBadge: 'For project managers & PMOs',
		screenLabel: 'Projects Portfolio',
		screenAlt: 'LiwanOS Projects portfolio showing health, progress, and time remaining',
		detailScreenLabel: 'Risk & Issue Register',
		detailScreenAlt: 'LiwanOS Projects risk and issue register with priority, score, and owner',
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
		integrations: [
			{
				to: 'finance',
				role: 'Budgets & project costs',
			},
			{
				to: 'operations',
				role: 'Formal approvals',
			},
			{
				to: 'meetings',
				role: 'Steering committee minutes',
			},
			{
				to: 'ai',
				role: 'Projects agent',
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
	},
	{
		slug: 'hr',
		personaBadge: 'For HR teams & every employee',
		screenLabel: 'Employee Directory',
		screenAlt: 'LiwanOS HR & Payroll employee directory with departments, managers, and status',
		detailScreenLabel: 'Monthly Payroll Run',
		detailScreenAlt: 'LiwanOS HR & Payroll approved monthly run showing net pay, deductions, and bank and WPS files',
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
		integrations: [
			{
				to: 'finance',
				role: 'Payroll accounting entries',
			},
			{
				to: 'documents',
				role: 'Contracts & expiry dates',
			},
			{
				to: 'operations',
				role: 'Multi-step HR approvals',
			},
			{
				to: 'ai',
				role: 'HR agent with automatic privacy masking',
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
	},
	{
		slug: 'finance',
		personaBadge: 'For CFOs, accountants & owners',
		screenLabel: 'Customer Invoices',
		screenAlt: 'LiwanOS Finance customer invoices with posting and payment status',
		detailScreenLabel: 'Financial Overview',
		detailScreenAlt: 'LiwanOS Finance overview showing receivables, payables, and drafts that need attention',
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
		integrations: [
			{
				to: 'sales',
				role: 'Direct invoicing from orders',
			},
			{
				to: 'hr',
				role: 'Payroll alignment',
			},
			{
				to: 'projects',
				role: 'Project cost centers & budgets',
			},
			{
				to: 'ai',
				role: 'Read-only Finance agent',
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
	},
	{
		slug: 'sales',
		personaBadge: 'For sales reps & commercial ops',
		screenLabel: 'Quotations & Sales Orders',
		screenAlt: 'LiwanOS Sales quotations list, statuses, and confirmed sales orders',
		detailScreenLabel: 'Sales Order Details',
		detailScreenAlt: 'LiwanOS Sales confirmed order showing lines, totals, and invoicing status',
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
		integrations: [
			{
				to: 'crm',
				role: 'Pipeline to quotation',
			},
			{
				to: 'finance',
				role: 'Orders to invoices',
			},
			{
				to: 'helpdesk',
				role: 'Billable support work',
			},
			{
				to: 'ai',
				role: 'Sales insights via Liwan AI',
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
				a: 'Your payment provider charges transaction fees under your agreement with it.',
			},
		],
	},
	{
		slug: 'appointments',
		personaBadge: 'For clinics, service centers & sales',
		screenLabel: 'Appointments Calendar',
		screenAlt: 'LiwanOS Appointments monthly calendar showing customer bookings',
		detailScreenLabel: 'Appointment Types',
		detailScreenAlt: 'LiwanOS Appointments list of appointment types with duration, slot length, and location',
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
		integrations: [
			{
				to: 'crm',
				role: 'Sales consultations',
			},
			{
				to: 'inbox',
				role: 'Share booking links in chat',
			},
			{
				to: 'meetings',
				role: 'Internal vs. external calendars',
			},
			{
				to: 'platform',
				role: 'Unified permissions & isolated data',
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
	},
	{
		slug: 'helpdesk',
		personaBadge: 'For support & customer success teams',
		screenLabel: 'Support Ticket Queue',
		screenAlt: 'LiwanOS Support Desk open tickets with stage, priority, and assignee',
		detailScreenLabel: 'Ticket Details',
		detailScreenAlt: 'LiwanOS Support Desk ticket page with details, duplicate merging, and follow-up tasks',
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
					'Notify customers when ticket status changes.',
				],
			},
		],
		integrations: [
			{
				to: 'inbox',
				role: 'Chat to ticket',
			},
			{
				to: 'crm',
				role: 'Commercial opportunity link',
			},
			{
				to: 'sales',
				role: 'Quote billable service',
			},
			{
				to: 'ai',
				role: 'Support Desk agent',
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
	},
	{
		slug: 'telephony',
		personaBadge: 'For contact centers, sales & support',
		screenLabel: 'Call Log',
		screenAlt: 'LiwanOS Telephony call log with direction, agent, wait time, and duration',
		detailScreenLabel: 'Queue Performance',
		detailScreenAlt: 'LiwanOS Telephony report showing queue and agent performance',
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
		integrations: [
			{
				to: 'crm',
				role: 'Caller context for sales',
			},
			{
				to: 'helpdesk',
				role: 'Faster support resolution',
			},
			{
				to: 'inbox',
				role: 'Voice + messaging together',
			},
			{
				to: 'platform',
				role: 'Unified access & isolated storage',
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
	},
	{
		slug: 'tasks',
		personaBadge: 'For every employee & team',
		screenLabel: 'Task List',
		screenAlt: 'LiwanOS task list showing due dates, status, and assignees',
		detailScreenLabel: 'My Work Page',
		detailScreenAlt: 'LiwanOS My work page gathering items to do, decide, and follow up across apps',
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
		integrations: [
			{
				to: 'meetings',
				role: 'Meeting action items',
			},
			{
				to: 'operations',
				role: 'Post-approval execution',
			},
			{
				to: 'chat',
				role: 'Actionable team discussions',
			},
			{
				to: 'ai',
				role: 'Personal work assistant',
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
	},
	{
		slug: 'chat',
		personaBadge: 'For internal team communication',
		screenLabel: 'Channels & Direct Team Chat',
		screenAlt: 'LiwanOS Team chat workspace showing channels, groups, and direct conversations',
		detailScreenLabel: 'Conversation Info & Members',
		detailScreenAlt: 'LiwanOS Team chat conversation panel showing name, notifications, and members',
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
		integrations: [
			{
				to: 'tasks',
				role: 'Align on deliverables',
			},
			{
				to: 'crm',
				role: 'Coordinate on active deals',
			},
			{
				to: 'inbox',
				role: 'Back-office support for frontline agents',
			},
			{
				to: 'meetings',
				role: 'Pre- and post-meeting coordination',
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
	},
	{
		slug: 'meetings',
		personaBadge: 'For leadership, departments & committees',
		screenLabel: 'Meetings List',
		screenAlt: 'LiwanOS Meetings list showing upcoming and completed meetings with their status',
		detailScreenLabel: 'Meeting Details',
		detailScreenAlt: 'LiwanOS Meetings page for a completed meeting with attendees, agenda, minutes, and recommendations tabs',
		capabilities: [
			{
				icon: 'calendar',
				title: 'Scheduling and recurring meetings',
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
		integrations: [
			{
				to: 'tasks',
				role: 'Execute recommendations',
			},
			{
				to: 'documents',
				role: 'Archive formal records',
			},
			{
				to: 'chat',
				role: 'Quick coordination',
			},
			{
				to: 'ai',
				role: 'Meetings & work agent',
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
	},
	{
		slug: 'documents',
		personaBadge: 'For company files, contracts & compliance',
		screenLabel: 'Company Document Library',
		screenAlt: 'LiwanOS Documents library showing files, access scope, and expiry dates',
		detailScreenLabel: 'Document Page & Files',
		detailScreenAlt: 'LiwanOS Documents page showing content, attached files, and the manage access button',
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
		integrations: [
			{
				to: 'operations',
				role: 'Attachments for approval requests',
			},
			{
				to: 'crm',
				role: 'Customer & deal files',
			},
			{
				to: 'meetings',
				role: 'Minutes & board packs',
			},
			{
				to: 'ai',
				role: 'PDF reading & summarization',
				claim: 'aiPdfReading',
			},
		],
		soon: [
			{
				claim: 'aiPdfReading',
				title: 'Read & summarize PDFs with Liwan AI',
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
	},
	{
		slug: 'operations',
		personaBadge: 'For internal requests & approvals',
		screenLabel: 'Request & Approval Stages',
		screenAlt: 'LiwanOS Operations request page showing details, approval stages, and request history',
		detailScreenLabel: 'Request Tracking',
		detailScreenAlt: 'LiwanOS Operations tracking screen showing company requests and their status',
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
					'Show pending approvals in each reviewer’s “My work” queue.',
				],
			},
		],
		integrations: [
			{
				to: 'tasks',
				role: 'Unified “My work” queue',
			},
			{
				to: 'documents',
				role: 'Supporting files & contracts',
			},
			{
				to: 'chat',
				role: 'Clarify requests rapidly',
			},
			{
				to: 'ai',
				role: 'Pending approvals overview',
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
	},
	{
		slug: 'ai',
		personaBadge: 'For every employee, with their permissions',
		screenLabel: 'Liwan AI Conversation & Sources',
		screenAlt: 'Liwan AI answering a question about upcoming tasks with links to its source records',
		detailScreenLabel: 'Agent & Tool Controls',
		detailScreenAlt: 'Liwan AI agent settings showing the on/off switch, read-only mode, allowed roles, and each tool status',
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
					'Screening masks national IDs, bank accounts and salaries before sending data to the model provider.',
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
		integrations: [
			{
				to: 'crm',
				role: 'Sales & setup agent',
			},
			{
				to: 'projects',
				role: 'Projects agent',
			},
			{
				to: 'hr',
				role: 'HR agent',
			},
			{
				to: 'finance',
				role: 'Finance agent (read-only)',
			},
			{
				to: 'helpdesk',
				role: 'Support Desk agent',
			},
			{
				to: 'tasks',
				role: 'My work agent (Tasks, Meetings & Operations)',
			},
		],
		soon: [
			{
				claim: 'aiReplySuggestion',
				title: 'Conversation summaries & reply suggestions',
			},
			{
				claim: 'aiFormDrafts',
				title: 'Draft forms from natural descriptions',
			},
			{
				claim: 'aiReports',
				title: 'On-demand structured reports',
			},
			{
				claim: 'aiPdfReading',
				title: 'Read & summarize PDF files',
			},
			{
				claim: 'aiExcelImport',
				title: 'Assisted Excel data import',
			},
		],
		faqs: [
			{
				q: 'How do we activate Liwan AI for our company?',
				a: 'Agree Liwan AI activation with our sales team as part of your workspace setup. Once an authorized admin signs activation consent, your team controls which roles, agents, and tools are enabled.',
			},
			{
				q: 'Can admins read employees’ private AI chats?',
				a: 'No. Administrators can review usage statistics and action logs.',
			},
			{
				q: 'Can Liwan AI change company settings or records on its own?',
				a: 'Never. Liwan AI presents its proposed change and impact, or prepares a draft, and applies nothing until you explicitly confirm.',
			},
		],
	},
];

const BY_SLUG = new Map(APPS_EN.map((item) => [item.slug, item]));

export function getAppPageEn(slug: string): EnAppPageData | undefined {
	return BY_SLUG.get(slug);
}

export function getAllAppPagesEn(): EnAppPageData[] {
	return APPS_EN;
}
