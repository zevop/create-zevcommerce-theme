'use client';

import { BlockRenderer } from '@zevcommerce/storefront-api';

export default function Hero({ settings, blocks }: { settings: any; blocks: any[] }) {
  return (
    <section
      className="relative min-h-[60vh] flex items-center justify-center text-center"
      style={{
        backgroundImage: settings?.image ? `url(${settings.image})` : undefined,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundColor: settings?.background_color || '#f3f4f6',
        color: settings?.text_color || '#111827',
      }}
    >
      <div className="max-w-3xl mx-auto px-4 py-20">
        {settings?.heading && (
          <h1 className="text-4xl md:text-6xl font-bold mb-4">{settings.heading}</h1>
        )}
        {settings?.subheading && (
          <p className="text-lg md:text-xl opacity-80 mb-8">{settings.subheading}</p>
        )}
        <BlockRenderer blocks={blocks || []} />
      </div>
    </section>
  );
}

export const schema = {
  type: 'hero',
  name: 'Hero Banner',
  settings: [
    { type: 'text', id: 'heading', label: 'Heading', default: 'Welcome to Our Store' },
    { type: 'text', id: 'subheading', label: 'Subheading', default: 'Discover our latest collection' },
    { type: 'image', id: 'image', label: 'Background Image' },
    { type: 'color', id: 'background_color', label: 'Background Color', default: '#f3f4f6' },
    { type: 'color', id: 'text_color', label: 'Text Color', default: '#111827' },
  ],
  blocks: [
    {
      type: 'button',
      name: 'Button',
      settings: [
        { type: 'text', id: 'text', label: 'Button Text', default: 'Shop Now' },
        { type: 'text', id: 'url', label: 'Button URL', default: '/products' },
      ],
    },
  ],
};
