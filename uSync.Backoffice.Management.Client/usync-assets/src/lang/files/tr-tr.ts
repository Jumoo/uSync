export default {
	uSync: {
		section: 'Senkronizasyon',
		name: 'uSync',
		banner: 'Her şeyi uSync\'le',

		migrate: 'Taşı',
		defaultView: 'Varsayılan',
		settingsView: 'Ayarlar',
		addons: 'Eklentiler',

		groupEverything: 'Her şey',
		groupContent: 'İçerik',
		groupSettings: 'Ayarlar',
		groupForms: 'Formlar',
		groupMedia: 'Medya',
		groupMembers: 'Üyeler',

		Report: 'Rapor',
		Import: 'İçe Aktar',
		Export: 'Dışa Aktar',
		ImportForce: 'İçe Aktar (Zorla)',
		ExportClean: 'Dışa Aktar (Temiz)',
		ExportFile: 'Dosyaya Aktar',
		ImportFile: 'Dosyadan İçe Aktar',

		noChange: 'Hiçbir şey değişmedi',
		showAll: 'Tüm öğeleri göster',

		detailHeadline: 'Algılanan Değişiklikler',
		detailHeader: 'Farklı olanlar',
		detailPosition: '%0% / %1%',

		changesTab: 'Değişiklikler',
		diffTab: 'Fark',
		previewCurrent: 'Mevcut (bu site)',
		previewIncoming: 'Gelen (uSync dosyaları)',
		previewNotInSite: 'Bu öğe henüz sitede yok',
		previewDeleted: 'Bu öğe içe aktarma sırasında silinecek veya yeniden adlandırılacak',
		previewFailed: 'Gelen öğe önizleme için oluşturulamadı',
		previewEditor: 'Editör önizlemesi',
		previewEditorDesc: 'Bu veri türünün editörlere nasıl göründüğü',
		previewConfiguration: 'Yapılandırma',
		previewNoConfiguration: 'Yapılandırma yok',
		previewPropertyEditor: 'Özellik editörü',
		previewPropertyEditorUi: 'Özellik editörü arayüzü',
		previewDocumentType: 'Belge türü',
		previewMediaType: 'Medya türü',
		previewMemberType: 'Üye türü',
		previewElementType: 'Öğe türü',
		previewAllowedAtRoot: 'Kökte izin verilir',
		previewVariesByCulture: 'Kültüre göre değişir',
		previewVariesBySegment: 'Segmente göre değişir',
		previewCompositions: 'Kompozisyonlar',
		previewGenericTab: 'Genel',
		previewNoProperties: 'Özellik yok',
		previewMissingDataType: 'bu özelliğin veri türü henüz sitede yok',
		previewNewDataType: 'yeni veri türü',
		previewNew: 'yeni',
		previewParent: 'Üst öğe',
		previewRoot: '(kök)',
		previewSortOrder: 'Sıralama',
		previewTemplate: 'Şablon',
		previewPublished: 'Yayınlandı',
		previewNotPublished: 'Yayınlanmadı',
		previewTrashed: 'Geri dönüşüm kutusunda',
		previewCulture: 'Dil',
		previewOnlyChanges: 'Yalnızca değişiklikleri göster',
		previewNoValueChanges: 'Değişen değer yok',

		runningInBackground:
			'uSync bu işlemi arka planda çalıştırıyor, bu sayfadan ayrılsanız da çalışmaya devam edecek.',

		dismissBackgroundRun: 'Aslında çalışmıyor mu? Bu görünümü sıfırla',

		connectionLost:
			'sunucuyla bağlantı kesildi, işlem arka planda çalışmaya devam edecek ancak güncellemeleri burada göremeyeceksiniz.',

		importSingle: 'İçe Aktar',
		importSingleWarning:
			'Bu öğe Umbraco\'ya içe aktarılacak. Öğenin bağımlılıkları varsa bunlar içe aktarılmaz ve elle çözülmesi gerekir.',
		importSingleSuccess: 'Öğe başarıyla içe aktarıldı',
		importSingleFailed: `<p>Öğe içe aktarılırken bir hata oluştu</p><strong>%0%</strong>`,

		changeAction: 'İşlem',
		changeItem: 'Öğe',
		changeDifference: 'Fark',

		changeProperty: 'Özellik',
		changeRawXml: 'Ham XML',
		changeError: 'Hata',
		changeWarning: 'Uyarı',

		diffOneChange: '1 değişiklik',
		diffChangeCount: '{0} değişiklik',
		diffChangeCapped: '{1} değişiklikten {0} tanesi',
		diffMoreChanges: '+{0} değişiklik daha',
		diffMoreChangesAtLeast: '+{0} veya daha fazla değişiklik',
		diffLineCount: '+{0} / -{1} satır',
		diffShowUnchanged: 'Değişmeyen {0} satırı göster',
		diffHideUnchanged: 'Değişmeyen satırları gizle',

		diffValueChanged: 'Değer değişti',
		diffValueAdded: 'Değer eklendi',
		diffValueRemoved: 'Değer kaldırıldı',
		diffReordered: 'Öğeler yeniden sıralandı',

		diffMaskedShort: 'Gizli değer',
		diffMasked: 'Bu değer gizli ve karşılaştırılamaz',
		diffTooLargeShort: 'Karşılaştırmak için çok büyük',
		diffTooLarge: 'Bu değer karşılaştırmak için çok büyük, bunun yerine ham değerler gösteriliyor',
		diffDegraded:
			'Bu karşılaştırma tam olarak hesaplanamayacak kadar büyüktü, bu nedenle basitleştirildi',

		diffAdded: 'Eklendi',
		diffRemoved: 'Kaldırıldı',
		diffChanged: 'Değişti',
		diffOldValue: 'Eski değer',
		diffNewValue: 'Yeni değer',

		diffShowRaw: 'Ham değerleri göster',
		diffHideRaw: 'Ham değerleri gizle',
		diffPath: 'Yol: {0}',
		diffCopyPath: 'Yolu kopyala',
		diffExpandedNote: 'Bu değer kodlanmış JSON içeriyor ve genişletildi',

		changeCreate: 'Bu öğe Umbraco\'da yok ve oluşturuluyor',
		noChangesImport: 'Bu öğede değişiklik yapılmadı',
		noChangesReport: 'Değişiklik algılanmadı',
		noChangesDelete: 'Bu öğe Umbraco\'dan silindi',
		// özellik ayrıntısı olmayan bir değişiklik (dosyalar böyle raporlanır), yani "değişiklik yok" değil.
		noChangesUpdate: 'Bu öğe güncellenecek',
		noChangesWillChange: 'Bu öğe değişecek',

		importHeader: 'Dosyadan içe aktar',

		success: 'Başarılı',
		change: 'Değişiklik',
		changeType: 'Tür',
		changeName: 'Ad',
		changeDetail: 'Ayrıntı',
		changeHeading: 'Sonuçlar',
		changeCount: '{1}/{0} değişiklik',
		noChangeCount: '0/{0} değişiklik',
		filterResults: 'Sonuçları filtrele',
		searchResults: 'Ada göre ara',
		noMatchingItems: 'Geçerli filtrelerle eşleşen öğe yok',

		changeTypeNoChange: 'Değişiklik yok',
		changeTypeCreate: 'Oluştur',
		changeTypeImport: 'İçe Aktar',
		changeTypeExport: 'Dışa Aktar',
		changeTypeUpdate: 'Güncelle',
		changeTypeDelete: 'Sil',
		changeTypeWillChange: 'Değişecek',
		changeTypeInformation: 'Bilgi',
		changeTypeRolledback: 'Geri alındı',
		changeTypeFail: 'Başarısız',
		changeTypeImportFail: 'İçe aktarma başarısız',
		changeTypeMismatch: 'Uyuşmazlık',
		changeTypeParentMissing: 'Üst öğe eksik',
		changeTypeHidden: 'Gizli',
		changeTypeClean: 'Temizle',
		changeTypeRemoved: 'Kaldırıldı',

		legacyInfo: `<p>uSync, <strong>%0%</strong> konumunda eski bir uSync klasörü buldu.<br />
						İçindeki içeriğin muhtemelen bir şekilde dönüştürülmesi gerekecek</p>`,

		legacyObsolete: `<h4>Kullanımdan Kalkmış Veri Türleri</h4>
				<ul>%0%</ul>
				<p>Bu veri türlerini şununla dönüştürebilirsiniz:
					<a href="https://github.com/Jumoo/uSyncMigrations" target="_blank">uSync.Migrations</a><br />
					<em>(Tam uSync sürümünde dönüştürme burada yapılacak.)</em></p>`,

		legacyCopy: `<h4>%1% klasörüne kopyala</h4>
					<p>%0% klasörünüzü %1% klasörüne kopyalayıp<br />içe aktarma çalıştırabilirsiniz.</p>
					<p>Dönüştürülmesi gereken bir şey yoksa her şey içe aktarılmalıdır.</p>
					<p><strong>Bu açılır pencereyi engellemek için %0% klasörünü kaldırın veya yeniden adlandırın</strong></p>`,

		hmacMismatch: `<h4>HMAC Uyuşmazlığı <uui-icon name="alert"></uui-icon></h4>
			<p>uSync klasöründeki dosyaları oluşturmak için kullanılan <code>Imaging:HMAC</code> ayarı, bu sitenin geçerli ayarıyla eşleşmiyor gibi görünüyor.</p>
			<p>RTE denetimlerindeki görsellerin URL değerine HMAC değeri eklenir ve ek bir yapılandırma olmadan bu görseller doğru görüntülenmeyebilir.</p>
			<ul><li>uSync'te "HMAC eşleme" seçeneğini açabilirsiniz,</li>
			<li>ya da <code>Imaging:HMAC</code> ayarındaki HMAC değerinin uSync klasöründeki dosyaları oluşturmak için kullanılan değerle eşleştiğinden emin olabilirsiniz</li></ul>`,
		formatMismatch:
			'Senkronizasyon dosyası biçim sürümü beklenen sürümle eşleşmiyor. Bu, olası bir uyumluluk sorununa işaret edebilir.',

		legacyBanner:
			'Bu site, uSync\'in önceki bir sürümüne ait dosyalar içeriyor, ayrıntıları eski sürüm sekmesinde görüntüleyin.',

		legacyCopyTitle: 'v%0% dosyalarının üzerine yaz',
		legacyCopyContent:
			'%0% klasörünün içeriğinin üzerine eski uSync klasöründeki dosyaları yazmak istediğinizden emin misiniz?',

		legacyIgnoreTitle: 'Eski dosyaları yok say',
		legacyIgnoreContent:
			'Eski uSync klasöründeki dosyaları yok saymak istediğinizden emin misiniz?',

		legacyHeadline: 'Eski uSync klasörü algılandı',
		legacyFilesHeadline: 'Eski uSync dosyaları algılandı',
		legacyFound: 'uSync, <strong>%0%</strong> konumunda eski bir uSync klasörü buldu. İçindeki içeriğin muhtemelen bir şekilde dönüştürülmesi gerekecek.',
		legacyObsoleteHeadline: 'Kullanımdan Kalkmış Veri Türleri',
		legacyObsoleteIntro: 'Eski klasörde bulunan aşağıdaki veri türleri Umbraco 14+ sürümünde artık desteklenmiyor ve dönüştürülmeleri gerekecek.',
		legacyConvert: 'Bu veri türlerini <a href="https://github.com/Jumoo/uSyncMigrations" target="_blank" rel="noopener">uSync.Migrations</a> ile dönüştürebilirsiniz',
		legacyOverwrite: 'v%0% klasörünün üzerine yaz',
		legacyOverwriteDesc: 'Eski klasörün içeriğini yeni %0% klasörüne kopyala',
		legacyCopyConfirm: 'Kopyala',
		legacyIgnore: 'Eski klasörü yok say',
		legacyIgnoreDesc: 'Eski klasörü yok say ve devam et',
		legacyIgnoreConfirm: 'Yok say',

		errorHeader:
			'Bu öğe işlem sırasında bir hatayla karşılaştı, ayrıntılar aşağıdadır:',

		uploadIntro: 'Yüklemek istediğiniz uSync dosyalarını içeren bir zip dosyası seçin',
		uploadSuccess: 'Dosyalar yüklendi ve uSync klasörüne çıkarıldı',
		uploadError: 'Dosyalar yüklenirken bir hata oluştu',
		selectZipFile: 'uSync zip dosyası seçin',
		viewError: 'Hatayı görüntüle',
		findOutMore: 'Daha fazla bilgi',

		itemTypeILanguage: 'Dil',
		itemTypeIDictionaryItem: 'Sözlük öğesi',
		itemTypeIDataType: 'Veri türü',
		itemTypeITemplate: 'Şablon',
		itemTypeIContentType: 'İçerik türü',
		itemTypeIMediaType: 'Medya türü',
		itemTypeIMemberType: 'Üye türü',
		itemTypeIContent: 'İçerik',
		itemTypeIMedia: 'Medya',
		itemTypeIDomain: 'Alan adı',
		itemTypeIWebhook: 'Webhook',
		itemTypeIRelationType: 'İlişki türü',
		itemTypeMediaFile: 'Medya dosyası',

		ILanguage: 'Dil',
		IDictionaryItem: 'Sözlük Öğeleri',
		IDataType: 'Veri Türleri',
		ITemplate: 'Şablonlar',
		IContentType: 'İçerik Türleri',
		IMediaType: 'Medya Türleri',
		IMemberType: 'Üye Türleri',
		IContent: 'İçerik',
		IMedia: 'Medya',
		IDomain: 'Alan Adları',
		IWebhook: 'Webhook\'lar',
		IRelationType: 'İlişki Türleri',
		MediaFile: 'Medya Dosyaları',
		IFile: 'Dosyalar',
		IScript: 'Komut Dosyaları',
		IStylesheet: 'Stil Sayfaları',
		IPartialView: 'Kısmi Görünümler',
		XElement: 'Diğer',
		LanguageHandler: 'Diller',
		DictionaryHandler: 'Sözlük Öğeleri',
		DataTypeHandler: 'Veri Türleri',
		TemplateHandler: 'Şablonlar',
		ContentTypeHandler: 'İçerik Türleri',
		MediaTypeHandler: 'Medya Türleri',
		MemberTypeHandler: 'Üye Türleri',
		ContentHandler: 'İçerik',
		MediaHandler: 'Medya',
		RelationTypeHandler: 'İlişki Türleri',
		EntityContainer: 'Kapsayıcılar',
	},
	USyncSettings: {
		settings: 'uSync Ayarları',
		filesAndFolders: 'Dosya ve klasörler',
		handlerDefaults: 'İşleyici varsayılanları',

		processingMode: 'İşlem Modu',
		processingModeDesc:
			'uSync işleminin nasıl çalıştığı: arka planda veya etkileşimli olarak (Normal)',

		importAtStartup: 'Başlangıçta içe aktar',
		importAtStartupDesc: 'Umbraco başladığında diskteki dosyaları içe aktar',

		exportAtStartup: 'Başlangıçta dışa aktar',
		exportAtStartupDesc: 'Site başladığında Umbraco ayarlarını dışa aktar',

		exportOnSave: 'Kaydederken dışa aktar',
		exportOnSaveDesc: 'Öğeler kaydedildiğinde uSync dosyaları oluştur',

		uiEnabledGroups: 'Arayüzde etkin gruplar',
		uiEnabledGroupsDesc: 'Panoda görülebilen/kullanılabilen işleyici grupları',

		failOnMissingParent: 'Üst öğe eksikse başarısız ol',
		failOnMissingParentDesc: 'Üst öğesi eksik olan bir öğenin içe aktarılmasını başarısız say',

		currentHandlerSet: 'Geçerli Set',

		handlerSet: 'Varsayılan işleyici seti',
		handlerSetDesc: 'Site için kullanılacak varsayılan işleyici seti',

		flatStructure: 'Düz yapı',
		flatStructureDesc: 'Bir türdeki tüm öğeler düz bir klasör yapısında saklanır',

		guidNames: 'Dosya adları için GUID kullan',
		guidNamesDesc: 'Öğenin GUID değerini dosya adı olarak kullan',

		handlerGroups: 'İşleyici grupları',
		handlerGroupsDesc: 'İşleyici setinin sınırlanacağı gruplar',

		disabledHandlers: 'Devre Dışı İşleyiciler',
		disabledHandlersDesc: 'Bu işleyici seti için açıkça devre dışı bırakılan işleyiciler',

		folders: 'Klasörler',
		foldersDesc:
			'uSync\'in dosya arayacağı klasörler (öğeler normalde listedeki son klasöre kaydedilir)',

		rootSite: 'Kök Site',
		rootSiteDesc: 'Bu site diğer siteler için bir kök mü?',

		rootLocked: 'Kök Kilitli',
		rootLockedDesc: 'Kök siteden gelen öğelerdeki değişiklikler kilitli mi?',

		help: 'Ayarlar appsettings.json dosyası üzerinden yönetilir. <a href="https://docs.jumoo.co.uk/usync/uSync/reference/config" target="_blank" rel="noopener">belgelerimize bakın</a>',

		bootSettings: 'İlk açılış 🥾 ayarları',

		firstBoot: 'İlk açılışta içe aktar',
		firstBootDesc: 'Sitenin ilk açılışında içe aktarma işlemini çalıştır',

		firstBootGroup: 'İlk açılış grupları',
		firstBootGroupDesc: 'İlk açılışta çalıştırılacak gruplar',
	},
};
