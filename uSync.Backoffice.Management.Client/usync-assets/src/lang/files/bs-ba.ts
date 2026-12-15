export default {
	uSync: {
		section: 'Sinhronizacija',
		name: 'uSync',
		banner: 'uSync – sinhronizujte sve',

		migrate: 'Migriraj',
		defaultView: 'Zadano',
		settingsView: 'Postavke',
		addons: 'Dodaci',

		groupEverything: 'Sve',
		groupContent: 'Sadržaj',
		groupSettings: 'Postavke',
		groupForms: 'Forme',
		groupMedia: 'Mediji',
		groupMembers: 'Članovi',

		Report: 'Izvještaj',
		Import: 'Uvezi',
		Export: 'Izvezi',
		ImportForce: 'Uvezi (prisilno)',
		ExportClean: 'Izvezi (čisto)',
		ExportFile: 'Izvezi u datoteku',
		ImportFile: 'Uvezi iz datoteke',

		noChange: 'Ništa se nije promijenilo',
		showAll: 'Prikaži sve stavke',

		detailHeadline: 'Otkrivene promjene',
		detailHeader: 'Stvari koje se razlikuju',
		detailPosition: '%0% od %1%',

		changesTab: 'Promjene',
		diffTab: 'Razlike',
		previewCurrent: 'Trenutno (ova stranica)',
		previewIncoming: 'Dolazno (uSync datoteke)',
		previewNotInSite: 'Ova stavka još ne postoji na stranici',
		previewDeleted: 'Uvoz će izbrisati ili preimenovati ovu stavku',
		previewFailed: 'Dolazna stavka nije se mogla izgraditi za pregled',
		previewEditor: 'Pregled uređivača',
		previewEditorDesc: 'Kako ovaj tip podataka izgleda urednicima',
		previewConfiguration: 'Konfiguracija',
		previewNoConfiguration: 'Nema konfiguracije',
		previewPropertyEditor: 'Uređivač svojstva',
		previewPropertyEditorUi: 'Korisnički interfejs uređivača svojstva',
		previewDocumentType: 'Tip dokumenta',
		previewMediaType: 'Tip medija',
		previewMemberType: 'Tip člana',
		previewElementType: 'Tip elementa',
		previewAllowedAtRoot: 'Dozvoljeno u korijenu',
		previewVariesByCulture: 'Varira po kulturi',
		previewVariesBySegment: 'Varira po segmentu',
		previewCompositions: 'Kompozicije',
		previewGenericTab: 'Općenito',
		previewNoProperties: 'Nema svojstava',
		previewMissingDataType: 'tip podataka za ovo svojstvo još ne postoji na stranici',
		previewNewDataType: 'novi tip podataka',
		previewNew: 'novo',
		previewParent: 'Roditelj',
		previewRoot: '(korijen)',
		previewSortOrder: 'Redoslijed sortiranja',
		previewTemplate: 'Predložak',
		previewPublished: 'Objavljeno',
		previewNotPublished: 'Nije objavljeno',
		previewTrashed: 'U kanti za smeće',
		previewCulture: 'Jezik',
		previewOnlyChanges: 'Prikaži samo promjene',
		previewNoValueChanges: 'Nema promjena vrijednosti',

		runningInBackground:
			'uSync izvodi ovaj proces u pozadini; ako napustite ovu stranicu, nastavit će se izvoditi.',

		dismissBackgroundRun: 'Ne izvršava se zaista? Resetujte ovaj prikaz',

		connectionLost:
			'veza sa serverom je izgubljena; proces će se nastaviti izvoditi u pozadini, ali ovdje nećete vidjeti ažuriranja.',

		importSingle: 'Uvezi',
		importSingleWarning:
			'Ovo će uvesti ovu stavku u Umbraco. Ako stavka ima zavisnosti, one neće biti uvezene i morat ćete ih riješiti ručno.',
		importSingleSuccess: 'Stavka je uspješno uvezena',
		importSingleFailed: `<p>Došlo je do greške pri uvozu stavke</p><strong>%0%</strong>`,

		changeAction: 'Radnja',
		changeItem: 'Stavka',
		changeDifference: 'Razlika',

		changeProperty: 'Svojstvo',
		changeRawXml: 'Izvorni XML',
		changeError: 'Greška',
		changeWarning: 'Upozorenje',

		diffOneChange: '1 promjena',
		diffChangeCount: 'Promjena: {0}',
		diffChangeCapped: 'Promjena: {0} od {1}',
		diffMoreChanges: 'Još promjena: +{0}',
		diffMoreChangesAtLeast: 'Još promjena: +{0} ili više',
		diffLineCount: '+{0} / -{1} redova',
		diffShowUnchanged: 'Prikaži nepromijenjene redove ({0})',
		diffHideUnchanged: 'Sakrij nepromijenjene redove',

		diffValueChanged: 'Vrijednost promijenjena',
		diffValueAdded: 'Vrijednost dodana',
		diffValueRemoved: 'Vrijednost uklonjena',
		diffReordered: 'Stavke preraspoređene',

		diffMaskedShort: 'Skrivena vrijednost',
		diffMasked: 'Ova vrijednost je skrivena i ne može se uporediti',
		diffTooLargeShort: 'Preveliko za poređenje',
		diffTooLarge: 'Ova vrijednost je prevelika za poređenje, umjesto toga prikazuju se izvorne vrijednosti',
		diffDegraded:
			'Ovo poređenje je bilo preveliko za potpuno izračunavanje pa je pojednostavljeno',

		diffAdded: 'Dodano',
		diffRemoved: 'Uklonjeno',
		diffChanged: 'Promijenjeno',
		diffOldValue: 'Stara vrijednost',
		diffNewValue: 'Nova vrijednost',

		diffShowRaw: 'Prikaži izvorne vrijednosti',
		diffHideRaw: 'Sakrij izvorne vrijednosti',
		diffPath: 'Putanja: {0}',
		diffCopyPath: 'Kopiraj putanju',
		diffExpandedNote: 'Ova vrijednost sadrži kodirani JSON, koji je raspakovan',

		changeCreate: 'Ova stavka ne postoji u Umbracu i bit će kreirana',
		noChangesImport: 'Na ovoj stavci nisu napravljene promjene',
		noChangesReport: 'Nema otkrivenih promjena',
		noChangesDelete: 'Ova stavka je izbrisana iz Umbraca',
		// a change with no property details (files report this way), so not "no changes".
		noChangesUpdate: 'Ova stavka će biti ažurirana',
		noChangesWillChange: 'Ova stavka će se promijeniti',

		importHeader: 'Uvoz iz datoteke',

		success: 'Uspjeh',
		change: 'Promjena',
		changeType: 'Tip',
		changeName: 'Naziv',
		changeDetail: 'Detalji',
		changeHeading: 'Rezultati',
		changeCount: 'Promjena: {1}/{0}',
		noChangeCount: 'Promjena: 0/{0}',
		filterResults: 'Filtriraj rezultate',
		searchResults: 'Pretraži po nazivu',
		noMatchingItems: 'Nijedna stavka ne odgovara trenutnim filterima',

		changeTypeNoChange: 'Bez promjene',
		changeTypeCreate: 'Kreiranje',
		changeTypeImport: 'Uvoz',
		changeTypeExport: 'Izvoz',
		changeTypeUpdate: 'Ažuriranje',
		changeTypeDelete: 'Brisanje',
		changeTypeWillChange: 'Promijenit će se',
		changeTypeInformation: 'Informacija',
		changeTypeRolledback: 'Vraćeno',
		changeTypeFail: 'Neuspjelo',
		changeTypeImportFail: 'Uvoz nije uspio',
		changeTypeMismatch: 'Neusklađenost',
		changeTypeParentMissing: 'Nedostaje roditelj',
		changeTypeHidden: 'Skriveno',
		changeTypeClean: 'Čišćenje',
		changeTypeRemoved: 'Uklonjeno',

		legacyInfo: `<p>uSync je pronašao stari uSync folder na <strong>%0%</strong>.<br />
						Vjerovatno će sadržaj u njemu trebati na neki način konvertovati</p>`,

		legacyObsolete: `<h4>Zastarjeli tipovi podataka</h4>
				<ul>%0%</ul>
				<p>Ove tipove podataka možete konvertovati pomoću
					<a href="https://github.com/Jumoo/uSyncMigrations" target="_blank">uSync.Migrations</a><br />
					<em>(U punom izdanju uSync-a konverzija će se odvijati ovdje.)</em></p>`,

		legacyCopy: `<h4>Kopiraj u %1%</h4>
					<p>Možete kopirati svoj folder %0% u folder %1%<br />i pokrenuti uvoz.</p>
					<p>Ako ništa ne treba konvertovati, sve bi se trebalo uvesti.</p>
					<p><strong>Uklonite ili preimenujte folder %0% kako se ovaj skočni prozor ne bi prikazivao</strong></p>`,

		hmacMismatch: `<h4>Neusklađenost HMAC-a <uui-icon name="alert"></uui-icon></h4>
			<p>Izgleda da postavka <code>Imaging:HMAC</code> korištena za generisanje datoteka u uSync folderu ne odgovara trenutnoj postavci ove stranice.</p>
			<p>Slikama unutar RTE kontrola HMAC vrijednost se dodaje na URL, pa bez dodatne konfiguracije te slike možda neće biti ispravno prikazane.</p>
			<ul><li>U uSync-u možete uključiti „HMAC mapiranje”,</li>
			<li>ili možete osigurati da HMAC vrijednost u postavci <code>Imaging:HMAC</code> odgovara vrijednosti korištenoj za generisanje datoteka u uSync folderu</li></ul>`,
		formatMismatch:
			'Verzija formata sinhronizacijskih datoteka ne odgovara očekivanoj verziji. To može ukazivati na mogući problem s kompatibilnošću.',

		legacyBanner:
			'Ova stranica sadrži datoteke iz prethodne verzije uSync-a, detalje pogledajte na kartici sa starim datotekama.',

		legacyCopyTitle: 'Prepiši datoteke v%0%',
		legacyCopyContent:
			'Jeste li sigurni da želite prepisati sadržaj foldera %0% datotekama iz starog uSync foldera?',

		legacyIgnoreTitle: 'Zanemari stare datoteke',
		legacyIgnoreContent:
			'Jeste li sigurni da želite zanemariti datoteke u starom uSync folderu?',

		legacyHeadline: 'Otkriven stari uSync folder',
		legacyFilesHeadline: 'Otkrivene stare uSync datoteke',
		legacyFound: 'uSync je pronašao stari uSync folder na <strong>%0%</strong>. Vjerovatno će sadržaj trebati na neki način konvertovati.',
		legacyObsoleteHeadline: 'Zastarjeli tipovi podataka',
		legacyObsoleteIntro: 'Sljedeći tipovi podataka - pronađeni u starom folderu - više nisu podržani u Umbracu 14+ i trebat će ih konvertovati.',
		legacyConvert: 'Ove tipove podataka možete konvertovati pomoću <a href="https://github.com/Jumoo/uSyncMigrations" target="_blank" rel="noopener">uSync.Migrations</a>',
		legacyOverwrite: 'Prepiši folder v%0%',
		legacyOverwriteDesc: 'Kopiraj sadržaj starog foldera u novi folder %0%',
		legacyCopyConfirm: 'Kopiraj',
		legacyIgnore: 'Zanemari stari folder',
		legacyIgnoreDesc: 'Zanemari stari folder i nastavi',
		legacyIgnoreConfirm: 'Zanemari',

		errorHeader:
			'Kod ove stavke došlo je do greške tokom procesa, detalji su ispod:',

		uploadIntro: 'Odaberite zip datoteku s uSync datotekama koje želite otpremiti',
		uploadSuccess: 'Datoteke su otpremljene i raspakovane u uSync folder',
		uploadError: 'Došlo je do greške pri otpremanju datoteka',
		selectZipFile: 'Odaberite uSync zip datoteku',
		viewError: 'Prikaži grešku',
		findOutMore: 'Saznajte više',

		itemTypeILanguage: 'Jezik',
		itemTypeIDictionaryItem: 'Stavka rječnika',
		itemTypeIDataType: 'Tip podataka',
		itemTypeITemplate: 'Predložak',
		itemTypeIContentType: 'Tip sadržaja',
		itemTypeIMediaType: 'Tip medija',
		itemTypeIMemberType: 'Tip člana',
		itemTypeIContent: 'Sadržaj',
		itemTypeIMedia: 'Mediji',
		itemTypeIDomain: 'Domena',
		itemTypeIWebhook: 'Webhook',
		itemTypeIRelationType: 'Tip relacije',
		itemTypeMediaFile: 'Medijska datoteka',

		ILanguage: 'Jezik',
		IDictionaryItem: 'Stavke rječnika',
		IDataType: 'Tipovi podataka',
		ITemplate: 'Predlošci',
		IContentType: 'Tipovi sadržaja',
		IMediaType: 'Tipovi medija',
		IMemberType: 'Tipovi članova',
		IContent: 'Sadržaj',
		IMedia: 'Mediji',
		IDomain: 'Domene',
		IWebhook: 'Webhooks',
		IRelationType: 'Tipovi relacija',
		MediaFile: 'Medijske datoteke',
		IFile: 'Datoteke',
		IScript: 'Skripte',
		IStylesheet: 'Stilovi',
		IPartialView: 'Parcijalni pogledi',
		XElement: 'Ostalo',
		LanguageHandler: 'Jezici',
		DictionaryHandler: 'Stavke rječnika',
		DataTypeHandler: 'Tipovi podataka',
		TemplateHandler: 'Predlošci',
		ContentTypeHandler: 'Tipovi sadržaja',
		MediaTypeHandler: 'Tipovi medija',
		MemberTypeHandler: 'Tipovi članova',
		ContentHandler: 'Sadržaj',
		MediaHandler: 'Mediji',
		RelationTypeHandler: 'Tipovi relacija',
		EntityContainer: 'Kontejneri',
	},
	USyncSettings: {
		settings: 'uSync postavke',
		filesAndFolders: 'Datoteke i folderi',
		handlerDefaults: 'Zadane postavke handlera',

		processingMode: 'Način obrade',
		processingModeDesc:
			'Kako se uSync proces izvodi, u pozadini ili interaktivno (Normalno)',

		importAtStartup: 'Uvoz pri pokretanju',
		importAtStartupDesc: 'Pokreni uvoz datoteka s diska kada se Umbraco pokrene',

		exportAtStartup: 'Izvoz pri pokretanju',
		exportAtStartupDesc: 'Izvezi Umbraco postavke kada se stranica pokrene',

		exportOnSave: 'Izvoz pri spremanju',
		exportOnSaveDesc: 'Generiši uSync datoteke kada se stavke spremaju',

		uiEnabledGroups: 'Grupe omogućene u interfejsu',
		uiEnabledGroupsDesc: 'Grupe handlera koje se mogu vidjeti/koristiti na kontrolnoj tabli',

		failOnMissingParent: 'Neuspjeh ako nedostaje roditelj',
		failOnMissingParentDesc: 'Prekini uvoz stavke kada nedostaje njena roditeljska stavka',

		currentHandlerSet: 'Trenutni skup',

		handlerSet: 'Zadani skup handlera',
		handlerSetDesc: 'Zadani skup handlera koji se koristi za stranicu',

		flatStructure: 'Ravna struktura',
		flatStructureDesc: 'Sve stavke jednog tipa spremaju se u ravnu strukturu foldera',

		guidNames: 'Koristi GUID-ove za nazive datoteka',
		guidNamesDesc: 'Koristi GUID stavke kao naziv datoteke',

		handlerGroups: 'Grupe handlera',
		handlerGroupsDesc: 'Grupe na koje se ograničava skup handlera',

		disabledHandlers: 'Onemogućeni handleri',
		disabledHandlersDesc: 'Handleri izričito onemogućeni za ovaj skup handlera',

		folders: 'Folderi',
		foldersDesc:
			'Folderi u kojima uSync traži datoteke (stavke se obično spremaju u posljednji folder na listi)',

		rootSite: 'Korijenska stranica',
		rootSiteDesc: 'Da li je ova stranica korijen za druge stranice.',

		rootLocked: 'Korijen zaključan',
		rootLockedDesc: 'Da li su promjene stavki iz korijenske stranice zaključane?',

		help: 'Postavke se kontrolišu putem datoteke appsettings.json. <a href="https://docs.jumoo.co.uk/usync/uSync/reference/config" target="_blank" rel="noopener">pogledajte našu dokumentaciju</a>',

		bootSettings: 'Postavke prvog pokretanja 🥾',

		firstBoot: 'Uvoz pri prvom pokretanju',
		firstBootDesc: 'Pokreni proces uvoza pri prvom pokretanju stranice',

		firstBootGroup: 'Grupe prvog pokretanja',
		firstBootGroupDesc: 'Grupe koje se pokreću pri prvom pokretanju',
	},
};
