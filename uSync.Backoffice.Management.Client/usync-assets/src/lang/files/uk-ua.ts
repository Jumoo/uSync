export default {
	uSync: {
		section: 'Синхронізація',
		name: 'uSync',
		banner: 'uSync – синхронізуйте все',

		migrate: 'Міграція',
		defaultView: 'Типовий',
		settingsView: 'Налаштування',
		addons: 'Доповнення',

		groupEverything: 'Усе',
		groupContent: 'Вміст',
		groupSettings: 'Налаштування',
		groupForms: 'Форми',
		groupMedia: 'Медіа',
		groupMembers: 'Учасники',

		Report: 'Звіт',
		Import: 'Імпорт',
		Export: 'Експорт',
		ImportForce: 'Імпорт (примусово)',
		ExportClean: 'Експорт (з очищенням)',
		ExportFile: 'Експорт у файл',
		ImportFile: 'Імпорт з файлу',

		noChange: 'Нічого не змінилося',
		showAll: 'Показати всі елементи',

		detailHeadline: 'Виявлені зміни',
		detailHeader: 'Що відрізняється',
		detailPosition: '%0% з %1%',

		changesTab: 'Зміни',
		diffTab: 'Порівняння',
		previewCurrent: 'Поточне (цей сайт)',
		previewIncoming: 'Вхідне (файли uSync)',
		previewNotInSite: 'Цього елемента ще немає на сайті',
		previewDeleted: 'Цей елемент буде видалено або перейменовано під час імпорту',
		previewFailed: 'Не вдалося побудувати вхідний елемент для попереднього перегляду',
		previewEditor: 'Перегляд редактора',
		previewEditorDesc: 'Як цей тип даних бачать редактори',
		previewConfiguration: 'Конфігурація',
		previewNoConfiguration: 'Немає конфігурації',
		previewPropertyEditor: 'Редактор властивості',
		previewPropertyEditorUi: 'Інтерфейс редактора властивості',
		previewDocumentType: 'Тип документа',
		previewMediaType: 'Тип медіа',
		previewMemberType: 'Тип учасника',
		previewElementType: 'Тип елемента',
		previewAllowedAtRoot: 'Дозволено в корені',
		previewVariesByCulture: 'Залежить від мови',
		previewVariesBySegment: 'Залежить від сегмента',
		previewCompositions: 'Композиції',
		previewGenericTab: 'Загальне',
		previewNoProperties: 'Немає властивостей',
		previewMissingDataType: 'тип даних для цієї властивості ще відсутній на сайті',
		previewNewDataType: 'новий тип даних',
		previewNew: 'новий',
		previewParent: 'Батьківський елемент',
		previewRoot: '(корінь)',
		previewSortOrder: 'Порядок сортування',
		previewTemplate: 'Шаблон',
		previewPublished: 'Опубліковано',
		previewNotPublished: 'Не опубліковано',
		previewTrashed: 'У корзині',
		previewCulture: 'Мова',
		previewOnlyChanges: 'Показувати лише зміни',
		previewNoValueChanges: 'Значення не змінюються',

		runningInBackground:
			'uSync виконує цей процес у фоновому режимі. Якщо ви залишите цю сторінку, він продовжить роботу.',

		dismissBackgroundRun: 'Насправді нічого не виконується? Скинути це подання',

		connectionLost:
			'зʼєднання з сервером втрачено. Процес продовжить роботу у фоновому режимі, але ви не бачитимете оновлень тут.',

		importSingle: 'Імпорт',
		importSingleWarning:
			'Цей елемент буде імпортовано в Umbraco. Якщо він має залежності, їх не буде імпортовано, і їх доведеться вирішити вручну.',
		importSingleSuccess: 'Елемент успішно імпортовано',
		importSingleFailed: `<p>Під час імпорту елемента сталася помилка</p><strong>%0%</strong>`,

		changeAction: 'Дія',
		changeItem: 'Елемент',
		changeDifference: 'Відмінність',

		changeProperty: 'Властивість',
		changeRawXml: 'Вихідний XML',
		changeError: 'Помилка',
		changeWarning: 'Попередження',

		diffOneChange: '1 зміна',
		diffChangeCount: 'Змін: {0}',
		diffChangeCapped: '{0} з {1} змін',
		diffMoreChanges: '+{0} змін',
		diffMoreChangesAtLeast: '+{0} або більше змін',
		diffLineCount: '+{0} / -{1} рядків',
		diffShowUnchanged: 'Показати незмінені рядки ({0})',
		diffHideUnchanged: 'Сховати незмінені рядки',

		diffValueChanged: 'Значення змінено',
		diffValueAdded: 'Значення додано',
		diffValueRemoved: 'Значення видалено',
		diffReordered: 'Порядок елементів змінено',

		diffMaskedShort: 'Приховане значення',
		diffMasked: 'Це значення приховане, і його неможливо порівняти',
		diffTooLargeShort: 'Завеликий для порівняння',
		diffTooLarge: 'Це значення завелике для порівняння, тому показано вихідні значення',
		diffDegraded:
			'Це порівняння було завеликим для повного обчислення, тому його спрощено',

		diffAdded: 'Додано',
		diffRemoved: 'Видалено',
		diffChanged: 'Змінено',
		diffOldValue: 'Старе значення',
		diffNewValue: 'Нове значення',

		diffShowRaw: 'Показати вихідні значення',
		diffHideRaw: 'Сховати вихідні значення',
		diffPath: 'Шлях: {0}',
		diffCopyPath: 'Копіювати шлях',
		diffExpandedNote: 'Це значення містить закодований JSON, який було розгорнуто',

		changeCreate: 'Цього елемента немає в Umbraco, і його буде створено',
		noChangesImport: 'Цей елемент не змінено',
		noChangesReport: 'Змін не виявлено',
		noChangesDelete: 'Цей елемент видалено з Umbraco',
		// зміна без деталей властивостей (так звітують файли), тому не "немає змін".
		noChangesUpdate: 'Цей елемент буде оновлено',
		noChangesWillChange: 'Цей елемент зміниться',

		importHeader: 'Імпорт з файлу',

		success: 'Успішно',
		change: 'Зміна',
		changeType: 'Тип',
		changeName: 'Назва',
		changeDetail: 'Подробиці',
		changeHeading: 'Результати',
		changeCount: 'Змін: {1}/{0}',
		noChangeCount: 'Змін: 0/{0}',
		filterResults: 'Фільтрувати результати',
		searchResults: 'Пошук за назвою',
		noMatchingItems: 'Немає елементів, що відповідають поточним фільтрам',

		changeTypeNoChange: 'Без змін',
		changeTypeCreate: 'Створення',
		changeTypeImport: 'Імпорт',
		changeTypeExport: 'Експорт',
		changeTypeUpdate: 'Оновлення',
		changeTypeDelete: 'Видалення',
		changeTypeWillChange: 'Буде змінено',
		changeTypeInformation: 'Інформація',
		changeTypeRolledback: 'Відкочено',
		changeTypeFail: 'Помилка',
		changeTypeImportFail: 'Помилка імпорту',
		changeTypeMismatch: 'Невідповідність',
		changeTypeParentMissing: 'Відсутній батьківський елемент',
		changeTypeHidden: 'Приховано',
		changeTypeClean: 'Очищення',
		changeTypeRemoved: 'Видалено',

		legacyInfo: `<p>uSync знайшов застарілу папку uSync за шляхом <strong>%0%</strong>.<br />
						Імовірно, її вміст потрібно буде певним чином конвертувати</p>`,

		legacyObsolete: `<h4>Застарілі типи даних</h4>
				<ul>%0%</ul>
				<p>Ви можете конвертувати ці типи даних за допомогою
					<a href="https://github.com/Jumoo/uSyncMigrations" target="_blank">uSync.Migrations</a><br />
					<em>(У повному випуску uSync конвертація відбуватиметься тут.)</em></p>`,

		legacyCopy: `<h4>Копіювати в %1%</h4>
					<p>Ви можете скопіювати папку %0% у папку %1%<br />і запустити імпорт.</p>
					<p>Якщо нічого не потрібно конвертувати, усе має імпортуватися.</p>
					<p><strong>Видаліть або перейменуйте папку %0%, щоб це вікно більше не зʼявлялося</strong></p>`,

		hmacMismatch: `<h4>Невідповідність HMAC <uui-icon name="alert"></uui-icon></h4>
			<p>Схоже, що параметр <code>Imaging:HMAC</code>, використаний для створення файлів у папці uSync, не збігається з поточним параметром цього сайту.</p>
			<p>До URL зображень у редакторах RTE буде додано значення HMAC, і без додаткового налаштування ці зображення можуть відображатися неправильно.</p>
			<ul><li>Ви можете увімкнути "зіставлення HMAC" в uSync,</li>
			<li>або переконатися, що значення HMAC у параметрі <code>Imaging:HMAC</code> збігається зі значенням, використаним для створення файлів у папці uSync</li></ul>`,
		formatMismatch:
			'Версія формату файлів синхронізації не відповідає очікуваній. Це може вказувати на можливу проблему сумісності.',

		legacyBanner:
			'Цей сайт містить файли з попередньої версії uSync, подробиці дивіться на вкладці застарілих файлів.',

		legacyCopyTitle: 'Перезаписати файли v%0%',
		legacyCopyContent:
			'Ви впевнені, що хочете перезаписати вміст папки %0% файлами із застарілої папки uSync?',

		legacyIgnoreTitle: 'Ігнорувати застарілі файли',
		legacyIgnoreContent:
			'Ви впевнені, що хочете ігнорувати файли в застарілій папці uSync?',

		legacyHeadline: 'Виявлено застарілу папку uSync',
		legacyFilesHeadline: 'Виявлено застарілі файли uSync',
		legacyFound: 'uSync знайшов застарілу папку uSync за шляхом <strong>%0%</strong>. Імовірно, її вміст потрібно буде певним чином конвертувати.',
		legacyObsoleteHeadline: 'Застарілі типи даних',
		legacyObsoleteIntro: 'Наведені нижче типи даних, знайдені в застарілій папці, більше не підтримуються в Umbraco 14+, і їх потрібно буде конвертувати.',
		legacyConvert: 'Ви можете конвертувати ці типи даних за допомогою <a href="https://github.com/Jumoo/uSyncMigrations" target="_blank" rel="noopener">uSync.Migrations</a>',
		legacyOverwrite: 'Перезаписати папку v%0%',
		legacyOverwriteDesc: 'Скопіювати вміст застарілої папки в нову папку %0%',
		legacyCopyConfirm: 'Копіювати',
		legacyIgnore: 'Ігнорувати застарілу папку',
		legacyIgnoreDesc: 'Ігнорувати застарілу папку та продовжити',
		legacyIgnoreConfirm: 'Ігнорувати',

		errorHeader:
			'Під час обробки цього елемента сталася помилка, подробиці нижче:',

		uploadIntro: 'Виберіть zip-файл із файлами uSync, який потрібно завантажити',
		uploadSuccess: 'Файли завантажено та розпаковано в папку uSync',
		uploadError: 'Під час завантаження файлів сталася помилка',
		selectZipFile: 'Виберіть zip-файл uSync',
		viewError: 'Переглянути помилку',
		findOutMore: 'Докладніше',

		itemTypeILanguage: 'Мова',
		itemTypeIDictionaryItem: 'Елемент словника',
		itemTypeIDataType: 'Тип даних',
		itemTypeITemplate: 'Шаблон',
		itemTypeIContentType: 'Тип вмісту',
		itemTypeIMediaType: 'Тип медіа',
		itemTypeIMemberType: 'Тип учасника',
		itemTypeIContent: 'Вміст',
		itemTypeIMedia: 'Медіа',
		itemTypeIDomain: 'Домен',
		itemTypeIWebhook: 'Вебхук',
		itemTypeIRelationType: 'Тип звʼязку',
		itemTypeMediaFile: 'Медіафайл',

		ILanguage: 'Мова',
		IDictionaryItem: 'Елементи словника',
		IDataType: 'Типи даних',
		ITemplate: 'Шаблони',
		IContentType: 'Типи вмісту',
		IMediaType: 'Типи медіа',
		IMemberType: 'Типи учасників',
		IContent: 'Вміст',
		IMedia: 'Медіа',
		IDomain: 'Домени',
		IWebhook: 'Вебхуки',
		IRelationType: 'Типи звʼязків',
		MediaFile: 'Медіафайли',
		IFile: 'Файли',
		IScript: 'Скрипти',
		IStylesheet: 'Стилі CSS',
		IPartialView: 'Часткові представлення',
		XElement: 'Інше',
		LanguageHandler: 'Мови',
		DictionaryHandler: 'Елементи словника',
		DataTypeHandler: 'Типи даних',
		TemplateHandler: 'Шаблони',
		ContentTypeHandler: 'Типи вмісту',
		MediaTypeHandler: 'Типи медіа',
		MemberTypeHandler: 'Типи учасників',
		ContentHandler: 'Вміст',
		MediaHandler: 'Медіа',
		RelationTypeHandler: 'Типи звʼязків',
		EntityContainer: 'Контейнери',
	},
	USyncSettings: {
		settings: 'Налаштування uSync',
		filesAndFolders: 'Файли та папки',
		handlerDefaults: 'Типові параметри обробників',

		processingMode: 'Режим обробки',
		processingModeDesc:
			'Як виконується процес uSync: у фоновому режимі чи інтерактивно (звичайний)',

		importAtStartup: 'Імпорт під час запуску',
		importAtStartupDesc: 'Імпортувати файли з диска під час запуску Umbraco',

		exportAtStartup: 'Експорт під час запуску',
		exportAtStartupDesc: 'Експортувати налаштування Umbraco під час запуску сайту',

		exportOnSave: 'Експорт під час збереження',
		exportOnSaveDesc: 'Створювати файли uSync під час збереження елементів',

		uiEnabledGroups: 'Групи, доступні в інтерфейсі',
		uiEnabledGroupsDesc: 'Групи обробників, які видно й можна використовувати на панелі',

		failOnMissingParent: 'Помилка за відсутності батьківського елемента',
		failOnMissingParentDesc: 'Переривати імпорт елемента, якщо відсутній його батьківський елемент',

		currentHandlerSet: 'Поточний набір',

		handlerSet: 'Типовий набір обробників',
		handlerSetDesc: 'Типовий набір обробників для сайту',

		flatStructure: 'Плоска структура',
		flatStructureDesc: 'Усі елементи одного типу зберігаються в плоскій структурі папок',

		guidNames: 'GUID як імена файлів',
		guidNamesDesc: 'Використовувати GUID елемента як ім’я файлу',

		handlerGroups: 'Групи обробників',
		handlerGroupsDesc: 'Групи, якими обмежується набір обробників',

		disabledHandlers: 'Вимкнені обробники',
		disabledHandlersDesc: 'Обробники, явно вимкнені для цього набору',

		folders: 'Папки',
		foldersDesc:
			'Папки, у яких uSync шукає файли (елементи зазвичай зберігаються в останню папку списку)',

		rootSite: 'Кореневий сайт',
		rootSiteDesc: 'Чи є цей сайт кореневим для інших сайтів.',

		rootLocked: 'Корінь заблоковано',
		rootLockedDesc: 'Чи заблоковано зміни елементів, що походять із кореневого сайту?',

		help: 'Налаштування керуються через файл appsettings.json. <a href="https://docs.jumoo.co.uk/usync/uSync/reference/config" target="_blank" rel="noopener">див. нашу документацію</a>',

		bootSettings: 'Налаштування першого запуску 🥾',

		firstBoot: 'Імпорт під час першого запуску',
		firstBootDesc: 'Запускати імпорт під час першого запуску сайту',

		firstBootGroup: 'Групи першого запуску',
		firstBootGroupDesc: 'Групи, які запускаються під час першого запуску',
	},
};
