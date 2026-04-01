// if(!/pnpm/.test(process.env.npm_execpath || '')) {
//     console.warn(
//       'This project was built using pnpm. ' +
//       'Please install pnpm to continue.'
//     );
//   process.exit(1);
// }
// scripts/preinstall.js
const packageManager = process.env.npm_config_user_agent;

// 检测是否使用 pnpm
if (!packageManager || !packageManager.startsWith('pnpm')) {
  console.warn('\n');
  console.warn('⚠️  This project requires pnpm to install dependencies.\n');
  console.warn('   Please install pnpm first:\n');
  console.warn('   npm install -g pnpm\n');
  console.warn('   Then run: pnpm install\n');
  console.warn('\n');
  process.exit(1);
}

console.log('✓ pnpm detected, continuing installation...');