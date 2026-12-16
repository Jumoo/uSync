export default {
	uSync: {
		section: 'Sincronizzazione',
		name: 'uSync',
		banner: 'uSync per tutto e di più',

		migrate: 'Migra',
		defaultView: 'Predefinito',
		settingsView: 'Impostazioni',
		addons: 'Componenti aggiuntivi',

		groupEverything: 'Tutto',
		groupContent: 'Contenuti',
		groupSettings: 'Impostazioni',
		groupForms: 'Forms',
		groupMedia: 'Media',
		groupMembers: 'Membri',

		Report: 'Report',
		Import: 'Importa',
		Export: 'Esporta',
		ImportForce: 'Importa (forzato)',
		ExportClean: 'Esporta (pulito)',
		ExportFile: 'Esporta su file',
		ImportFile: 'Importa da file',

		noChange: 'Non è cambiato nulla',
		showAll: 'Mostra tutti gli elementi',

		detailHeadline: 'Modifiche rilevate',
		detailHeader: 'Elementi diversi',
		detailPosition: '%0% di %1%',

		changesTab: 'Modifiche',
		diffTab: 'Differenze',
		previewCurrent: 'Attuale (questo sito)',
		previewIncoming: 'In arrivo (file uSync)',
		previewNotInSite: 'Questo elemento non esiste ancora nel sito',
		previewDeleted: 'Questo elemento verrà eliminato o rinominato dall\'importazione',
		previewFailed: 'Non è stato possibile creare l\'elemento in arrivo per l\'anteprima',
		previewEditor: 'Anteprima editor',
		previewEditorDesc: 'Come appare questo tipo di dato agli editor',
		previewConfiguration: 'Configurazione',
		previewNoConfiguration: 'Nessuna configurazione',
		previewPropertyEditor: 'Editor di proprietà',
		previewPropertyEditorUi: 'UI dell\'editor di proprietà',
		previewDocumentType: 'Tipo di documento',
		previewMediaType: 'Tipo di media',
		previewMemberType: 'Tipo di membro',
		previewElementType: 'Tipo di elemento',
		previewAllowedAtRoot: 'Consentito alla radice',
		previewVariesByCulture: 'Varia per cultura',
		previewVariesBySegment: 'Varia per segmento',
		previewCompositions: 'Composizioni',
		previewGenericTab: 'Generico',
		previewNoProperties: 'Nessuna proprietà',
		previewMissingDataType: 'il tipo di dato di questa proprietà non è ancora presente nel sito',
		previewNewDataType: 'nuovo tipo di dato',
		previewNew: 'nuovo',
		previewParent: 'Genitore',
		previewRoot: '(radice)',
		previewSortOrder: 'Ordinamento',
		previewTemplate: 'Template',
		previewPublished: 'Pubblicato',
		previewNotPublished: 'Non pubblicato',
		previewTrashed: 'Nel cestino',
		previewCulture: 'Lingua',
		previewOnlyChanges: 'Mostra solo le modifiche',
		previewNoValueChanges: 'Nessun valore modificato',

		runningInBackground:
			'uSync sta eseguendo questo processo in background: se lasci questa pagina continuerà a essere eseguito.',

		dismissBackgroundRun: 'Non è in esecuzione? Reimposta questa vista',

		connectionLost:
			'la connessione al server è stata persa: il processo continuerà in background, ma qui non vedrai aggiornamenti.',

		importSingle: 'Importa',
		importSingleWarning:
			'Questo elemento verrà importato in Umbraco. Le eventuali dipendenze non verranno importate e dovranno essere risolte manualmente.',
		importSingleSuccess: 'L\'elemento è stato importato correttamente',
		importSingleFailed: `<p>Si è verificato un errore durante l'importazione dell'elemento</p><strong>%0%</strong>`,

		changeAction: 'Azione',
		changeItem: 'Elemento',
		changeDifference: 'Differenza',

		changeProperty: 'Proprietà',
		changeRawXml: 'XML grezzo',
		changeError: 'Errore',
		changeWarning: 'Avviso',

		diffOneChange: '1 modifica',
		diffChangeCount: '{0} modifiche',
		diffChangeCapped: '{0} di {1} modifiche',
		diffMoreChanges: '+{0} altre modifiche',
		diffMoreChangesAtLeast: '+{0} o più modifiche',
		diffLineCount: '+{0} / -{1} righe',
		diffShowUnchanged: 'Mostra {0} righe invariate',
		diffHideUnchanged: 'Nascondi righe invariate',

		diffValueChanged: 'Valore modificato',
		diffValueAdded: 'Valore aggiunto',
		diffValueRemoved: 'Valore rimosso',
		diffReordered: 'Elementi riordinati',

		diffMaskedShort: 'Valore nascosto',
		diffMasked: 'Questo valore è nascosto e non può essere confrontato',
		diffTooLargeShort: 'Troppo grande da confrontare',
		diffTooLarge: 'Questo valore è troppo grande da confrontare, vengono mostrati i valori grezzi',
		diffDegraded:
			'Questo confronto era troppo grande per essere calcolato completamente, quindi è stato semplificato',

		diffAdded: 'Aggiunto',
		diffRemoved: 'Rimosso',
		diffChanged: 'Modificato',
		diffOldValue: 'Valore precedente',
		diffNewValue: 'Nuovo valore',

		diffShowRaw: 'Mostra valori grezzi',
		diffHideRaw: 'Nascondi valori grezzi',
		diffPath: 'Percorso: {0}',
		diffCopyPath: 'Copia percorso',
		diffExpandedNote: 'Questo valore contiene JSON codificato, che è stato espanso',

		changeCreate: 'Questo elemento non esiste in Umbraco e verrà creato',
		noChangesImport: 'Nessuna modifica apportata a questo elemento',
		noChangesReport: 'Nessuna modifica rilevata',
		noChangesDelete: 'Questo elemento è stato eliminato da Umbraco',
		// a change with no property details (files report this way), so not "no changes".
		noChangesUpdate: 'Questo elemento verrà aggiornato',
		noChangesWillChange: 'Questo elemento cambierà',

		importHeader: 'Importa da file',

		success: 'Operazione riuscita',
		change: 'Modifica',
		changeType: 'Tipo',
		changeName: 'Nome',
		changeDetail: 'Dettagli',
		changeHeading: 'Risultati',
		changeCount: '{1}/{0} modifiche',
		noChangeCount: '0/{0} modifiche',
		filterResults: 'Filtra risultati',
		searchResults: 'Cerca per nome',
		noMatchingItems: 'Nessun elemento corrisponde ai filtri attuali',

		changeTypeNoChange: 'Nessuna modifica',
		changeTypeCreate: 'Crea',
		changeTypeImport: 'Importa',
		changeTypeExport: 'Esporta',
		changeTypeUpdate: 'Aggiorna',
		changeTypeDelete: 'Elimina',
		changeTypeWillChange: 'Cambierà',
		changeTypeInformation: 'Informazioni',
		changeTypeRolledback: 'Annullato',
		changeTypeFail: 'Non riuscito',
		changeTypeImportFail: 'Importazione non riuscita',
		changeTypeMismatch: 'Non corrispondente',
		changeTypeParentMissing: 'Genitore mancante',
		changeTypeHidden: 'Nascosto',
		changeTypeClean: 'Pulizia',
		changeTypeRemoved: 'Rimosso',

		legacyInfo: `<p>uSync ha trovato una cartella uSync legacy in <strong>%0%</strong>.<br />
						È probabile che il suo contenuto debba essere convertito in qualche modo</p>`,

		legacyObsolete: `<h4>Tipi di dato obsoleti</h4>
				<ul>%0%</ul>
				<p>Puoi convertire questi tipi di dato usando
					<a href="https://github.com/Jumoo/uSyncMigrations" target="_blank">uSync.Migrations</a><br />
					<em>(Nella versione completa di uSync la conversione avverrà qui.)</em></p>`,

		legacyCopy: `<h4>Copia in %1%</h4>
					<p>Puoi copiare la cartella %0% nella cartella %1%<br />ed eseguire un'importazione.</p>
					<p>Se non c'è nulla da convertire, tutto dovrebbe essere importato.</p>
					<p><strong>Rimuovi o rinomina la cartella %0% per non mostrare più questo popup</strong></p>`,

		hmacMismatch: `<h4>HMAC non corrispondente <uui-icon name="alert"></uui-icon></h4>
			<p>Sembra che l'impostazione <code>Imaging:HMAC</code> usata per generare i file nella cartella uSync non corrisponda all'impostazione attuale di questo sito.</p>
			<p>Alle immagini all'interno dei controlli RTE viene aggiunto il valore HMAC nell'URL e, senza ulteriori configurazioni, queste immagini potrebbero non essere visualizzate correttamente.</p>
			<ul><li>Puoi attivare la "mappatura HMAC" in uSync,</li>
			<li>oppure puoi assicurarti che il valore HMAC nell'impostazione <code>Imaging:HMAC</code> corrisponda a quello usato per generare i file nella cartella uSync</li></ul>`,
		formatMismatch:
			'La versione del formato dei file di sincronizzazione non corrisponde a quella prevista. Potrebbe esserci un problema di compatibilità.',

		legacyBanner:
			'Questo sito contiene file di una versione precedente di uSync, consulta i dettagli nella scheda legacy.',

		legacyCopyTitle: 'Sovrascrivi i file v%0%',
		legacyCopyContent:
			'Sei sicuro di voler sovrascrivere il contenuto della cartella %0% con i file della cartella uSync legacy?',

		legacyIgnoreTitle: 'Ignora i file legacy',
		legacyIgnoreContent:
			'Sei sicuro di voler ignorare i file nella cartella uSync legacy?',

		legacyHeadline: 'Rilevata cartella uSync legacy',
		legacyFilesHeadline: 'Rilevati file uSync legacy',
		legacyFound: 'uSync ha trovato una vecchia cartella uSync in <strong>%0%</strong>. È probabile che il contenuto debba essere convertito in qualche modo.',
		legacyObsoleteHeadline: 'Tipi di dato obsoleti',
		legacyObsoleteIntro: 'I seguenti tipi di dato, trovati nella cartella legacy, non sono più supportati in Umbraco 14+ e dovranno essere convertiti.',
		legacyConvert: 'Puoi convertire questi tipi di dato con <a href="https://github.com/Jumoo/uSyncMigrations" target="_blank" rel="noopener">uSync.Migrations</a>',
		legacyOverwrite: 'Sovrascrivi la cartella v%0%',
		legacyOverwriteDesc: 'Copia il contenuto della cartella legacy nella nuova cartella %0%',
		legacyCopyConfirm: 'Copia',
		legacyIgnore: 'Ignora la cartella legacy',
		legacyIgnoreDesc: 'Ignora la cartella legacy e continua',
		legacyIgnoreConfirm: 'Ignora',

		errorHeader:
			'Si è verificato un errore durante l\'elaborazione di questo elemento, i dettagli sono riportati di seguito:',

		uploadIntro: 'Seleziona un file zip contenente i file uSync da caricare',
		uploadSuccess: 'I file sono stati caricati ed estratti nella cartella uSync',
		uploadError: 'Si è verificato un errore durante il caricamento dei file',
		selectZipFile: 'Seleziona il file zip di uSync',
		viewError: 'Visualizza errore',
		findOutMore: 'Scopri di più',

		itemTypeILanguage: 'Lingua',
		itemTypeIDictionaryItem: 'Voce di dizionario',
		itemTypeIDataType: 'Tipo di dato',
		itemTypeITemplate: 'Template',
		itemTypeIContentType: 'Tipo di contenuto',
		itemTypeIMediaType: 'Tipo di media',
		itemTypeIMemberType: 'Tipo di membro',
		itemTypeIContent: 'Contenuto',
		itemTypeIMedia: 'Media',
		itemTypeIDomain: 'Dominio',
		itemTypeIWebhook: 'Webhook',
		itemTypeIRelationType: 'Tipo di relazione',
		itemTypeMediaFile: 'File media',

		ILanguage: 'Lingua',
		IDictionaryItem: 'Voci di dizionario',
		IDataType: 'Tipi di dato',
		ITemplate: 'Templates',
		IContentType: 'Tipi di contenuto',
		IMediaType: 'Tipi di media',
		IMemberType: 'Tipi di membro',
		IContent: 'Contenuti',
		IMedia: 'Media',
		IDomain: 'Domini',
		IWebhook: 'Webhook',
		IRelationType: 'Tipi di relazione',
		MediaFile: 'File media',
		IFile: 'File',
		IScript: 'Scripts',
		IStylesheet: 'Fogli di stile',
		IPartialView: 'Partial Views',
		XElement: 'Altro',
		LanguageHandler: 'Lingue',
		DictionaryHandler: 'Voci di dizionario',
		DataTypeHandler: 'Tipi di dato',
		TemplateHandler: 'Templates',
		ContentTypeHandler: 'Tipi di contenuto',
		MediaTypeHandler: 'Tipi di media',
		MemberTypeHandler: 'Tipi di membro',
		ContentHandler: 'Contenuti',
		MediaHandler: 'Media',
		RelationTypeHandler: 'Tipi di relazione',
		EntityContainer: 'Contenitori',
	},
	USyncSettings: {
		settings: 'Impostazioni uSync',
		filesAndFolders: 'File e cartelle',
		handlerDefaults: 'Impostazioni predefinite degli handler',

		processingMode: 'Modalità di elaborazione',
		processingModeDesc:
			'Come viene eseguito il processo uSync: in background o in modo interattivo (Normale)',

		importAtStartup: 'Importa all\'avvio',
		importAtStartupDesc: 'Esegue un\'importazione dei file dal disco all\'avvio di Umbraco',

		exportAtStartup: 'Esporta all\'avvio',
		exportAtStartupDesc: 'Esporta le impostazioni di Umbraco all\'avvio del sito',

		exportOnSave: 'Esporta al salvataggio',
		exportOnSaveDesc: 'Genera i file uSync quando gli elementi vengono salvati',

		uiEnabledGroups: 'Gruppi abilitati nell\'interfaccia',
		uiEnabledGroupsDesc: 'Gruppi di handler visibili/utilizzabili nella dashboard',

		failOnMissingParent: 'Errore se manca il genitore',
		failOnMissingParentDesc: `Interrompi l'importazione di un elemento quando manca il suo elemento padre`,

		currentHandlerSet: 'Set attuale',

		handlerSet: 'Set di handler predefinito',
		handlerSetDesc: 'Il set di handler predefinito da usare per il sito',

		flatStructure: 'Struttura piatta',
		flatStructureDesc: 'Tutti gli elementi di un tipo vengono salvati in una struttura di cartelle piatta',

		guidNames: 'Usa i GUID come nomi file',
		guidNamesDesc: 'Usa il GUID di un elemento come nome del file',

		handlerGroups: 'Gruppi di handler',
		handlerGroupsDesc: 'Gruppi a cui limitare il set di handler',

		disabledHandlers: 'Handler disabilitati',
		disabledHandlersDesc: 'Handler disabilitati esplicitamente per questo set di handler',

		folders: 'Cartelle',
		foldersDesc:
			'Cartelle in cui uSync cerca i file (di norma gli elementi vengono salvati nell\'ultima cartella dell\'elenco)',

		rootSite: 'Sito radice',
		rootSiteDesc: 'Indica se questo sito è la radice di altri siti.',

		rootLocked: 'Radice bloccata',
		rootLockedDesc: 'Le modifiche agli elementi provenienti dal sito radice sono bloccate?',

		help: 'Le impostazioni sono gestite tramite il file appsettings.json. <a href="https://docs.jumoo.co.uk/usync/uSync/reference/config" target="_blank" rel="noopener">consulta la documentazione</a>',

		bootSettings: 'Impostazioni del primo avvio 🥾',

		firstBoot: 'Importa al primo avvio',
		firstBootDesc: 'Esegue il processo di importazione al primo avvio del sito',

		firstBootGroup: 'Gruppi del primo avvio',
		firstBootGroupDesc: 'I gruppi da eseguire al primo avvio',
	},
};
