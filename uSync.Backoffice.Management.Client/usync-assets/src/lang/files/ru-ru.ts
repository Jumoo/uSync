export default {
	uSync: {
		section: 'Синхронизация',
		name: 'uSync',
		banner: 'uSync — синхронизируй всё',

		migrate: 'Миграция',
		defaultView: 'По умолчанию',
		settingsView: 'Настройки',
		addons: 'Дополнения',

		groupEverything: 'Всё',
		groupContent: 'Содержимое',
		groupSettings: 'Настройки',
		groupForms: 'Формы',
		groupMedia: 'Медиа',
		groupMembers: 'Участники',

		Report: 'Отчёт',
		Import: 'Импорт',
		Export: 'Экспорт',
		ImportForce: 'Импорт (принудительно)',
		ExportClean: 'Экспорт (с очисткой)',
		ExportFile: 'Экспорт в файл',
		ImportFile: 'Импорт из файла',

		noChange: 'Ничего не изменилось',
		showAll: 'Показать все элементы',

		detailHeadline: 'Обнаруженные изменения',
		detailHeader: 'Что отличается',
		detailPosition: '%0% из %1%',

		changesTab: 'Изменения',
		diffTab: 'Сравнение',
		previewCurrent: 'Текущее (этот сайт)',
		previewIncoming: 'Входящее (файлы uSync)',
		previewNotInSite: 'Этого элемента пока нет на сайте',
		previewDeleted: 'Этот элемент будет удалён или переименован при импорте',
		previewFailed: 'Не удалось построить входящий элемент для предпросмотра',
		previewEditor: 'Предпросмотр редактора',
		previewEditorDesc: 'Как этот тип данных выглядит для редакторов',
		previewConfiguration: 'Конфигурация',
		previewNoConfiguration: 'Нет конфигурации',
		previewPropertyEditor: 'Редактор свойства',
		previewPropertyEditorUi: 'Интерфейс редактора свойства',
		previewDocumentType: 'Тип документа',
		previewMediaType: 'Тип медиа',
		previewMemberType: 'Тип участника',
		previewElementType: 'Тип элемента',
		previewAllowedAtRoot: 'Разрешено в корне',
		previewVariesByCulture: 'Зависит от языка',
		previewVariesBySegment: 'Зависит от сегмента',
		previewCompositions: 'Композиции',
		previewGenericTab: 'Общее',
		previewNoProperties: 'Нет свойств',
		previewMissingDataType: 'тип данных для этого свойства пока отсутствует на сайте',
		previewNewDataType: 'новый тип данных',
		previewNew: 'новый',
		previewParent: 'Родитель',
		previewRoot: '(корень)',
		previewSortOrder: 'Порядок сортировки',
		previewTemplate: 'Шаблон',
		previewPublished: 'Опубликовано',
		previewNotPublished: 'Не опубликовано',
		previewTrashed: 'В корзине',
		previewCulture: 'Язык',
		previewOnlyChanges: 'Показывать только изменения',
		previewNoValueChanges: 'Значения не меняются',

		runningInBackground:
			'uSync выполняет этот процесс в фоновом режиме: если вы уйдёте с этой страницы, он продолжит работу.',

		dismissBackgroundRun: 'На самом деле ничего не выполняется? Сбросить это представление',

		connectionLost:
			'соединение с сервером потеряно. Процесс продолжит работу в фоновом режиме, но обновления здесь отображаться не будут.',

		importSingle: 'Импорт',
		importSingleWarning:
			'Этот элемент будет импортирован в Umbraco. Его зависимости не импортируются, и их придётся разрешить вручную.',
		importSingleSuccess: 'Элемент успешно импортирован',
		importSingleFailed: `<p>При импорте элемента произошла ошибка</p><strong>%0%</strong>`,

		changeAction: 'Действие',
		changeItem: 'Элемент',
		changeDifference: 'Различие',

		changeProperty: 'Свойство',
		changeRawXml: 'Исходный XML',
		changeError: 'Ошибка',
		changeWarning: 'Предупреждение',

		diffOneChange: '1 изменение',
		diffChangeCount: 'Изменений: {0}',
		diffChangeCapped: 'Изменений: {0} из {1}',
		diffMoreChanges: 'Ещё изменений: +{0}',
		diffMoreChangesAtLeast: 'Ещё изменений: +{0} или больше',
		diffLineCount: '+{0} / -{1} строк',
		diffShowUnchanged: 'Показать неизменённые строки ({0})',
		diffHideUnchanged: 'Скрыть неизменённые строки',

		diffValueChanged: 'Значение изменено',
		diffValueAdded: 'Значение добавлено',
		diffValueRemoved: 'Значение удалено',
		diffReordered: 'Порядок элементов изменён',

		diffMaskedShort: 'Скрытое значение',
		diffMasked: 'Это значение скрыто и не может быть сравнено',
		diffTooLargeShort: 'Слишком большое для сравнения',
		diffTooLarge: 'Это значение слишком большое для сравнения, вместо этого показаны исходные значения',
		diffDegraded:
			'Это сравнение было слишком большим для полного расчёта, поэтому оно упрощено',

		diffAdded: 'Добавлено',
		diffRemoved: 'Удалено',
		diffChanged: 'Изменено',
		diffOldValue: 'Старое значение',
		diffNewValue: 'Новое значение',

		diffShowRaw: 'Показать исходные значения',
		diffHideRaw: 'Скрыть исходные значения',
		diffPath: 'Путь: {0}',
		diffCopyPath: 'Копировать путь',
		diffExpandedNote: 'Это значение содержит закодированный JSON, который был развёрнут',

		changeCreate: 'Этого элемента нет в Umbraco, он будет создан',
		noChangesImport: 'В этот элемент не внесено изменений',
		noChangesReport: 'Изменений не обнаружено',
		noChangesDelete: 'Этот элемент удалён из Umbraco',
		// изменение без сведений о свойствах (так сообщают файлы), поэтому не «нет изменений».
		noChangesUpdate: 'Этот элемент будет обновлён',
		noChangesWillChange: 'Этот элемент изменится',

		importHeader: 'Импорт из файла',

		success: 'Успешно',
		change: 'Изменение',
		changeType: 'Тип',
		changeName: 'Название',
		changeDetail: 'Подробности',
		changeHeading: 'Результаты',
		changeCount: 'Изменений: {1}/{0}',
		noChangeCount: 'Изменений: 0/{0}',
		filterResults: 'Фильтр результатов',
		searchResults: 'Поиск по названию',
		noMatchingItems: 'Нет элементов, соответствующих текущим фильтрам',

		changeTypeNoChange: 'Без изменений',
		changeTypeCreate: 'Создание',
		changeTypeImport: 'Импорт',
		changeTypeExport: 'Экспорт',
		changeTypeUpdate: 'Обновление',
		changeTypeDelete: 'Удаление',
		changeTypeWillChange: 'Будет изменено',
		changeTypeInformation: 'Информация',
		changeTypeRolledback: 'Откачено',
		changeTypeFail: 'Ошибка',
		changeTypeImportFail: 'Ошибка импорта',
		changeTypeMismatch: 'Несоответствие',
		changeTypeParentMissing: 'Нет родителя',
		changeTypeHidden: 'Скрыто',
		changeTypeClean: 'Очистка',
		changeTypeRemoved: 'Удалено',

		legacyInfo: `<p>uSync обнаружил устаревшую папку uSync: <strong>%0%</strong>.<br />
						Вероятно, её содержимое потребуется каким-то образом преобразовать</p>`,

		legacyObsolete: `<h4>Устаревшие типы данных</h4>
				<ul>%0%</ul>
				<p>Эти типы данных можно преобразовать с помощью
					<a href="https://github.com/Jumoo/uSyncMigrations" target="_blank">uSync.Migrations</a><br />
					<em>(В полной версии uSync преобразование будет выполняться здесь.)</em></p>`,

		legacyCopy: `<h4>Копировать в %1%</h4>
					<p>Вы можете скопировать папку %0% в папку %1%<br />и запустить импорт.</p>
					<p>Если ничего не требует преобразования, всё должно импортироваться.</p>
					<p><strong>Удалите или переименуйте папку %0%, чтобы это окно больше не появлялось</strong></p>`,

		hmacMismatch: `<h4>Несоответствие HMAC <uui-icon name="alert"></uui-icon></h4>
			<p>Похоже, что параметр <code>Imaging:HMAC</code>, использованный при создании файлов в папке uSync, не совпадает с текущим параметром этого сайта.</p>
			<p>К URL изображений внутри редакторов RTE добавляется значение HMAC, и без дополнительной настройки такие изображения могут отображаться неправильно.</p>
			<ul><li>Вы можете включить «сопоставление HMAC» в uSync,</li>
			<li>или убедиться, что значение HMAC в параметре <code>Imaging:HMAC</code> совпадает со значением, использованным при создании файлов в папке uSync</li></ul>`,
		formatMismatch:
			'Версия формата файлов синхронизации не совпадает с ожидаемой. Это может указывать на проблему совместимости.',

		legacyBanner:
			'На этом сайте есть файлы предыдущей версии uSync, подробности смотрите на вкладке устаревших файлов.',

		legacyCopyTitle: 'Перезаписать файлы v%0%',
		legacyCopyContent:
			'Вы уверены, что хотите перезаписать содержимое папки %0% файлами из устаревшей папки uSync?',

		legacyIgnoreTitle: 'Игнорировать устаревшие файлы',
		legacyIgnoreContent:
			'Вы уверены, что хотите игнорировать файлы в устаревшей папке uSync?',

		legacyHeadline: 'Обнаружена устаревшая папка uSync',
		legacyFilesHeadline: 'Обнаружены устаревшие файлы uSync',
		legacyFound: 'uSync обнаружил устаревшую папку uSync: <strong>%0%</strong>. Вероятно, её содержимое потребуется каким-то образом преобразовать.',
		legacyObsoleteHeadline: 'Устаревшие типы данных',
		legacyObsoleteIntro: 'Следующие типы данных, найденные в устаревшей папке, больше не поддерживаются в Umbraco 14+ и должны быть преобразованы.',
		legacyConvert: 'Эти типы данных можно преобразовать с помощью <a href="https://github.com/Jumoo/uSyncMigrations" target="_blank" rel="noopener">uSync.Migrations</a>',
		legacyOverwrite: 'Перезаписать папку v%0%',
		legacyOverwriteDesc: 'Скопировать содержимое устаревшей папки в новую папку %0%',
		legacyCopyConfirm: 'Копировать',
		legacyIgnore: 'Игнорировать устаревшую папку',
		legacyIgnoreDesc: 'Игнорировать устаревшую папку и продолжить',
		legacyIgnoreConfirm: 'Игнорировать',

		errorHeader:
			'При обработке этого элемента произошла ошибка, подробности ниже:',

		uploadIntro: 'Выберите zip-файл с файлами uSync для загрузки',
		uploadSuccess: 'Файлы загружены и распакованы в папку uSync',
		uploadError: 'При загрузке файлов произошла ошибка',
		selectZipFile: 'Выберите zip-файл uSync',
		viewError: 'Показать ошибку',
		findOutMore: 'Подробнее',

		itemTypeILanguage: 'Язык',
		itemTypeIDictionaryItem: 'Элемент словаря',
		itemTypeIDataType: 'Тип данных',
		itemTypeITemplate: 'Шаблон',
		itemTypeIContentType: 'Тип содержимого',
		itemTypeIMediaType: 'Тип медиа',
		itemTypeIMemberType: 'Тип участника',
		itemTypeIContent: 'Содержимое',
		itemTypeIMedia: 'Медиа',
		itemTypeIDomain: 'Домен',
		itemTypeIWebhook: 'Вебхук',
		itemTypeIRelationType: 'Тип связи',
		itemTypeMediaFile: 'Медиафайл',

		ILanguage: 'Язык',
		IDictionaryItem: 'Элементы словаря',
		IDataType: 'Типы данных',
		ITemplate: 'Шаблоны',
		IContentType: 'Типы содержимого',
		IMediaType: 'Типы медиа',
		IMemberType: 'Типы участников',
		IContent: 'Содержимое',
		IMedia: 'Медиа',
		IDomain: 'Домены',
		IWebhook: 'Вебхуки',
		IRelationType: 'Типы связей',
		MediaFile: 'Медиафайлы',
		IFile: 'Файлы',
		IScript: 'Скрипты',
		IStylesheet: 'Таблицы стилей',
		IPartialView: 'Частичные представления',
		XElement: 'Прочее',
		LanguageHandler: 'Языки',
		DictionaryHandler: 'Элементы словаря',
		DataTypeHandler: 'Типы данных',
		TemplateHandler: 'Шаблоны',
		ContentTypeHandler: 'Типы содержимого',
		MediaTypeHandler: 'Типы медиа',
		MemberTypeHandler: 'Типы участников',
		ContentHandler: 'Содержимое',
		MediaHandler: 'Медиа',
		RelationTypeHandler: 'Типы связей',
		EntityContainer: 'Контейнеры',
	},
	USyncSettings: {
		settings: 'Настройки uSync',
		filesAndFolders: 'Файлы и папки',
		handlerDefaults: 'Параметры обработчиков по умолчанию',

		processingMode: 'Режим обработки',
		processingModeDesc:
			'Как выполняется процесс uSync: в фоновом режиме или интерактивно (Normal)',

		importAtStartup: 'Импорт при запуске',
		importAtStartupDesc: 'Импортировать файлы с диска при запуске Umbraco',

		exportAtStartup: 'Экспорт при запуске',
		exportAtStartupDesc: 'Экспортировать настройки Umbraco при запуске сайта',

		exportOnSave: 'Экспорт при сохранении',
		exportOnSaveDesc: 'Создавать файлы uSync при сохранении элементов',

		uiEnabledGroups: 'Группы, доступные в интерфейсе',
		uiEnabledGroupsDesc: 'Группы обработчиков, которые видны и доступны на панели',

		failOnMissingParent: 'Ошибка при отсутствии родителя',
		failOnMissingParentDesc: 'Прерывать импорт элемента, если отсутствует его родительский элемент',

		currentHandlerSet: 'Текущий набор',

		handlerSet: 'Набор обработчиков по умолчанию',
		handlerSetDesc: 'Набор обработчиков, используемый на сайте по умолчанию',

		flatStructure: 'Плоская структура',
		flatStructureDesc: 'Все элементы одного типа хранятся в одной папке без вложенности',

		guidNames: 'GUID в именах файлов',
		guidNamesDesc: 'Использовать GUID элемента в качестве имени файла',

		handlerGroups: 'Группы обработчиков',
		handlerGroupsDesc: 'Группы, которыми ограничивается набор обработчиков',

		disabledHandlers: 'Отключённые обработчики',
		disabledHandlersDesc: 'Обработчики, явно отключённые для этого набора',

		folders: 'Папки',
		foldersDesc:
			'Папки, в которых uSync ищет файлы (элементы обычно сохраняются в последнюю папку списка)',

		rootSite: 'Корневой сайт',
		rootSiteDesc: 'Является ли этот сайт корневым для других сайтов.',

		rootLocked: 'Корень заблокирован',
		rootLockedDesc: 'Заблокированы ли изменения элементов, полученных с корневого сайта?',

		help: 'Настройки задаются в файле appsettings.json. <a href="https://docs.jumoo.co.uk/usync/uSync/reference/config" target="_blank" rel="noopener">см. документацию</a>',

		bootSettings: 'Настройки первого запуска 🥾',

		firstBoot: 'Импорт при первом запуске',
		firstBootDesc: 'Запускать импорт при первом запуске сайта',

		firstBootGroup: 'Группы первого запуска',
		firstBootGroupDesc: 'Группы, обрабатываемые при первом запуске',
	},
};
