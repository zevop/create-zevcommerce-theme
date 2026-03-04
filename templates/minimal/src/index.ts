import { defineTheme } from '@zevcommerce/theme-sdk';
import { settingsSchema } from './settings';
import { sectionRegistry } from './registry';
import preset from './preset.json';

const theme = defineTheme({
  handle: '__THEME_HANDLE__',
  name: '__THEME_NAME__',
  version: '1.0.0',
  author: { name: 'Your Name' },
  description: 'A custom ZevCommerce theme.',
  settingsSchema,
  defaultPreset: preset as any,
  registry: {
    sections: sectionRegistry,
    blocks: {},
  },
});

export default theme;
export { settingsSchema } from './settings';
export { sectionRegistry } from './registry';
