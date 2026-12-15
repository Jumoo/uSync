export default {
	uSync: {
		section: 'Synkronisering',
		name: 'uSync',
		banner: 'uSync allt',

		migrate: 'Migrera',
		defaultView: 'Standard',
		settingsView: 'Inställningar',
		addons: 'Tillägg',

		groupEverything: 'Allt',
		groupContent: 'Innehåll',
		groupSettings: 'Inställningar',
		groupForms: 'Formulär',
		groupMedia: 'Media',
		groupMembers: 'Medlemmar',

		Report: 'Rapport',
		Import: 'Importera',
		Export: 'Exportera',
		ImportForce: 'Importera (tvinga)',
		ExportClean: 'Exportera (rensa)',
		ExportFile: 'Exportera till fil',
		ImportFile: 'Importera från fil',

		noChange: 'Ingenting har ändrats',
		showAll: 'Visa alla objekt',

		detailHeadline: 'Upptäckta ändringar',
		detailHeader: 'Saker som skiljer sig',
		detailPosition: '%0% av %1%',

		changesTab: 'Ändringar',
		diffTab: 'Skillnader',
		previewCurrent: 'Nuvarande (denna webbplats)',
		previewIncoming: 'Inkommande (uSync-filer)',
		previewNotInSite: 'Det här objektet finns inte på webbplatsen än',
		previewDeleted: 'Det här objektet kommer att tas bort eller byta namn vid importen',
		previewFailed: 'Det inkommande objektet kunde inte byggas för förhandsvisningen',
		previewEditor: 'Förhandsvisning för redaktörer',
		previewEditorDesc: 'Så här ser datatypen ut för redaktörer',
		previewConfiguration: 'Konfiguration',
		previewNoConfiguration: 'Ingen konfiguration',
		previewPropertyEditor: 'Egenskapsredigerare',
		previewPropertyEditorUi: 'Gränssnitt för egenskapsredigerare',
		previewDocumentType: 'Dokumenttyp',
		previewMediaType: 'Mediatyp',
		previewMemberType: 'Medlemstyp',
		previewElementType: 'Elementtyp',
		previewAllowedAtRoot: 'Tillåten i roten',
		previewVariesByCulture: 'Varierar per kultur',
		previewVariesBySegment: 'Varierar per segment',
		previewCompositions: 'Kompositioner',
		previewGenericTab: 'Allmänt',
		previewNoProperties: 'Inga egenskaper',
		previewMissingDataType: 'datatypen för den här egenskapen finns inte på webbplatsen än',
		previewNewDataType: 'ny datatyp',
		previewNew: 'ny',
		previewParent: 'Förälder',
		previewRoot: '(rot)',
		previewSortOrder: 'Sorteringsordning',
		previewTemplate: 'Sidmall',
		previewPublished: 'Publicerad',
		previewNotPublished: 'Inte publicerad',
		previewTrashed: 'I papperskorgen',
		previewCulture: 'Språk',
		previewOnlyChanges: 'Visa endast ändringar',
		previewNoValueChanges: 'Inga värden ändras',

		runningInBackground:
			'uSync kör den här processen i bakgrunden. Om du lämnar sidan fortsätter den att köras.',

		dismissBackgroundRun: 'Körs det inte egentligen? Återställ den här vyn',

		connectionLost:
			'anslutningen till servern har förlorats. Processen fortsätter att köras i bakgrunden, men du kommer inte att se uppdateringar här.',

		importSingle: 'Importera',
		importSingleWarning:
			'Det här importerar objektet till Umbraco. Om objektet har beroenden importeras de inte, utan måste lösas manuellt.',
		importSingleSuccess: 'Objektet har importerats',
		importSingleFailed: `<p>Ett fel uppstod när objektet skulle importeras</p><strong>%0%</strong>`,

		changeAction: 'Åtgärd',
		changeItem: 'Objekt',
		changeDifference: 'Skillnad',

		changeProperty: 'Egenskap',
		changeRawXml: 'Rå XML',
		changeError: 'Fel',
		changeWarning: 'Varning',

		diffOneChange: '1 ändring',
		diffChangeCount: '{0} ändringar',
		diffChangeCapped: '{0} av {1} ändringar',
		diffMoreChanges: '+{0} fler ändringar',
		diffMoreChangesAtLeast: '+{0} eller fler ändringar',
		diffLineCount: '+{0} / -{1} rader',
		diffShowUnchanged: 'Visa {0} oförändrade rader',
		diffHideUnchanged: 'Dölj oförändrade rader',

		diffValueChanged: 'Värde ändrat',
		diffValueAdded: 'Värde tillagt',
		diffValueRemoved: 'Värde borttaget',
		diffReordered: 'Objekt omordnade',

		diffMaskedShort: 'Dolt värde',
		diffMasked: 'Det här värdet är dolt och kan inte jämföras',
		diffTooLargeShort: 'För stort för att jämföra',
		diffTooLarge: 'Det här värdet är för stort för att jämföra, de råa värdena visas i stället',
		diffDegraded:
			'Den här jämförelsen var för stor för att beräknas fullt ut, så den har förenklats',

		diffAdded: 'Tillagd',
		diffRemoved: 'Borttagen',
		diffChanged: 'Ändrad',
		diffOldValue: 'Gammalt värde',
		diffNewValue: 'Nytt värde',

		diffShowRaw: 'Visa råa värden',
		diffHideRaw: 'Dölj råa värden',
		diffPath: 'Sökväg: {0}',
		diffCopyPath: 'Kopiera sökväg',
		diffExpandedNote: 'Det här värdet innehåller kodad JSON, som har expanderats',

		changeCreate: 'Det här objektet finns inte i Umbraco och skapas',
		noChangesImport: 'Inga ändringar gjordes i det här objektet',
		noChangesReport: 'Inga ändringar upptäcktes',
		noChangesDelete: 'Det här objektet har tagits bort från Umbraco',
		// en ändring utan egenskapsdetaljer (filer rapporteras så), alltså inte "inga ändringar".
		noChangesUpdate: 'Det här objektet kommer att uppdateras',
		noChangesWillChange: 'Det här objektet kommer att ändras',

		importHeader: 'Importera från fil',

		success: 'Lyckades',
		change: 'Ändring',
		changeType: 'Typ',
		changeName: 'Namn',
		changeDetail: 'Detalj',
		changeHeading: 'Resultat',
		changeCount: '{1}/{0} ändringar',
		noChangeCount: '0/{0} ändringar',
		filterResults: 'Filtrera resultat',
		searchResults: 'Sök efter namn',
		noMatchingItems: 'Inga objekt matchar de aktuella filtren',

		changeTypeNoChange: 'Ingen ändring',
		changeTypeCreate: 'Skapa',
		changeTypeImport: 'Importera',
		changeTypeExport: 'Exportera',
		changeTypeUpdate: 'Uppdatera',
		changeTypeDelete: 'Ta bort',
		changeTypeWillChange: 'Kommer att ändras',
		changeTypeInformation: 'Information',
		changeTypeRolledback: 'Återställd',
		changeTypeFail: 'Misslyckades',
		changeTypeImportFail: 'Importen misslyckades',
		changeTypeMismatch: 'Matchar inte',
		changeTypeParentMissing: 'Förälder saknas',
		changeTypeHidden: 'Dold',
		changeTypeClean: 'Rensa',
		changeTypeRemoved: 'Borttagen',

		legacyInfo: `<p>uSync har hittat en äldre uSync-mapp i <strong>%0%</strong>.<br />
						Innehållet i den behöver troligen konverteras på något sätt</p>`,

		legacyObsolete: `<h4>Föråldrade datatyper</h4>
				<ul>%0%</ul>
				<p>Du kan konvertera dessa datatyper med
					<a href="https://github.com/Jumoo/uSyncMigrations" target="_blank">uSync.Migrations</a><br />
					<em>(I den fullständiga uSync-versionen sker konverteringen här.)</em></p>`,

		legacyCopy: `<h4>Kopiera till %1%</h4>
					<p>Du kan kopiera mappen %0% till mappen %1%<br />och köra en import.</p>
					<p>Om inget behöver konverteras bör allt importeras.</p>
					<p><strong>Ta bort eller byt namn på mappen %0% för att slippa den här rutan</strong></p>`,

		hmacMismatch: `<h4>HMAC matchar inte <uui-icon name="alert"></uui-icon></h4>
			<p>Det verkar som att inställningen <code>Imaging:HMAC</code> som användes för att skapa filerna i uSync-mappen inte matchar den aktuella inställningen för den här webbplatsen.</p>
			<p>Bilder i RTE-kontroller får HMAC-värdet tillagt i URL:en, och utan ytterligare konfiguration kanske dessa bilder inte visas korrekt.</p>
			<ul><li>Du kan aktivera "HMAC mapping" i uSync,</li>
			<li>eller se till att HMAC-värdet i inställningen <code>Imaging:HMAC</code> matchar värdet som användes för att skapa filerna i uSync-mappen</li></ul>`,
		formatMismatch:
			'Formatversionen för synkfilerna matchar inte den förväntade versionen. Det kan tyda på ett kompatibilitetsproblem.',

		legacyBanner:
			'Den här webbplatsen innehåller filer från en tidigare version av uSync. Se detaljerna på fliken för äldre filer.',

		legacyCopyTitle: 'Skriv över v%0%-filer',
		legacyCopyContent:
			'Är du säker på att du vill skriva över innehållet i mappen %0% med filerna från den äldre uSync-mappen?',

		legacyIgnoreTitle: 'Ignorera äldre filer',
		legacyIgnoreContent:
			'Är du säker på att du vill ignorera filerna i den äldre uSync-mappen?',

		legacyHeadline: 'Äldre uSync-mapp hittades',
		legacyFilesHeadline: 'Äldre uSync-filer hittades',
		legacyFound: 'uSync har hittat en äldre uSync-mapp i <strong>%0%</strong>. Innehållet i den behöver troligen konverteras på något sätt.',
		legacyObsoleteHeadline: 'Föråldrade datatyper',
		legacyObsoleteIntro: 'Följande datatyper, som hittades i den äldre mappen, stöds inte längre i Umbraco 14+ och behöver konverteras.',
		legacyConvert: 'Du kan konvertera dessa datatyper med <a href="https://github.com/Jumoo/uSyncMigrations" target="_blank" rel="noopener">uSync.Migrations</a>',
		legacyOverwrite: 'Skriv över v%0%-mappen',
		legacyOverwriteDesc: 'Kopiera innehållet i den äldre mappen till den nya %0%-mappen',
		legacyCopyConfirm: 'Kopiera',
		legacyIgnore: 'Ignorera äldre mapp',
		legacyIgnoreDesc: 'Ignorera den äldre mappen och fortsätt',
		legacyIgnoreConfirm: 'Ignorera',

		errorHeader:
			'Ett fel uppstod för det här objektet under processen. Detaljerna visas nedan:',

		uploadIntro: 'Välj en zip-fil med de uSync-filer som du vill ladda upp',
		uploadSuccess: 'Filerna har laddats upp och packats upp i uSync-mappen',
		uploadError: 'Ett fel uppstod när filerna skulle laddas upp',
		selectZipFile: 'Välj uSync-zipfil',
		viewError: 'Visa fel',
		findOutMore: 'Läs mer',

		itemTypeILanguage: 'Språk',
		itemTypeIDictionaryItem: 'Ordboksinlägg',
		itemTypeIDataType: 'Datatyp',
		itemTypeITemplate: 'Sidmall',
		itemTypeIContentType: 'Innehållstyp',
		itemTypeIMediaType: 'Mediatyp',
		itemTypeIMemberType: 'Medlemstyp',
		itemTypeIContent: 'Innehåll',
		itemTypeIMedia: 'Media',
		itemTypeIDomain: 'Domän',
		itemTypeIWebhook: 'Webhook',
		itemTypeIRelationType: 'Relationstyp',
		itemTypeMediaFile: 'Mediafil',

		ILanguage: 'Språk',
		IDictionaryItem: 'Ordboksinlägg',
		IDataType: 'Datatyper',
		ITemplate: 'Sidmallar',
		IContentType: 'Innehållstyper',
		IMediaType: 'Mediatyper',
		IMemberType: 'Medlemstyper',
		IContent: 'Innehåll',
		IMedia: 'Media',
		IDomain: 'Domäner',
		IWebhook: 'Webhooks',
		IRelationType: 'Relationstyper',
		MediaFile: 'Mediafiler',
		IFile: 'Filer',
		IScript: 'Skript',
		IStylesheet: 'Stilmallar',
		IPartialView: 'Delvyer',
		XElement: 'Övrigt',
		LanguageHandler: 'Språk',
		DictionaryHandler: 'Ordboksinlägg',
		DataTypeHandler: 'Datatyper',
		TemplateHandler: 'Sidmallar',
		ContentTypeHandler: 'Innehållstyper',
		MediaTypeHandler: 'Mediatyper',
		MemberTypeHandler: 'Medlemstyper',
		ContentHandler: 'Innehåll',
		MediaHandler: 'Media',
		RelationTypeHandler: 'Relationstyper',
		EntityContainer: 'Behållare',
	},
	USyncSettings: {
		settings: 'uSync-inställningar',
		filesAndFolders: 'Filer och mappar',
		handlerDefaults: 'Standardvärden för hanterare',

		processingMode: 'Bearbetningsläge',
		processingModeDesc:
			'Hur uSync-processen körs, antingen i bakgrunden eller interaktivt (Normal)',

		importAtStartup: 'Importera vid uppstart',
		importAtStartupDesc: 'Kör en import av filer från disken när Umbraco startar',

		exportAtStartup: 'Exportera vid uppstart',
		exportAtStartupDesc: 'Exportera Umbraco-inställningarna när webbplatsen startar',

		exportOnSave: 'Exportera vid sparande',
		exportOnSaveDesc: 'Skapa uSync-filer när objekt sparas',

		uiEnabledGroups: 'Aktiverade grupper i gränssnittet',
		uiEnabledGroupsDesc: 'Hanterargrupper som kan visas/användas på kontrollpanelen',

		failOnMissingParent: 'Misslyckas om förälder saknas',
		failOnMissingParentDesc: 'Låt importen av ett objekt misslyckas när dess överordnade objekt saknas',

		currentHandlerSet: 'Aktuell uppsättning',

		handlerSet: 'Standarduppsättning av hanterare',
		handlerSetDesc: 'Den standarduppsättning av hanterare som används för webbplatsen',

		flatStructure: 'Platt struktur',
		flatStructureDesc: 'Alla objekt av en typ lagras i en platt mappstruktur',

		guidNames: 'Använd GUID som filnamn',
		guidNamesDesc: 'Använd objektets GUID som filnamn',

		handlerGroups: 'Hanterargrupper',
		handlerGroupsDesc: 'Grupper som hanteraruppsättningen begränsas till',

		disabledHandlers: 'Inaktiverade hanterare',
		disabledHandlersDesc: 'Hanterare som uttryckligen har inaktiverats för den här uppsättningen',

		folders: 'Mappar',
		foldersDesc:
			'Mappar där uSync letar efter filer (objekt sparas normalt i den sista mappen i listan)',

		rootSite: 'Rotwebbplats',
		rootSiteDesc: 'Är den här webbplatsen rot för andra webbplatser?',

		rootLocked: 'Roten låst',
		rootLockedDesc: 'Är ändringar låsta för objekt som kommer från rotwebbplatsen?',

		help: 'Inställningarna styrs via filen appsettings.json. <a href="https://docs.jumoo.co.uk/usync/uSync/reference/config" target="_blank" rel="noopener">läs vår dokumentation</a>',

		bootSettings: 'Inställningar för första start 🥾',

		firstBoot: 'Importera vid första start',
		firstBootDesc: 'Kör importprocessen första gången webbplatsen startar',

		firstBootGroup: 'Grupper vid första start',
		firstBootGroupDesc: 'Grupperna som körs vid första start',
	},
};
