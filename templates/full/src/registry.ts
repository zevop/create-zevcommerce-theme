import Header from './sections/Header';
import { schema as HeaderSchema } from './sections/Header';
import Hero from './sections/Hero';
import { schema as HeroSchema } from './sections/Hero';
import Footer from './sections/Footer';
import { schema as FooterSchema } from './sections/Footer';

export const sectionRegistry: Record<string, { component: any; schema: any }> = {
  'header': { component: Header as any, schema: HeaderSchema },
  'hero': { component: Hero as any, schema: HeroSchema },
  'footer': { component: Footer as any, schema: FooterSchema },
};
