export default {
	uSync: {
		section: '同期',
		name: 'uSync',
		banner: 'すべてを uSync しよう',

		migrate: '移行',
		defaultView: 'デフォルト',
		settingsView: '設定',
		addons: 'アドオン',

		groupEverything: 'すべて',
		groupContent: 'コンテンツ',
		groupSettings: '設定',
		groupForms: 'フォーム',
		groupMedia: 'メディア',
		groupMembers: 'メンバー',

		Report: 'レポート',
		Import: 'インポート',
		Export: 'エクスポート',
		ImportForce: 'インポート (強制)',
		ExportClean: 'エクスポート (クリーン)',
		ExportFile: 'ファイルにエクスポート',
		ImportFile: 'ファイルからインポート',

		noChange: '変更はありません',
		showAll: 'すべての項目を表示',

		detailHeadline: '検出された変更',
		detailHeader: '異なる点',
		detailPosition: '%0% / %1%',

		changesTab: '変更',
		diffTab: '差分',
		previewCurrent: '現在 (このサイト)',
		previewIncoming: '受信 (uSync ファイル)',
		previewNotInSite: 'この項目はまだサイトに存在しません',
		previewDeleted: 'この項目はインポートによって削除または名前変更されます',
		previewFailed: 'プレビュー用に受信項目を作成できませんでした',
		previewEditor: 'エディターのプレビュー',
		previewEditorDesc: 'このデータ型が編集者にどう見えるか',
		previewConfiguration: '設定',
		previewNoConfiguration: '設定なし',
		previewPropertyEditor: 'プロパティエディター',
		previewPropertyEditorUi: 'プロパティエディター UI',
		previewDocumentType: 'ドキュメントタイプ',
		previewMediaType: 'メディアタイプ',
		previewMemberType: 'メンバータイプ',
		previewElementType: '要素タイプ',
		previewAllowedAtRoot: 'ルートで許可',
		previewVariesByCulture: '言語によって異なる',
		previewVariesBySegment: 'セグメントによって異なる',
		previewCompositions: '構成',
		previewGenericTab: '汎用',
		previewNoProperties: 'プロパティなし',
		previewMissingDataType: 'このプロパティのデータ型はまだサイトに存在しません',
		previewNewDataType: '新しいデータ型',
		previewNew: '新規',
		previewParent: '親',
		previewRoot: '(ルート)',
		previewSortOrder: '並び順',
		previewTemplate: 'テンプレート',
		previewPublished: '公開済み',
		previewNotPublished: '未公開',
		previewTrashed: 'ごみ箱内',
		previewCulture: '言語',
		previewOnlyChanges: '変更のみ表示',
		previewNoValueChanges: '値の変更はありません',

		runningInBackground:
			'uSync はこの処理をバックグラウンドで実行しています。このページから移動しても処理は続行されます。',

		dismissBackgroundRun: '実際には実行されていませんか？この表示をリセット',

		connectionLost:
			'サーバーとの接続が切断されました。処理はバックグラウンドで続行されますが、ここに更新は表示されません。',

		importSingle: 'インポート',
		importSingleWarning:
			'この項目を Umbraco にインポートします。この項目に依存関係がある場合、それらはインポートされないため、手動で解決する必要があります。',
		importSingleSuccess: '項目は正常にインポートされました',
		importSingleFailed: `<p>項目のインポート中にエラーが発生しました</p><strong>%0%</strong>`,

		changeAction: 'アクション',
		changeItem: '項目',
		changeDifference: '相違点',

		changeProperty: 'プロパティ',
		changeRawXml: 'XML (生データ)',
		changeError: 'エラー',
		changeWarning: '警告',

		diffOneChange: '1 件の変更',
		diffChangeCount: '{0} 件の変更',
		diffChangeCapped: '{1} 件中 {0} 件の変更',
		diffMoreChanges: '他 {0} 件の変更',
		diffMoreChangesAtLeast: '他 {0} 件以上の変更',
		diffLineCount: '+{0} / -{1} 行',
		diffShowUnchanged: '変更のない {0} 行を表示',
		diffHideUnchanged: '変更のない行を非表示',

		diffValueChanged: '値が変更されました',
		diffValueAdded: '値が追加されました',
		diffValueRemoved: '値が削除されました',
		diffReordered: '項目が並べ替えられました',

		diffMaskedShort: '非表示の値',
		diffMasked: 'この値は非表示のため比較できません',
		diffTooLargeShort: '大きすぎて比較できません',
		diffTooLarge: 'この値は大きすぎて比較できないため、元の値を表示しています',
		diffDegraded:
			'この比較は大きすぎて完全に計算できなかったため、簡略化されています',

		diffAdded: '追加',
		diffRemoved: '削除',
		diffChanged: '変更',
		diffOldValue: '旧値',
		diffNewValue: '新値',

		diffShowRaw: '元の値を表示',
		diffHideRaw: '元の値を非表示',
		diffPath: 'パス: {0}',
		diffCopyPath: 'パスをコピー',
		diffExpandedNote: 'この値にはエンコードされた JSON が含まれているため、展開して表示しています',

		changeCreate: 'この項目は Umbraco に存在しないため、作成されます',
		noChangesImport: 'この項目に変更は加えられませんでした',
		noChangesReport: '変更は検出されませんでした',
		noChangesDelete: 'この項目は Umbraco から削除されました',
		// プロパティの詳細がない変更 (ファイルはこの形で報告される) なので、「変更なし」ではない。
		noChangesUpdate: 'この項目は更新されます',
		noChangesWillChange: 'この項目は変更されます',

		importHeader: 'ファイルからインポート',

		success: '成功',
		change: '変更',
		changeType: '種類',
		changeName: '名前',
		changeDetail: '詳細',
		changeHeading: '結果',
		changeCount: '{1}/{0} 件の変更',
		noChangeCount: '0/{0} 件の変更',
		filterResults: '結果を絞り込む',
		searchResults: '名前で検索',
		noMatchingItems: '現在のフィルターに一致する項目はありません',

		changeTypeNoChange: '変更なし',
		changeTypeCreate: '作成',
		changeTypeImport: 'インポート',
		changeTypeExport: 'エクスポート',
		changeTypeUpdate: '更新',
		changeTypeDelete: '削除',
		changeTypeWillChange: '変更予定',
		changeTypeInformation: '情報',
		changeTypeRolledback: 'ロールバック済み',
		changeTypeFail: '失敗',
		changeTypeImportFail: 'インポート失敗',
		changeTypeMismatch: '不一致',
		changeTypeParentMissing: '親が見つかりません',
		changeTypeHidden: '非表示',
		changeTypeClean: 'クリーン',
		changeTypeRemoved: '削除済み',

		legacyInfo: `<p>uSync は <strong>%0%</strong> に旧バージョンの uSync フォルダーを検出しました。<br />
						中のコンテンツは何らかの変換が必要になる可能性があります</p>`,

		legacyObsolete: `<h4>廃止されたデータ型</h4>
				<ul>%0%</ul>
				<p>これらのデータ型は
					<a href="https://github.com/Jumoo/uSyncMigrations" target="_blank">uSync.Migrations</a> を使って変換できます<br />
					<em>(uSync のフルリリースでは、ここで変換が行われます。)</em></p>`,

		legacyCopy: `<h4>%1% にコピー</h4>
					<p>%0% フォルダーを %1% フォルダーにコピーして<br />インポートを実行できます。</p>
					<p>変換が必要なものがなければ、すべてインポートされるはずです。</p>
					<p><strong>このポップアップを表示しないようにするには、%0% フォルダーを削除するか名前を変更してください</strong></p>`,

		hmacMismatch: `<h4>HMAC の不一致 <uui-icon name="alert"></uui-icon></h4>
			<p>uSync フォルダー内のファイルの生成に使われた <code>Imaging:HMAC</code> 設定が、このサイトの現在の設定と一致していないようです。</p>
			<p>RTE コントロール内の画像は URL に HMAC 値が付加されるため、追加の設定をしないと正しく表示されない可能性があります。</p>
			<ul><li>uSync で「HMAC マッピング」を有効にするか、</li>
			<li><code>Imaging:HMAC</code> 設定の HMAC 値が、uSync フォルダー内のファイルの生成に使われた値と一致するようにしてください</li></ul>`,
		formatMismatch:
			'同期ファイルの形式バージョンが想定されたバージョンと一致しません。互換性の問題がある可能性があります。',

		legacyBanner:
			'このサイトには以前のバージョンの uSync のファイルが含まれています。詳細はレガシータブで確認してください。',

		legacyCopyTitle: 'v%0% のファイルを上書き',
		legacyCopyContent:
			'%0% フォルダーの内容を旧 uSync フォルダーのファイルで上書きしてもよろしいですか？',

		legacyIgnoreTitle: 'レガシーファイルを無視',
		legacyIgnoreContent:
			'旧 uSync フォルダー内のファイルを無視してもよろしいですか？',

		legacyHeadline: '旧バージョンの uSync フォルダーを検出しました',
		legacyFilesHeadline: '旧バージョンの uSync ファイルを検出しました',
		legacyFound: 'uSync は <strong>%0%</strong> に旧バージョンの uSync フォルダーを検出しました。中のコンテンツは何らかの変換が必要になる可能性があります。',
		legacyObsoleteHeadline: '廃止されたデータ型',
		legacyObsoleteIntro: '旧フォルダー内で見つかった次のデータ型は Umbraco 14 以降ではサポートされていないため、変換が必要です。',
		legacyConvert: 'これらのデータ型は <a href="https://github.com/Jumoo/uSyncMigrations" target="_blank" rel="noopener">uSync.Migrations</a> を使って変換できます',
		legacyOverwrite: 'v%0% フォルダーを上書き',
		legacyOverwriteDesc: '旧フォルダーの内容を新しい %0% フォルダーにコピーします',
		legacyCopyConfirm: 'コピー',
		legacyIgnore: '旧フォルダーを無視',
		legacyIgnoreDesc: '旧フォルダーを無視して続行します',
		legacyIgnoreConfirm: '無視',

		errorHeader:
			'この項目の処理中にエラーが発生しました。詳細は以下のとおりです:',

		uploadIntro: 'アップロードする uSync ファイルを含む zip ファイルを選択してください',
		uploadSuccess: 'ファイルはアップロードされ、uSync フォルダーに展開されました',
		uploadError: 'ファイルのアップロード中にエラーが発生しました',
		selectZipFile: 'uSync の zip ファイルを選択',
		viewError: 'エラーを表示',
		findOutMore: '詳細を見る',

		itemTypeILanguage: '言語',
		itemTypeIDictionaryItem: 'ディクショナリ項目',
		itemTypeIDataType: 'データ型',
		itemTypeITemplate: 'テンプレート',
		itemTypeIContentType: 'コンテンツタイプ',
		itemTypeIMediaType: 'メディアタイプ',
		itemTypeIMemberType: 'メンバータイプ',
		itemTypeIContent: 'コンテンツ',
		itemTypeIMedia: 'メディア',
		itemTypeIDomain: 'ドメイン',
		itemTypeIWebhook: 'Webhook',
		itemTypeIRelationType: '関連タイプ',
		itemTypeMediaFile: 'メディアファイル',

		ILanguage: '言語',
		IDictionaryItem: 'ディクショナリ項目',
		IDataType: 'データ型',
		ITemplate: 'テンプレート',
		IContentType: 'コンテンツタイプ',
		IMediaType: 'メディアタイプ',
		IMemberType: 'メンバータイプ',
		IContent: 'コンテンツ',
		IMedia: 'メディア',
		IDomain: 'ドメイン',
		IWebhook: 'Webhook',
		IRelationType: '関連タイプ',
		MediaFile: 'メディアファイル',
		IFile: 'ファイル',
		IScript: 'スクリプト',
		IStylesheet: 'スタイルシート',
		IPartialView: '部分ビュー',
		XElement: 'その他',
		LanguageHandler: '言語',
		DictionaryHandler: 'ディクショナリ項目',
		DataTypeHandler: 'データ型',
		TemplateHandler: 'テンプレート',
		ContentTypeHandler: 'コンテンツタイプ',
		MediaTypeHandler: 'メディアタイプ',
		MemberTypeHandler: 'メンバータイプ',
		ContentHandler: 'コンテンツ',
		MediaHandler: 'メディア',
		RelationTypeHandler: '関連タイプ',
		EntityContainer: 'コンテナー',
	},
	USyncSettings: {
		settings: 'uSync 設定',
		filesAndFolders: 'ファイルとフォルダー',
		handlerDefaults: 'ハンドラーの既定値',

		processingMode: '処理モード',
		processingModeDesc:
			'uSync の処理の実行方法 (バックグラウンドまたは対話形式 (通常))',

		importAtStartup: '起動時にインポート',
		importAtStartupDesc: 'Umbraco の起動時にディスク上のファイルをインポートします',

		exportAtStartup: '起動時にエクスポート',
		exportAtStartupDesc: 'サイトの起動時に Umbraco の設定をエクスポートします',

		exportOnSave: '保存時にエクスポート',
		exportOnSaveDesc: '項目の保存時に uSync ファイルを生成します',

		uiEnabledGroups: 'UI で有効なグループ',
		uiEnabledGroupsDesc: 'ダッシュボードで表示・使用できるハンドラーグループ',

		failOnMissingParent: '親がない場合は失敗',
		failOnMissingParentDesc: '親アイテムがない場合、アイテムのインポートを失敗させます',

		currentHandlerSet: '現在のセット',

		handlerSet: '既定のハンドラーセット',
		handlerSetDesc: 'このサイトで使用する既定のハンドラーセット',

		flatStructure: 'フラット構造',
		flatStructureDesc: '同じ種類のすべての項目をフラットなフォルダー構造で保存します',

		guidNames: 'ファイル名に GUID を使用',
		guidNamesDesc: '項目の GUID をファイル名として使用します',

		handlerGroups: 'ハンドラーグループ',
		handlerGroupsDesc: 'ハンドラーセットを制限するグループ',

		disabledHandlers: '無効なハンドラー',
		disabledHandlersDesc: 'このハンドラーセットで明示的に無効化されたハンドラー',

		folders: 'フォルダー',
		foldersDesc:
			'uSync がファイルを探すフォルダー (項目は通常、リストの最後のフォルダーに保存されます)',

		rootSite: 'ルートサイト',
		rootSiteDesc: 'このサイトが他のサイトのルートかどうか。',

		rootLocked: 'ルートをロック',
		rootLockedDesc: 'ルートサイトに由来する項目の変更をロックしますか？',

		help: '設定は appsettings.json ファイルで管理されます。<a href="https://docs.jumoo.co.uk/usync/uSync/reference/config" target="_blank" rel="noopener">ドキュメントを参照</a>',

		bootSettings: '初回起動 🥾 の設定',

		firstBoot: '初回起動時にインポート',
		firstBootDesc: 'サイトの初回起動時にインポート処理を実行します',

		firstBootGroup: '初回起動時のグループ',
		firstBootGroupDesc: '初回起動時に実行するグループ',
	},
};
