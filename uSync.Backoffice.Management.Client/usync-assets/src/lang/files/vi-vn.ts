export default {
	uSync: {
		section: 'Đồng bộ hóa',
		name: 'uSync',
		banner: 'uSync – đồng bộ mọi thứ',

		migrate: 'Di chuyển',
		defaultView: 'Mặc định',
		settingsView: 'Cài đặt',
		addons: 'Tiện ích bổ sung',

		groupEverything: 'Tất cả',
		groupContent: 'Nội dung',
		groupSettings: 'Cài đặt',
		groupForms: 'Biểu mẫu',
		groupMedia: 'Phương tiện',
		groupMembers: 'Thành viên',

		Report: 'Báo cáo',
		Import: 'Nhập',
		Export: 'Xuất',
		ImportForce: 'Nhập (bắt buộc)',
		ExportClean: 'Xuất (làm sạch)',
		ExportFile: 'Xuất ra tệp',
		ImportFile: 'Nhập từ tệp',

		noChange: 'Không có gì thay đổi',
		showAll: 'Hiển thị tất cả mục',

		detailHeadline: 'Thay đổi được phát hiện',
		detailHeader: 'Những điểm khác biệt',
		detailPosition: '%0% / %1%',

		changesTab: 'Thay đổi',
		diffTab: 'So sánh',
		previewCurrent: 'Hiện tại (trang này)',
		previewIncoming: 'Đến (tệp uSync)',
		previewNotInSite: 'Mục này chưa tồn tại trên trang',
		previewDeleted: 'Mục này sẽ bị xóa hoặc đổi tên khi nhập',
		previewFailed: 'Không thể dựng mục đến để xem trước',
		previewEditor: 'Xem trước trình soạn thảo',
		previewEditorDesc: 'Kiểu dữ liệu này hiển thị thế nào với người biên tập',
		previewConfiguration: 'Cấu hình',
		previewNoConfiguration: 'Không có cấu hình',
		previewPropertyEditor: 'Trình chỉnh sửa thuộc tính',
		previewPropertyEditorUi: 'Giao diện trình chỉnh sửa thuộc tính',
		previewDocumentType: 'Loại tài liệu',
		previewMediaType: 'Loại phương tiện',
		previewMemberType: 'Loại thành viên',
		previewElementType: 'Loại phần tử',
		previewAllowedAtRoot: 'Cho phép ở cấp gốc',
		previewVariesByCulture: 'Thay đổi theo ngôn ngữ',
		previewVariesBySegment: 'Thay đổi theo phân đoạn',
		previewCompositions: 'Thành phần',
		previewGenericTab: 'Chung',
		previewNoProperties: 'Không có thuộc tính',
		previewMissingDataType: 'kiểu dữ liệu của thuộc tính này chưa có trên trang',
		previewNewDataType: 'kiểu dữ liệu mới',
		previewNew: 'mới',
		previewParent: 'Mục cha',
		previewRoot: '(gốc)',
		previewSortOrder: 'Thứ tự sắp xếp',
		previewTemplate: 'Mẫu',
		previewPublished: 'Đã xuất bản',
		previewNotPublished: 'Chưa xuất bản',
		previewTrashed: 'Trong thùng rác',
		previewCulture: 'Ngôn ngữ',
		previewOnlyChanges: 'Chỉ hiển thị thay đổi',
		previewNoValueChanges: 'Không có giá trị nào thay đổi',

		runningInBackground:
			'uSync đang chạy tiến trình này ở chế độ nền, nếu bạn rời khỏi trang này, tiến trình vẫn tiếp tục chạy.',

		dismissBackgroundRun: 'Thực ra không chạy? Đặt lại chế độ xem này',

		connectionLost:
			'đã mất kết nối tới máy chủ, tiến trình sẽ tiếp tục chạy ở chế độ nền nhưng bạn sẽ không thấy cập nhật tại đây.',

		importSingle: 'Nhập',
		importSingleWarning:
			'Thao tác này sẽ nhập mục này vào Umbraco. Nếu mục có các phụ thuộc, chúng sẽ không được nhập và bạn phải xử lý thủ công.',
		importSingleSuccess: 'Mục đã được nhập thành công',
		importSingleFailed: `<p>Đã xảy ra lỗi khi nhập mục</p><strong>%0%</strong>`,

		changeAction: 'Hành động',
		changeItem: 'Mục',
		changeDifference: 'Khác biệt',

		changeProperty: 'Thuộc tính',
		changeRawXml: 'XML gốc',
		changeError: 'Lỗi',
		changeWarning: 'Cảnh báo',

		diffOneChange: '1 thay đổi',
		diffChangeCount: '{0} thay đổi',
		diffChangeCapped: '{0} / {1} thay đổi',
		diffMoreChanges: '+{0} thay đổi khác',
		diffMoreChangesAtLeast: '+{0} thay đổi khác trở lên',
		diffLineCount: '+{0} / -{1} dòng',
		diffShowUnchanged: 'Hiển thị {0} dòng không đổi',
		diffHideUnchanged: 'Ẩn các dòng không đổi',

		diffValueChanged: 'Giá trị đã thay đổi',
		diffValueAdded: 'Giá trị đã được thêm',
		diffValueRemoved: 'Giá trị đã bị xóa',
		diffReordered: 'Các mục đã được sắp xếp lại',

		diffMaskedShort: 'Giá trị ẩn',
		diffMasked: 'Giá trị này bị ẩn và không thể so sánh',
		diffTooLargeShort: 'Quá lớn để so sánh',
		diffTooLarge: 'Giá trị này quá lớn để so sánh, đang hiển thị giá trị gốc thay thế',
		diffDegraded:
			'Phép so sánh này quá lớn để tính toán đầy đủ, nên đã được đơn giản hóa',

		diffAdded: 'Đã thêm',
		diffRemoved: 'Đã xóa',
		diffChanged: 'Đã thay đổi',
		diffOldValue: 'Giá trị cũ',
		diffNewValue: 'Giá trị mới',

		diffShowRaw: 'Hiển thị giá trị gốc',
		diffHideRaw: 'Ẩn giá trị gốc',
		diffPath: 'Đường dẫn: {0}',
		diffCopyPath: 'Sao chép đường dẫn',
		diffExpandedNote: 'Giá trị này chứa JSON được mã hóa và đã được mở rộng',

		changeCreate: 'Mục này chưa tồn tại trong Umbraco và đang được tạo',
		noChangesImport: 'Không có thay đổi nào với mục này',
		noChangesReport: 'Không phát hiện thay đổi',
		noChangesDelete: 'Mục này đã bị xóa khỏi Umbraco',
		// thay đổi không có chi tiết thuộc tính (tệp báo cáo theo cách này), nên không phải "không có thay đổi".
		noChangesUpdate: 'Mục này sẽ được cập nhật',
		noChangesWillChange: 'Mục này sẽ thay đổi',

		importHeader: 'Nhập từ tệp',

		success: 'Thành công',
		change: 'Thay đổi',
		changeType: 'Loại',
		changeName: 'Tên',
		changeDetail: 'Chi tiết',
		changeHeading: 'Kết quả',
		changeCount: '{1}/{0} thay đổi',
		noChangeCount: '0/{0} thay đổi',
		filterResults: 'Lọc kết quả',
		searchResults: 'Tìm theo tên',
		noMatchingItems: 'Không có mục nào khớp với bộ lọc hiện tại',

		changeTypeNoChange: 'Không thay đổi',
		changeTypeCreate: 'Tạo',
		changeTypeImport: 'Nhập',
		changeTypeExport: 'Xuất',
		changeTypeUpdate: 'Cập nhật',
		changeTypeDelete: 'Xóa',
		changeTypeWillChange: 'Sẽ thay đổi',
		changeTypeInformation: 'Thông tin',
		changeTypeRolledback: 'Đã hoàn tác',
		changeTypeFail: 'Thất bại',
		changeTypeImportFail: 'Nhập thất bại',
		changeTypeMismatch: 'Không khớp',
		changeTypeParentMissing: 'Thiếu mục cha',
		changeTypeHidden: 'Ẩn',
		changeTypeClean: 'Làm sạch',
		changeTypeRemoved: 'Đã gỡ bỏ',

		legacyInfo: `<p>uSync đã tìm thấy một thư mục uSync cũ tại <strong>%0%</strong>.<br />
						Có thể nội dung trong đó cần được chuyển đổi theo cách nào đó</p>`,

		legacyObsolete: `<h4>Kiểu dữ liệu lỗi thời</h4>
				<ul>%0%</ul>
				<p>Bạn có thể chuyển đổi các kiểu dữ liệu này bằng
					<a href="https://github.com/Jumoo/uSyncMigrations" target="_blank">uSync.Migrations</a><br />
					<em>(Trong bản phát hành uSync đầy đủ, việc chuyển đổi sẽ diễn ra tại đây.)</em></p>`,

		legacyCopy: `<h4>Sao chép vào %1%</h4>
					<p>Bạn có thể sao chép thư mục %0% vào thư mục %1%<br />và chạy nhập.</p>
					<p>Nếu không có gì cần chuyển đổi, mọi thứ sẽ được nhập.</p>
					<p><strong>Xóa hoặc đổi tên thư mục %0% để cửa sổ này không hiện lại</strong></p>`,

		hmacMismatch: `<h4>HMAC không khớp <uui-icon name="alert"></uui-icon></h4>
			<p>Có vẻ như cài đặt <code>Imaging:HMAC</code> dùng để tạo các tệp trong thư mục uSync không khớp với cài đặt hiện tại của trang này.</p>
			<p>Hình ảnh bên trong trình soạn thảo RTE sẽ có giá trị HMAC được thêm vào URL, và nếu không có cấu hình bổ sung, những hình ảnh này có thể hiển thị không đúng.</p>
			<ul><li>Bạn có thể bật "ánh xạ HMAC" trong uSync,</li>
			<li>hoặc đảm bảo giá trị HMAC trong cài đặt <code>Imaging:HMAC</code> khớp với giá trị đã dùng để tạo các tệp trong thư mục uSync</li></ul>`,
		formatMismatch:
			'Phiên bản định dạng tệp đồng bộ không khớp với phiên bản mong đợi. Điều này có thể cho thấy vấn đề tương thích.',

		legacyBanner:
			'Trang này chứa các tệp từ phiên bản uSync trước, xem chi tiết trong tab cũ.',

		legacyCopyTitle: 'Ghi đè tệp v%0%',
		legacyCopyContent:
			'Bạn có chắc chắn muốn ghi đè nội dung thư mục %0% bằng các tệp trong thư mục uSync cũ không?',

		legacyIgnoreTitle: 'Bỏ qua tệp cũ',
		legacyIgnoreContent:
			'Bạn có chắc chắn muốn bỏ qua các tệp trong thư mục uSync cũ không?',

		legacyHeadline: 'Phát hiện thư mục uSync cũ',
		legacyFilesHeadline: 'Phát hiện tệp uSync cũ',
		legacyFound: 'uSync đã tìm thấy một thư mục uSync cũ tại <strong>%0%</strong>. Có thể nội dung trong đó cần được chuyển đổi theo cách nào đó.',
		legacyObsoleteHeadline: 'Kiểu dữ liệu lỗi thời',
		legacyObsoleteIntro: 'Các kiểu dữ liệu sau, được tìm thấy trong thư mục cũ, không còn được hỗ trợ trong Umbraco 14+ và cần được chuyển đổi.',
		legacyConvert: 'Bạn có thể chuyển đổi các kiểu dữ liệu này bằng <a href="https://github.com/Jumoo/uSyncMigrations" target="_blank" rel="noopener">uSync.Migrations</a>',
		legacyOverwrite: 'Ghi đè thư mục v%0%',
		legacyOverwriteDesc: 'Sao chép nội dung của thư mục cũ vào thư mục %0% mới',
		legacyCopyConfirm: 'Sao chép',
		legacyIgnore: 'Bỏ qua thư mục cũ',
		legacyIgnoreDesc: 'Bỏ qua thư mục cũ và tiếp tục',
		legacyIgnoreConfirm: 'Bỏ qua',

		errorHeader:
			'Mục này đã gặp lỗi trong quá trình xử lý, chi tiết bên dưới:',

		uploadIntro: 'Chọn tệp zip chứa các tệp uSync mà bạn muốn tải lên',
		uploadSuccess: 'Các tệp đã được tải lên và giải nén vào thư mục uSync',
		uploadError: 'Đã xảy ra lỗi khi tải tệp lên',
		selectZipFile: 'Chọn tệp zip uSync',
		viewError: 'Xem lỗi',
		findOutMore: 'Tìm hiểu thêm',

		itemTypeILanguage: 'Ngôn ngữ',
		itemTypeIDictionaryItem: 'Mục từ điển',
		itemTypeIDataType: 'Kiểu dữ liệu',
		itemTypeITemplate: 'Mẫu',
		itemTypeIContentType: 'Loại nội dung',
		itemTypeIMediaType: 'Loại phương tiện',
		itemTypeIMemberType: 'Loại thành viên',
		itemTypeIContent: 'Nội dung',
		itemTypeIMedia: 'Phương tiện',
		itemTypeIDomain: 'Miền',
		itemTypeIWebhook: 'Webhook',
		itemTypeIRelationType: 'Loại quan hệ',
		itemTypeMediaFile: 'Tệp phương tiện',

		ILanguage: 'Ngôn ngữ',
		IDictionaryItem: 'Mục từ điển',
		IDataType: 'Kiểu dữ liệu',
		ITemplate: 'Mẫu',
		IContentType: 'Loại nội dung',
		IMediaType: 'Loại phương tiện',
		IMemberType: 'Loại thành viên',
		IContent: 'Nội dung',
		IMedia: 'Phương tiện',
		IDomain: 'Miền',
		IWebhook: 'Webhooks',
		IRelationType: 'Loại quan hệ',
		MediaFile: 'Tệp phương tiện',
		IFile: 'Tệp',
		IScript: 'Tệp Script',
		IStylesheet: 'Tệp Stylesheet',
		IPartialView: 'Partial Views',
		XElement: 'Khác',
		LanguageHandler: 'Ngôn ngữ',
		DictionaryHandler: 'Mục từ điển',
		DataTypeHandler: 'Kiểu dữ liệu',
		TemplateHandler: 'Mẫu',
		ContentTypeHandler: 'Loại nội dung',
		MediaTypeHandler: 'Loại phương tiện',
		MemberTypeHandler: 'Loại thành viên',
		ContentHandler: 'Nội dung',
		MediaHandler: 'Phương tiện',
		RelationTypeHandler: 'Loại quan hệ',
		EntityContainer: 'Vùng chứa',
	},
	USyncSettings: {
		settings: 'Cài đặt uSync',
		filesAndFolders: 'Tệp và thư mục',
		handlerDefaults: 'Mặc định của trình xử lý',

		processingMode: 'Chế độ xử lý',
		processingModeDesc:
			'Cách tiến trình uSync chạy, ở chế độ nền hoặc tương tác (Bình thường)',

		importAtStartup: 'Nhập khi khởi động',
		importAtStartupDesc: 'Chạy nhập các tệp từ ổ đĩa khi Umbraco khởi động',

		exportAtStartup: 'Xuất khi khởi động',
		exportAtStartupDesc: 'Xuất cài đặt Umbraco khi trang khởi động',

		exportOnSave: 'Xuất khi lưu',
		exportOnSaveDesc: 'Tạo tệp uSync khi các mục được lưu',

		uiEnabledGroups: 'Nhóm được bật trên giao diện',
		uiEnabledGroupsDesc: 'Các nhóm trình xử lý có thể xem/sử dụng trên bảng điều khiển',

		failOnMissingParent: 'Thất bại khi thiếu mục cha',
		failOnMissingParentDesc: 'Nhập một mục sẽ thất bại khi thiếu mục cha của nó',

		currentHandlerSet: 'Bộ hiện tại',

		handlerSet: 'Bộ trình xử lý mặc định',
		handlerSetDesc: 'Bộ trình xử lý mặc định dùng cho trang',

		flatStructure: 'Cấu trúc phẳng',
		flatStructureDesc: 'Tất cả các mục cùng loại được lưu trong cấu trúc thư mục phẳng',

		guidNames: 'Dùng GUID làm tên tệp',
		guidNamesDesc: 'Dùng GUID của mục làm tên tệp',

		handlerGroups: 'Nhóm trình xử lý',
		handlerGroupsDesc: 'Các nhóm để giới hạn bộ trình xử lý',

		disabledHandlers: 'Trình xử lý bị tắt',
		disabledHandlersDesc: 'Các trình xử lý bị tắt rõ ràng cho bộ trình xử lý này',

		folders: 'Thư mục',
		foldersDesc:
			'Các thư mục uSync sẽ tìm tệp (các mục thường được lưu vào thư mục cuối cùng trong danh sách)',

		rootSite: 'Trang gốc',
		rootSiteDesc: 'Trang này có phải là trang gốc cho các trang khác không.',

		rootLocked: 'Khóa gốc',
		rootLockedDesc: 'Các thay đổi đối với mục đến từ trang gốc có bị khóa không?',

		help: 'Cài đặt được kiểm soát qua tệp appsettings.json. <a href="https://docs.jumoo.co.uk/usync/uSync/reference/config" target="_blank" rel="noopener">xem tài liệu của chúng tôi</a>',

		bootSettings: 'Cài đặt khởi động lần đầu 🥾',

		firstBoot: 'Nhập khi khởi động lần đầu',
		firstBootDesc: 'Chạy tiến trình nhập trong lần khởi động đầu tiên của trang',

		firstBootGroup: 'Nhóm khởi động lần đầu',
		firstBootGroupDesc: 'Các nhóm chạy trong lần khởi động đầu tiên',
	},
};
