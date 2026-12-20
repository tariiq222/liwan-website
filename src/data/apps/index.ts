import type { AppPageData } from './types';
import { crmAppPage } from './crm';
import { inboxAppPage } from './inbox';
import { projectsAppPage } from './projects';
import { hrAppPage } from './hr';
import { financeAppPage } from './finance';
import { salesAppPage } from './sales';
import { appointmentsAppPage } from './appointments';
import { helpdeskAppPage } from './helpdesk';
import { telephonyAppPage } from './telephony';
import { tasksAppPage } from './tasks';
import { chatAppPage } from './chat';
import { meetingsAppPage } from './meetings';
import { documentsAppPage } from './documents';
import { operationsAppPage } from './operations';
import { aiAppPage } from './ai';

export const APP_PAGES: Record<string, AppPageData> = {
	crm: crmAppPage,
	inbox: inboxAppPage,
	projects: projectsAppPage,
	hr: hrAppPage,
	finance: financeAppPage,
	sales: salesAppPage,
	appointments: appointmentsAppPage,
	helpdesk: helpdeskAppPage,
	telephony: telephonyAppPage,
	tasks: tasksAppPage,
	chat: chatAppPage,
	meetings: meetingsAppPage,
	documents: documentsAppPage,
	operations: operationsAppPage,
	ai: aiAppPage,
};

export function getAppPage(slug: string): AppPageData | undefined {
	return APP_PAGES[slug];
}

export type { AppPageData } from './types';
