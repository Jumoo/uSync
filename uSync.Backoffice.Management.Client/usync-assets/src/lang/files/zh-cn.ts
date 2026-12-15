export default {
	uSync: {
		section: '同步',
		name: 'uSync',
		banner: '万物皆可 uSync',

		migrate: '迁移',
		defaultView: '默认',
		settingsView: '设置',
		addons: '附加组件',

		groupEverything: '全部',
		groupContent: '内容',
		groupSettings: '设置',
		groupForms: '表单',
		groupMedia: '媒体',
		groupMembers: '会员',

		Report: '报告',
		Import: '导入',
		Export: '导出',
		ImportForce: '导入（强制）',
		ExportClean: '导出（清理）',
		ExportFile: '导出到文件',
		ImportFile: '从文件导入',

		noChange: '没有任何更改',
		showAll: '显示所有项目',

		detailHeadline: '检测到的更改',
		detailHeader: '不同之处',
		detailPosition: '第 %0% 项，共 %1% 项',

		changesTab: '更改',
		diffTab: '差异',
		previewCurrent: '当前（本站点）',
		previewIncoming: '传入（uSync 文件）',
		previewNotInSite: '此项目在站点中尚不存在',
		previewDeleted: '此项目将在导入时被删除或重命名',
		previewFailed: '无法为预览构建传入的项目',
		previewEditor: '编辑器预览',
		previewEditorDesc: '此数据类型在编辑者眼中的样子',
		previewConfiguration: '配置',
		previewNoConfiguration: '无配置',
		previewPropertyEditor: '属性编辑器',
		previewPropertyEditorUi: '属性编辑器 UI',
		previewDocumentType: '文档类型',
		previewMediaType: '媒体类型',
		previewMemberType: '会员类型',
		previewElementType: '元素类型',
		previewAllowedAtRoot: '允许在根节点',
		previewVariesByCulture: '按语言变化',
		previewVariesBySegment: '按分段变化',
		previewCompositions: '组合',
		previewGenericTab: '常规',
		previewNoProperties: '无属性',
		previewMissingDataType: '此属性的数据类型在站点中尚不存在',
		previewNewDataType: '新数据类型',
		previewNew: '新',
		previewParent: '父级',
		previewRoot: '（根）',
		previewSortOrder: '排序次序',
		previewTemplate: '模板',
		previewPublished: '已发布',
		previewNotPublished: '未发布',
		previewTrashed: '在回收站中',
		previewCulture: '语言',
		previewOnlyChanges: '仅显示更改',
		previewNoValueChanges: '没有值更改',

		runningInBackground:
			'uSync 正在后台运行此过程，即使离开此页面，它也会继续运行。',

		dismissBackgroundRun: '实际上没有在运行？重置此视图',

		connectionLost:
			'与服务器的连接已断开，过程将在后台继续运行，但此处不会显示更新。',

		importSingle: '导入',
		importSingleWarning:
			'这会将此项目导入到 Umbraco。如果此项目有依赖项，这些依赖项不会被导入，需要手动解决。',
		importSingleSuccess: '项目已成功导入',
		importSingleFailed: `<p>导入项目时出错</p><strong>%0%</strong>`,

		changeAction: '操作',
		changeItem: '项目',
		changeDifference: '差异',

		changeProperty: '属性',
		changeRawXml: '原始 XML',
		changeError: '错误',
		changeWarning: '警告',

		diffOneChange: '1 处更改',
		diffChangeCount: '{0} 处更改',
		diffChangeCapped: '{0} / {1} 处更改',
		diffMoreChanges: '+{0} 处更多更改',
		diffMoreChangesAtLeast: '+{0} 处或更多更改',
		diffLineCount: '+{0} / -{1} 行',
		diffShowUnchanged: '显示 {0} 行未更改的内容',
		diffHideUnchanged: '隐藏未更改的行',

		diffValueChanged: '值已更改',
		diffValueAdded: '值已添加',
		diffValueRemoved: '值已移除',
		diffReordered: '项目已重新排序',

		diffMaskedShort: '隐藏的值',
		diffMasked: '此值已隐藏，无法比较',
		diffTooLargeShort: '太大，无法比较',
		diffTooLarge: '此值太大，无法比较，改为显示原始值',
		diffDegraded:
			'此比较过大，无法完整计算，因此已简化',

		diffAdded: '已添加',
		diffRemoved: '已移除',
		diffChanged: '已更改',
		diffOldValue: '旧值',
		diffNewValue: '新值',

		diffShowRaw: '显示原始值',
		diffHideRaw: '隐藏原始值',
		diffPath: '路径：{0}',
		diffCopyPath: '复制路径',
		diffExpandedNote: '此值包含编码的 JSON，已展开显示',

		changeCreate: '此项目在 Umbraco 中不存在，将被创建',
		noChangesImport: '此项目未做任何更改',
		noChangesReport: '未检测到更改',
		noChangesDelete: '此项目已从 Umbraco 中删除',
		// 没有属性详情的更改（文件以这种方式报告），所以不是“无更改”。
		noChangesUpdate: '此项目将被更新',
		noChangesWillChange: '此项目将会更改',

		importHeader: '从文件导入',

		success: '成功',
		change: '更改',
		changeType: '类型',
		changeName: '名称',
		changeDetail: '详情',
		changeHeading: '结果',
		changeCount: '{1}/{0} 处更改',
		noChangeCount: '0/{0} 处更改',
		filterResults: '筛选结果',
		searchResults: '按名称搜索',
		noMatchingItems: '没有符合当前筛选条件的项目',

		changeTypeNoChange: '无更改',
		changeTypeCreate: '创建',
		changeTypeImport: '导入',
		changeTypeExport: '导出',
		changeTypeUpdate: '更新',
		changeTypeDelete: '删除',
		changeTypeWillChange: '将更改',
		changeTypeInformation: '信息',
		changeTypeRolledback: '已回滚',
		changeTypeFail: '失败',
		changeTypeImportFail: '导入失败',
		changeTypeMismatch: '不匹配',
		changeTypeParentMissing: '缺少父级',
		changeTypeHidden: '已隐藏',
		changeTypeClean: '清理',
		changeTypeRemoved: '已移除',

		legacyInfo: `<p>uSync 在 <strong>%0%</strong> 发现了旧版 uSync 文件夹。<br />
						其中的内容很可能需要进行某种转换</p>`,

		legacyObsolete: `<h4>已过时的数据类型</h4>
				<ul>%0%</ul>
				<p>您可以使用以下工具转换这些数据类型：
					<a href="https://github.com/Jumoo/uSyncMigrations" target="_blank">uSync.Migrations</a><br />
					<em>（在完整版 uSync 中，转换将在此处进行。）</em></p>`,

		legacyCopy: `<h4>复制到 %1%</h4>
					<p>您可以将 %0% 文件夹复制到 %1% 文件夹<br />然后运行导入。</p>
					<p>如果没有需要转换的内容，所有项目都应能导入。</p>
					<p><strong>删除或重命名 %0% 文件夹，以免再次出现此弹窗</strong></p>`,

		hmacMismatch: `<h4>HMAC 不匹配 <uui-icon name="alert"></uui-icon></h4>
			<p>用于生成 uSync 文件夹中文件的 <code>Imaging:HMAC</code> 设置似乎与本站点的当前设置不一致。</p>
			<p>RTE 控件中的图片会在 URL 值后附加 HMAC 值，如果没有额外配置，这些图片可能无法正确显示。</p>
			<ul><li>您可以在 uSync 中开启“HMAC 映射”，</li>
			<li>或者确保 <code>Imaging:HMAC</code> 设置中的 HMAC 值与生成 uSync 文件夹中文件时使用的值一致</li></ul>`,
		formatMismatch:
			'同步文件格式版本与预期版本不一致，可能存在兼容性问题。',

		legacyBanner:
			'此站点包含旧版 uSync 的文件，请在旧版选项卡中查看详情。',

		legacyCopyTitle: '覆盖 v%0% 文件',
		legacyCopyContent:
			'确定要用旧版 uSync 文件夹中的文件覆盖 %0% 文件夹的内容吗？',

		legacyIgnoreTitle: '忽略旧版文件',
		legacyIgnoreContent:
			'确定要忽略旧版 uSync 文件夹中的文件吗？',

		legacyHeadline: '检测到旧版 uSync 文件夹',
		legacyFilesHeadline: '检测到旧版 uSync 文件',
		legacyFound: 'uSync 在 <strong>%0%</strong> 发现了旧版 uSync 文件夹。其中的内容很可能需要进行某种转换。',
		legacyObsoleteHeadline: '已过时的数据类型',
		legacyObsoleteIntro: '以下在旧版文件夹中找到的数据类型在 Umbraco 14+ 中已不再受支持，需要进行转换。',
		legacyConvert: '您可以使用 <a href="https://github.com/Jumoo/uSyncMigrations" target="_blank" rel="noopener">uSync.Migrations</a> 转换这些数据类型',
		legacyOverwrite: '覆盖 v%0% 文件夹',
		legacyOverwriteDesc: '将旧版文件夹的内容复制到新的 %0% 文件夹',
		legacyCopyConfirm: '复制',
		legacyIgnore: '忽略旧版文件夹',
		legacyIgnoreDesc: '忽略旧版文件夹并继续',
		legacyIgnoreConfirm: '忽略',

		errorHeader:
			'此项目在处理过程中出错，详情如下：',

		uploadIntro: '选择一个包含要上传的 uSync 文件的 zip 文件',
		uploadSuccess: '文件已上传并解压到 uSync 文件夹',
		uploadError: '上传文件时出错',
		selectZipFile: '选择 uSync zip 文件',
		viewError: '查看错误',
		findOutMore: '了解详情',

		itemTypeILanguage: '语言',
		itemTypeIDictionaryItem: '字典项',
		itemTypeIDataType: '数据类型',
		itemTypeITemplate: '模板',
		itemTypeIContentType: '内容类型',
		itemTypeIMediaType: '媒体类型',
		itemTypeIMemberType: '会员类型',
		itemTypeIContent: '内容',
		itemTypeIMedia: '媒体',
		itemTypeIDomain: '域名',
		itemTypeIWebhook: 'Webhook',
		itemTypeIRelationType: '关系类型',
		itemTypeMediaFile: '媒体文件',

		ILanguage: '语言',
		IDictionaryItem: '字典项',
		IDataType: '数据类型',
		ITemplate: '模板',
		IContentType: '内容类型',
		IMediaType: '媒体类型',
		IMemberType: '会员类型',
		IContent: '内容',
		IMedia: '媒体',
		IDomain: '域名',
		IWebhook: 'Webhook',
		IRelationType: '关系类型',
		MediaFile: '媒体文件',
		IFile: '文件',
		IScript: '脚本',
		IStylesheet: '样式表',
		IPartialView: '分部视图',
		XElement: '其他',
		LanguageHandler: '语言',
		DictionaryHandler: '字典项',
		DataTypeHandler: '数据类型',
		TemplateHandler: '模板',
		ContentTypeHandler: '内容类型',
		MediaTypeHandler: '媒体类型',
		MemberTypeHandler: '会员类型',
		ContentHandler: '内容',
		MediaHandler: '媒体',
		RelationTypeHandler: '关系类型',
		EntityContainer: '容器',
	},
	USyncSettings: {
		settings: 'uSync 设置',
		filesAndFolders: '文件和文件夹',
		handlerDefaults: '处理程序默认值',

		processingMode: '处理模式',
		processingModeDesc:
			'uSync 过程的运行方式：在后台运行或交互式运行（普通）',

		importAtStartup: '启动时导入',
		importAtStartupDesc: 'Umbraco 启动时从磁盘导入文件',

		exportAtStartup: '启动时导出',
		exportAtStartupDesc: '站点启动时导出 Umbraco 设置',

		exportOnSave: '保存时导出',
		exportOnSaveDesc: '保存项目时生成 uSync 文件',

		uiEnabledGroups: '界面启用的组',
		uiEnabledGroupsDesc: '可在仪表板上查看/使用的处理程序组',

		failOnMissingParent: '缺少父级时失败',
		failOnMissingParentDesc: '当项目的父项目缺失时，使该项目导入失败',

		currentHandlerSet: '当前集',

		handlerSet: '默认处理程序集',
		handlerSetDesc: '站点使用的默认处理程序集',

		flatStructure: '扁平结构',
		flatStructureDesc: '同一类型的所有项目都存储在扁平的文件夹结构中',

		guidNames: '使用 GUID 作为文件名',
		guidNamesDesc: '使用项目的 GUID 作为文件名',

		handlerGroups: '处理程序组',
		handlerGroupsDesc: '处理程序集限定的组',

		disabledHandlers: '已禁用的处理程序',
		disabledHandlersDesc: '在此处理程序集中被明确禁用的处理程序',

		folders: '文件夹',
		foldersDesc:
			'uSync 查找文件的文件夹（项目通常保存到列表中的最后一个文件夹）',

		rootSite: '根站点',
		rootSiteDesc: '此站点是否为其他站点的根站点。',

		rootLocked: '根锁定',
		rootLockedDesc: '是否锁定来自根站点的项目的更改？',

		help: '设置通过 appsettings.json 文件控制。<a href="https://docs.jumoo.co.uk/usync/uSync/reference/config" target="_blank" rel="noopener">查看文档</a>',

		bootSettings: '首次启动 🥾 设置',

		firstBoot: '首次启动时导入',
		firstBootDesc: '在站点首次启动时运行导入过程',

		firstBootGroup: '首次启动组',
		firstBootGroupDesc: '首次启动时运行的组',
	},
};
