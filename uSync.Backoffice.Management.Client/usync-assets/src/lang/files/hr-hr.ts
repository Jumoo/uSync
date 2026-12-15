export default {
	uSync: {
		section: 'Sinkronizacija',
		name: 'uSync',
		banner: 'uSync – sinkronizirajte sve',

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

		Report: 'Izvješće',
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
		previewEditorDesc: 'Kako ova vrsta podataka izgleda urednicima',
		previewConfiguration: 'Konfiguracija',
		previewNoConfiguration: 'Nema konfiguracije',
		previewPropertyEditor: 'Uređivač svojstva',
		previewPropertyEditorUi: 'Korisničko sučelje uređivača svojstva',
		previewDocumentType: 'Vrsta dokumenta',
		previewMediaType: 'Vrsta medija',
		previewMemberType: 'Vrsta člana',
		previewElementType: 'Vrsta elementa',
		previewAllowedAtRoot: 'Dopušteno u korijenu',
		previewVariesByCulture: 'Varira po kulturi',
		previewVariesBySegment: 'Varira po segmentu',
		previewCompositions: 'Kompozicije',
		previewGenericTab: 'Općenito',
		previewNoProperties: 'Nema svojstava',
		previewMissingDataType: 'vrsta podataka za ovo svojstvo još ne postoji na stranici',
		previewNewDataType: 'nova vrsta podataka',
		previewNew: 'novo',
		previewParent: 'Roditelj',
		previewRoot: '(korijen)',
		previewSortOrder: 'Redoslijed sortiranja',
		previewTemplate: 'Predložak',
		previewPublished: 'Objavljeno',
		previewNotPublished: 'Nije objavljeno',
		previewTrashed: 'U košu za smeće',
		previewCulture: 'Jezik',
		previewOnlyChanges: 'Prikaži samo promjene',
		previewNoValueChanges: 'Nema promjena vrijednosti',

		runningInBackground:
			'uSync izvodi ovaj proces u pozadini; ako napustite ovu stranicu, nastavit će se izvoditi.',

		dismissBackgroundRun: 'Ne izvodi se zapravo? Poništi ovaj prikaz',

		connectionLost:
			'veza s poslužiteljem je izgubljena; proces će se nastaviti izvoditi u pozadini, ali ovdje nećete vidjeti ažuriranja.',

		importSingle: 'Uvezi',
		importSingleWarning:
			'Ovo će uvesti ovu stavku u Umbraco. Ako stavka ima ovisnosti, one neće biti uvezene i morat ćete ih riješiti ručno.',
		importSingleSuccess: 'Stavka je uspješno uvezena',
		importSingleFailed: `<p>Došlo je do pogreške pri uvozu stavke</p><strong>%0%</strong>`,

		changeAction: 'Radnja',
		changeItem: 'Stavka',
		changeDifference: 'Razlika',

		changeProperty: 'Svojstvo',
		changeRawXml: 'Izvorni XML',
		changeError: 'Pogreška',
		changeWarning: 'Upozorenje',

		diffOneChange: '1 promjena',
		diffChangeCount: 'Promjena: {0}',
		diffChangeCapped: 'Promjena: {0} od {1}',
		diffMoreChanges: 'Još promjena: +{0}',
		diffMoreChangesAtLeast: 'Još promjena: +{0} ili više',
		diffLineCount: '+{0} / -{1} redaka',
		diffShowUnchanged: 'Prikaži nepromijenjene retke ({0})',
		diffHideUnchanged: 'Sakrij nepromijenjene retke',

		diffValueChanged: 'Vrijednost promijenjena',
		diffValueAdded: 'Vrijednost dodana',
		diffValueRemoved: 'Vrijednost uklonjena',
		diffReordered: 'Stavke preraspoređene',

		diffMaskedShort: 'Skrivena vrijednost',
		diffMasked: 'Ova je vrijednost skrivena i ne može se usporediti',
		diffTooLargeShort: 'Preveliko za usporedbu',
		diffTooLarge: 'Ova je vrijednost prevelika za usporedbu, umjesto toga prikazuju se izvorne vrijednosti',
		diffDegraded:
			'Ova usporedba bila je prevelika za potpuni izračun pa je pojednostavljena',

		diffAdded: 'Dodano',
		diffRemoved: 'Uklonjeno',
		diffChanged: 'Promijenjeno',
		diffOldValue: 'Stara vrijednost',
		diffNewValue: 'Nova vrijednost',

		diffShowRaw: 'Prikaži izvorne vrijednosti',
		diffHideRaw: 'Sakrij izvorne vrijednosti',
		diffPath: 'Putanja: {0}',
		diffCopyPath: 'Kopiraj putanju',
		diffExpandedNote: 'Ova vrijednost sadrži kodirani JSON, koji je raspakiran',

		changeCreate: 'Ova stavka ne postoji u Umbracu i bit će stvorena',
		noChangesImport: 'Na ovoj stavci nisu napravljene promjene',
		noChangesReport: 'Nema otkrivenih promjena',
		noChangesDelete: 'Ova je stavka izbrisana iz Umbraca',
		// a change with no property details (files report this way), so not "no changes".
		noChangesUpdate: 'Ova će stavka biti ažurirana',
		noChangesWillChange: 'Ova će se stavka promijeniti',

		importHeader: 'Uvoz iz datoteke',

		success: 'Uspjeh',
		change: 'Promjena',
		changeType: 'Vrsta',
		changeName: 'Naziv',
		changeDetail: 'Pojedinosti',
		changeHeading: 'Rezultati',
		changeCount: 'Promjena: {1}/{0}',
		noChangeCount: 'Promjena: 0/{0}',
		filterResults: 'Filtriraj rezultate',
		searchResults: 'Pretraži po nazivu',
		noMatchingItems: 'Nijedna stavka ne odgovara trenutnim filtrima',

		changeTypeNoChange: 'Bez promjene',
		changeTypeCreate: 'Stvaranje',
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

		legacyInfo: `<p>uSync je pronašao staru uSync mapu na <strong>%0%</strong>.<br />
						Vjerojatno će sadržaj u njoj trebati na neki način pretvoriti</p>`,

		legacyObsolete: `<h4>Zastarjele vrste podataka</h4>
				<ul>%0%</ul>
				<p>Ove vrste podataka možete pretvoriti pomoću
					<a href="https://github.com/Jumoo/uSyncMigrations" target="_blank">uSync.Migrations</a><br />
					<em>(U punom izdanju uSync-a pretvorba će se odvijati ovdje.)</em></p>`,

		legacyCopy: `<h4>Kopiraj u %1%</h4>
					<p>Možete kopirati svoju mapu %0% u mapu %1%<br />i pokrenuti uvoz.</p>
					<p>Ako ništa ne treba pretvarati, sve bi se trebalo uvesti.</p>
					<p><strong>Uklonite ili preimenujte mapu %0% kako se ovaj skočni prozor ne bi prikazivao</strong></p>`,

		hmacMismatch: `<h4>Neusklađenost HMAC-a <uui-icon name="alert"></uui-icon></h4>
			<p>Čini se da postavka <code>Imaging:HMAC</code> korištena za generiranje datoteka u uSync mapi ne odgovara trenutnoj postavci ove stranice.</p>
			<p>Slikama unutar RTE kontrola HMAC vrijednost dodaje se na URL, pa bez dodatne konfiguracije te slike možda neće biti ispravno prikazane.</p>
			<ul><li>U uSync-u možete uključiti „HMAC mapiranje”,</li>
			<li>ili možete osigurati da HMAC vrijednost u postavci <code>Imaging:HMAC</code> odgovara vrijednosti korištenoj za generiranje datoteka u uSync mapi</li></ul>`,
		formatMismatch:
			'Verzija formata sinkronizacijskih datoteka ne odgovara očekivanoj verziji. To može upućivati na moguć problem s kompatibilnošću.',

		legacyBanner:
			'Ova stranica sadrži datoteke iz prethodne verzije uSync-a, pojedinosti pogledajte na kartici sa starim datotekama.',

		legacyCopyTitle: 'Prepiši datoteke v%0%',
		legacyCopyContent:
			'Jeste li sigurni da želite prepisati sadržaj mape %0% datotekama iz stare uSync mape?',

		legacyIgnoreTitle: 'Zanemari stare datoteke',
		legacyIgnoreContent:
			'Jeste li sigurni da želite zanemariti datoteke u staroj uSync mapi?',

		legacyHeadline: 'Otkrivena stara uSync mapa',
		legacyFilesHeadline: 'Otkrivene stare uSync datoteke',
		legacyFound: 'uSync je pronašao staru uSync mapu na <strong>%0%</strong>. Vjerojatno će sadržaj trebati na neki način pretvoriti.',
		legacyObsoleteHeadline: 'Zastarjele vrste podataka',
		legacyObsoleteIntro: 'Sljedeće vrste podataka, pronađene u staroj mapi, više nisu podržane u Umbraco 14+ i morat će se pretvoriti.',
		legacyConvert: 'Ove vrste podataka možete pretvoriti pomoću <a href="https://github.com/Jumoo/uSyncMigrations" target="_blank" rel="noopener">uSync.Migrations</a>',
		legacyOverwrite: 'Prepiši mapu v%0%',
		legacyOverwriteDesc: 'Kopiraj sadržaj stare mape u novu mapu %0%',
		legacyCopyConfirm: 'Kopiraj',
		legacyIgnore: 'Zanemari staru mapu',
		legacyIgnoreDesc: 'Zanemari staru mapu i nastavi',
		legacyIgnoreConfirm: 'Zanemari',

		errorHeader:
			'Kod ove stavke došlo je do pogreške tijekom procesa, pojedinosti su u nastavku:',

		uploadIntro: 'Odaberite zip datoteku s uSync datotekama koje želite prenijeti',
		uploadSuccess: 'Datoteke su prenesene i raspakirane u uSync mapu',
		uploadError: 'Došlo je do pogreške pri prijenosu datoteka',
		selectZipFile: 'Odaberite uSync zip datoteku',
		viewError: 'Prikaži pogrešku',
		findOutMore: 'Saznajte više',

		itemTypeILanguage: 'Jezik',
		itemTypeIDictionaryItem: 'Stavka rječnika',
		itemTypeIDataType: 'Vrsta podataka',
		itemTypeITemplate: 'Predložak',
		itemTypeIContentType: 'Vrsta sadržaja',
		itemTypeIMediaType: 'Vrsta medija',
		itemTypeIMemberType: 'Vrsta člana',
		itemTypeIContent: 'Sadržaj',
		itemTypeIMedia: 'Mediji',
		itemTypeIDomain: 'Domena',
		itemTypeIWebhook: 'Webhook',
		itemTypeIRelationType: 'Vrsta relacije',
		itemTypeMediaFile: 'Medijska datoteka',

		ILanguage: 'Jezik',
		IDictionaryItem: 'Stavke rječnika',
		IDataType: 'Vrste podataka',
		ITemplate: 'Predlošci',
		IContentType: 'Vrste sadržaja',
		IMediaType: 'Vrste medija',
		IMemberType: 'Vrste članova',
		IContent: 'Sadržaj',
		IMedia: 'Mediji',
		IDomain: 'Domene',
		IWebhook: 'Webhooks',
		IRelationType: 'Vrste relacija',
		MediaFile: 'Medijske datoteke',
		IFile: 'Datoteke',
		IScript: 'Skripte',
		IStylesheet: 'Stilovi',
		IPartialView: 'Parcijalni prikazi',
		XElement: 'Ostalo',
		LanguageHandler: 'Jezici',
		DictionaryHandler: 'Stavke rječnika',
		DataTypeHandler: 'Vrste podataka',
		TemplateHandler: 'Predlošci',
		ContentTypeHandler: 'Vrste sadržaja',
		MediaTypeHandler: 'Vrste medija',
		MemberTypeHandler: 'Vrste članova',
		ContentHandler: 'Sadržaj',
		MediaHandler: 'Mediji',
		RelationTypeHandler: 'Vrste relacija',
		EntityContainer: 'Spremnici',
	},
	USyncSettings: {
		settings: 'uSync postavke',
		filesAndFolders: 'Datoteke i mape',
		handlerDefaults: 'Zadane postavke rukovatelja',

		processingMode: 'Način obrade',
		processingModeDesc:
			'Kako se uSync proces izvodi, u pozadini ili interaktivno (Normalno)',

		importAtStartup: 'Uvoz pri pokretanju',
		importAtStartupDesc: 'Pokreni uvoz datoteka s diska kada se Umbraco pokrene',

		exportAtStartup: 'Izvoz pri pokretanju',
		exportAtStartupDesc: 'Izvezi Umbraco postavke kada se stranica pokrene',

		exportOnSave: 'Izvoz pri spremanju',
		exportOnSaveDesc: 'Generiraj uSync datoteke kada se stavke spremaju',

		uiEnabledGroups: 'Grupe omogućene u sučelju',
		uiEnabledGroupsDesc: 'Grupe rukovatelja koje se mogu vidjeti/koristiti na nadzornoj ploči',

		failOnMissingParent: 'Neuspjeh ako nedostaje roditelj',
		failOnMissingParentDesc: 'Prekini uvoz stavke kada nedostaje njezina roditeljska stavka',

		currentHandlerSet: 'Trenutni skup',

		handlerSet: 'Zadani skup rukovatelja',
		handlerSetDesc: 'Zadani skup rukovatelja koji se koristi za stranicu',

		flatStructure: 'Ravna struktura',
		flatStructureDesc: 'Sve stavke jedne vrste spremaju se u ravnu strukturu mapa',

		guidNames: 'Koristi GUID-ove za nazive datoteka',
		guidNamesDesc: 'Koristi GUID stavke kao naziv datoteke',

		handlerGroups: 'Grupe rukovatelja',
		handlerGroupsDesc: 'Grupe na koje se ograničava skup rukovatelja',

		disabledHandlers: 'Onemogućeni rukovatelji',
		disabledHandlersDesc: 'Rukovatelji izričito onemogućeni za ovaj skup rukovatelja',

		folders: 'Mape',
		foldersDesc:
			'Mape u kojima uSync traži datoteke (stavke se obično spremaju u posljednju mapu na popisu)',

		rootSite: 'Korijenska stranica',
		rootSiteDesc: 'Je li ova stranica korijen za druge stranice.',

		rootLocked: 'Korijen zaključan',
		rootLockedDesc: 'Jesu li promjene stavki iz korijenske stranice zaključane?',

		help: 'Postavke se upravljaju putem datoteke appsettings.json. <a href="https://docs.jumoo.co.uk/usync/uSync/reference/config" target="_blank" rel="noopener">pogledajte našu dokumentaciju</a>',

		bootSettings: 'Postavke prvog pokretanja 🥾',

		firstBoot: 'Uvoz pri prvom pokretanju',
		firstBootDesc: 'Pokreni proces uvoza pri prvom pokretanju stranice',

		firstBootGroup: 'Grupe prvog pokretanja',
		firstBootGroupDesc: 'Grupe koje se pokreću pri prvom pokretanju',
	},
};
