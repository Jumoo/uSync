export default {
	uSync: {
		section: '同步',
		name: 'uSync',
		banner: '萬物皆可 uSync',

		migrate: '移轉',
		defaultView: '預設',
		settingsView: '設定',
		addons: '附加元件',

		groupEverything: '全部',
		groupContent: '內容',
		groupSettings: '設定',
		groupForms: '表單',
		groupMedia: '媒體',
		groupMembers: '會員',

		Report: '報告',
		Import: '匯入',
		Export: '匯出',
		ImportForce: '匯入（強制）',
		ExportClean: '匯出（清理）',
		ExportFile: '匯出至檔案',
		ImportFile: '從檔案匯入',

		noChange: '沒有任何變更',
		showAll: '顯示所有項目',

		detailHeadline: '偵測到的變更',
		detailHeader: '不同之處',
		detailPosition: '第 %0% 項，共 %1% 項',

		changesTab: '變更',
		diffTab: '差異',
		previewCurrent: '目前（此網站）',
		previewIncoming: '傳入（uSync 檔案）',
		previewNotInSite: '此項目尚未存在於網站中',
		previewDeleted: '此項目將在匯入時被刪除或重新命名',
		previewFailed: '無法為預覽建立傳入的項目',
		previewEditor: '編輯器預覽',
		previewEditorDesc: '此資料類型在編輯者眼中的樣子',
		previewConfiguration: '組態',
		previewNoConfiguration: '無組態',
		previewPropertyEditor: '屬性編輯器',
		previewPropertyEditorUi: '屬性編輯器 UI',
		previewDocumentType: '文件類型',
		previewMediaType: '媒體類型',
		previewMemberType: '會員類型',
		previewElementType: '元素類型',
		previewAllowedAtRoot: '允許置於根層級',
		previewVariesByCulture: '依語言變化',
		previewVariesBySegment: '依區段變化',
		previewCompositions: '組合',
		previewGenericTab: '一般',
		previewNoProperties: '無屬性',
		previewMissingDataType: '此屬性的資料類型尚未存在於網站中',
		previewNewDataType: '新資料類型',
		previewNew: '新',
		previewParent: '上層',
		previewRoot: '（根）',
		previewSortOrder: '排列順序',
		previewTemplate: '範本',
		previewPublished: '已發佈',
		previewNotPublished: '未發佈',
		previewTrashed: '位於回收筒',
		previewCulture: '語言',
		previewOnlyChanges: '只顯示變更',
		previewNoValueChanges: '沒有值變更',

		runningInBackground:
			'uSync 正在背景執行此程序，即使離開此頁面，程序仍會繼續執行。',

		dismissBackgroundRun: '實際上沒有在執行？重設此檢視',

		connectionLost:
			'與伺服器的連線已中斷，程序會在背景繼續執行，但這裡將不會顯示更新。',

		importSingle: '匯入',
		importSingleWarning:
			'這會將此項目匯入 Umbraco。如果此項目有相依項目，這些項目不會一併匯入，需要手動處理。',
		importSingleSuccess: '項目已成功匯入',
		importSingleFailed: `<p>匯入項目時發生錯誤</p><strong>%0%</strong>`,

		changeAction: '動作',
		changeItem: '項目',
		changeDifference: '差異',

		changeProperty: '屬性',
		changeRawXml: '原始 XML',
		changeError: '錯誤',
		changeWarning: '警告',

		diffOneChange: '1 項變更',
		diffChangeCount: '{0} 項變更',
		diffChangeCapped: '{0} / {1} 項變更',
		diffMoreChanges: '+{0} 項其他變更',
		diffMoreChangesAtLeast: '+{0} 項以上的其他變更',
		diffLineCount: '+{0} / -{1} 行',
		diffShowUnchanged: '顯示 {0} 行未變更的內容',
		diffHideUnchanged: '隱藏未變更的行',

		diffValueChanged: '值已變更',
		diffValueAdded: '值已新增',
		diffValueRemoved: '值已移除',
		diffReordered: '項目已重新排序',

		diffMaskedShort: '隱藏的值',
		diffMasked: '此值已隱藏，無法比較',
		diffTooLargeShort: '太大，無法比較',
		diffTooLarge: '此值太大，無法比較，改為顯示原始值',
		diffDegraded:
			'此比較過大，無法完整計算，因此已簡化',

		diffAdded: '已新增',
		diffRemoved: '已移除',
		diffChanged: '已變更',
		diffOldValue: '舊值',
		diffNewValue: '新值',

		diffShowRaw: '顯示原始值',
		diffHideRaw: '隱藏原始值',
		diffPath: '路徑：{0}',
		diffCopyPath: '複製路徑',
		diffExpandedNote: '此值包含編碼過的 JSON，已展開顯示',

		changeCreate: '此項目不存在於 Umbraco，將會建立',
		noChangesImport: '此項目沒有任何變更',
		noChangesReport: '未偵測到變更',
		noChangesDelete: '此項目已從 Umbraco 刪除',
		// 沒有屬性詳細資料的變更（檔案以這種方式回報），所以不是「沒有變更」。
		noChangesUpdate: '此項目將會更新',
		noChangesWillChange: '此項目將會變更',

		importHeader: '從檔案匯入',

		success: '成功',
		change: '變更',
		changeType: '類型',
		changeName: '名稱',
		changeDetail: '詳細資料',
		changeHeading: '結果',
		changeCount: '{1}/{0} 項變更',
		noChangeCount: '0/{0} 項變更',
		filterResults: '篩選結果',
		searchResults: '依名稱搜尋',
		noMatchingItems: '沒有符合目前篩選條件的項目',

		changeTypeNoChange: '沒有變更',
		changeTypeCreate: '建立',
		changeTypeImport: '匯入',
		changeTypeExport: '匯出',
		changeTypeUpdate: '更新',
		changeTypeDelete: '刪除',
		changeTypeWillChange: '將變更',
		changeTypeInformation: '資訊',
		changeTypeRolledback: '已復原',
		changeTypeFail: '失敗',
		changeTypeImportFail: '匯入失敗',
		changeTypeMismatch: '不符',
		changeTypeParentMissing: '缺少上層項目',
		changeTypeHidden: '已隱藏',
		changeTypeClean: '清理',
		changeTypeRemoved: '已移除',

		legacyInfo: `<p>uSync 在 <strong>%0%</strong> 找到舊版的 uSync 資料夾。<br />
						其中的內容很可能需要以某種方式轉換</p>`,

		legacyObsolete: `<h4>已淘汰的資料類型</h4>
				<ul>%0%</ul>
				<p>您可以使用下列工具轉換這些資料類型：
					<a href="https://github.com/Jumoo/uSyncMigrations" target="_blank">uSync.Migrations</a><br />
					<em>（在完整版 uSync 中，轉換會在這裡進行。）</em></p>`,

		legacyCopy: `<h4>複製到 %1%</h4>
					<p>您可以將 %0% 資料夾複製到 %1% 資料夾<br />然後執行匯入。</p>
					<p>如果沒有需要轉換的內容，所有項目應該都能匯入。</p>
					<p><strong>移除或重新命名 %0% 資料夾，以免再次出現此快顯視窗</strong></p>`,

		hmacMismatch: `<h4>HMAC 不符 <uui-icon name="alert"></uui-icon></h4>
			<p>用來產生 uSync 資料夾中檔案的 <code>Imaging:HMAC</code> 設定，似乎與此網站目前的設定不符。</p>
			<p>RTE 控制項中的圖片會在 URL 值後面附加 HMAC 值，若沒有額外設定，這些圖片可能無法正確顯示。</p>
			<ul><li>您可以在 uSync 中開啟「HMAC 對應」，</li>
			<li>或確保 <code>Imaging:HMAC</code> 設定中的 HMAC 值與產生 uSync 資料夾中檔案時所用的值相符</li></ul>`,
		formatMismatch:
			'同步檔案格式版本與預期版本不符，可能有相容性問題。',

		legacyBanner:
			'此網站包含舊版 uSync 的檔案，請在舊版索引標籤中查看詳細資料。',

		legacyCopyTitle: '覆寫 v%0% 檔案',
		legacyCopyContent:
			'確定要用舊版 uSync 資料夾中的檔案覆寫 %0% 資料夾的內容嗎？',

		legacyIgnoreTitle: '忽略舊版檔案',
		legacyIgnoreContent:
			'確定要忽略舊版 uSync 資料夾中的檔案嗎？',

		legacyHeadline: '偵測到舊版 uSync 資料夾',
		legacyFilesHeadline: '偵測到舊版 uSync 檔案',
		legacyFound: 'uSync 在 <strong>%0%</strong> 找到舊版的 uSync 資料夾。其中的內容很可能需要以某種方式轉換。',
		legacyObsoleteHeadline: '已淘汰的資料類型',
		legacyObsoleteIntro: '以下在舊版資料夾中找到的資料類型在 Umbraco 14+ 中已不再支援，需要進行轉換。',
		legacyConvert: '您可以使用 <a href="https://github.com/Jumoo/uSyncMigrations" target="_blank" rel="noopener">uSync.Migrations</a> 轉換這些資料類型',
		legacyOverwrite: '覆寫 v%0% 資料夾',
		legacyOverwriteDesc: '將舊版資料夾的內容複製到新的 %0% 資料夾',
		legacyCopyConfirm: '複製',
		legacyIgnore: '忽略舊版資料夾',
		legacyIgnoreDesc: '忽略舊版資料夾並繼續',
		legacyIgnoreConfirm: '忽略',

		errorHeader:
			'此項目在處理過程中發生錯誤，詳細資料如下：',

		uploadIntro: '選擇一個包含要上傳之 uSync 檔案的 zip 檔',
		uploadSuccess: '檔案已上傳並解壓縮至 uSync 資料夾',
		uploadError: '上傳檔案時發生錯誤',
		selectZipFile: '選擇 uSync zip 檔',
		viewError: '檢視錯誤',
		findOutMore: '深入了解',

		itemTypeILanguage: '語言',
		itemTypeIDictionaryItem: '字典項目',
		itemTypeIDataType: '資料類型',
		itemTypeITemplate: '範本',
		itemTypeIContentType: '內容類型',
		itemTypeIMediaType: '媒體類型',
		itemTypeIMemberType: '會員類型',
		itemTypeIContent: '內容',
		itemTypeIMedia: '媒體',
		itemTypeIDomain: '網域',
		itemTypeIWebhook: 'Webhook',
		itemTypeIRelationType: '關聯類型',
		itemTypeMediaFile: '媒體檔案',

		ILanguage: '語言',
		IDictionaryItem: '字典項目',
		IDataType: '資料類型',
		ITemplate: '範本',
		IContentType: '內容類型',
		IMediaType: '媒體類型',
		IMemberType: '會員類型',
		IContent: '內容',
		IMedia: '媒體',
		IDomain: '網域',
		IWebhook: 'Webhook',
		IRelationType: '關聯類型',
		MediaFile: '媒體檔案',
		IFile: '檔案',
		IScript: '指令碼',
		IStylesheet: '樣式表',
		IPartialView: '部分檢視',
		XElement: '其他',
		LanguageHandler: '語言',
		DictionaryHandler: '字典項目',
		DataTypeHandler: '資料類型',
		TemplateHandler: '範本',
		ContentTypeHandler: '內容類型',
		MediaTypeHandler: '媒體類型',
		MemberTypeHandler: '會員類型',
		ContentHandler: '內容',
		MediaHandler: '媒體',
		RelationTypeHandler: '關聯類型',
		EntityContainer: '容器',
	},
	USyncSettings: {
		settings: 'uSync 設定',
		filesAndFolders: '檔案和資料夾',
		handlerDefaults: '處理常式預設值',

		processingMode: '處理模式',
		processingModeDesc:
			'uSync 程序的執行方式：在背景執行或互動式執行（一般）',

		importAtStartup: '啟動時匯入',
		importAtStartupDesc: 'Umbraco 啟動時從磁碟匯入檔案',

		exportAtStartup: '啟動時匯出',
		exportAtStartupDesc: '網站啟動時匯出 Umbraco 設定',

		exportOnSave: '儲存時匯出',
		exportOnSaveDesc: '儲存項目時產生 uSync 檔案',

		uiEnabledGroups: '介面啟用的群組',
		uiEnabledGroupsDesc: '可在儀表板上檢視/使用的處理常式群組',

		failOnMissingParent: '缺少上層項目時失敗',
		failOnMissingParentDesc: '當項目的上層項目遺失時，讓該項目匯入失敗',

		currentHandlerSet: '目前的集合',

		handlerSet: '預設處理常式集合',
		handlerSetDesc: '網站使用的預設處理常式集合',

		flatStructure: '扁平結構',
		flatStructureDesc: '同一類型的所有項目都儲存在扁平的資料夾結構中',

		guidNames: '使用 GUID 作為檔名',
		guidNamesDesc: '使用項目的 GUID 作為檔名',

		handlerGroups: '處理常式群組',
		handlerGroupsDesc: '處理常式集合所限定的群組',

		disabledHandlers: '已停用的處理常式',
		disabledHandlersDesc: '在此處理常式集合中明確停用的處理常式',

		folders: '資料夾',
		foldersDesc:
			'uSync 尋找檔案的資料夾（項目通常會儲存到清單中的最後一個資料夾）',

		rootSite: '根網站',
		rootSiteDesc: '此網站是否為其他網站的根網站。',

		rootLocked: '根網站鎖定',
		rootLockedDesc: '是否鎖定來自根網站之項目的變更？',

		help: '設定由 appsettings.json 檔案控制。<a href="https://docs.jumoo.co.uk/usync/uSync/reference/config" target="_blank" rel="noopener">參閱我們的文件</a>',

		bootSettings: '首次啟動 🥾 設定',

		firstBoot: '首次啟動時匯入',
		firstBootDesc: '在網站首次啟動時執行匯入程序',

		firstBootGroup: '首次啟動群組',
		firstBootGroupDesc: '首次啟動時執行的群組',
	},
};
