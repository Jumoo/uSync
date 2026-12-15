export default {
	uSync: {
		section: 'סנכרון',
		name: 'uSync',
		banner: 'uSync לכל הדברים',

		migrate: 'הגירה',
		defaultView: 'ברירת מחדל',
		settingsView: 'הגדרות',
		addons: 'תוספים',

		groupEverything: 'הכול',
		groupContent: 'תוכן',
		groupSettings: 'הגדרות',
		groupForms: 'טפסים',
		groupMedia: 'מדיה',
		groupMembers: 'חברים',

		Report: 'דוח',
		Import: 'ייבוא',
		Export: 'ייצוא',
		ImportForce: 'ייבוא (בכפייה)',
		ExportClean: 'ייצוא (נקי)',
		ExportFile: 'ייצוא לקובץ',
		ImportFile: 'ייבוא מקובץ',

		noChange: 'שום דבר לא השתנה',
		showAll: 'הצג את כל הפריטים',

		detailHeadline: 'שינויים שזוהו',
		detailHeader: 'דברים ששונים',
		detailPosition: '%0% מתוך %1%',

		changesTab: 'שינויים',
		diffTab: 'הבדלים',
		previewCurrent: 'נוכחי (אתר זה)',
		previewIncoming: 'נכנס (קובצי uSync)',
		previewNotInSite: 'פריט זה עדיין לא קיים באתר',
		previewDeleted: 'פריט זה יימחק או ישונה שמו בעקבות הייבוא',
		previewFailed: 'לא ניתן היה לבנות את הפריט הנכנס לתצוגה המקדימה',
		previewEditor: 'תצוגה מקדימה לעורך',
		previewEditorDesc: 'כיצד סוג מידע זה נראה לעורכים',
		previewConfiguration: 'תצורה',
		previewNoConfiguration: 'אין תצורה',
		previewPropertyEditor: 'עורך מאפיין',
		previewPropertyEditorUi: 'ממשק עורך מאפיין',
		previewDocumentType: 'סוג מסמך',
		previewMediaType: 'סוג מדיה',
		previewMemberType: 'סוג חבר',
		previewElementType: 'סוג רכיב',
		previewAllowedAtRoot: 'מותר בשורש',
		previewVariesByCulture: 'משתנה לפי תרבות',
		previewVariesBySegment: 'משתנה לפי מקטע',
		previewCompositions: 'הרכבות',
		previewGenericTab: 'כללי',
		previewNoProperties: 'אין מאפיינים',
		previewMissingDataType: 'סוג המידע של מאפיין זה עדיין לא קיים באתר',
		previewNewDataType: 'סוג מידע חדש',
		previewNew: 'חדש',
		previewParent: 'הורה',
		previewRoot: '(שורש)',
		previewSortOrder: 'סדר מיון',
		previewTemplate: 'תבנית',
		previewPublished: 'פורסם',
		previewNotPublished: 'לא פורסם',
		previewTrashed: 'בסל המיחזור',
		previewCulture: 'שפה',
		previewOnlyChanges: 'הצג שינויים בלבד',
		previewNoValueChanges: 'אין שינויים בערכים',

		runningInBackground:
			'uSync מריץ את התהליך הזה ברקע, אם תעבור מהדף הזה הוא ימשיך לרוץ.',

		dismissBackgroundRun: 'לא באמת פועל? אפס תצוגה זו',

		connectionLost:
			'החיבור לשרת אבד, התהליך ימשיך לרוץ ברקע אך לא תראה כאן עדכונים.',

		importSingle: 'ייבוא',
		importSingleWarning:
			'פעולה זו תייבא את הפריט ל-Umbraco. אם לפריט יש תלויות, הן לא ייובאו ויהיה צורך לפתור אותן ידנית.',
		importSingleSuccess: 'הפריט יובא בהצלחה',
		importSingleFailed: `<p>אירעה שגיאה בייבוא הפריט</p><strong>%0%</strong>`,

		changeAction: 'פעולה',
		changeItem: 'פריט',
		changeDifference: 'הבדל',

		changeProperty: 'מאפיין',
		changeRawXml: 'XML גולמי',
		changeError: 'שגיאה',
		changeWarning: 'אזהרה',

		diffOneChange: 'שינוי אחד',
		diffChangeCount: '{0} שינויים',
		diffChangeCapped: '{0} מתוך {1} שינויים',
		diffMoreChanges: '+{0} שינויים נוספים',
		diffMoreChangesAtLeast: '+{0} שינויים נוספים או יותר',
		diffLineCount: '+{0} / -{1} שורות',
		diffShowUnchanged: 'הצג {0} שורות ללא שינוי',
		diffHideUnchanged: 'הסתר שורות ללא שינוי',

		diffValueChanged: 'הערך שונה',
		diffValueAdded: 'הערך נוסף',
		diffValueRemoved: 'הערך הוסר',
		diffReordered: 'סדר הפריטים שונה',

		diffMaskedShort: 'ערך מוסתר',
		diffMasked: 'ערך זה מוסתר ולא ניתן להשוות אותו',
		diffTooLargeShort: 'גדול מדי להשוואה',
		diffTooLarge: 'ערך זה גדול מדי להשוואה, מוצגים הערכים הגולמיים במקום',
		diffDegraded:
			'השוואה זו הייתה גדולה מדי לחישוב מלא, ולכן היא פושטה',

		diffAdded: 'נוסף',
		diffRemoved: 'הוסר',
		diffChanged: 'שונה',
		diffOldValue: 'ערך ישן',
		diffNewValue: 'ערך חדש',

		diffShowRaw: 'הצג ערכים גולמיים',
		diffHideRaw: 'הסתר ערכים גולמיים',
		diffPath: 'נתיב: {0}',
		diffCopyPath: 'העתק נתיב',
		diffExpandedNote: 'ערך זה מכיל JSON מקודד, שהורחב',

		changeCreate: 'פריט זה לא קיים ב-Umbraco ונוצר כעת',
		noChangesImport: 'לא בוצעו שינויים בפריט זה',
		noChangesReport: 'לא זוהו שינויים',
		noChangesDelete: 'פריט זה נמחק מ-Umbraco',
		// שינוי ללא פרטי מאפיינים (קבצים מדווחים כך), ולכן לא "אין שינויים".
		noChangesUpdate: 'פריט זה יעודכן',
		noChangesWillChange: 'פריט זה ישתנה',

		importHeader: 'ייבוא מקובץ',

		success: 'הצלחה',
		change: 'שינוי',
		changeType: 'סוג',
		changeName: 'שם',
		changeDetail: 'פרטים',
		changeHeading: 'תוצאות',
		changeCount: '{1}/{0} שינויים',
		noChangeCount: '0/{0} שינויים',
		filterResults: 'סינון תוצאות',
		searchResults: 'חיפוש לפי שם',
		noMatchingItems: 'אין פריטים שתואמים למסננים הנוכחיים',

		changeTypeNoChange: 'ללא שינוי',
		changeTypeCreate: 'יצירה',
		changeTypeImport: 'ייבוא',
		changeTypeExport: 'ייצוא',
		changeTypeUpdate: 'עדכון',
		changeTypeDelete: 'מחיקה',
		changeTypeWillChange: 'ישתנה',
		changeTypeInformation: 'מידע',
		changeTypeRolledback: 'בוטל',
		changeTypeFail: 'נכשל',
		changeTypeImportFail: 'הייבוא נכשל',
		changeTypeMismatch: 'אי התאמה',
		changeTypeParentMissing: 'הורה חסר',
		changeTypeHidden: 'מוסתר',
		changeTypeClean: 'ניקוי',
		changeTypeRemoved: 'הוסר',

		legacyInfo: `<p>uSync מצא תיקיית uSync ישנה ב-<strong>%0%</strong>.<br />
						סביר שהתוכן שבה יצטרך המרה כלשהי</p>`,

		legacyObsolete: `<h4>סוגי מידע מיושנים</h4>
				<ul>%0%</ul>
				<p>ניתן להמיר את סוגי המידע האלה באמצעות
					<a href="https://github.com/Jumoo/uSyncMigrations" target="_blank">uSync.Migrations</a><br />
					<em>(בגרסה המלאה של uSync ההמרה תתבצע כאן.)</em></p>`,

		legacyCopy: `<h4>העתקה אל %1%</h4>
					<p>ניתן להעתיק את התיקייה %0% אל התיקייה %1%<br />ולהריץ ייבוא.</p>
					<p>אם אין צורך בהמרה, הכול אמור להיות מיובא.</p>
					<p><strong>הסר או שנה את שם התיקייה %0% כדי למנוע את החלון הזה</strong></p>`,

		hmacMismatch: `<h4>אי התאמה ב-HMAC <uui-icon name="alert"></uui-icon></h4>
			<p>נראה שההגדרה <code>Imaging:HMAC</code> ששימשה ליצירת הקבצים בתיקיית uSync אינה תואמת להגדרה הנוכחית של אתר זה.</p>
			<p>לתמונות בתוך פקדי RTE יצורף ערך ה-HMAC לכתובת ה-URL, וללא תצורה נוספת ייתכן שתמונות אלה לא יוצגו כראוי.</p>
			<ul><li>ניתן להפעיל "מיפוי HMAC" ב-uSync,</li>
			<li>או לוודא שערך ה-HMAC בהגדרה <code>Imaging:HMAC</code> תואם לערך ששימש ליצירת הקבצים בתיקיית uSync</li></ul>`,
		formatMismatch:
			'גרסת תבנית קובץ הסנכרון אינה תואמת לגרסה הצפויה. ייתכן שזה מעיד על בעיית תאימות.',

		legacyBanner:
			'אתר זה מכיל קבצים מגרסה קודמת של uSync, ניתן לראות את הפרטים בלשונית הקבצים הישנים.',

		legacyCopyTitle: 'דריסת קובצי v%0%',
		legacyCopyContent:
			'האם אתה בטוח שברצונך לדרוס את תוכן התיקייה %0% בקבצים מתיקיית uSync הישנה?',

		legacyIgnoreTitle: 'התעלם מקבצים ישנים',
		legacyIgnoreContent:
			'האם אתה בטוח שברצונך להתעלם מהקבצים בתיקיית uSync הישנה?',

		legacyHeadline: 'זוהתה תיקיית uSync ישנה',
		legacyFilesHeadline: 'זוהו קובצי uSync ישנים',
		legacyFound: 'uSync מצא תיקיית uSync ישנה ב-<strong>%0%</strong>. סביר שהתוכן יצטרך המרה כלשהי.',
		legacyObsoleteHeadline: 'סוגי מידע מיושנים',
		legacyObsoleteIntro: 'סוגי המידע הבאים - שנמצאו בתיקייה הישנה - אינם נתמכים עוד ב-Umbraco 14+ ויהיה צורך להמיר אותם.',
		legacyConvert: 'ניתן להמיר את סוגי המידע האלה באמצעות <a href="https://github.com/Jumoo/uSyncMigrations" target="_blank" rel="noopener">uSync.Migrations</a>',
		legacyOverwrite: 'דריסת תיקיית v%0%',
		legacyOverwriteDesc: 'העתקת תוכן התיקייה הישנה אל התיקייה החדשה %0%',
		legacyCopyConfirm: 'העתקה',
		legacyIgnore: 'התעלם מהתיקייה הישנה',
		legacyIgnoreDesc: 'התעלם מהתיקייה הישנה והמשך',
		legacyIgnoreConfirm: 'התעלם',

		errorHeader:
			'בפריט זה אירעה שגיאה במהלך התהליך, הפרטים מופיעים למטה:',

		uploadIntro: 'בחר קובץ zip המכיל את קובצי uSync שברצונך להעלות',
		uploadSuccess: 'הקבצים הועלו וחולצו לתיקיית uSync',
		uploadError: 'אירעה שגיאה בהעלאת הקבצים',
		selectZipFile: 'בחר קובץ zip של uSync',
		viewError: 'הצג שגיאה',
		findOutMore: 'מידע נוסף',

		itemTypeILanguage: 'שפה',
		itemTypeIDictionaryItem: 'פריט מילון',
		itemTypeIDataType: 'סוג מידע',
		itemTypeITemplate: 'תבנית',
		itemTypeIContentType: 'סוג תוכן',
		itemTypeIMediaType: 'סוג מדיה',
		itemTypeIMemberType: 'סוג חבר',
		itemTypeIContent: 'תוכן',
		itemTypeIMedia: 'מדיה',
		itemTypeIDomain: 'דומיין',
		itemTypeIWebhook: 'Webhook',
		itemTypeIRelationType: 'סוג קשר',
		itemTypeMediaFile: 'קובץ מדיה',

		ILanguage: 'שפה',
		IDictionaryItem: 'פריטי מילון',
		IDataType: 'סוגי מידע',
		ITemplate: 'תבניות',
		IContentType: 'סוגי תוכן',
		IMediaType: 'סוגי מדיה',
		IMemberType: 'סוגי חברים',
		IContent: 'תוכן',
		IMedia: 'מדיה',
		IDomain: 'דומיינים',
		IWebhook: 'Webhooks',
		IRelationType: 'סוגי קשרים',
		MediaFile: 'קובצי מדיה',
		IFile: 'קבצים',
		IScript: 'סקריפטים',
		IStylesheet: 'גיליונות סגנון',
		IPartialView: 'תצוגות חלקיות',
		XElement: 'אחר',
		LanguageHandler: 'שפות',
		DictionaryHandler: 'פריטי מילון',
		DataTypeHandler: 'סוגי מידע',
		TemplateHandler: 'תבניות',
		ContentTypeHandler: 'סוגי תוכן',
		MediaTypeHandler: 'סוגי מדיה',
		MemberTypeHandler: 'סוגי חברים',
		ContentHandler: 'תוכן',
		MediaHandler: 'מדיה',
		RelationTypeHandler: 'סוגי קשרים',
		EntityContainer: 'מכלים',
	},
	USyncSettings: {
		settings: 'הגדרות uSync',
		filesAndFolders: 'קבצים ותיקיות',
		handlerDefaults: 'ברירות מחדל של מטפלים',

		processingMode: 'מצב עיבוד',
		processingModeDesc:
			'אופן הרצת תהליך uSync, ברקע או באופן אינטראקטיבי (רגיל)',

		importAtStartup: 'ייבוא בעת ההפעלה',
		importAtStartupDesc: 'הרצת ייבוא של קבצים מהדיסק כאשר Umbraco עולה',

		exportAtStartup: 'ייצוא בעת ההפעלה',
		exportAtStartupDesc: 'ייצוא הגדרות Umbraco כאשר האתר עולה',

		exportOnSave: 'ייצוא בעת שמירה',
		exportOnSaveDesc: 'יצירת קובצי uSync כאשר פריטים נשמרים',

		uiEnabledGroups: 'קבוצות מופעלות בממשק',
		uiEnabledGroupsDesc: 'קבוצות מטפלים שניתן לראות/להשתמש בהן בלוח הבקרה',

		failOnMissingParent: 'כישלון כאשר ההורה חסר',
		failOnMissingParentDesc: 'הכשל את ייבוא הפריט כאשר פריט ההורה שלו חסר',

		currentHandlerSet: 'הסט הנוכחי',

		handlerSet: 'סט מטפלים ברירת מחדל',
		handlerSetDesc: 'סט המטפלים שישמש כברירת מחדל באתר',

		flatStructure: 'מבנה שטוח',
		flatStructureDesc: 'כל הפריטים מסוג מסוים נשמרים במבנה תיקיות שטוח',

		guidNames: 'שימוש ב-GUID לשמות קבצים',
		guidNamesDesc: 'שימוש ב-GUID של הפריט כשם הקובץ',

		handlerGroups: 'קבוצות מטפלים',
		handlerGroupsDesc: 'קבוצות שאליהן יוגבל סט המטפלים',

		disabledHandlers: 'מטפלים מושבתים',
		disabledHandlersDesc: 'מטפלים שהושבתו במפורש עבור סט מטפלים זה',

		folders: 'תיקיות',
		foldersDesc:
			'תיקיות שבהן uSync יחפש קבצים (פריטים נשמרים בדרך כלל בתיקייה האחרונה ברשימה)',

		rootSite: 'אתר שורש',
		rootSiteDesc: 'האם אתר זה הוא שורש לאתרים אחרים?',

		rootLocked: 'השורש נעול',
		rootLockedDesc: 'האם שינויים בפריטים שמגיעים מאתר השורש נעולים?',

		help: 'ההגדרות נשלטות דרך הקובץ appsettings.json. <a href="https://docs.jumoo.co.uk/usync/uSync/reference/config" target="_blank" rel="noopener">ראה את התיעוד שלנו</a>',

		bootSettings: 'הגדרות הפעלה ראשונה 🥾',

		firstBoot: 'ייבוא בהפעלה ראשונה',
		firstBootDesc: 'הרצת תהליך הייבוא בהפעלה הראשונה של האתר',

		firstBootGroup: 'קבוצות הפעלה ראשונה',
		firstBootGroupDesc: 'הקבוצות שירוצו בהפעלה הראשונה',
	},
};
