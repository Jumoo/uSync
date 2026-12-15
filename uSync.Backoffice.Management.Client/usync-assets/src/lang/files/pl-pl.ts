export default {
	uSync: {
		section: 'Synchronizacja',
		name: 'uSync',
		banner: 'uSync – synchronizuj wszystko',

		migrate: 'Migruj',
		defaultView: 'Domyślne',
		settingsView: 'Ustawienia',
		addons: 'Dodatki',

		groupEverything: 'Wszystko',
		groupContent: 'Treść',
		groupSettings: 'Ustawienia',
		groupForms: 'Formularze',
		groupMedia: 'Media',
		groupMembers: 'Członkowie',

		Report: 'Raport',
		Import: 'Importuj',
		Export: 'Eksportuj',
		ImportForce: 'Importuj (wymuś)',
		ExportClean: 'Eksportuj (wyczyść)',
		ExportFile: 'Eksportuj do pliku',
		ImportFile: 'Importuj z pliku',

		noChange: 'Nic się nie zmieniło',
		showAll: 'Pokaż wszystkie elementy',

		detailHeadline: 'Wykryte zmiany',
		detailHeader: 'Co się różni',
		detailPosition: '%0% z %1%',

		changesTab: 'Zmiany',
		diffTab: 'Różnice',
		previewCurrent: 'Bieżące (ta witryna)',
		previewIncoming: 'Przychodzące (pliki uSync)',
		previewNotInSite: 'Ten element jeszcze nie istnieje w witrynie',
		previewDeleted: 'Import usunie ten element lub zmieni jego nazwę',
		previewFailed: 'Nie udało się zbudować przychodzącego elementu do podglądu',
		previewEditor: 'Podgląd edytora',
		previewEditorDesc: 'Jak ten typ danych wygląda dla edytorów',
		previewConfiguration: 'Konfiguracja',
		previewNoConfiguration: 'Brak konfiguracji',
		previewPropertyEditor: 'Edytor właściwości',
		previewPropertyEditorUi: 'Interfejs edytora właściwości',
		previewDocumentType: 'Typ dokumentu',
		previewMediaType: 'Typ mediów',
		previewMemberType: 'Typ członka',
		previewElementType: 'Typ elementu',
		previewAllowedAtRoot: 'Dozwolony w katalogu głównym',
		previewVariesByCulture: 'Różni się w zależności od kultury',
		previewVariesBySegment: 'Różni się w zależności od segmentu',
		previewCompositions: 'Kompozycje',
		previewGenericTab: 'Ogólne',
		previewNoProperties: 'Brak właściwości',
		previewMissingDataType: 'typ danych tej właściwości jeszcze nie istnieje w witrynie',
		previewNewDataType: 'nowy typ danych',
		previewNew: 'nowy',
		previewParent: 'Element nadrzędny',
		previewRoot: '(katalog główny)',
		previewSortOrder: 'Porządek sortowania',
		previewTemplate: 'Szablon',
		previewPublished: 'Opublikowany',
		previewNotPublished: 'Nieopublikowany',
		previewTrashed: 'W koszu',
		previewCulture: 'Język',
		previewOnlyChanges: 'Pokaż tylko zmiany',
		previewNoValueChanges: 'Brak zmian wartości',

		runningInBackground:
			'uSync wykonuje ten proces w tle; jeśli opuścisz tę stronę, będzie on kontynuowany.',

		dismissBackgroundRun: 'W rzeczywistości nic nie działa? Zresetuj ten widok',

		connectionLost:
			'utracono połączenie z serwerem; proces będzie kontynuowany w tle, ale nie zobaczysz tutaj aktualizacji.',

		importSingle: 'Importuj',
		importSingleWarning:
			'Ten element zostanie zaimportowany do Umbraco. Jeśli ma zależności, nie zostaną one zaimportowane i trzeba będzie rozwiązać je ręcznie.',
		importSingleSuccess: 'Element został pomyślnie zaimportowany',
		importSingleFailed: `<p>Wystąpił błąd podczas importowania elementu</p><strong>%0%</strong>`,

		changeAction: 'Akcja',
		changeItem: 'Element',
		changeDifference: 'Różnica',

		changeProperty: 'Właściwość',
		changeRawXml: 'Surowy XML',
		changeError: 'Błąd',
		changeWarning: 'Ostrzeżenie',

		diffOneChange: '1 zmiana',
		diffChangeCount: 'Zmiany: {0}',
		diffChangeCapped: 'Zmiany: {0} z {1}',
		diffMoreChanges: 'Więcej zmian: +{0}',
		diffMoreChangesAtLeast: 'Więcej zmian: +{0} lub więcej',
		diffLineCount: '+{0} / -{1} wierszy',
		diffShowUnchanged: 'Pokaż niezmienione wiersze ({0})',
		diffHideUnchanged: 'Ukryj niezmienione wiersze',

		diffValueChanged: 'Wartość zmieniona',
		diffValueAdded: 'Wartość dodana',
		diffValueRemoved: 'Wartość usunięta',
		diffReordered: 'Zmieniono kolejność elementów',

		diffMaskedShort: 'Ukryta wartość',
		diffMasked: 'Ta wartość jest ukryta i nie można jej porównać',
		diffTooLargeShort: 'Zbyt duże do porównania',
		diffTooLarge: 'Ta wartość jest zbyt duża do porównania, zamiast tego wyświetlane są surowe wartości',
		diffDegraded:
			'To porównanie było zbyt duże, aby obliczyć je w całości, więc zostało uproszczone',

		diffAdded: 'Dodano',
		diffRemoved: 'Usunięto',
		diffChanged: 'Zmieniono',
		diffOldValue: 'Stara wartość',
		diffNewValue: 'Nowa wartość',

		diffShowRaw: 'Pokaż surowe wartości',
		diffHideRaw: 'Ukryj surowe wartości',
		diffPath: 'Ścieżka: {0}',
		diffCopyPath: 'Kopiuj ścieżkę',
		diffExpandedNote: 'Ta wartość zawiera zakodowany JSON, który został rozwinięty',

		changeCreate: 'Ten element nie istnieje w Umbraco i zostanie utworzony',
		noChangesImport: 'W tym elemencie nie wprowadzono żadnych zmian',
		noChangesReport: 'Nie wykryto zmian',
		noChangesDelete: 'Ten element został usunięty z Umbraco',
		// a change with no property details (files report this way), so not "no changes".
		noChangesUpdate: 'Ten element zostanie zaktualizowany',
		noChangesWillChange: 'Ten element się zmieni',

		importHeader: 'Import z pliku',

		success: 'Sukces',
		change: 'Zmiana',
		changeType: 'Typ',
		changeName: 'Nazwa',
		changeDetail: 'Szczegóły',
		changeHeading: 'Wyniki',
		changeCount: 'Zmiany: {1}/{0}',
		noChangeCount: 'Zmiany: 0/{0}',
		filterResults: 'Filtruj wyniki',
		searchResults: 'Szukaj według nazwy',
		noMatchingItems: 'Żaden element nie pasuje do bieżących filtrów',

		changeTypeNoChange: 'Bez zmian',
		changeTypeCreate: 'Utworzenie',
		changeTypeImport: 'Import',
		changeTypeExport: 'Eksport',
		changeTypeUpdate: 'Aktualizacja',
		changeTypeDelete: 'Usunięcie',
		changeTypeWillChange: 'Zostanie zmieniony',
		changeTypeInformation: 'Informacja',
		changeTypeRolledback: 'Wycofano',
		changeTypeFail: 'Niepowodzenie',
		changeTypeImportFail: 'Import nie powiódł się',
		changeTypeMismatch: 'Niezgodność',
		changeTypeParentMissing: 'Brak elementu nadrzędnego',
		changeTypeHidden: 'Ukryty',
		changeTypeClean: 'Czyszczenie',
		changeTypeRemoved: 'Usunięto',

		legacyInfo: `<p>uSync znalazł starszy folder uSync w lokalizacji <strong>%0%</strong>.<br />
						Prawdopodobnie jego zawartość będzie wymagała jakiejś konwersji</p>`,

		legacyObsolete: `<h4>Przestarzałe typy danych</h4>
				<ul>%0%</ul>
				<p>Możesz przekonwertować te typy danych za pomocą
					<a href="https://github.com/Jumoo/uSyncMigrations" target="_blank">uSync.Migrations</a><br />
					<em>(W pełnej wersji uSync konwersja będzie odbywać się tutaj.)</em></p>`,

		legacyCopy: `<h4>Kopiuj do %1%</h4>
					<p>Możesz skopiować folder %0% do folderu %1%<br />i uruchomić import.</p>
					<p>Jeśli nic nie wymaga konwersji, wszystko powinno się zaimportować.</p>
					<p><strong>Usuń folder %0% lub zmień jego nazwę, aby to okno przestało się pojawiać</strong></p>`,

		hmacMismatch: `<h4>Niezgodność HMAC <uui-icon name="alert"></uui-icon></h4>
			<p>Wygląda na to, że ustawienie <code>Imaging:HMAC</code> użyte do wygenerowania plików w folderze uSync nie zgadza się z bieżącym ustawieniem tej witryny.</p>
			<p>Obrazy w kontrolkach RTE mają wartość HMAC dołączoną do adresu URL i bez dodatkowej konfiguracji mogą nie wyświetlać się poprawnie.</p>
			<ul><li>Możesz włączyć „mapowanie HMAC” w uSync,</li>
			<li>albo upewnić się, że wartość HMAC w ustawieniu <code>Imaging:HMAC</code> odpowiada wartości użytej do wygenerowania plików w folderze uSync</li></ul>`,
		formatMismatch:
			'Wersja formatu plików synchronizacji nie odpowiada oczekiwanej wersji. Może to wskazywać na potencjalny problem ze zgodnością.',

		legacyBanner:
			'Ta witryna zawiera pliki z poprzedniej wersji uSync, szczegóły znajdziesz na karcie starszych plików.',

		legacyCopyTitle: 'Nadpisz pliki v%0%',
		legacyCopyContent:
			'Czy na pewno chcesz nadpisać zawartość folderu %0% plikami ze starszego folderu uSync?',

		legacyIgnoreTitle: 'Ignoruj starsze pliki',
		legacyIgnoreContent:
			'Czy na pewno chcesz ignorować pliki w starszym folderze uSync?',

		legacyHeadline: 'Wykryto starszy folder uSync',
		legacyFilesHeadline: 'Wykryto starsze pliki uSync',
		legacyFound: 'uSync znalazł stary folder uSync w lokalizacji <strong>%0%</strong>. Prawdopodobnie jego zawartość będzie wymagała jakiejś konwersji.',
		legacyObsoleteHeadline: 'Przestarzałe typy danych',
		legacyObsoleteIntro: 'Poniższe typy danych, znalezione w starszym folderze, nie są już obsługiwane w Umbraco 14+ i trzeba je przekonwertować.',
		legacyConvert: 'Możesz przekonwertować te typy danych za pomocą <a href="https://github.com/Jumoo/uSyncMigrations" target="_blank" rel="noopener">uSync.Migrations</a>',
		legacyOverwrite: 'Nadpisz folder v%0%',
		legacyOverwriteDesc: 'Skopiuj zawartość starszego folderu do nowego folderu %0%',
		legacyCopyConfirm: 'Kopiuj',
		legacyIgnore: 'Ignoruj starszy folder',
		legacyIgnoreDesc: 'Zignoruj starszy folder i kontynuuj',
		legacyIgnoreConfirm: 'Ignoruj',

		errorHeader:
			'W trakcie procesu przy tym elemencie wystąpił błąd, szczegóły poniżej:',

		uploadIntro: 'Wybierz plik zip z plikami uSync, które chcesz przesłać',
		uploadSuccess: 'Pliki zostały przesłane i rozpakowane do folderu uSync',
		uploadError: 'Wystąpił błąd podczas przesyłania plików',
		selectZipFile: 'Wybierz plik zip uSync',
		viewError: 'Pokaż błąd',
		findOutMore: 'Dowiedz się więcej',

		itemTypeILanguage: 'Język',
		itemTypeIDictionaryItem: 'Element słownika',
		itemTypeIDataType: 'Typ danych',
		itemTypeITemplate: 'Szablon',
		itemTypeIContentType: 'Typ treści',
		itemTypeIMediaType: 'Typ mediów',
		itemTypeIMemberType: 'Typ członka',
		itemTypeIContent: 'Treść',
		itemTypeIMedia: 'Media',
		itemTypeIDomain: 'Domena',
		itemTypeIWebhook: 'Webhook',
		itemTypeIRelationType: 'Typ relacji',
		itemTypeMediaFile: 'Plik multimedialny',

		ILanguage: 'Język',
		IDictionaryItem: 'Elementy słownika',
		IDataType: 'Typy danych',
		ITemplate: 'Szablony',
		IContentType: 'Typy treści',
		IMediaType: 'Typy mediów',
		IMemberType: 'Typy członków',
		IContent: 'Treść',
		IMedia: 'Media',
		IDomain: 'Domeny',
		IWebhook: 'Webhooki',
		IRelationType: 'Typy relacji',
		MediaFile: 'Pliki multimedialne',
		IFile: 'Pliki',
		IScript: 'Skrypty',
		IStylesheet: 'Arkusze stylów',
		IPartialView: 'Częściowe widoki',
		XElement: 'Inne',
		LanguageHandler: 'Języki',
		DictionaryHandler: 'Elementy słownika',
		DataTypeHandler: 'Typy danych',
		TemplateHandler: 'Szablony',
		ContentTypeHandler: 'Typy treści',
		MediaTypeHandler: 'Typy mediów',
		MemberTypeHandler: 'Typy członków',
		ContentHandler: 'Treść',
		MediaHandler: 'Media',
		RelationTypeHandler: 'Typy relacji',
		EntityContainer: 'Kontenery',
	},
	USyncSettings: {
		settings: 'Ustawienia uSync',
		filesAndFolders: 'Pliki i foldery',
		handlerDefaults: 'Domyślne ustawienia handlerów',

		processingMode: 'Tryb przetwarzania',
		processingModeDesc:
			'Sposób działania procesu uSync: w tle lub interaktywnie (Normalny)',

		importAtStartup: 'Import przy uruchomieniu',
		importAtStartupDesc: 'Uruchom import plików z dysku podczas startu Umbraco',

		exportAtStartup: 'Eksport przy uruchomieniu',
		exportAtStartupDesc: 'Eksportuj ustawienia Umbraco podczas startu witryny',

		exportOnSave: 'Eksport przy zapisie',
		exportOnSaveDesc: 'Generuj pliki uSync podczas zapisywania elementów',

		uiEnabledGroups: 'Grupy włączone w interfejsie',
		uiEnabledGroupsDesc: 'Grupy handlerów, które można zobaczyć/używać na pulpicie',

		failOnMissingParent: 'Błąd przy braku elementu nadrzędnego',
		failOnMissingParentDesc: 'Przerwij import elementu, gdy brakuje jego elementu nadrzędnego',

		currentHandlerSet: 'Bieżący zestaw',

		handlerSet: 'Domyślny zestaw handlerów',
		handlerSetDesc: 'Domyślny zestaw handlerów używany w witrynie',

		flatStructure: 'Płaska struktura',
		flatStructureDesc: 'Wszystkie elementy danego typu są przechowywane w płaskiej strukturze folderów',

		guidNames: 'Używaj identyfikatorów GUID jako nazw plików',
		guidNamesDesc: 'Używaj GUID elementu jako nazwy pliku',

		handlerGroups: 'Grupy handlerów',
		handlerGroupsDesc: 'Grupy, do których ograniczony jest zestaw handlerów',

		disabledHandlers: 'Wyłączone handlery',
		disabledHandlersDesc: 'Handlery jawnie wyłączone dla tego zestawu handlerów',

		folders: 'Foldery',
		foldersDesc:
			'Foldery, w których uSync szuka plików (elementy są zwykle zapisywane w ostatnim folderze na liście)',

		rootSite: 'Witryna główna',
		rootSiteDesc: 'Czy ta witryna jest witryną główną dla innych witryn.',

		rootLocked: 'Witryna główna zablokowana',
		rootLockedDesc: 'Czy zmiany elementów pochodzących z witryny głównej są zablokowane?',

		help: 'Ustawienia są kontrolowane przez plik appsettings.json. <a href="https://docs.jumoo.co.uk/usync/uSync/reference/config" target="_blank" rel="noopener">zobacz naszą dokumentację</a>',

		bootSettings: 'Ustawienia pierwszego uruchomienia 🥾',

		firstBoot: 'Import przy pierwszym uruchomieniu',
		firstBootDesc: 'Uruchom proces importu przy pierwszym uruchomieniu witryny',

		firstBootGroup: 'Grupy pierwszego uruchomienia',
		firstBootGroupDesc: 'Grupy uruchamiane przy pierwszym uruchomieniu',
	},
};
