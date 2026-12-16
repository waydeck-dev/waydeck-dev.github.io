// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

export default defineConfig({
	site: 'https://waydeck-dev.github.io',
	integrations: [
		starlight({
			title: 'waydeck',
			logo: {
				src: './src/assets/waydeck-logo.svg',
				replacesTitle: false,
			},
			favicon: '/favicon.svg',
			defaultLocale: 'root',
			locales: {
				root: {
					label: 'English',
					lang: 'en',
				},
				'zh-cn': {
					label: '简体中文',
					lang: 'zh-CN',
				},
			},
			social: [
				{
					icon: 'github',
					label: 'GitHub',
					href: 'https://github.com/waydeck-dev/waydeck',
				},
			],
			editLink: {
				baseUrl: 'https://github.com/waydeck-dev/waydeck-dev.github.io/edit/main/',
			},
			customCss: ['./src/styles/custom.css'],
			sidebar: [
				{
					label: 'Start Here',
					translations: { 'zh-CN': '快速开始' },
					items: [
						{
							label: 'Installation & Quick Start',
							translations: { 'zh-CN': '安装与快速上手' },
							slug: 'guides/getting-started',
						},
						{
							label: 'Pairing & Moonlight Clients',
							translations: { 'zh-CN': '配对与 Moonlight 客户端' },
							slug: 'guides/pairing-and-clients',
						},
						{
							label: 'Apps, Plugins & Box Art',
							translations: { 'zh-CN': '应用目录、插件与封面' },
							slug: 'guides/apps-and-plugins',
						},
					],
				},
				{
					label: 'Features & Architecture',
					translations: { 'zh-CN': '特性与架构' },
					items: [
						{
							label: 'Feature Overview',
							translations: { 'zh-CN': '核心特性详解' },
							slug: 'features/overview',
						},
						{
							label: 'HDR10 & Color Management',
							translations: { 'zh-CN': 'HDR10 与色彩管理' },
							slug: 'features/hdr10-color-management',
						},
						{
							label: 'System Architecture',
							translations: { 'zh-CN': '系统架构设计' },
							slug: 'features/architecture',
						},
					],
				},
				{
					label: 'Reference',
					translations: { 'zh-CN': '参考手册' },
					items: [
						{
							label: 'CLI, Ports & Data Layout',
							translations: { 'zh-CN': 'CLI 命令、端口与目录' },
							slug: 'reference/cli-and-ports',
						},
						{
							label: 'Troubleshooting & Permissions',
							translations: { 'zh-CN': '权限与常见问题排查' },
							slug: 'reference/troubleshooting',
						},
					],
				},
			],
		}),
	],
});
