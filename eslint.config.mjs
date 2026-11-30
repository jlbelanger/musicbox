import ci from '@jlbelanger/ci/eslint';
import { defineConfig } from 'eslint/config';
import globals from 'globals';
import react from '@jlbelanger/ci/eslint-react';

export default defineConfig([
	{
		ignores: ['build/**/*'],
	},
	...ci,
	...react,
	{
		files: ['src/js/serviceWorker.js'],
		languageOptions: {
			sourceType: 'module',
			globals: {
				...globals.node,
			},
		},
	},
	{
		files: ['**/*.{js,jsx}'],
		rules: {
			'@eslint-react/web-api-no-leaked-event-listener': 0,
			'no-warning-comments': 0,
		},
	},
]);
