export default {
	uSync: {
		section: 'المزامنة',
		name: 'uSync',
		banner: 'uSync لكل شيء',

		migrate: 'ترحيل',
		defaultView: 'افتراضي',
		settingsView: 'الإعدادات',
		addons: 'الإضافات',

		groupEverything: 'كل شيء',
		groupContent: 'المحتوى',
		groupSettings: 'الإعدادات',
		groupForms: 'النماذج',
		groupMedia: 'الوسائط',
		groupMembers: 'الأعضاء',

		Report: 'تقرير',
		Import: 'استيراد',
		Export: 'تصدير',
		ImportForce: 'استيراد (إجباري)',
		ExportClean: 'تصدير (نظيف)',
		ExportFile: 'تصدير إلى ملف',
		ImportFile: 'استيراد من ملف',

		noChange: 'لم يتغير شيء',
		showAll: 'عرض كل العناصر',

		detailHeadline: 'التغييرات المكتشفة',
		detailHeader: 'العناصر المختلفة',
		detailPosition: '%0% من %1%',

		changesTab: 'التغييرات',
		diffTab: 'الفروقات',
		previewCurrent: 'الحالي (هذا الموقع)',
		previewIncoming: 'الوارد (ملفات uSync)',
		previewNotInSite: 'هذا العنصر غير موجود في الموقع بعد',
		previewDeleted: 'سيحذف الاستيراد هذا العنصر أو يعيد تسميته',
		previewFailed: 'تعذر إنشاء العنصر الوارد للمعاينة',
		previewEditor: 'معاينة المحرر',
		previewEditorDesc: 'كيف يبدو نوع البيانات هذا للمحررين',
		previewConfiguration: 'التكوين',
		previewNoConfiguration: 'لا يوجد تكوين',
		previewPropertyEditor: 'محرر الخاصية',
		previewPropertyEditorUi: 'واجهة محرر الخاصية',
		previewDocumentType: 'نوع الوثيقة',
		previewMediaType: 'نوع الوسائط',
		previewMemberType: 'نوع العضو',
		previewElementType: 'نوع العنصر',
		previewAllowedAtRoot: 'مسموح في الجذر',
		previewVariesByCulture: 'يختلف حسب الثقافة',
		previewVariesBySegment: 'يختلف حسب الشريحة',
		previewCompositions: 'التركيبات',
		previewGenericTab: 'عام',
		previewNoProperties: 'لا توجد خصائص',
		previewMissingDataType: 'نوع البيانات لهذه الخاصية غير موجود في الموقع بعد',
		previewNewDataType: 'نوع بيانات جديد',
		previewNew: 'جديد',
		previewParent: 'الأصل',
		previewRoot: '(الجذر)',
		previewSortOrder: 'ترتيب الفرز',
		previewTemplate: 'القالب',
		previewPublished: 'منشور',
		previewNotPublished: 'غير منشور',
		previewTrashed: 'في سلة المهملات',
		previewCulture: 'اللغة',
		previewOnlyChanges: 'عرض التغييرات فقط',
		previewNoValueChanges: 'لا تتغير أي قيم',

		runningInBackground:
			'يشغّل uSync هذه العملية في الخلفية، وستستمر في العمل إذا غادرت هذه الصفحة.',

		dismissBackgroundRun: 'لا يعمل فعلاً؟ أعد تعيين هذا العرض',

		connectionLost:
			'انقطع الاتصال بالخادم، ستستمر العملية في العمل في الخلفية لكنك لن ترى التحديثات هنا.',

		importSingle: 'استيراد',
		importSingleWarning:
			'سيؤدي هذا إلى استيراد هذا العنصر إلى Umbraco. إذا كانت لهذا العنصر تبعيات فلن يتم استيرادها، وسيتعين حلها يدويًا.',
		importSingleSuccess: 'تم استيراد العنصر بنجاح',
		importSingleFailed: `<p>حدث خطأ أثناء استيراد العنصر</p><strong>%0%</strong>`,

		changeAction: 'الإجراء',
		changeItem: 'العنصر',
		changeDifference: 'الفرق',

		changeProperty: 'الخاصية',
		changeRawXml: 'XML الخام',
		changeError: 'خطأ',
		changeWarning: 'تحذير',

		diffOneChange: 'تغيير واحد',
		diffChangeCount: '{0} تغييرات',
		diffChangeCapped: '{0} من {1} تغييرات',
		diffMoreChanges: '+{0} تغييرات أخرى',
		diffMoreChangesAtLeast: '+{0} تغييرات أخرى أو أكثر',
		diffLineCount: '+{0} / -{1} أسطر',
		diffShowUnchanged: 'عرض {0} أسطر غير متغيرة',
		diffHideUnchanged: 'إخفاء الأسطر غير المتغيرة',

		diffValueChanged: 'تم تغيير القيمة',
		diffValueAdded: 'تمت إضافة القيمة',
		diffValueRemoved: 'تمت إزالة القيمة',
		diffReordered: 'تمت إعادة ترتيب العناصر',

		diffMaskedShort: 'قيمة مخفية',
		diffMasked: 'هذه القيمة مخفية ولا يمكن مقارنتها',
		diffTooLargeShort: 'أكبر من أن تتم مقارنته',
		diffTooLarge: 'هذه القيمة أكبر من أن تتم مقارنتها، يتم عرض القيم الخام بدلًا من ذلك',
		diffDegraded:
			'كانت هذه المقارنة أكبر من أن تُحسب بالكامل، لذلك تم تبسيطها',

		diffAdded: 'مضاف',
		diffRemoved: 'محذوف',
		diffChanged: 'متغير',
		diffOldValue: 'القيمة القديمة',
		diffNewValue: 'القيمة الجديدة',

		diffShowRaw: 'عرض القيم الخام',
		diffHideRaw: 'إخفاء القيم الخام',
		diffPath: 'المسار: {0}',
		diffCopyPath: 'نسخ المسار',
		diffExpandedNote: 'تحتوي هذه القيمة على JSON مرمّز، وقد تم توسيعه',

		changeCreate: 'هذا العنصر غير موجود في Umbraco ويجري إنشاؤه',
		noChangesImport: 'لم يتم إجراء أي تغييرات على هذا العنصر',
		noChangesReport: 'لم يتم اكتشاف أي تغييرات',
		noChangesDelete: 'تم حذف هذا العنصر من Umbraco',
		// تغيير بدون تفاصيل خصائص (الملفات تُبلغ بهذه الطريقة)، لذا ليس "لا تغييرات".
		noChangesUpdate: 'سيتم تحديث هذا العنصر',
		noChangesWillChange: 'سيتغير هذا العنصر',

		importHeader: 'استيراد من ملف',

		success: 'نجاح',
		change: 'تغيير',
		changeType: 'النوع',
		changeName: 'الاسم',
		changeDetail: 'التفاصيل',
		changeHeading: 'النتائج',
		changeCount: '{1}/{0} تغييرات',
		noChangeCount: '0/{0} تغييرات',
		filterResults: 'تصفية النتائج',
		searchResults: 'البحث بالاسم',
		noMatchingItems: 'لا توجد عناصر تطابق عوامل التصفية الحالية',

		changeTypeNoChange: 'بلا تغيير',
		changeTypeCreate: 'إنشاء',
		changeTypeImport: 'استيراد',
		changeTypeExport: 'تصدير',
		changeTypeUpdate: 'تحديث',
		changeTypeDelete: 'حذف',
		changeTypeWillChange: 'سيتغير',
		changeTypeInformation: 'معلومات',
		changeTypeRolledback: 'تم التراجع',
		changeTypeFail: 'فشل',
		changeTypeImportFail: 'فشل الاستيراد',
		changeTypeMismatch: 'عدم تطابق',
		changeTypeParentMissing: 'الأصل مفقود',
		changeTypeHidden: 'مخفي',
		changeTypeClean: 'تنظيف',
		changeTypeRemoved: 'تمت الإزالة',

		legacyInfo: `<p>عثر uSync على مجلد uSync قديم في <strong>%0%</strong>.<br />
						من المرجح أن المحتوى الموجود فيه سيحتاج إلى تحويل بطريقة ما</p>`,

		legacyObsolete: `<h4>أنواع بيانات متقادمة</h4>
				<ul>%0%</ul>
				<p>يمكنك تحويل أنواع البيانات هذه باستخدام
					<a href="https://github.com/Jumoo/uSyncMigrations" target="_blank">uSync.Migrations</a><br />
					<em>(في إصدار uSync الكامل سيتم التحويل هنا.)</em></p>`,

		legacyCopy: `<h4>نسخ إلى %1%</h4>
					<p>يمكنك نسخ مجلد %0% إلى المجلد %1%<br />وتشغيل عملية استيراد.</p>
					<p>إذا لم يكن هناك ما يحتاج إلى تحويل، فيجب أن يتم استيراد كل شيء.</p>
					<p><strong>احذف مجلد %0% أو أعد تسميته لمنع ظهور هذه النافذة</strong></p>`,

		hmacMismatch: `<h4>عدم تطابق HMAC <uui-icon name="alert"></uui-icon></h4>
			<p>يبدو أن إعداد <code>Imaging:HMAC</code> المستخدم لإنشاء الملفات في مجلد uSync لا يطابق الإعداد الحالي لهذا الموقع.</p>
			<p>ستُضاف قيمة HMAC إلى عنوان URL للصور داخل عناصر تحكم RTE، وبدون أي تكوين إضافي قد لا تُعرض هذه الصور بشكل صحيح.</p>
			<ul><li>يمكنك تفعيل "تعيين HMAC" في uSync،</li>
			<li>أو يمكنك التأكد من أن قيمة HMAC في إعداد <code>Imaging:HMAC</code> تطابق القيمة المستخدمة لإنشاء الملفات في مجلد uSync</li></ul>`,
		formatMismatch:
			'إصدار تنسيق ملف المزامنة لا يطابق الإصدار المتوقع. قد يشير هذا إلى مشكلة توافق محتملة.',

		legacyBanner:
			'يحتوي هذا الموقع على ملفات من إصدار سابق من uSync، اعرض التفاصيل في علامة التبويب القديمة.',

		legacyCopyTitle: 'استبدال ملفات v%0%',
		legacyCopyContent:
			'هل أنت متأكد من أنك تريد استبدال محتويات المجلد %0% بملفات مجلد uSync القديم؟',

		legacyIgnoreTitle: 'تجاهل الملفات القديمة',
		legacyIgnoreContent:
			'هل أنت متأكد من أنك تريد تجاهل الملفات الموجودة في مجلد uSync القديم؟',

		legacyHeadline: 'تم اكتشاف مجلد uSync قديم',
		legacyFilesHeadline: 'تم اكتشاف ملفات uSync قديمة',
		legacyFound: 'عثر uSync على مجلد uSync قديم في <strong>%0%</strong>. من المرجح أن المحتوى سيحتاج إلى تحويل بطريقة ما.',
		legacyObsoleteHeadline: 'أنواع بيانات متقادمة',
		legacyObsoleteIntro: 'أنواع البيانات التالية - الموجودة في المجلد القديم - لم تعد مدعومة في Umbraco 14+ وستحتاج إلى تحويل.',
		legacyConvert: 'يمكنك تحويل أنواع البيانات هذه باستخدام <a href="https://github.com/Jumoo/uSyncMigrations" target="_blank" rel="noopener">uSync.Migrations</a>',
		legacyOverwrite: 'استبدال مجلد v%0%',
		legacyOverwriteDesc: 'نسخ محتويات المجلد القديم إلى المجلد الجديد %0%',
		legacyCopyConfirm: 'نسخ',
		legacyIgnore: 'تجاهل المجلد القديم',
		legacyIgnoreDesc: 'تجاهل المجلد القديم والمتابعة',
		legacyIgnoreConfirm: 'تجاهل',

		errorHeader:
			'واجه هذا العنصر خطأً أثناء العملية، التفاصيل أدناه:',

		uploadIntro: 'اختر ملف zip يحتوي على ملفات uSync التي تريد رفعها',
		uploadSuccess: 'تم رفع الملفات واستخراجها إلى مجلد uSync',
		uploadError: 'حدث خطأ أثناء رفع الملفات',
		selectZipFile: 'اختر ملف zip لـ uSync',
		viewError: 'عرض الخطأ',
		findOutMore: 'معرفة المزيد',

		itemTypeILanguage: 'اللغة',
		itemTypeIDictionaryItem: 'عنصر القاموس',
		itemTypeIDataType: 'نوع البيانات',
		itemTypeITemplate: 'القالب',
		itemTypeIContentType: 'نوع المحتوى',
		itemTypeIMediaType: 'نوع الوسائط',
		itemTypeIMemberType: 'نوع العضو',
		itemTypeIContent: 'المحتوى',
		itemTypeIMedia: 'الوسائط',
		itemTypeIDomain: 'النطاق',
		itemTypeIWebhook: 'Webhook',
		itemTypeIRelationType: 'نوع العلاقة',
		itemTypeMediaFile: 'ملف وسائط',

		ILanguage: 'اللغة',
		IDictionaryItem: 'عناصر القاموس',
		IDataType: 'أنواع البيانات',
		ITemplate: 'القوالب',
		IContentType: 'أنواع المحتوى',
		IMediaType: 'أنواع الوسائط',
		IMemberType: 'أنواع الأعضاء',
		IContent: 'المحتوى',
		IMedia: 'الوسائط',
		IDomain: 'النطاقات',
		IWebhook: 'Webhooks',
		IRelationType: 'أنواع العلاقات',
		MediaFile: 'ملفات الوسائط',
		IFile: 'الملفات',
		IScript: 'البرامج النصية',
		IStylesheet: 'أنماط CSS',
		IPartialView: 'العروض الجزئية',
		XElement: 'أخرى',
		LanguageHandler: 'اللغات',
		DictionaryHandler: 'عناصر القاموس',
		DataTypeHandler: 'أنواع البيانات',
		TemplateHandler: 'القوالب',
		ContentTypeHandler: 'أنواع المحتوى',
		MediaTypeHandler: 'أنواع الوسائط',
		MemberTypeHandler: 'أنواع الأعضاء',
		ContentHandler: 'المحتوى',
		MediaHandler: 'الوسائط',
		RelationTypeHandler: 'أنواع العلاقات',
		EntityContainer: 'الحاويات',
	},
	USyncSettings: {
		settings: 'إعدادات uSync',
		filesAndFolders: 'الملفات والمجلدات',
		handlerDefaults: 'الإعدادات الافتراضية للمعالجات',

		processingMode: 'وضع المعالجة',
		processingModeDesc:
			'كيفية تشغيل عملية uSync، إما في الخلفية أو بشكل تفاعلي (عادي)',

		importAtStartup: 'الاستيراد عند بدء التشغيل',
		importAtStartupDesc: 'تشغيل استيراد الملفات من القرص عند بدء تشغيل Umbraco',

		exportAtStartup: 'التصدير عند بدء التشغيل',
		exportAtStartupDesc: 'تصدير إعدادات Umbraco عند بدء تشغيل الموقع',

		exportOnSave: 'التصدير عند الحفظ',
		exportOnSaveDesc: 'إنشاء ملفات uSync عند حفظ العناصر',

		uiEnabledGroups: 'المجموعات المفعّلة في الواجهة',
		uiEnabledGroupsDesc: 'مجموعات المعالجات التي يمكن رؤيتها/استخدامها في لوحة التحكم',

		failOnMissingParent: 'الفشل عند فقدان الأصل',
		failOnMissingParentDesc: 'إفشال استيراد العنصر عندما يكون العنصر الأصل مفقوداً',

		currentHandlerSet: 'المجموعة الحالية',

		handlerSet: 'مجموعة المعالجات الافتراضية',
		handlerSetDesc: 'مجموعة المعالجات الافتراضية المستخدمة لهذا الموقع',

		flatStructure: 'بنية مسطحة',
		flatStructureDesc: 'تُخزَّن جميع العناصر من نوع واحد في بنية مجلدات مسطحة',

		guidNames: 'استخدام GUID لأسماء الملفات',
		guidNamesDesc: 'استخدام GUID الخاص بالعنصر كاسم للملف',

		handlerGroups: 'مجموعات المعالجات',
		handlerGroupsDesc: 'المجموعات التي تقتصر عليها مجموعة المعالجات',

		disabledHandlers: 'المعالجات المعطلة',
		disabledHandlersDesc: 'المعالجات المعطلة صراحةً لمجموعة المعالجات هذه',

		folders: 'المجلدات',
		foldersDesc:
			'المجلدات التي سيبحث فيها uSync عن الملفات (تُحفظ العناصر عادةً في آخر مجلد في القائمة)',

		rootSite: 'الموقع الجذر',
		rootSiteDesc: 'هل هذا الموقع جذر لمواقع أخرى؟',

		rootLocked: 'الجذر مقفل',
		rootLockedDesc: 'هل التغييرات على العناصر القادمة من الموقع الجذر مقفلة؟',

		help: 'يتم التحكم في الإعدادات عبر ملف appsettings.json. <a href="https://docs.jumoo.co.uk/usync/uSync/reference/config" target="_blank" rel="noopener">راجع وثائقنا</a>',

		bootSettings: 'إعدادات أول تشغيل 🥾',

		firstBoot: 'الاستيراد عند أول تشغيل',
		firstBootDesc: 'تشغيل عملية الاستيراد عند أول تشغيل للموقع',

		firstBootGroup: 'مجموعات أول تشغيل',
		firstBootGroupDesc: 'المجموعات التي يتم تشغيلها عند أول تشغيل',
	},
};
