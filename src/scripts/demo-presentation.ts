/** Presentation shared by stage transitions and pending-request updates. */
export function demoPresentation(stage: string, pending: boolean) {
  return {
    showQuoteShortcut: ['details', 'code'].includes(stage),
    showPendingLoader: pending && stage !== 'preparing',
  };
}
