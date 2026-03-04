import { defineSettings } from '@zevcommerce/theme-sdk';

export const settingsSchema = defineSettings([
  {
    name: 'Colors',
    icon: 'palette',
    settings: [
      { type: 'color', id: 'colors.primary', label: 'Primary', default: '#000000' },
      { type: 'color', id: 'colors.secondary', label: 'Secondary', default: '#4B5563' },
      { type: 'color', id: 'colors.background', label: 'Background', default: '#ffffff' },
      { type: 'color', id: 'colors.text', label: 'Text', default: '#374151' },
    ],
  },
  {
    name: 'Typography',
    icon: 'type',
    settings: [
      {
        type: 'select', id: 'typography.headingFont', label: 'Heading Font', default: 'Inter',
        options: [
          { value: 'Inter', label: 'Inter' },
          { value: 'Outfit', label: 'Outfit' },
          { value: 'Poppins', label: 'Poppins' },
        ],
      },
      {
        type: 'select', id: 'typography.bodyFont', label: 'Body Font', default: 'Inter',
        options: [
          { value: 'Inter', label: 'Inter' },
          { value: 'Roboto', label: 'Roboto' },
          { value: 'Lato', label: 'Lato' },
        ],
      },
    ],
  },
]);
