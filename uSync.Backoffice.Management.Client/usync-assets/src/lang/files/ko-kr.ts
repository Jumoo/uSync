export default {
	uSync: {
		section: '동기화',
		name: 'uSync',
		banner: '모든 것을 uSync 하세요',

		migrate: '마이그레이션',
		defaultView: '기본',
		settingsView: '설정',
		addons: '애드온',

		groupEverything: '전체',
		groupContent: '콘텐츠',
		groupSettings: '설정',
		groupForms: '폼',
		groupMedia: '미디어',
		groupMembers: '구성원',

		Report: '보고서',
		Import: '가져오기',
		Export: '내보내기',
		ImportForce: '가져오기 (강제)',
		ExportClean: '내보내기 (정리)',
		ExportFile: '파일로 내보내기',
		ImportFile: '파일에서 가져오기',

		noChange: '변경된 내용이 없습니다',
		showAll: '모든 항목 표시',

		detailHeadline: '감지된 변경 사항',
		detailHeader: '다른 부분',
		detailPosition: '%1% 중 %0%',

		changesTab: '변경 사항',
		diffTab: '비교',
		previewCurrent: '현재 (이 사이트)',
		previewIncoming: '가져올 항목 (uSync 파일)',
		previewNotInSite: '이 항목은 아직 사이트에 없습니다',
		previewDeleted: '이 항목은 가져오기로 삭제되거나 이름이 바뀝니다',
		previewFailed: '미리보기용으로 가져올 항목을 만들 수 없습니다',
		previewEditor: '편집기 미리보기',
		previewEditorDesc: '편집자에게 이 데이터 유형이 보이는 모습',
		previewConfiguration: '구성',
		previewNoConfiguration: '구성 없음',
		previewPropertyEditor: '속성 편집기',
		previewPropertyEditorUi: '속성 편집기 UI',
		previewDocumentType: '문서 유형',
		previewMediaType: '미디어 유형',
		previewMemberType: '구성원 유형',
		previewElementType: '요소 유형',
		previewAllowedAtRoot: '루트에 허용',
		previewVariesByCulture: '언어별로 다름',
		previewVariesBySegment: '세그먼트별로 다름',
		previewCompositions: '컴포지션',
		previewGenericTab: '일반',
		previewNoProperties: '속성 없음',
		previewMissingDataType: '이 속성의 데이터 유형이 아직 사이트에 없습니다',
		previewNewDataType: '새 데이터 유형',
		previewNew: '새 항목',
		previewParent: '상위 항목',
		previewRoot: '(루트)',
		previewSortOrder: '정렬 순서',
		previewTemplate: '템플릿',
		previewPublished: '발행됨',
		previewNotPublished: '발행되지 않음',
		previewTrashed: '휴지통에 있음',
		previewCulture: '언어',
		previewOnlyChanges: '변경 사항만 표시',
		previewNoValueChanges: '변경된 값 없음',

		runningInBackground:
			'uSync가 이 작업을 백그라운드에서 실행 중입니다. 이 페이지를 떠나도 작업은 계속 실행됩니다.',

		dismissBackgroundRun: '실제로 실행 중이 아닌가요? 이 화면 초기화',

		connectionLost:
			'서버와의 연결이 끊어졌습니다. 작업은 백그라운드에서 계속 실행되지만 여기에서 진행 상황을 볼 수 없습니다.',

		importSingle: '가져오기',
		importSingleWarning:
			'이 항목을 Umbraco로 가져옵니다. 이 항목에 종속 항목이 있으면 함께 가져오지 않으므로 직접 해결해야 합니다.',
		importSingleSuccess: '항목을 가져왔습니다',
		importSingleFailed: `<p>항목을 가져오는 중 오류가 발생했습니다</p><strong>%0%</strong>`,

		changeAction: '작업',
		changeItem: '항목',
		changeDifference: '차이',

		changeProperty: '속성',
		changeRawXml: '원본 XML',
		changeError: '오류',
		changeWarning: '경고',

		diffOneChange: '변경 1개',
		diffChangeCount: '변경 {0}개',
		diffChangeCapped: '변경 {1}개 중 {0}개',
		diffMoreChanges: '+변경 {0}개 더',
		diffMoreChangesAtLeast: '+변경 {0}개 이상 더',
		diffLineCount: '+{0} / -{1}줄',
		diffShowUnchanged: '변경되지 않은 줄 {0}개 표시',
		diffHideUnchanged: '변경되지 않은 줄 숨기기',

		diffValueChanged: '값 변경됨',
		diffValueAdded: '값 추가됨',
		diffValueRemoved: '값 제거됨',
		diffReordered: '항목 순서 변경됨',

		diffMaskedShort: '숨겨진 값',
		diffMasked: '이 값은 숨겨져 있어 비교할 수 없습니다',
		diffTooLargeShort: '비교하기에 너무 큼',
		diffTooLarge: '이 값은 너무 커서 비교할 수 없으므로 원본 값을 대신 표시합니다',
		diffDegraded:
			'이 비교는 너무 커서 전부 계산할 수 없어 간략하게 표시합니다',

		diffAdded: '추가됨',
		diffRemoved: '제거됨',
		diffChanged: '변경됨',
		diffOldValue: '이전 값',
		diffNewValue: '새 값',

		diffShowRaw: '원본 값 표시',
		diffHideRaw: '원본 값 숨기기',
		diffPath: '경로: {0}',
		diffCopyPath: '경로 복사',
		diffExpandedNote: '이 값에는 인코딩된 JSON이 들어 있어 펼쳐서 표시합니다',

		changeCreate: '이 항목은 Umbraco에 없으므로 새로 만듭니다',
		noChangesImport: '이 항목에는 변경된 내용이 없습니다',
		noChangesReport: '감지된 변경 사항 없음',
		noChangesDelete: '이 항목은 Umbraco에서 삭제되었습니다',
		// 속성 세부 정보가 없는 변경(파일은 이렇게 보고됨)이므로 "변경 없음"이 아님.
		noChangesUpdate: '이 항목이 업데이트됩니다',
		noChangesWillChange: '이 항목이 변경됩니다',

		importHeader: '파일에서 가져오기',

		success: '성공',
		change: '변경',
		changeType: '유형',
		changeName: '이름',
		changeDetail: '세부 정보',
		changeHeading: '결과',
		changeCount: '변경 {1}/{0}개',
		noChangeCount: '변경 0/{0}개',
		filterResults: '결과 필터',
		searchResults: '이름으로 검색',
		noMatchingItems: '현재 필터와 일치하는 항목이 없습니다',

		changeTypeNoChange: '변경 없음',
		changeTypeCreate: '생성',
		changeTypeImport: '가져오기',
		changeTypeExport: '내보내기',
		changeTypeUpdate: '업데이트',
		changeTypeDelete: '삭제',
		changeTypeWillChange: '변경 예정',
		changeTypeInformation: '정보',
		changeTypeRolledback: '롤백됨',
		changeTypeFail: '실패',
		changeTypeImportFail: '가져오기 실패',
		changeTypeMismatch: '불일치',
		changeTypeParentMissing: '상위 항목 없음',
		changeTypeHidden: '숨김',
		changeTypeClean: '정리',
		changeTypeRemoved: '제거됨',

		legacyInfo: `<p>uSync가 <strong>%0%</strong>에서 이전 버전의 uSync 폴더를 찾았습니다.<br />
						이 폴더의 콘텐츠는 어떤 방식으로든 변환이 필요할 가능성이 큽니다</p>`,

		legacyObsolete: `<h4>더 이상 사용되지 않는 데이터 유형</h4>
				<ul>%0%</ul>
				<p>이 데이터 유형은 다음을 사용하여 변환할 수 있습니다:
					<a href="https://github.com/Jumoo/uSyncMigrations" target="_blank">uSync.Migrations</a><br />
					<em>(정식 uSync 릴리스에서는 여기에서 변환이 이루어집니다.)</em></p>`,

		legacyCopy: `<h4>%1%로 복사</h4>
					<p>%0% 폴더를 %1% 폴더로 복사한 다음<br />가져오기를 실행할 수 있습니다.</p>
					<p>변환할 항목이 없다면 모든 항목을 가져올 수 있습니다.</p>
					<p><strong>이 팝업이 다시 나타나지 않게 하려면 %0% 폴더를 제거하거나 이름을 바꾸세요</strong></p>`,

		hmacMismatch: `<h4>HMAC 불일치 <uui-icon name="alert"></uui-icon></h4>
			<p>uSync 폴더의 파일을 생성할 때 사용한 <code>Imaging:HMAC</code> 설정이 이 사이트의 현재 설정과 일치하지 않는 것 같습니다.</p>
			<p>RTE 컨트롤 안의 이미지는 URL 값에 HMAC 값이 덧붙여지므로, 추가 구성이 없으면 이미지가 올바르게 표시되지 않을 수 있습니다.</p>
			<ul><li>uSync에서 "HMAC 매핑"을 켜거나,</li>
			<li><code>Imaging:HMAC</code> 설정의 HMAC 값이 uSync 폴더의 파일을 생성할 때 사용한 값과 일치하도록 하세요</li></ul>`,
		formatMismatch:
			'동기화 파일 형식 버전이 예상 버전과 일치하지 않습니다. 호환성 문제가 있을 수 있습니다.',

		legacyBanner:
			'이 사이트에 이전 버전 uSync의 파일이 있습니다. 레거시 탭에서 자세한 내용을 확인하세요.',

		legacyCopyTitle: 'v%0% 파일 덮어쓰기',
		legacyCopyContent:
			'%0% 폴더의 내용을 이전 uSync 폴더의 파일로 덮어쓰시겠습니까?',

		legacyIgnoreTitle: '레거시 파일 무시',
		legacyIgnoreContent:
			'이전 uSync 폴더의 파일을 무시하시겠습니까?',

		legacyHeadline: '이전 uSync 폴더가 감지됨',
		legacyFilesHeadline: '이전 uSync 파일이 감지됨',
		legacyFound: 'uSync가 <strong>%0%</strong>에서 이전 버전의 uSync 폴더를 찾았습니다. 이 콘텐츠는 어떤 방식으로든 변환이 필요할 가능성이 큽니다.',
		legacyObsoleteHeadline: '더 이상 사용되지 않는 데이터 유형',
		legacyObsoleteIntro: '이전 폴더에서 발견된 다음 데이터 유형은 Umbraco 14 이상에서 더 이상 지원되지 않으므로 변환해야 합니다.',
		legacyConvert: '<a href="https://github.com/Jumoo/uSyncMigrations" target="_blank" rel="noopener">uSync.Migrations</a>를 사용하여 이 데이터 유형을 변환할 수 있습니다',
		legacyOverwrite: 'v%0% 폴더 덮어쓰기',
		legacyOverwriteDesc: '이전 폴더의 내용을 새 %0% 폴더로 복사합니다',
		legacyCopyConfirm: '복사',
		legacyIgnore: '이전 폴더 무시',
		legacyIgnoreDesc: '이전 폴더를 무시하고 계속합니다',
		legacyIgnoreConfirm: '무시',

		errorHeader:
			'처리 중 이 항목에서 오류가 발생했습니다. 자세한 내용은 아래와 같습니다:',

		uploadIntro: '업로드할 uSync 파일이 들어 있는 zip 파일을 선택하세요',
		uploadSuccess: '파일을 업로드하여 uSync 폴더에 압축을 풀었습니다',
		uploadError: '파일을 업로드하는 중 오류가 발생했습니다',
		selectZipFile: 'uSync zip 파일 선택',
		viewError: '오류 보기',
		findOutMore: '자세히 알아보기',

		itemTypeILanguage: '언어',
		itemTypeIDictionaryItem: '사전 항목',
		itemTypeIDataType: '데이터 유형',
		itemTypeITemplate: '템플릿',
		itemTypeIContentType: '콘텐츠 유형',
		itemTypeIMediaType: '미디어 유형',
		itemTypeIMemberType: '구성원 유형',
		itemTypeIContent: '콘텐츠',
		itemTypeIMedia: '미디어',
		itemTypeIDomain: '도메인',
		itemTypeIWebhook: '웹훅',
		itemTypeIRelationType: '관계 유형',
		itemTypeMediaFile: '미디어 파일',

		ILanguage: '언어',
		IDictionaryItem: '사전 항목',
		IDataType: '데이터 유형',
		ITemplate: '템플릿',
		IContentType: '콘텐츠 유형',
		IMediaType: '미디어 유형',
		IMemberType: '구성원 유형',
		IContent: '콘텐츠',
		IMedia: '미디어',
		IDomain: '도메인',
		IWebhook: '웹훅',
		IRelationType: '관계 유형',
		MediaFile: '미디어 파일',
		IFile: '파일',
		IScript: '스크립트',
		IStylesheet: '스타일시트',
		IPartialView: '부분 뷰',
		XElement: '기타',
		LanguageHandler: '언어',
		DictionaryHandler: '사전 항목',
		DataTypeHandler: '데이터 유형',
		TemplateHandler: '템플릿',
		ContentTypeHandler: '콘텐츠 유형',
		MediaTypeHandler: '미디어 유형',
		MemberTypeHandler: '구성원 유형',
		ContentHandler: '콘텐츠',
		MediaHandler: '미디어',
		RelationTypeHandler: '관계 유형',
		EntityContainer: '컨테이너',
	},
	USyncSettings: {
		settings: 'uSync 설정',
		filesAndFolders: '파일 및 폴더',
		handlerDefaults: '핸들러 기본값',

		processingMode: '처리 모드',
		processingModeDesc:
			'uSync 작업 실행 방식: 백그라운드 또는 대화형(일반)',

		importAtStartup: '시작 시 가져오기',
		importAtStartupDesc: 'Umbraco가 시작될 때 디스크의 파일을 가져옵니다',

		exportAtStartup: '시작 시 내보내기',
		exportAtStartupDesc: '사이트가 시작될 때 Umbraco 설정을 내보냅니다',

		exportOnSave: '저장 시 내보내기',
		exportOnSaveDesc: '항목을 저장할 때 uSync 파일을 생성합니다',

		uiEnabledGroups: 'UI 사용 그룹',
		uiEnabledGroupsDesc: '대시보드에서 보고 사용할 수 있는 핸들러 그룹',

		failOnMissingParent: '상위 항목이 없으면 실패',
		failOnMissingParentDesc: '상위 항목이 없으면 항목 가져오기를 실패 처리합니다',

		currentHandlerSet: '현재 세트',

		handlerSet: '기본 핸들러 세트',
		handlerSetDesc: '사이트에서 사용할 기본 핸들러 세트',

		flatStructure: '평면 구조',
		flatStructureDesc: '같은 유형의 모든 항목을 평면 폴더 구조에 저장합니다',

		guidNames: '파일 이름에 GUID 사용',
		guidNamesDesc: '항목의 GUID를 파일 이름으로 사용합니다',

		handlerGroups: '핸들러 그룹',
		handlerGroupsDesc: '핸들러 세트를 제한할 그룹',

		disabledHandlers: '비활성화된 핸들러',
		disabledHandlersDesc: '이 핸들러 세트에서 명시적으로 비활성화된 핸들러',

		folders: '폴더',
		foldersDesc:
			'uSync가 파일을 찾을 폴더 (항목은 보통 목록의 마지막 폴더에 저장됩니다)',

		rootSite: '루트 사이트',
		rootSiteDesc: '이 사이트가 다른 사이트의 루트인지 여부.',

		rootLocked: '루트 잠금',
		rootLockedDesc: '루트 사이트에서 온 항목의 변경을 잠글까요?',

		help: '설정은 appsettings.json 파일에서 관리합니다. <a href="https://docs.jumoo.co.uk/usync/uSync/reference/config" target="_blank" rel="noopener">문서 보기</a>',

		bootSettings: '첫 부팅 🥾 설정',

		firstBoot: '첫 부팅 시 가져오기',
		firstBootDesc: '사이트를 처음 부팅할 때 가져오기를 실행합니다',

		firstBootGroup: '첫 부팅 그룹',
		firstBootGroupDesc: '첫 부팅 시 실행할 그룹',
	},
};
