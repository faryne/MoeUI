import type { RJSFSchema, UiSchema } from '@rjsf/utils';
import cafe from './covers/cafe.webp';
import station from './covers/station.webp';
import bookshop from './covers/bookshop.webp';

export const statuses = { playing: '遊玩中', backlog: '待遊玩', done: '已完成' } as const;
export const genres = { daily: '日常', drama: '劇情', fantasy: '奇幻' } as const;

export interface WorkFields {
  title: string;
  status: keyof typeof statuses;
  genre: keyof typeof genres;
}

export interface Work extends WorkFields {
  id: string;
  cover: string;
}

export const initialWorks: Work[] = [
  { id: 'cafe', title: '放學後的咖啡香', status: 'playing', genre: 'daily', cover: cafe },
  { id: 'station', title: '雨停前的約定', status: 'backlog', genre: 'drama', cover: station },
  { id: 'bookshop', title: '星光書店', status: 'done', genre: 'fantasy', cover: bookshop },
];

export const newWork = (): Work => ({
  id: crypto.randomUUID(), title: '', status: 'backlog', genre: 'daily', cover: cafe,
});

export const schema: RJSFSchema = {
  type: 'object',
  required: ['title', 'status', 'genre'],
  properties: {
    title: { type: 'string', title: '作品名稱', minLength: 1, maxLength: 100, pattern: '\\S' },
    status: {
      type: 'string', title: '遊玩狀態', default: 'backlog',
      oneOf: Object.entries(statuses).map(([constant, title]) => ({ const: constant, title })),
    },
    genre: {
      type: 'string', title: '類型', default: 'daily',
      oneOf: Object.entries(genres).map(([constant, title]) => ({ const: constant, title })),
    },
  },
};

export const uiSchema: UiSchema<WorkFields> = {
  title: { 'ui:autofocus': true },
  status: { 'ui:widget': 'select' },
  genre: { 'ui:widget': 'select' },
};
