export default {
	uSync: {
		section: 'Synkronisering',
		name: 'uSync',
		banner: 'uSync alt sammen',

		migrate: 'Migrer',
		defaultView: 'Standard',
		settingsView: 'Innstillinger',
		addons: 'Tillegg',

		groupEverything: 'Alt',
		groupContent: 'Innhold',
		groupSettings: 'Innstillinger',
		groupForms: 'Skjemaer',
		groupMedia: 'Media',
		groupMembers: 'Medlemmer',

		Report: 'Rapport',
		Import: 'Importer',
		Export: 'Eksporter',
		ImportForce: 'Importer (tving)',
		ExportClean: 'Eksporter (rens)',
		ExportFile: 'Eksporter til fil',
		ImportFile: 'Importer fra fil',

		noChange: 'Ingenting er endret',
		showAll: 'Vis alle elementer',

		detailHeadline: 'Oppdagede endringer',
		detailHeader: 'Ting som er forskjellige',
		detailPosition: '%0% av %1%',

		changesTab: 'Endringer',
		diffTab: 'Forskjeller',
		previewCurrent: 'Nåværende (dette nettstedet)',
		previewIncoming: 'Innkommende (uSync-filer)',
		previewNotInSite: 'Dette elementet finnes ikke på nettstedet ennå',
		previewDeleted: 'Dette elementet blir slettet eller får nytt navn ved importen',
		previewFailed: 'Det innkommende elementet kunne ikke bygges for forhåndsvisningen',
		previewEditor: 'Forhåndsvisning for redaktører',
		previewEditorDesc: 'Slik ser denne datatypen ut for redaktører',
		previewConfiguration: 'Konfigurasjon',
		previewNoConfiguration: 'Ingen konfigurasjon',
		previewPropertyEditor: 'Egenskapsredigerer',
		previewPropertyEditorUi: 'Grensesnitt for egenskapsredigerer',
		previewDocumentType: 'Dokumenttype',
		previewMediaType: 'Mediatype',
		previewMemberType: 'Medlemstype',
		previewElementType: 'Elementtype',
		previewAllowedAtRoot: 'Tillatt på rotnivå',
		previewVariesByCulture: 'Varierer etter kultur',
		previewVariesBySegment: 'Varierer etter segment',
		previewCompositions: 'Komposisjoner',
		previewGenericTab: 'Generelt',
		previewNoProperties: 'Ingen egenskaper',
		previewMissingDataType: 'datatypen for denne egenskapen finnes ikke på nettstedet ennå',
		previewNewDataType: 'ny datatype',
		previewNew: 'ny',
		previewParent: 'Overordnet',
		previewRoot: '(rot)',
		previewSortOrder: 'Sorteringsrekkefølge',
		previewTemplate: 'Mal',
		previewPublished: 'Publisert',
		previewNotPublished: 'Ikke publisert',
		previewTrashed: 'I papirkurven',
		previewCulture: 'Språk',
		previewOnlyChanges: 'Vis bare endringer',
		previewNoValueChanges: 'Ingen verdier endres',

		runningInBackground:
			'uSync kjører denne prosessen i bakgrunnen. Hvis du forlater siden, fortsetter den å kjøre.',

		dismissBackgroundRun: 'Kjører den egentlig ikke? Tilbakestill denne visningen',

		connectionLost:
			'forbindelsen til serveren er brutt. Prosessen fortsetter å kjøre i bakgrunnen, men du vil ikke se oppdateringer her.',

		importSingle: 'Importer',
		importSingleWarning:
			'Dette importerer elementet til Umbraco. Hvis elementet har avhengigheter, blir de ikke importert og må løses manuelt.',
		importSingleSuccess: 'Elementet er importert',
		importSingleFailed: `<p>Det oppstod en feil under import av elementet</p><strong>%0%</strong>`,

		changeAction: 'Handling',
		changeItem: 'Element',
		changeDifference: 'Forskjell',

		changeProperty: 'Egenskap',
		changeRawXml: 'Rå XML',
		changeError: 'Feil',
		changeWarning: 'Advarsel',

		diffOneChange: '1 endring',
		diffChangeCount: '{0} endringer',
		diffChangeCapped: '{0} av {1} endringer',
		diffMoreChanges: '+{0} flere endringer',
		diffMoreChangesAtLeast: '+{0} eller flere endringer',
		diffLineCount: '+{0} / -{1} linjer',
		diffShowUnchanged: 'Vis {0} uendrede linjer',
		diffHideUnchanged: 'Skjul uendrede linjer',

		diffValueChanged: 'Verdi endret',
		diffValueAdded: 'Verdi lagt til',
		diffValueRemoved: 'Verdi fjernet',
		diffReordered: 'Elementer omorganisert',

		diffMaskedShort: 'Skjult verdi',
		diffMasked: 'Denne verdien er skjult og kan ikke sammenlignes',
		diffTooLargeShort: 'For stor til å sammenligne',
		diffTooLarge: 'Denne verdien er for stor til å sammenligne, de rå verdiene vises i stedet',
		diffDegraded:
			'Denne sammenligningen var for stor til å beregnes fullt ut, så den er forenklet',

		diffAdded: 'Lagt til',
		diffRemoved: 'Fjernet',
		diffChanged: 'Endret',
		diffOldValue: 'Gammel verdi',
		diffNewValue: 'Ny verdi',

		diffShowRaw: 'Vis rå verdier',
		diffHideRaw: 'Skjul rå verdier',
		diffPath: 'Sti: {0}',
		diffCopyPath: 'Kopier sti',
		diffExpandedNote: 'Denne verdien inneholder kodet JSON, som er utvidet',

		changeCreate: 'Dette elementet finnes ikke i Umbraco og blir opprettet',
		noChangesImport: 'Ingen endringer ble gjort i dette elementet',
		noChangesReport: 'Ingen endringer oppdaget',
		noChangesDelete: 'Dette elementet er slettet fra Umbraco',
		// en endring uten egenskapsdetaljer (filer rapporteres slik), altså ikke "ingen endringer".
		noChangesUpdate: 'Dette elementet blir oppdatert',
		noChangesWillChange: 'Dette elementet vil endres',

		importHeader: 'Importer fra fil',

		success: 'Vellykket',
		change: 'Endring',
		changeType: 'Type',
		changeName: 'Navn',
		changeDetail: 'Detalj',
		changeHeading: 'Resultater',
		changeCount: '{1}/{0} endringer',
		noChangeCount: '0/{0} endringer',
		filterResults: 'Filtrer resultater',
		searchResults: 'Søk etter navn',
		noMatchingItems: 'Ingen elementer samsvarer med gjeldende filtre',

		changeTypeNoChange: 'Ingen endring',
		changeTypeCreate: 'Opprett',
		changeTypeImport: 'Importer',
		changeTypeExport: 'Eksporter',
		changeTypeUpdate: 'Oppdater',
		changeTypeDelete: 'Slett',
		changeTypeWillChange: 'Vil endres',
		changeTypeInformation: 'Informasjon',
		changeTypeRolledback: 'Tilbakestilt',
		changeTypeFail: 'Mislyktes',
		changeTypeImportFail: 'Import mislyktes',
		changeTypeMismatch: 'Samsvarer ikke',
		changeTypeParentMissing: 'Overordnet mangler',
		changeTypeHidden: 'Skjult',
		changeTypeClean: 'Rens',
		changeTypeRemoved: 'Fjernet',

		legacyInfo: `<p>uSync har funnet en eldre uSync-mappe i <strong>%0%</strong>.<br />
						Innholdet i den må sannsynligvis konverteres på en eller annen måte</p>`,

		legacyObsolete: `<h4>Foreldede datatyper</h4>
				<ul>%0%</ul>
				<p>Du kan konvertere disse datatypene med
					<a href="https://github.com/Jumoo/uSyncMigrations" target="_blank">uSync.Migrations</a><br />
					<em>(I den fullstendige uSync-versjonen skjer konverteringen her.)</em></p>`,

		legacyCopy: `<h4>Kopier til %1%</h4>
					<p>Du kan kopiere mappen %0% til mappen %1%<br />og kjøre en import.</p>
					<p>Hvis ingenting må konverteres, bør alt importeres.</p>
					<p><strong>Fjern eller gi nytt navn til mappen %0% for å unngå denne meldingen</strong></p>`,

		hmacMismatch: `<h4>HMAC samsvarer ikke <uui-icon name="alert"></uui-icon></h4>
			<p>Det ser ut til at innstillingen <code>Imaging:HMAC</code> som ble brukt til å lage filene i uSync-mappen, ikke samsvarer med gjeldende innstilling for dette nettstedet.</p>
			<p>Bilder i RTE-kontroller får HMAC-verdien lagt til i URL-en, og uten ekstra konfigurasjon vises disse bildene kanskje ikke riktig.</p>
			<ul><li>Du kan slå på "HMAC mapping" i uSync,</li>
			<li>eller sørge for at HMAC-verdien i innstillingen <code>Imaging:HMAC</code> samsvarer med verdien som ble brukt til å lage filene i uSync-mappen</li></ul>`,
		formatMismatch:
			'Formatversjonen for synkroniseringsfilene samsvarer ikke med forventet versjon. Dette kan tyde på et kompatibilitetsproblem.',

		legacyBanner:
			'Dette nettstedet inneholder filer fra en tidligere versjon av uSync. Se detaljene i fanen for eldre filer.',

		legacyCopyTitle: 'Overskriv v%0%-filer',
		legacyCopyContent:
			'Er du sikker på at du vil overskrive innholdet i mappen %0% med filene fra den eldre uSync-mappen?',

		legacyIgnoreTitle: 'Ignorer eldre filer',
		legacyIgnoreContent:
			'Er du sikker på at du vil ignorere filene i den eldre uSync-mappen?',

		legacyHeadline: 'Eldre uSync-mappe funnet',
		legacyFilesHeadline: 'Eldre uSync-filer funnet',
		legacyFound: 'uSync har funnet en gammel uSync-mappe i <strong>%0%</strong>. Innholdet må sannsynligvis konverteres på en eller annen måte.',
		legacyObsoleteHeadline: 'Foreldede datatyper',
		legacyObsoleteIntro: 'Følgende datatyper, funnet i den eldre mappen, støttes ikke lenger i Umbraco 14+ og må konverteres.',
		legacyConvert: 'Du kan konvertere disse datatypene med <a href="https://github.com/Jumoo/uSyncMigrations" target="_blank" rel="noopener">uSync.Migrations</a>',
		legacyOverwrite: 'Overskriv v%0%-mappen',
		legacyOverwriteDesc: 'Kopier innholdet i den eldre mappen til den nye %0%-mappen',
		legacyCopyConfirm: 'Kopier',
		legacyIgnore: 'Ignorer eldre mappe',
		legacyIgnoreDesc: 'Ignorer den eldre mappen og fortsett',
		legacyIgnoreConfirm: 'Ignorer',

		errorHeader:
			'Det oppstod en feil for dette elementet under prosessen. Detaljene står nedenfor:',

		uploadIntro: 'Velg en zip-fil med uSync-filene du vil laste opp',
		uploadSuccess: 'Filene er lastet opp og pakket ut i uSync-mappen',
		uploadError: 'Det oppstod en feil under opplasting av filene',
		selectZipFile: 'Velg uSync-zip-fil',
		viewError: 'Vis feil',
		findOutMore: 'Les mer',

		itemTypeILanguage: 'Språk',
		itemTypeIDictionaryItem: 'Ordbokselement',
		itemTypeIDataType: 'Datatype',
		itemTypeITemplate: 'Mal',
		itemTypeIContentType: 'Innholdstype',
		itemTypeIMediaType: 'Mediatype',
		itemTypeIMemberType: 'Medlemstype',
		itemTypeIContent: 'Innhold',
		itemTypeIMedia: 'Media',
		itemTypeIDomain: 'Domene',
		itemTypeIWebhook: 'Webhook',
		itemTypeIRelationType: 'Relasjonstype',
		itemTypeMediaFile: 'Mediefil',

		ILanguage: 'Språk',
		IDictionaryItem: 'Ordbokselementer',
		IDataType: 'Datatyper',
		ITemplate: 'Maler',
		IContentType: 'Innholdstyper',
		IMediaType: 'Mediatyper',
		IMemberType: 'Medlemstyper',
		IContent: 'Innhold',
		IMedia: 'Media',
		IDomain: 'Domener',
		IWebhook: 'Webhooks',
		IRelationType: 'Relasjonstyper',
		MediaFile: 'Mediefiler',
		IFile: 'Filer',
		IScript: 'Skript',
		IStylesheet: 'Stilark',
		IPartialView: 'Delvisninger',
		XElement: 'Annet',
		LanguageHandler: 'Språk',
		DictionaryHandler: 'Ordbokselementer',
		DataTypeHandler: 'Datatyper',
		TemplateHandler: 'Maler',
		ContentTypeHandler: 'Innholdstyper',
		MediaTypeHandler: 'Mediatyper',
		MemberTypeHandler: 'Medlemstyper',
		ContentHandler: 'Innhold',
		MediaHandler: 'Media',
		RelationTypeHandler: 'Relasjonstyper',
		EntityContainer: 'Beholdere',
	},
	USyncSettings: {
		settings: 'uSync-innstillinger',
		filesAndFolders: 'Filer og mapper',
		handlerDefaults: 'Standardverdier for behandlere',

		processingMode: 'Behandlingsmodus',
		processingModeDesc:
			'Hvordan uSync-prosessen kjører, enten i bakgrunnen eller interaktivt (Normal)',

		importAtStartup: 'Importer ved oppstart',
		importAtStartupDesc: 'Kjør en import av filer fra disken når Umbraco starter',

		exportAtStartup: 'Eksporter ved oppstart',
		exportAtStartupDesc: 'Eksporter Umbraco-innstillingene når nettstedet starter',

		exportOnSave: 'Eksporter ved lagring',
		exportOnSaveDesc: 'Lag uSync-filer når elementer lagres',

		uiEnabledGroups: 'Aktiverte grupper i grensesnittet',
		uiEnabledGroupsDesc: 'Behandlergrupper som kan vises/brukes på dashbordet',

		failOnMissingParent: 'Mislykkes hvis overordnet mangler',
		failOnMissingParentDesc: 'La importen av et element mislykkes når det overordnede elementet mangler',

		currentHandlerSet: 'Gjeldende sett',

		handlerSet: 'Standard behandlersett',
		handlerSetDesc: 'Behandlersettet som brukes som standard for nettstedet',

		flatStructure: 'Flat struktur',
		flatStructureDesc: 'Alle elementer av en type lagres i en flat mappestruktur',

		guidNames: 'Bruk GUID som filnavn',
		guidNamesDesc: 'Bruk elementets GUID som filnavn',

		handlerGroups: 'Behandlergrupper',
		handlerGroupsDesc: 'Grupper behandlersettet begrenses til',

		disabledHandlers: 'Deaktiverte behandlere',
		disabledHandlersDesc: 'Behandlere som er uttrykkelig deaktivert for dette behandlersettet',

		folders: 'Mapper',
		foldersDesc:
			'Mapper der uSync ser etter filer (elementer lagres vanligvis i den siste mappen i listen)',

		rootSite: 'Rotnettsted',
		rootSiteDesc: 'Er dette nettstedet rot for andre nettsteder?',

		rootLocked: 'Rot låst',
		rootLockedDesc: 'Er endringer låst for elementer som kommer fra rotnettstedet?',

		help: 'Innstillingene styres via filen appsettings.json. <a href="https://docs.jumoo.co.uk/usync/uSync/reference/config" target="_blank" rel="noopener">se dokumentasjonen vår</a>',

		bootSettings: 'Innstillinger for første oppstart 🥾',

		firstBoot: 'Importer ved første oppstart',
		firstBootDesc: 'Kjør importprosessen første gang nettstedet starter',

		firstBootGroup: 'Grupper ved første oppstart',
		firstBootGroupDesc: 'Gruppene som kjøres ved første oppstart',
	},
};
