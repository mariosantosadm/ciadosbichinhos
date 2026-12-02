import type { CollectionEntry } from 'astro:content';

// Pastas que existem na conta do Pinterest (conferidas em 23/11/2026).
export const PINTEREST_BOARDS = {
  alimentacao: 'Alimentação',
  comportamento: 'Comportamento',
  'cuidados-e-higiene': 'Cuidados e Higiene',
  'saude-e-seguranca': 'Saúde e Segurança',
} as const;

export type PinterestBoard = keyof typeof PINTEREST_BOARDS;

// Só entram nos feeds posts publicados a partir desta data. Até 02/12/2026 os pins foram
// criados à mão (Claude in Chrome); o site foi reivindicado no Pinterest em 02/12/2026 e os
// feeds RSS passam a publicar sozinhos. Incluir posts antigos faria o Pinterest duplicar pins.
export const PINTEREST_FEED_DESDE = new Date('2026-12-03T00:00:00Z');

// Pasta do post: a do frontmatter (pinBoard) ou, se não houver, uma padrão pela categoria.
export function pinterestBoardOf(post: CollectionEntry<'blog'>): PinterestBoard {
  if (post.data.pinBoard) return post.data.pinBoard;
  switch (post.data.category) {
    case 'alimentacao':
      return 'alimentacao';
    case 'comportamento':
      return 'comportamento';
    case 'cuidados':
      return 'cuidados-e-higiene';
    default:
      return 'saude-e-seguranca';
  }
}
