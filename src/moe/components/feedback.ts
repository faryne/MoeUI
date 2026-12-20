export type FeedbackTone = 'neutral' | 'info' | 'success' | 'warning' | 'danger';

export type FeedbackVariant = 'soft' | 'outlined' | 'filled';

export const feedbackIcons: Record<FeedbackTone, string> = {
  neutral: '◇', info: 'i', success: '✓', warning: '!', danger: '×',
};
