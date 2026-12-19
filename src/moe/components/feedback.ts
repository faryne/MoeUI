export type FeedbackTone = 'neutral' | 'info' | 'success' | 'warning' | 'danger';

export const feedbackIcons: Record<FeedbackTone, string> = {
  neutral: '◇', info: 'i', success: '✓', warning: '!', danger: '×',
};
