const localizations: Array<UmbExtensionManifest> = [
	{
		type: 'localization',
		alias: 'usync.lang.enus',
		name: 'English',
		weight: 0,
		meta: {
			culture: 'en',
		},
		js: () => import('./files/en-us'),
	},
	{
		type: 'localization',
		alias: 'usync.lang.dadk',
		name: 'Danish',
		weight: 0,
		meta: {
			culture: 'da',
		},
		js: () => import('./files/da-dk'),
	},
	{
		type: 'localization',
		alias: 'usync.lang.frfr',
		name: 'French',
		weight: 0,
		meta: {
			culture: 'fr',
		},
		js: () => import('./files/fr-fr'),
	},
	{
		type: 'localization',
		alias: 'usync.lang.eses',
		name: 'Spanish',
		weight: 0,
		meta: {
			culture: 'es',
		},
		js: () => import('./files/es-es'),
	},
	{
		type: 'localization',
		alias: 'usync.lang.dede',
		name: 'German',
		weight: 0,
		meta: {
			culture: 'de',
		},
		js: () => import('./files/de-de'),
	},
	{
		type: 'localization',
		alias: 'usync.lang.nlnl',
		name: 'Dutch',
		weight: 0,
		meta: {
			culture: 'nl',
		},
		js: () => import('./files/nl-nl'),
	},
	{
		type: 'localization',
		alias: 'usync.lang.arsa',
		name: 'Arabic',
		weight: 0,
		meta: {
			culture: 'ar',
			direction: 'rtl',
		},
		js: () => import('./files/ar-sa'),
	},
	{
		type: 'localization',
		alias: 'usync.lang.bsba',
		name: 'Bosnian',
		weight: 0,
		meta: {
			culture: 'bs',
		},
		js: () => import('./files/bs-ba'),
	},
	{
		type: 'localization',
		alias: 'usync.lang.cscz',
		name: 'Czech',
		weight: 0,
		meta: {
			culture: 'cs',
		},
		js: () => import('./files/cs-cz'),
	},
	{
		type: 'localization',
		alias: 'usync.lang.cygb',
		name: 'Welsh',
		weight: 0,
		meta: {
			culture: 'cy',
		},
		js: () => import('./files/cy-gb'),
	},
	{
		type: 'localization',
		alias: 'usync.lang.heil',
		name: 'Hebrew',
		weight: 0,
		meta: {
			culture: 'he',
			direction: 'rtl',
		},
		js: () => import('./files/he-il'),
	},
	{
		type: 'localization',
		alias: 'usync.lang.hrhr',
		name: 'Croatian',
		weight: 0,
		meta: {
			culture: 'hr',
		},
		js: () => import('./files/hr-hr'),
	},
	{
		type: 'localization',
		alias: 'usync.lang.itit',
		name: 'Italian',
		weight: 0,
		meta: {
			culture: 'it',
		},
		js: () => import('./files/it-it'),
	},
	{
		type: 'localization',
		alias: 'usync.lang.jajp',
		name: 'Japanese',
		weight: 0,
		meta: {
			culture: 'ja',
		},
		js: () => import('./files/ja-jp'),
	},
	{
		type: 'localization',
		alias: 'usync.lang.kokr',
		name: 'Korean',
		weight: 0,
		meta: {
			culture: 'ko',
		},
		js: () => import('./files/ko-kr'),
	},
	{
		type: 'localization',
		alias: 'usync.lang.nbno',
		name: 'Norwegian Bokmål',
		weight: 0,
		meta: {
			culture: 'nb',
		},
		js: () => import('./files/nb-no'),
	},
	{
		type: 'localization',
		alias: 'usync.lang.plpl',
		name: 'Polish',
		weight: 0,
		meta: {
			culture: 'pl',
		},
		js: () => import('./files/pl-pl'),
	},
	{
		type: 'localization',
		alias: 'usync.lang.ptpt',
		name: 'Portuguese',
		weight: 0,
		meta: {
			culture: 'pt',
		},
		js: () => import('./files/pt-pt'),
	},
	{
		type: 'localization',
		alias: 'usync.lang.ptbr',
		name: 'Portuguese (Brazil)',
		weight: 0,
		meta: {
			culture: 'pt-br',
		},
		js: () => import('./files/pt-br'),
	},
	{
		type: 'localization',
		alias: 'usync.lang.roro',
		name: 'Romanian',
		weight: 0,
		meta: {
			culture: 'ro',
		},
		js: () => import('./files/ro-ro'),
	},
	{
		type: 'localization',
		alias: 'usync.lang.ruru',
		name: 'Russian',
		weight: 0,
		meta: {
			culture: 'ru',
		},
		js: () => import('./files/ru-ru'),
	},
	{
		type: 'localization',
		alias: 'usync.lang.svse',
		name: 'Swedish',
		weight: 0,
		meta: {
			culture: 'sv',
		},
		js: () => import('./files/sv-se'),
	},
	{
		type: 'localization',
		alias: 'usync.lang.trtr',
		name: 'Turkish',
		weight: 0,
		meta: {
			culture: 'tr',
		},
		js: () => import('./files/tr-tr'),
	},
	{
		type: 'localization',
		alias: 'usync.lang.ukua',
		name: 'Ukrainian',
		weight: 0,
		meta: {
			culture: 'uk',
		},
		js: () => import('./files/uk-ua'),
	},
	{
		type: 'localization',
		alias: 'usync.lang.vivn',
		name: 'Vietnamese',
		weight: 0,
		meta: {
			culture: 'vi',
		},
		js: () => import('./files/vi-vn'),
	},
	{
		type: 'localization',
		alias: 'usync.lang.zhcn',
		name: 'Chinese (Simplified)',
		weight: 0,
		meta: {
			culture: 'zh',
		},
		js: () => import('./files/zh-cn'),
	},
	{
		type: 'localization',
		alias: 'usync.lang.zhtw',
		name: 'Chinese (Traditional)',
		weight: 0,
		meta: {
			culture: 'zh-tw',
		},
		js: () => import('./files/zh-tw'),
	},
];

export const manifests: UmbExtensionManifest[] = [...localizations];
