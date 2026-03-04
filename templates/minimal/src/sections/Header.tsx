'use client';

import Link from 'next/link';
import { useTheme } from '@zevcommerce/storefront-api';

export default function Header({ settings }: { settings: any }) {
  const { theme } = useTheme();
  const colors = theme?.settings?.colors || {};

  return (
    <header
      style={{ backgroundColor: colors.background, color: colors.text }}
      className="border-b"
    >
      <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
        <Link href="/" className="text-xl font-bold" style={{ color: colors.primary }}>
          {settings?.title || 'Store'}
        </Link>
        <nav className="flex items-center gap-6 text-sm">
          <Link href="/products">Shop</Link>
          <Link href="/collections">Collections</Link>
        </nav>
      </div>
    </header>
  );
}

export const schema = {
  type: 'header',
  name: 'Header',
  settings: [
    { type: 'text', id: 'title', label: 'Store Title', default: 'My Store' },
  ],
};
