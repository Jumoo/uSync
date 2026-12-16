export default {
	uSync: {
		section: 'Synchronizace',
		name: 'uSync',
		banner: 'uSync – synchronizujte všechno',

		migrate: 'Migrovat',
		defaultView: 'Výchozí',
		settingsView: 'Nastavení',
		addons: 'Doplňky',

		groupEverything: 'Vše',
		groupContent: 'Obsah',
		groupSettings: 'Nastavení',
		groupForms: 'Formuláře',
		groupMedia: 'Média',
		groupMembers: 'Členové',

		Report: 'Přehled',
		Import: 'Importovat',
		Export: 'Exportovat',
		ImportForce: 'Importovat (vynutit)',
		ExportClean: 'Exportovat (vyčistit)',
		ExportFile: 'Exportovat do souboru',
		ImportFile: 'Importovat ze souboru',

		noChange: 'Nic se nezměnilo',
		showAll: 'Zobrazit všechny položky',

		detailHeadline: 'Zjištěné změny',
		detailHeader: 'Co se liší',
		detailPosition: '%0% z %1%',

		changesTab: 'Změny',
		diffTab: 'Rozdíly',
		previewCurrent: 'Aktuální (tento web)',
		previewIncoming: 'Příchozí (soubory uSync)',
		previewNotInSite: 'Tato položka na webu zatím neexistuje',
		previewDeleted: 'Import tuto položku smaže nebo přejmenuje',
		previewFailed: 'Příchozí položku se nepodařilo sestavit pro náhled',
		previewEditor: 'Náhled editoru',
		previewEditorDesc: 'Jak tento datový typ vidí editoři',
		previewConfiguration: 'Konfigurace',
		previewNoConfiguration: 'Bez konfigurace',
		previewPropertyEditor: 'Editor vlastnosti',
		previewPropertyEditorUi: 'Uživatelské rozhraní editoru vlastnosti',
		previewDocumentType: 'Typ dokumentu',
		previewMediaType: 'Typ média',
		previewMemberType: 'Typ člena',
		previewElementType: 'Typ prvku',
		previewAllowedAtRoot: 'Povoleno v kořeni',
		previewVariesByCulture: 'Liší se podle jazykové verze',
		previewVariesBySegment: 'Liší se podle segmentu',
		previewCompositions: 'Složení',
		previewGenericTab: 'Obecné',
		previewNoProperties: 'Žádné vlastnosti',
		previewMissingDataType: 'datový typ této vlastnosti na webu zatím neexistuje',
		previewNewDataType: 'nový datový typ',
		previewNew: 'nové',
		previewParent: 'Nadřazená položka',
		previewRoot: '(kořen)',
		previewSortOrder: 'Řazení',
		previewTemplate: 'Šablona',
		previewPublished: 'Publikováno',
		previewNotPublished: 'Nepublikováno',
		previewTrashed: 'V koši',
		previewCulture: 'Jazyk',
		previewOnlyChanges: 'Zobrazit pouze změny',
		previewNoValueChanges: 'Žádné změny hodnot',

		runningInBackground:
			'uSync spouští tento proces na pozadí; pokud tuto stránku opustíte, bude pokračovat.',

		dismissBackgroundRun: 'Ve skutečnosti neběží? Obnovit toto zobrazení',

		connectionLost:
			'spojení se serverem bylo ztraceno; proces bude pokračovat na pozadí, ale aktualizace zde neuvidíte.',

		importSingle: 'Importovat',
		importSingleWarning:
			'Tato akce naimportuje položku do Umbraco. Pokud má položka závislosti, nebudou naimportovány a bude nutné je vyřešit ručně.',
		importSingleSuccess: 'Položka byla úspěšně naimportována',
		importSingleFailed: `<p>Při importu položky došlo k chybě</p><strong>%0%</strong>`,

		changeAction: 'Akce',
		changeItem: 'Položka',
		changeDifference: 'Rozdíl',

		changeProperty: 'Vlastnost',
		changeRawXml: 'Nezpracované XML',
		changeError: 'Chyba',
		changeWarning: 'Varování',

		diffOneChange: '1 změna',
		diffChangeCount: 'Změny: {0}',
		diffChangeCapped: 'Změny: {0} z {1}',
		diffMoreChanges: 'Další změny: +{0}',
		diffMoreChangesAtLeast: 'Další změny: +{0} nebo více',
		diffLineCount: '+{0} / -{1} řádků',
		diffShowUnchanged: 'Zobrazit nezměněné řádky ({0})',
		diffHideUnchanged: 'Skrýt nezměněné řádky',

		diffValueChanged: 'Hodnota změněna',
		diffValueAdded: 'Hodnota přidána',
		diffValueRemoved: 'Hodnota odebrána',
		diffReordered: 'Položky přeuspořádány',

		diffMaskedShort: 'Skrytá hodnota',
		diffMasked: 'Tato hodnota je skrytá a nelze ji porovnat',
		diffTooLargeShort: 'Příliš velké k porovnání',
		diffTooLarge: 'Tato hodnota je příliš velká k porovnání, místo toho se zobrazují nezpracované hodnoty',
		diffDegraded:
			'Toto porovnání bylo příliš velké pro úplný výpočet, proto bylo zjednodušeno',

		diffAdded: 'Přidáno',
		diffRemoved: 'Odebráno',
		diffChanged: 'Změněno',
		diffOldValue: 'Stará hodnota',
		diffNewValue: 'Nová hodnota',

		diffShowRaw: 'Zobrazit nezpracované hodnoty',
		diffHideRaw: 'Skrýt nezpracované hodnoty',
		diffPath: 'Cesta: {0}',
		diffCopyPath: 'Kopírovat cestu',
		diffExpandedNote: 'Tato hodnota obsahuje zakódovaný JSON, který byl rozbalen',

		changeCreate: 'Tato položka v Umbraco neexistuje a bude vytvořena',
		noChangesImport: 'U této položky nebyly provedeny žádné změny',
		noChangesReport: 'Nebyly zjištěny žádné změny',
		noChangesDelete: 'Tato položka byla z Umbraco odstraněna',
		// a change with no property details (files report this way), so not "no changes".
		noChangesUpdate: 'Tato položka bude aktualizována',
		noChangesWillChange: 'Tato položka se změní',

		importHeader: 'Import ze souboru',

		success: 'Úspěch',
		change: 'Změna',
		changeType: 'Typ',
		changeName: 'Název',
		changeDetail: 'Podrobnosti',
		changeHeading: 'Výsledky',
		changeCount: 'Změny: {1}/{0}',
		noChangeCount: 'Změny: 0/{0}',
		filterResults: 'Filtrovat výsledky',
		searchResults: 'Hledat podle názvu',
		noMatchingItems: 'Aktuálním filtrům neodpovídají žádné položky',

		changeTypeNoChange: 'Beze změny',
		changeTypeCreate: 'Vytvoření',
		changeTypeImport: 'Import',
		changeTypeExport: 'Export',
		changeTypeUpdate: 'Aktualizace',
		changeTypeDelete: 'Odstranění',
		changeTypeWillChange: 'Změní se',
		changeTypeInformation: 'Informace',
		changeTypeRolledback: 'Vráceno zpět',
		changeTypeFail: 'Selhalo',
		changeTypeImportFail: 'Import selhal',
		changeTypeMismatch: 'Neshoda',
		changeTypeParentMissing: 'Chybí nadřazená položka',
		changeTypeHidden: 'Skryto',
		changeTypeClean: 'Vyčištění',
		changeTypeRemoved: 'Odebráno',

		legacyInfo: `<p>uSync našel starší složku uSync v umístění <strong>%0%</strong>.<br />
						Obsah v ní bude pravděpodobně nutné nějakým způsobem převést</p>`,

		legacyObsolete: `<h4>Zastaralé datové typy</h4>
				<ul>%0%</ul>
				<p>Tyto datové typy můžete převést pomocí
					<a href="https://github.com/Jumoo/uSyncMigrations" target="_blank">uSync.Migrations</a><br />
					<em>(V plné verzi uSync bude převod probíhat zde.)</em></p>`,

		legacyCopy: `<h4>Kopírovat do %1%</h4>
					<p>Složku %0% můžete zkopírovat do složky %1%<br />a spustit import.</p>
					<p>Pokud není nutné nic převádět, mělo by se naimportovat vše.</p>
					<p><strong>Odstraňte nebo přejmenujte složku %0%, aby se toto okno už nezobrazovalo</strong></p>`,

		hmacMismatch: `<h4>Neshoda HMAC <uui-icon name="alert"></uui-icon></h4>
			<p>Zdá se, že nastavení <code>Imaging:HMAC</code> použité k vygenerování souborů ve složce uSync neodpovídá aktuálnímu nastavení tohoto webu.</p>
			<p>Obrázky uvnitř ovládacích prvků RTE mají hodnotu HMAC připojenou k URL a bez další konfigurace se nemusí správně zobrazit.</p>
			<ul><li>V uSync můžete zapnout „mapování HMAC“,</li>
			<li>nebo zajistit, aby hodnota HMAC v nastavení <code>Imaging:HMAC</code> odpovídala hodnotě použité k vygenerování souborů ve složce uSync</li></ul>`,
		formatMismatch:
			'Verze formátu synchronizačních souborů neodpovídá očekávané verzi. Může to znamenat možný problém s kompatibilitou.',

		legacyBanner:
			'Tento web obsahuje soubory z předchozí verze uSync, podrobnosti najdete na kartě starších souborů.',

		legacyCopyTitle: 'Přepsat soubory v%0%',
		legacyCopyContent:
			'Opravdu chcete přepsat obsah složky %0% soubory ze starší složky uSync?',

		legacyIgnoreTitle: 'Ignorovat starší soubory',
		legacyIgnoreContent:
			'Opravdu chcete ignorovat soubory ve starší složce uSync?',

		legacyHeadline: 'Zjištěna starší složka uSync',
		legacyFilesHeadline: 'Zjištěny starší soubory uSync',
		legacyFound: 'uSync našel starší složku uSync v umístění <strong>%0%</strong>. Obsah bude pravděpodobně nutné nějakým způsobem převést.',
		legacyObsoleteHeadline: 'Zastaralé datové typy',
		legacyObsoleteIntro: 'Následující datové typy - nalezené ve starší složce - již nejsou v Umbraco 14+ podporovány a bude nutné je převést.',
		legacyConvert: 'Tyto datové typy můžete převést pomocí <a href="https://github.com/Jumoo/uSyncMigrations" target="_blank" rel="noopener">uSync.Migrations</a>',
		legacyOverwrite: 'Přepsat složku v%0%',
		legacyOverwriteDesc: 'Zkopírovat obsah starší složky do nové složky %0%',
		legacyCopyConfirm: 'Kopírovat',
		legacyIgnore: 'Ignorovat starší složku',
		legacyIgnoreDesc: 'Ignorovat starší složku a pokračovat',
		legacyIgnoreConfirm: 'Ignorovat',

		errorHeader:
			'U této položky došlo během procesu k chybě, podrobnosti jsou níže:',

		uploadIntro: 'Vyberte soubor zip se soubory uSync, které chcete nahrát',
		uploadSuccess: 'Soubory byly nahrány a rozbaleny do složky uSync',
		uploadError: 'Při nahrávání souborů došlo k chybě',
		selectZipFile: 'Vyberte soubor zip uSync',
		viewError: 'Zobrazit chybu',
		findOutMore: 'Zjistit více',

		itemTypeILanguage: 'Jazyk',
		itemTypeIDictionaryItem: 'Položka slovníku',
		itemTypeIDataType: 'Datový typ',
		itemTypeITemplate: 'Šablona',
		itemTypeIContentType: 'Typ obsahu',
		itemTypeIMediaType: 'Typ média',
		itemTypeIMemberType: 'Typ člena',
		itemTypeIContent: 'Obsah',
		itemTypeIMedia: 'Média',
		itemTypeIDomain: 'Doména',
		itemTypeIWebhook: 'Webhook',
		itemTypeIRelationType: 'Typ vztahu',
		itemTypeMediaFile: 'Soubor média',

		ILanguage: 'Jazyk',
		IDictionaryItem: 'Položky slovníku',
		IDataType: 'Datové typy',
		ITemplate: 'Šablony',
		IContentType: 'Typy obsahu',
		IMediaType: 'Typy médií',
		IMemberType: 'Typy členů',
		IContent: 'Obsah',
		IMedia: 'Média',
		IDomain: 'Domény',
		IWebhook: 'Webhooky',
		IRelationType: 'Typy vztahů',
		MediaFile: 'Soubory médií',
		IFile: 'Soubory',
		IScript: 'Skripty',
		IStylesheet: 'Stylopisy',
		IPartialView: 'Částečné šablony',
		XElement: 'Ostatní',
		LanguageHandler: 'Jazyky',
		DictionaryHandler: 'Položky slovníku',
		DataTypeHandler: 'Datové typy',
		TemplateHandler: 'Šablony',
		ContentTypeHandler: 'Typy obsahu',
		MediaTypeHandler: 'Typy médií',
		MemberTypeHandler: 'Typy členů',
		ContentHandler: 'Obsah',
		MediaHandler: 'Média',
		RelationTypeHandler: 'Typy vztahů',
		EntityContainer: 'Kontejnery',
	},
	USyncSettings: {
		settings: 'Nastavení uSync',
		filesAndFolders: 'Soubory a složky',
		handlerDefaults: 'Výchozí nastavení handlerů',

		processingMode: 'Režim zpracování',
		processingModeDesc:
			'Jak proces uSync běží, buď na pozadí, nebo interaktivně (Normální)',

		importAtStartup: 'Import při spuštění',
		importAtStartupDesc: 'Spustit import souborů z disku při startu Umbraco',

		exportAtStartup: 'Export při spuštění',
		exportAtStartupDesc: 'Exportovat nastavení Umbraco při startu webu',

		exportOnSave: 'Export při uložení',
		exportOnSaveDesc: 'Generovat soubory uSync při ukládání položek',

		uiEnabledGroups: 'Skupiny povolené v rozhraní',
		uiEnabledGroupsDesc: 'Skupiny handlerů, které lze vidět/používat na nástěnce',

		failOnMissingParent: 'Selhat při chybějící nadřazené položce',
		failOnMissingParentDesc: 'Selhat při importu položky, pokud chybí její nadřazená položka',

		currentHandlerSet: 'Aktuální sada',

		handlerSet: 'Výchozí sada handlerů',
		handlerSetDesc: 'Výchozí sada handlerů používaná pro tento web',

		flatStructure: 'Plochá struktura',
		flatStructureDesc: 'Všechny položky daného typu se ukládají do ploché struktury složek',

		guidNames: 'Používat GUID pro názvy souborů',
		guidNamesDesc: 'Použít GUID položky jako název souboru',

		handlerGroups: 'Skupiny handlerů',
		handlerGroupsDesc: 'Skupiny, na které se sada handlerů omezí',

		disabledHandlers: 'Zakázané handlery',
		disabledHandlersDesc: 'Handlery výslovně zakázané pro tuto sadu handlerů',

		folders: 'Složky',
		foldersDesc:
			'Složky, ve kterých uSync hledá soubory (položky se obvykle ukládají do poslední složky v seznamu)',

		rootSite: 'Kořenový web',
		rootSiteDesc: 'Zda je tento web kořenem pro další weby.',

		rootLocked: 'Kořen uzamčen',
		rootLockedDesc: 'Jsou změny položek z kořenového webu uzamčeny?',

		help: 'Nastavení se řídí souborem appsettings.json. <a href="https://docs.jumoo.co.uk/usync/uSync/reference/config" target="_blank" rel="noopener">viz naše dokumentace</a>',

		bootSettings: 'Nastavení prvního spuštění 🥾',

		firstBoot: 'Import při prvním spuštění',
		firstBootDesc: 'Spustit proces importu při prvním spuštění webu',

		firstBootGroup: 'Skupiny prvního spuštění',
		firstBootGroupDesc: 'Skupiny, které se spustí při prvním spuštění',
	},
};
