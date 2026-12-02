import eslintConfig, { defineConfig } from 'eslint-config-cityssm/eslint.packageConfig.js';
export default defineConfig(...eslintConfig, {
    files: ['**/package.json'],
    rules: {
        'package-json/no-install-scripts': 'off'
    }
});
