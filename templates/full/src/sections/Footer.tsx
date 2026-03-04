'use client';

import { useTheme } from '@zevcommerce/storefront-api';

export default function Footer({ settings }: { settings: any }) {
  const { theme } = useTheme();
  const colors = theme?.settings?.colors || {};

  return (
    <footer
      style={{ backgroundColor: colors.primary || '#111827', color: '#ffffff' }}
      className="py-12"
    >
      <div className="max-w-7xl mx-auto px-4 text-center">
        <p className="text-sm opacity-60">
          {settings?.copyright || `© ${new Date().getFullYear()} Your Store. All rights reserved.`}
        </p>
      </div>
    </footer>
  );
}

export const schema = {
  type: 'footer',
  name: 'Footer',
  settings: [
    { type: 'text', id: 'copyright', label: 'Copyright Text' },
  ],
};
