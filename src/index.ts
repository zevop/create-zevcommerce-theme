import prompts from 'prompts';
import kleur from 'kleur';
import { mkdirSync, writeFileSync, readFileSync, existsSync, cpSync } from 'fs';
import { join, resolve } from 'path';
import { fileURLToPath } from 'url';
import { dirname } from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

async function main() {
  console.log();
  console.log(kleur.bold().cyan('  create-zev-theme'));
  console.log(kleur.dim('  Scaffold a new Zevcommerce theme\n'));

  const args = process.argv.slice(2);
  let projectName = args[0];

  if (!projectName) {
    const response = await prompts({
      type: 'text',
      name: 'name',
      message: 'Theme name (e.g., my-theme)',
      validate: (v) => v.length > 0 || 'Theme name is required',
    });
    if (!response.name) {
      console.log(kleur.red('Cancelled.'));
      process.exit(1);
    }
    projectName = response.name;
  }

  const { template } = await prompts({
    type: 'select',
    name: 'template',
    message: 'Choose a template',
    choices: [
      { title: 'Minimal', value: 'minimal', description: 'Hero, Header, Footer + 4 blocks' },
      { title: 'Full', value: 'full', description: '12 sections + all standard blocks' },
    ],
  });

  if (!template) {
    console.log(kleur.red('Cancelled.'));
    process.exit(1);
  }

  const targetDir = resolve(process.cwd(), projectName);

  if (existsSync(targetDir)) {
    console.log(kleur.red(`\n  Directory "${projectName}" already exists.\n`));
    process.exit(1);
  }

  console.log(kleur.dim(`\n  Scaffolding theme in ${targetDir}...\n`));

  // Copy template
  const templateDir = join(__dirname, '..', 'templates', template);
  cpSync(templateDir, targetDir, { recursive: true });

  // Update package.json name
  const pkgPath = join(targetDir, 'package.json');
  const pkg = JSON.parse(readFileSync(pkgPath, 'utf-8'));
  pkg.name = projectName.startsWith('@') ? projectName : `@zevcommerce/theme-${projectName}`;
  const handle = projectName.replace(/^@.*\/theme-/, '').replace(/^@.*\//, '');
  pkg.zevcommerce.handle = handle;
  writeFileSync(pkgPath, JSON.stringify(pkg, null, 2) + '\n');

  // Update handle in src/index.ts
  const indexPath = join(targetDir, 'src', 'index.ts');
  let indexContent = readFileSync(indexPath, 'utf-8');
  indexContent = indexContent.replace(/__THEME_HANDLE__/g, handle);
  indexContent = indexContent.replace(/__THEME_NAME__/g, handle.charAt(0).toUpperCase() + handle.slice(1));
  writeFileSync(indexPath, indexContent);

  console.log(kleur.green('  Done! ') + 'Your theme is ready.\n');
  console.log('  Next steps:\n');
  console.log(kleur.cyan(`    cd ${projectName}`));
  console.log(kleur.cyan('    npm install'));
  console.log(kleur.cyan('    npm run dev'));
  console.log();
  console.log(kleur.dim('  Docs: https://docs.zevcommerce.com/themes'));
  console.log();
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
