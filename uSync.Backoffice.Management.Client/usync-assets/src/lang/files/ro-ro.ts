export default {
	uSync: {
		section: 'Sincronizare',
		name: 'uSync',
		banner: 'uSync pentru orice',

		migrate: 'Migrare',
		defaultView: 'Implicit',
		settingsView: 'Setări',
		addons: 'Suplimente',

		groupEverything: 'Tot',
		groupContent: 'Conținut',
		groupSettings: 'Setări',
		groupForms: 'Formulare',
		groupMedia: 'Media',
		groupMembers: 'Membri',

		Report: 'Raport',
		Import: 'Import',
		Export: 'Export',
		ImportForce: 'Import (forțat)',
		ExportClean: 'Export (curat)',
		ExportFile: 'Export în fișier',
		ImportFile: 'Import din fișier',

		noChange: 'Nu s-a schimbat nimic',
		showAll: 'Afișează toate elementele',

		detailHeadline: 'Modificări detectate',
		detailHeader: 'Elemente care diferă',
		detailPosition: '%0% din %1%',

		changesTab: 'Modificări',
		diffTab: 'Diferențe',
		previewCurrent: 'Curent (acest site)',
		previewIncoming: 'De importat (fișiere uSync)',
		previewNotInSite: 'Acest element nu există încă în site',
		previewDeleted: 'Acest element va fi șters sau redenumit de import',
		previewFailed: 'Elementul de importat nu a putut fi construit pentru previzualizare',
		previewEditor: 'Previzualizare editor',
		previewEditorDesc: 'Cum arată acest tip de date pentru editori',
		previewConfiguration: 'Configurare',
		previewNoConfiguration: 'Fără configurare',
		previewPropertyEditor: 'Editor de proprietate',
		previewPropertyEditorUi: 'Interfață editor de proprietate',
		previewDocumentType: 'Tip de document',
		previewMediaType: 'Tip media',
		previewMemberType: 'Tip de membru',
		previewElementType: 'Tip de element',
		previewAllowedAtRoot: 'Permis la rădăcină',
		previewVariesByCulture: 'Variază în funcție de cultură',
		previewVariesBySegment: 'Variază în funcție de segment',
		previewCompositions: 'Compoziții',
		previewGenericTab: 'Generic',
		previewNoProperties: 'Fără proprietăți',
		previewMissingDataType: 'tipul de date pentru această proprietate nu există încă în site',
		previewNewDataType: 'tip de date nou',
		previewNew: 'nou',
		previewParent: 'Părinte',
		previewRoot: '(rădăcină)',
		previewSortOrder: 'Ordine de sortare',
		previewTemplate: 'Șablon',
		previewPublished: 'Publicat',
		previewNotPublished: 'Nepublicat',
		previewTrashed: 'În coșul de gunoi',
		previewCulture: 'Limbă',
		previewOnlyChanges: 'Afișează doar modificările',
		previewNoValueChanges: 'Nicio valoare nu se schimbă',

		runningInBackground:
			'uSync rulează acest proces în fundal; dacă părăsiți această pagină, procesul va continua să ruleze.',

		dismissBackgroundRun: 'Nu rulează de fapt? Resetați această vizualizare',

		connectionLost:
			'conexiunea cu serverul a fost pierdută; procesul va continua să ruleze în fundal, dar nu veți mai vedea actualizări aici.',

		importSingle: 'Import',
		importSingleWarning:
			'Acest element va fi importat în Umbraco. Dacă are dependențe, acestea nu vor fi importate și vor trebui rezolvate manual.',
		importSingleSuccess: 'Elementul a fost importat cu succes',
		importSingleFailed: `<p>A apărut o eroare la importul elementului</p><strong>%0%</strong>`,

		changeAction: 'Acțiune',
		changeItem: 'Element',
		changeDifference: 'Diferență',

		changeProperty: 'Proprietate',
		changeRawXml: 'XML brut',
		changeError: 'Eroare',
		changeWarning: 'Avertisment',

		diffOneChange: '1 modificare',
		diffChangeCount: '{0} modificări',
		diffChangeCapped: '{0} din {1} modificări',
		diffMoreChanges: '+{0} modificări în plus',
		diffMoreChangesAtLeast: '+{0} sau mai multe modificări',
		diffLineCount: '+{0} / -{1} linii',
		diffShowUnchanged: 'Afișează {0} linii nemodificate',
		diffHideUnchanged: 'Ascunde liniile nemodificate',

		diffValueChanged: 'Valoare modificată',
		diffValueAdded: 'Valoare adăugată',
		diffValueRemoved: 'Valoare eliminată',
		diffReordered: 'Elemente reordonate',

		diffMaskedShort: 'Valoare ascunsă',
		diffMasked: 'Această valoare este ascunsă și nu poate fi comparată',
		diffTooLargeShort: 'Prea mare pentru comparare',
		diffTooLarge: 'Această valoare este prea mare pentru comparare; se afișează valorile brute',
		diffDegraded:
			'Această comparație era prea mare pentru a fi calculată complet, așa că a fost simplificată',

		diffAdded: 'Adăugat',
		diffRemoved: 'Eliminat',
		diffChanged: 'Modificat',
		diffOldValue: 'Valoare veche',
		diffNewValue: 'Valoare nouă',

		diffShowRaw: 'Afișează valorile brute',
		diffHideRaw: 'Ascunde valorile brute',
		diffPath: 'Cale: {0}',
		diffCopyPath: 'Copiază calea',
		diffExpandedNote: 'Această valoare conține JSON codificat, care a fost extins',

		changeCreate: 'Acest element nu există în Umbraco și este creat',
		noChangesImport: 'Nu s-au făcut modificări la acest element',
		noChangesReport: 'Nu s-au detectat modificări',
		noChangesDelete: 'Acest element a fost șters din Umbraco',
		// o modificare fără detalii de proprietate (fișierele raportează astfel), deci nu „fără modificări".
		noChangesUpdate: 'Acest element va fi actualizat',
		noChangesWillChange: 'Acest element se va schimba',

		importHeader: 'Import din fișier',

		success: 'Succes',
		change: 'Modificare',
		changeType: 'Tip',
		changeName: 'Nume',
		changeDetail: 'Detalii',
		changeHeading: 'Rezultate',
		changeCount: '{1}/{0} modificări',
		noChangeCount: '0/{0} modificări',
		filterResults: 'Filtrează rezultatele',
		searchResults: 'Caută după nume',
		noMatchingItems: 'Niciun element nu corespunde filtrelor curente',

		changeTypeNoChange: 'Nicio modificare',
		changeTypeCreate: 'Creare',
		changeTypeImport: 'Import',
		changeTypeExport: 'Export',
		changeTypeUpdate: 'Actualizare',
		changeTypeDelete: 'Ștergere',
		changeTypeWillChange: 'Se va schimba',
		changeTypeInformation: 'Informații',
		changeTypeRolledback: 'Anulat',
		changeTypeFail: 'Eșuat',
		changeTypeImportFail: 'Import eșuat',
		changeTypeMismatch: 'Nepotrivire',
		changeTypeParentMissing: 'Părinte lipsă',
		changeTypeHidden: 'Ascuns',
		changeTypeClean: 'Curățare',
		changeTypeRemoved: 'Eliminat',

		legacyInfo: `<p>uSync a găsit un folder uSync vechi la <strong>%0%</strong>.<br />
						Probabil conținutul acestuia va trebui convertit într-un fel</p>`,

		legacyObsolete: `<h4>Tipuri de date învechite</h4>
				<ul>%0%</ul>
				<p>Puteți converti aceste tipuri de date folosind
					<a href="https://github.com/Jumoo/uSyncMigrations" target="_blank">uSync.Migrations</a><br />
					<em>(În versiunea completă uSync, conversia va avea loc aici.)</em></p>`,

		legacyCopy: `<h4>Copiere în %1%</h4>
					<p>Puteți copia folderul %0% în folderul %1%<br />și rula un import.</p>
					<p>Dacă nimic nu trebuie convertit, totul ar trebui să se importe.</p>
					<p><strong>Eliminați sau redenumiți folderul %0% pentru a nu mai vedea această fereastră</strong></p>`,

		hmacMismatch: `<h4>Nepotrivire HMAC <uui-icon name="alert"></uui-icon></h4>
			<p>Se pare că setarea <code>Imaging:HMAC</code> folosită la generarea fișierelor din folderul uSync nu corespunde setării curente a acestui site.</p>
			<p>Imaginile din editoarele RTE vor avea valoarea HMAC adăugată la URL, iar fără configurare suplimentară este posibil ca aceste imagini să nu se afișeze corect.</p>
			<ul><li>Puteți activa „HMAC mapping" în uSync,</li>
			<li>sau vă puteți asigura că valoarea HMAC din setarea <code>Imaging:HMAC</code> corespunde valorii folosite la generarea fișierelor din folderul uSync</li></ul>`,
		formatMismatch:
			'Versiunea formatului fișierelor de sincronizare nu corespunde versiunii așteptate. Aceasta poate indica o posibilă problemă de compatibilitate.',

		legacyBanner:
			'Acest site conține fișiere dintr-o versiune anterioară de uSync; vedeți detaliile în fila „vechi".',

		legacyCopyTitle: 'Suprascrie fișierele v%0%',
		legacyCopyContent:
			'Sigur doriți să suprascrieți conținutul folderului %0% cu fișierele din folderul uSync vechi?',

		legacyIgnoreTitle: 'Ignoră fișierele vechi',
		legacyIgnoreContent:
			'Sigur doriți să ignorați fișierele din folderul uSync vechi?',

		legacyHeadline: 'A fost detectat un folder uSync vechi',
		legacyFilesHeadline: 'Au fost detectate fișiere uSync vechi',
		legacyFound: 'uSync a găsit un folder uSync vechi la <strong>%0%</strong>. Probabil conținutul acestuia va trebui convertit într-un fel.',
		legacyObsoleteHeadline: 'Tipuri de date învechite',
		legacyObsoleteIntro: 'Următoarele tipuri de date, găsite în folderul vechi, nu mai sunt acceptate în Umbraco 14+ și vor trebui convertite.',
		legacyConvert: 'Puteți converti aceste tipuri de date folosind <a href="https://github.com/Jumoo/uSyncMigrations" target="_blank" rel="noopener">uSync.Migrations</a>',
		legacyOverwrite: 'Suprascrie folderul v%0%',
		legacyOverwriteDesc: 'Copiază conținutul folderului vechi în noul folder %0%',
		legacyCopyConfirm: 'Copiază',
		legacyIgnore: 'Ignoră folderul vechi',
		legacyIgnoreDesc: 'Ignoră folderul vechi și continuă',
		legacyIgnoreConfirm: 'Ignoră',

		errorHeader:
			'Acest element a întâmpinat o eroare în timpul procesului; detaliile sunt mai jos:',

		uploadIntro: 'Selectați un fișier zip cu fișierele uSync pe care doriți să le încărcați',
		uploadSuccess: 'Fișierele au fost încărcate și extrase în folderul uSync',
		uploadError: 'A apărut o eroare la încărcarea fișierelor',
		selectZipFile: 'Selectați fișierul zip uSync',
		viewError: 'Vezi eroarea',
		findOutMore: 'Aflați mai multe',

		itemTypeILanguage: 'Limbă',
		itemTypeIDictionaryItem: 'Element de dicționar',
		itemTypeIDataType: 'Tip de date',
		itemTypeITemplate: 'Șablon',
		itemTypeIContentType: 'Tip de conținut',
		itemTypeIMediaType: 'Tip media',
		itemTypeIMemberType: 'Tip de membru',
		itemTypeIContent: 'Conținut',
		itemTypeIMedia: 'Media',
		itemTypeIDomain: 'Domeniu',
		itemTypeIWebhook: 'Webhook',
		itemTypeIRelationType: 'Tip de relație',
		itemTypeMediaFile: 'Fișier media',

		ILanguage: 'Limbă',
		IDictionaryItem: 'Elemente de dicționar',
		IDataType: 'Tipuri de date',
		ITemplate: 'Șabloane',
		IContentType: 'Tipuri de conținut',
		IMediaType: 'Tipuri media',
		IMemberType: 'Tipuri de membri',
		IContent: 'Conținut',
		IMedia: 'Media',
		IDomain: 'Domenii',
		IWebhook: 'Webhook-uri',
		IRelationType: 'Tipuri de relații',
		MediaFile: 'Fișiere media',
		IFile: 'Fișiere',
		IScript: 'Scripturi',
		IStylesheet: 'Foi de stil',
		IPartialView: 'Vizualizări parțiale',
		XElement: 'Altele',
		LanguageHandler: 'Limbi',
		DictionaryHandler: 'Elemente de dicționar',
		DataTypeHandler: 'Tipuri de date',
		TemplateHandler: 'Șabloane',
		ContentTypeHandler: 'Tipuri de conținut',
		MediaTypeHandler: 'Tipuri media',
		MemberTypeHandler: 'Tipuri de membri',
		ContentHandler: 'Conținut',
		MediaHandler: 'Media',
		RelationTypeHandler: 'Tipuri de relații',
		EntityContainer: 'Containere',
	},
	USyncSettings: {
		settings: 'Setări uSync',
		filesAndFolders: 'Fișiere și foldere',
		handlerDefaults: 'Valori implicite pentru handlere',

		processingMode: 'Mod de procesare',
		processingModeDesc:
			'Cum rulează procesul uSync: în fundal sau interactiv (Normal)',

		importAtStartup: 'Import la pornire',
		importAtStartupDesc: 'Rulează un import al fișierelor de pe disc la pornirea Umbraco',

		exportAtStartup: 'Export la pornire',
		exportAtStartupDesc: 'Exportă setările Umbraco la pornirea site-ului',

		exportOnSave: 'Export la salvare',
		exportOnSaveDesc: 'Generează fișiere uSync când elementele sunt salvate',

		uiEnabledGroups: 'Grupuri activate în interfață',
		uiEnabledGroupsDesc: 'Grupuri de handlere care pot fi văzute/folosite în panoul de control',

		failOnMissingParent: 'Eșuează dacă lipsește părintele',
		failOnMissingParentDesc: 'Importul unui element eșuează dacă elementul său părinte lipsește',

		currentHandlerSet: 'Setul curent',

		handlerSet: 'Set implicit de handlere',
		handlerSetDesc: 'Setul implicit de handlere folosit pentru site',

		flatStructure: 'Structură plată',
		flatStructureDesc: 'Toate elementele unui tip sunt stocate într-o structură de foldere plată',

		guidNames: 'Folosește GUID-uri pentru numele fișierelor',
		guidNamesDesc: 'Folosește GUID-ul unui element ca nume de fișier',

		handlerGroups: 'Grupuri de handlere',
		handlerGroupsDesc: 'Grupuri la care se limitează setul de handlere',

		disabledHandlers: 'Handlere dezactivate',
		disabledHandlersDesc: 'Handlere dezactivate explicit pentru acest set de handlere',

		folders: 'Foldere',
		foldersDesc:
			'Folderele în care uSync caută fișiere (elementele sunt salvate de obicei în ultimul folder din listă)',

		rootSite: 'Site rădăcină',
		rootSiteDesc: 'Este acest site rădăcina altor site-uri?',

		rootLocked: 'Rădăcină blocată',
		rootLockedDesc: 'Sunt blocate modificările pentru elementele care provin din site-ul rădăcină?',

		help: 'Setările sunt controlate prin fișierul appsettings.json. <a href="https://docs.jumoo.co.uk/usync/uSync/reference/config" target="_blank" rel="noopener">consultați documentația</a>',

		bootSettings: 'Setări pentru prima pornire 🥾',

		firstBoot: 'Import la prima pornire',
		firstBootDesc: 'Rulează procesul de import la prima pornire a site-ului',

		firstBootGroup: 'Grupuri pentru prima pornire',
		firstBootGroupDesc: 'Grupurile care rulează la prima pornire',
	},
};
