export default {
	uSync: {
		section: 'Synkronisering',
		name: 'uSync',
		banner: 'uSync alt på én gang',

		migrate: 'Migrer',
		defaultView: 'Standard',
		settingsView: 'Indstillinger',
		addons: 'Tilføjelser',

		groupEverything: 'Alt',
		groupContent: 'Indhold',
		groupSettings: 'Indstillinger',
		groupForms: 'Formularer',
		groupMedia: 'Medie',
		groupMembers: 'Medlemmer',

		Report: 'Rapport',
		Import: 'Importer',
		Export: 'Eksporter',
		ImportForce: 'Importer (Tvungen)',
		ExportClean: 'Eksporter (Ren)',
		ExportFile: 'Eksporter til fil',
		ImportFile: 'Importer fra fil',

		noChange: 'Intet har ændret sig',
		showAll: 'Vis alle elementer',

		detailHeadline: 'Registrerede ændringer',
		detailHeader: 'Ting der er anderledes',
		detailPosition: '%0% af %1%',

		changesTab: 'Ændringer',
		diffTab: 'Diff',
		previewCurrent: 'Nuværende (dette site)',
		previewIncoming: 'Indkommende (uSync-filer)',
		previewNotInSite: 'Dette element findes ikke på sitet endnu',
		previewDeleted: 'Dette element bliver slettet eller omdøbt af importen',
		previewFailed: 'Det indkommende element kunne ikke bygges til forhåndsvisningen',
		previewEditor: 'Editor-forhåndsvisning',
		previewEditorDesc: 'Sådan ser denne datatype ud for redaktører',
		previewConfiguration: 'Konfiguration',
		previewNoConfiguration: 'Ingen konfiguration',
		previewPropertyEditor: 'Property editor',
		previewPropertyEditorUi: 'Property editor UI',
		previewDocumentType: 'Dokumenttype',
		previewMediaType: 'Medietype',
		previewMemberType: 'Medlemstype',
		previewElementType: 'Elementtype',
		previewAllowedAtRoot: 'Tilladt i roden',
		previewVariesByCulture: 'Varierer efter kultur',
		previewVariesBySegment: 'Varierer efter segment',
		previewCompositions: 'Kompositioner',
		previewGenericTab: 'Generelt',
		previewNoProperties: 'Ingen egenskaber',
		previewMissingDataType: 'datatypen for denne egenskab findes ikke på sitet endnu',
		previewNewDataType: 'ny datatype',
		previewNew: 'ny',
		previewParent: 'Overordnet',
		previewRoot: '(roden)',
		previewSortOrder: 'Sorteringsrækkefølge',
		previewTemplate: 'Skabelon',
		previewPublished: 'Udgivet',
		previewNotPublished: 'Ikke udgivet',
		previewTrashed: 'I papirkurven',
		previewCulture: 'Sprog',
		previewOnlyChanges: 'Vis kun ændringer',
		previewNoValueChanges: 'Ingen værdier ændres',

		runningInBackground:
			'uSync kører denne proces i baggrunden. Hvis du navigerer væk fra denne side, vil den fortsætte med at køre.',

		dismissBackgroundRun: 'Kører den ikke rigtigt? Nulstil denne visning',

		connectionLost:
			'Forbindelsen til serveren er gået tabt. Processen vil fortsætte med at køre i baggrunden, men du vil ikke se opdateringer her.',

		importSingle: 'Importer',
		importSingleWarning:
			'Dette vil importere dette element til Umbraco. Hvis dette element har afhængigheder, vil de ikke blive importeret og skal løses manuelt.',
		importSingleSuccess: 'Elementet er blevet importeret korrekt',
		importSingleFailed: `<p>Der opstod en fejl ved import af elementet</p><strong>%0%</strong>`,

		changeAction: 'Handling',
		changeItem: 'Element',
		changeDifference: 'Forskel',

		changeProperty: 'Egenskab',
		changeRawXml: 'Rå XML',
		changeError: 'Fejl',
		changeWarning: 'Advarsel',

		diffOneChange: '1 ændring',
		diffChangeCount: '{0} ændringer',
		diffChangeCapped: '{0} af {1} ændringer',
		diffMoreChanges: '+{0} ændringer mere',
		diffMoreChangesAtLeast: '+{0} eller flere ændringer',
		diffLineCount: '+{0} / -{1} linjer',
		diffShowUnchanged: 'Vis {0} uændrede linjer',
		diffHideUnchanged: 'Skjul uændrede linjer',

		diffValueChanged: 'Værdi ændret',
		diffValueAdded: 'Værdi tilføjet',
		diffValueRemoved: 'Værdi fjernet',
		diffReordered: 'Elementer omarrangeret',

		diffMaskedShort: 'Skjult værdi',
		diffMasked: 'Denne værdi er skjult og kan ikke sammenlignes',
		diffTooLargeShort: 'For stor til at sammenligne',
		diffTooLarge: 'Denne værdi er for stor til at sammenligne, så de rå værdier vises i stedet',
		diffDegraded: 'Denne sammenligning var for stor til at blive beregnet fuldt ud, så den er blevet forenklet',

		diffAdded: 'Tilføjet',
		diffRemoved: 'Fjernet',
		diffChanged: 'Ændret',
		diffOldValue: 'Gammel værdi',
		diffNewValue: 'Ny værdi',

		diffShowRaw: 'Vis rå værdier',
		diffHideRaw: 'Skjul rå værdier',
		diffPath: 'Sti: {0}',
		diffCopyPath: 'Kopiér sti',
		diffExpandedNote: 'Denne værdi indeholder kodet JSON, som er blevet udfoldet',

		changeCreate: 'Dette element findes ikke i Umbraco og oprettes',
		noChangesImport: 'Der blev ikke foretaget ændringer i dette element',
		noChangesReport: 'Ingen ændringer registreret',
		noChangesDelete: 'Dette element er blevet slettet fra Umbraco',
		noChangesUpdate: 'Dette element vil blive opdateret',
		noChangesWillChange: 'Dette element vil ændres',

		importHeader: 'Importer fra fil',

		success: 'Succes',
		change: 'Ændring',
		changeType: 'Type',
		changeName: 'Navn',
		changeDetail: 'Detalje',
		changeHeading: 'Resultater',
		changeCount: '{1}/{0} ændringer',
		noChangeCount: '0/{0} ændringer',
		filterResults: 'Filtrer resultater',
		searchResults: 'Søg efter navn',
		noMatchingItems: 'Ingen elementer matcher de aktuelle filtre',

		changeTypeNoChange: 'Ingen ændring',
		changeTypeCreate: 'Opret',
		changeTypeImport: 'Import',
		changeTypeExport: 'Eksport',
		changeTypeUpdate: 'Opdater',
		changeTypeDelete: 'Slet',
		changeTypeWillChange: 'Vil ændres',
		changeTypeInformation: 'Information',
		changeTypeRolledback: 'Rullet tilbage',
		changeTypeFail: 'Fejlet',
		changeTypeImportFail: 'Import fejlet',
		changeTypeMismatch: 'Uoverensstemmelse',
		changeTypeParentMissing: 'Overordnet mangler',
		changeTypeHidden: 'Skjult',
		changeTypeClean: 'Ryd op',
		changeTypeRemoved: 'Fjernet',

		legacyInfo: `<p>uSync har fundet en ældre uSync-mappe på <strong>%0%</strong>.<br />
						Det er sandsynligt, at indholdet skal konverteres på en eller anden måde</p>`,

		legacyObsolete: `<h4>Forældede datatyper</h4>
				<ul>%0%</ul>
				<p>Du kan konvertere disse datatyper ved hjælp af
					<a href="https://github.com/Jumoo/uSyncMigrations" target="_blank">uSync.Migrations</a><br />
					<em>(I den fulde uSync-udgivelse vil konvertering ske her.)</em></p>`,

		legacyCopy: `<h4>Kopiér til %1%</h4>
					<p>Du kan kopiere din %0%-mappe til %1%-mappen<br />og køre en import.</p>
					<p>Hvis intet skal konverteres, bør alt importeres korrekt.</p>
					<p><strong>Fjern eller omdøb %0%-mappen for at forhindre denne popup</strong></p>`,

		hmacMismatch: `<h4>HMAC-uoverensstemmelse <uui-icon name="alert"></uui-icon></h4>
			<p>Det ser ud til, at indstillingen <code>Imaging:HMAC</code>, der bruges til at generere filerne i uSync-mappen, ikke stemmer overens med den aktuelle indstilling for dette websted.</p>
			<p>Billeder i RTE-kontrolelementer vil have HMAC-værdien tilføjet til URL-værdien, og uden yderligere konfiguration vises disse billeder muligvis ikke korrekt.</p>
			<ul><li>Du kan aktivere "HMAC-mapping" i uSync,</li>
			<li>eller du kan sikre, at HMAC-værdien i indstillingen <code>Imaging:HMAC</code> stemmer overens med den værdi, der bruges til at generere filerne i uSync-mappen</li></ul>`,
		formatMismatch:
			'Synkroniseringsfilformatversionen stemmer ikke overens med den forventede version. Dette kan indikere et potentielt kompatibilitetsproblem.',

		legacyBanner:
			'Dette websted indeholder filer fra en tidligere version af uSync. Se detaljerne under fanen Migrer.',

		legacyCopyTitle: 'Overskriv v%0%-filer',
		legacyCopyContent:
			'Er du sikker på, at du vil overskrive indholdet af mappen %0% med de ældre uSync-mappefilerne?',

		legacyIgnoreTitle: 'Ignorer ældre filer',
		legacyIgnoreContent:
			'Er du sikker på, at du vil ignorere filerne i den ældre uSync-mappe?',

		legacyHeadline: 'Ældre uSync-mappe fundet',
		legacyFilesHeadline: 'Ældre uSync-filer fundet',
		legacyFound: 'uSync har fundet en ældre uSync-mappe på <strong>%0%</strong>. Det er sandsynligt, at indholdet skal konverteres på en eller anden måde.',
		legacyObsoleteHeadline: 'Forældede datatyper',
		legacyObsoleteIntro: 'Følgende datatyper - fundet i den ældre mappe - understøttes ikke længere i Umbraco 14+ og skal konverteres.',
		legacyConvert: 'Du kan konvertere disse datatyper ved hjælp af <a href="https://github.com/Jumoo/uSyncMigrations" target="_blank" rel="noopener">uSync.Migrations</a>',
		legacyOverwrite: 'Overskriv v%0%-mappen',
		legacyOverwriteDesc: 'Kopiér indholdet af den ældre mappe til den nye %0%-mappe',
		legacyCopyConfirm: 'Kopiér',
		legacyIgnore: 'Ignorer ældre mappe',
		legacyIgnoreDesc: 'Ignorer den ældre mappe og fortsæt',
		legacyIgnoreConfirm: 'Ignorer',

		errorHeader:
			'Dette element stødte på en fejl under processen. Detaljerne er nedenfor:',

		uploadIntro: 'Vælg en zip-fil med uSync-filer, som du vil uploade',
		uploadSuccess: 'Filerne er blevet uploadet og udtrukket til uSync-mappen',
		uploadError: 'Der opstod en fejl ved upload af filerne',
		selectZipFile: 'Vælg uSync-zip-fil',
		viewError: 'Vis fejl',
		findOutMore: 'Læs mere',

		itemTypeILanguage: 'Sprog',
		itemTypeIDictionaryItem: 'Ordbogselement',
		itemTypeIDataType: 'Datatype',
		itemTypeITemplate: 'Skabelon',
		itemTypeIContentType: 'Dokumenttype',
		itemTypeIMediaType: 'Medietype',
		itemTypeIMemberType: 'Medlemstype',
		itemTypeIContent: 'Indhold',
		itemTypeIMedia: 'Medie',
		itemTypeIDomain: 'Domæne',
		itemTypeIWebhook: 'Webhook',
		itemTypeIRelationType: 'Relationstype',
		itemTypeMediaFile: 'Mediefil',

		ILanguage: 'Sprog',
		IDictionaryItem: 'Ordbogselementer',
		IDataType: 'Datatyper',
		ITemplate: 'Skabeloner',
		IContentType: 'Indholdstyper',
		IMediaType: 'Medietyper',
		IMemberType: 'Medlemstyper',
		IContent: 'Indhold',
		IMedia: 'Medie',
		IDomain: 'Domæner',
		IWebhook: 'Webhooks',
		IRelationType: 'Relationstyper',
		MediaFile: 'Mediefiler',
		IFile: 'Filer',
		IScript: 'Scripts',
		IStylesheet: 'Stylesheets',
		IPartialView: 'Partial views',
		XElement: 'Andet',
		LanguageHandler: 'Sprog',
		DictionaryHandler: 'Ordbogselementer',
		DataTypeHandler: 'Datatyper',
		TemplateHandler: 'Skabeloner',
		ContentTypeHandler: 'Indholdstyper',
		MediaTypeHandler: 'Medietyper',
		MemberTypeHandler: 'Medlemstyper',
		ContentHandler: 'Indhold',
		MediaHandler: 'Medie',
		RelationTypeHandler: 'Relationstyper',
		EntityContainer: 'Containere',
	},
	USyncSettings: {
		settings: 'uSync-indstillinger',
		filesAndFolders: 'Filer og mapper',
		handlerDefaults: 'Handlerstandarder',

		processingMode: 'Behandlingstilstand',
		processingModeDesc:
			'Hvordan uSync-processen kører, enten i baggrunden eller interaktivt (Normal)',

		importAtStartup: 'Importer ved opstart',
		importAtStartupDesc: 'Kør en import af filer fra disken, når Umbraco starter',

		exportAtStartup: 'Eksporter ved opstart',
		exportAtStartupDesc: 'Eksporter Umbraco-indstillingerne, når webstedet starter',

		exportOnSave: 'Eksporter ved gem',
		exportOnSaveDesc: 'Generer uSync-filer, når elementer gemmes',

		uiEnabledGroups: 'Aktiverede UI-grupper',
		uiEnabledGroupsDesc: 'Handlergrupper, der kan ses/bruges på dashboardet',

		failOnMissingParent: 'Fejl ved manglende overordnet',
		failOnMissingParentDesc: 'Lad importen af et element fejle, når dets overordnede element mangler',

		currentHandlerSet: 'Aktuelt sæt',

		handlerSet: 'Standardhandlersæt',
		handlerSetDesc: 'Det standardhandlersæt, der bruges for webstedet',

		flatStructure: 'Flad struktur',
		flatStructureDesc: 'Alle elementer af en type gemmes i en flad mappestruktur',

		guidNames: 'Brug GUID som filnavne',
		guidNamesDesc: 'Brug et elements GUID som filnavn',

		handlerGroups: 'Handlergrupper',
		handlerGroupsDesc: 'Grupper til at begrænse handlersættet til',

		disabledHandlers: 'Deaktiverede handlere',
		disabledHandlersDesc: 'Handlere eksplicit deaktiveret for dette handlersæt',

		folders: 'Mapper',
		foldersDesc:
			'Mapper uSync vil søge efter filer i (elementer gemmes normalt i den sidste mappe på listen)',

		rootSite: 'Rodwebsted',
		rootSiteDesc: 'Er dette websted en rod for andre websteder.',

		rootLocked: 'Rod låst',
		rootLockedDesc: 'Er ændringer for elementer fra rodwebstedet låst?',

		help: 'Indstillinger styres via filen appsettings.json. <a href="https://docs.jumoo.co.uk/usync/uSync/reference/config" target="_blank" rel="noopener">Se vores dokumentation</a>',

		bootSettings: 'Indstillinger for første opstart 🥾',

		firstBoot: 'Importer ved første opstart',
		firstBootDesc: 'Kør importprocessen ved webstedets første opstart',

		firstBootGroup: 'Grupper for første opstart',
		firstBootGroupDesc: 'De grupper, der køres ved første opstart',
	},
};
