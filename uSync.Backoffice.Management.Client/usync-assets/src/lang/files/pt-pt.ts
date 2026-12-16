export default {
	uSync: {
		section: 'Sincronização',
		name: 'uSync',
		banner: 'uSync para tudo',

		migrate: 'Migrar',
		defaultView: 'Predefinição',
		settingsView: 'Definições',
		addons: 'Extras',

		groupEverything: 'Tudo',
		groupContent: 'Conteúdo',
		groupSettings: 'Definições',
		groupForms: 'Formulários',
		groupMedia: 'Multimédia',
		groupMembers: 'Membros',

		Report: 'Relatório',
		Import: 'Importar',
		Export: 'Exportar',
		ImportForce: 'Importar (forçar)',
		ExportClean: 'Exportar (limpo)',
		ExportFile: 'Exportar para ficheiro',
		ImportFile: 'Importar de ficheiro',

		noChange: 'Nada foi alterado',
		showAll: 'Mostrar todos os itens',

		detailHeadline: 'Alterações detetadas',
		detailHeader: 'O que é diferente',
		detailPosition: '%0% de %1%',

		changesTab: 'Alterações',
		diffTab: 'Diferenças',
		previewCurrent: 'Atual (este site)',
		previewIncoming: 'A importar (ficheiros uSync)',
		previewNotInSite: 'Este item ainda não existe no site',
		previewDeleted: 'Este item será eliminado ou renomeado pela importação',
		previewFailed: 'Não foi possível construir o item a importar para a pré-visualização',
		previewEditor: 'Pré-visualização do editor',
		previewEditorDesc: 'Como este tipo de dados aparece aos editores',
		previewConfiguration: 'Configuração',
		previewNoConfiguration: 'Sem configuração',
		previewPropertyEditor: 'Editor de propriedade',
		previewPropertyEditorUi: 'Interface do editor de propriedade',
		previewDocumentType: 'Tipo de documento',
		previewMediaType: 'Tipo de multimédia',
		previewMemberType: 'Tipo de membro',
		previewElementType: 'Tipo de elemento',
		previewAllowedAtRoot: 'Permitido na raiz',
		previewVariesByCulture: 'Varia por cultura',
		previewVariesBySegment: 'Varia por segmento',
		previewCompositions: 'Composições',
		previewGenericTab: 'Genérico',
		previewNoProperties: 'Sem propriedades',
		previewMissingDataType: 'o tipo de dados desta propriedade ainda não existe no site',
		previewNewDataType: 'novo tipo de dados',
		previewNew: 'novo',
		previewParent: 'Pai',
		previewRoot: '(raiz)',
		previewSortOrder: 'Ordem de ordenação',
		previewTemplate: 'Template',
		previewPublished: 'Publicado',
		previewNotPublished: 'Não publicado',
		previewTrashed: 'Na reciclagem',
		previewCulture: 'Idioma',
		previewOnlyChanges: 'Mostrar apenas alterações',
		previewNoValueChanges: 'Nenhum valor é alterado',

		runningInBackground:
			'O uSync está a executar este processo em segundo plano; se sair desta página, o processo continuará a ser executado.',

		dismissBackgroundRun: 'Não está realmente em execução? Repor esta vista',

		connectionLost:
			'a ligação ao servidor foi perdida; o processo continuará a ser executado em segundo plano, mas não verá atualizações aqui.',

		importSingle: 'Importar',
		importSingleWarning:
			'Isto irá importar este item para o Umbraco. Se o item tiver dependências, estas não serão importadas e terão de ser resolvidas manualmente.',
		importSingleSuccess: 'O item foi importado com sucesso',
		importSingleFailed: `<p>Ocorreu um erro ao importar o item</p><strong>%0%</strong>`,

		changeAction: 'Ação',
		changeItem: 'Item',
		changeDifference: 'Diferença',

		changeProperty: 'Propriedade',
		changeRawXml: 'XML em bruto',
		changeError: 'Erro',
		changeWarning: 'Aviso',

		diffOneChange: '1 alteração',
		diffChangeCount: '{0} alterações',
		diffChangeCapped: '{0} de {1} alterações',
		diffMoreChanges: '+{0} alterações adicionais',
		diffMoreChangesAtLeast: '+{0} ou mais alterações',
		diffLineCount: '+{0} / -{1} linhas',
		diffShowUnchanged: 'Mostrar {0} linhas inalteradas',
		diffHideUnchanged: 'Ocultar linhas inalteradas',

		diffValueChanged: 'Valor alterado',
		diffValueAdded: 'Valor adicionado',
		diffValueRemoved: 'Valor removido',
		diffReordered: 'Itens reordenados',

		diffMaskedShort: 'Valor oculto',
		diffMasked: 'Este valor está oculto e não pode ser comparado',
		diffTooLargeShort: 'Demasiado grande para comparar',
		diffTooLarge: 'Este valor é demasiado grande para comparar; são mostrados os valores em bruto',
		diffDegraded:
			'Esta comparação era demasiado grande para ser calculada por completo, por isso foi simplificada',

		diffAdded: 'Adicionado',
		diffRemoved: 'Removido',
		diffChanged: 'Alterado',
		diffOldValue: 'Valor antigo',
		diffNewValue: 'Valor novo',

		diffShowRaw: 'Mostrar valores em bruto',
		diffHideRaw: 'Ocultar valores em bruto',
		diffPath: 'Caminho: {0}',
		diffCopyPath: 'Copiar caminho',
		diffExpandedNote: 'Este valor contém JSON codificado, que foi expandido',

		changeCreate: 'Este item não existe no Umbraco e está a ser criado',
		noChangesImport: 'Não foram feitas alterações a este item',
		noChangesReport: 'Nenhuma alteração detetada',
		noChangesDelete: 'Este item foi eliminado do Umbraco',
		// uma alteração sem detalhes de propriedades (os ficheiros reportam assim), por isso não "sem alterações".
		noChangesUpdate: 'Este item será atualizado',
		noChangesWillChange: 'Este item será alterado',

		importHeader: 'Importar de ficheiro',

		success: 'Sucesso',
		change: 'Alteração',
		changeType: 'Tipo',
		changeName: 'Nome',
		changeDetail: 'Detalhe',
		changeHeading: 'Resultados',
		changeCount: '{1}/{0} alterações',
		noChangeCount: '0/{0} alterações',
		filterResults: 'Filtrar resultados',
		searchResults: 'Pesquisar por nome',
		noMatchingItems: 'Nenhum item corresponde aos filtros atuais',

		changeTypeNoChange: 'Sem alteração',
		changeTypeCreate: 'Criar',
		changeTypeImport: 'Importar',
		changeTypeExport: 'Exportar',
		changeTypeUpdate: 'Atualizar',
		changeTypeDelete: 'Eliminar',
		changeTypeWillChange: 'Será alterado',
		changeTypeInformation: 'Informação',
		changeTypeRolledback: 'Revertido',
		changeTypeFail: 'Falhou',
		changeTypeImportFail: 'Falha na importação',
		changeTypeMismatch: 'Não corresponde',
		changeTypeParentMissing: 'Pai em falta',
		changeTypeHidden: 'Oculto',
		changeTypeClean: 'Limpar',
		changeTypeRemoved: 'Removido',

		legacyInfo: `<p>O uSync encontrou uma pasta uSync antiga em <strong>%0%</strong>.<br />
						É provável que o conteúdo precise de ser convertido de alguma forma</p>`,

		legacyObsolete: `<h4>Tipos de dados obsoletos</h4>
				<ul>%0%</ul>
				<p>Pode converter estes tipos de dados com
					<a href="https://github.com/Jumoo/uSyncMigrations" target="_blank">uSync.Migrations</a><br />
					<em>(Na versão completa do uSync, a conversão acontecerá aqui.)</em></p>`,

		legacyCopy: `<h4>Copiar para %1%</h4>
					<p>Pode copiar a sua pasta %0% para a pasta %1%<br />e executar uma importação.</p>
					<p>Se nada precisar de ser convertido, tudo deverá ser importado.</p>
					<p><strong>Remova ou renomeie a pasta %0% para evitar esta janela</strong></p>`,

		hmacMismatch: `<h4>HMAC não corresponde <uui-icon name="alert"></uui-icon></h4>
			<p>Parece que a definição <code>Imaging:HMAC</code> usada para gerar os ficheiros na pasta uSync não corresponde à definição atual deste site.</p>
			<p>As imagens dentro de controlos RTE terão o valor HMAC acrescentado ao URL e, sem configuração adicional, estas imagens poderão não ser apresentadas corretamente.</p>
			<ul><li>Pode ativar o "HMAC mapping" no uSync,</li>
			<li>ou garantir que o valor HMAC na definição <code>Imaging:HMAC</code> corresponde ao valor usado para gerar os ficheiros na pasta uSync</li></ul>`,
		formatMismatch:
			'A versão do formato dos ficheiros de sincronização não corresponde à versão esperada. Isto pode indicar um possível problema de compatibilidade.',

		legacyBanner:
			'Este site contém ficheiros de uma versão anterior do uSync; veja os detalhes no separador de ficheiros antigos.',

		legacyCopyTitle: 'Substituir ficheiros v%0%',
		legacyCopyContent:
			'Tem a certeza de que pretende substituir o conteúdo da pasta %0% pelos ficheiros da pasta uSync antiga?',

		legacyIgnoreTitle: 'Ignorar ficheiros antigos',
		legacyIgnoreContent:
			'Tem a certeza de que pretende ignorar os ficheiros da pasta uSync antiga?',

		legacyHeadline: 'Pasta uSync antiga detetada',
		legacyFilesHeadline: 'Ficheiros uSync antigos detetados',
		legacyFound: 'O uSync encontrou uma pasta uSync antiga em <strong>%0%</strong>. É provável que o conteúdo precise de ser convertido de alguma forma.',
		legacyObsoleteHeadline: 'Tipos de dados obsoletos',
		legacyObsoleteIntro: 'Os seguintes tipos de dados, encontrados na pasta antiga, já não são suportados no Umbraco 14+ e terão de ser convertidos.',
		legacyConvert: 'Pode converter estes tipos de dados com <a href="https://github.com/Jumoo/uSyncMigrations" target="_blank" rel="noopener">uSync.Migrations</a>',
		legacyOverwrite: 'Substituir a pasta v%0%',
		legacyOverwriteDesc: 'Copiar o conteúdo da pasta antiga para a nova pasta %0%',
		legacyCopyConfirm: 'Copiar',
		legacyIgnore: 'Ignorar pasta antiga',
		legacyIgnoreDesc: 'Ignorar a pasta antiga e continuar',
		legacyIgnoreConfirm: 'Ignorar',

		errorHeader:
			'Este item encontrou um erro durante o processo; os detalhes estão abaixo:',

		uploadIntro: 'Selecione um ficheiro zip com os ficheiros uSync que pretende carregar',
		uploadSuccess: 'Os ficheiros foram carregados e extraídos para a pasta uSync',
		uploadError: 'Ocorreu um erro ao carregar os ficheiros',
		selectZipFile: 'Selecionar ficheiro zip do uSync',
		viewError: 'Ver erro',
		findOutMore: 'Saber mais',

		itemTypeILanguage: 'Idioma',
		itemTypeIDictionaryItem: 'Item de dicionário',
		itemTypeIDataType: 'Tipo de dados',
		itemTypeITemplate: 'Template',
		itemTypeIContentType: 'Tipo de conteúdo',
		itemTypeIMediaType: 'Tipo de multimédia',
		itemTypeIMemberType: 'Tipo de membro',
		itemTypeIContent: 'Conteúdo',
		itemTypeIMedia: 'Multimédia',
		itemTypeIDomain: 'Domínio',
		itemTypeIWebhook: 'Webhook',
		itemTypeIRelationType: 'Tipo de relação',
		itemTypeMediaFile: 'Ficheiro multimédia',

		ILanguage: 'Idioma',
		IDictionaryItem: 'Itens de dicionário',
		IDataType: 'Tipos de dados',
		ITemplate: 'Templates',
		IContentType: 'Tipos de conteúdo',
		IMediaType: 'Tipos de multimédia',
		IMemberType: 'Tipos de membro',
		IContent: 'Conteúdo',
		IMedia: 'Multimédia',
		IDomain: 'Domínios',
		IWebhook: 'Webhooks',
		IRelationType: 'Tipos de relação',
		MediaFile: 'Ficheiros multimédia',
		IFile: 'Ficheiros',
		IScript: 'Scripts',
		IStylesheet: 'Folhas de estilo',
		IPartialView: 'Vistas parciais',
		XElement: 'Outros',
		LanguageHandler: 'Idiomas',
		DictionaryHandler: 'Itens de dicionário',
		DataTypeHandler: 'Tipos de dados',
		TemplateHandler: 'Templates',
		ContentTypeHandler: 'Tipos de conteúdo',
		MediaTypeHandler: 'Tipos de multimédia',
		MemberTypeHandler: 'Tipos de membro',
		ContentHandler: 'Conteúdo',
		MediaHandler: 'Multimédia',
		RelationTypeHandler: 'Tipos de relação',
		EntityContainer: 'Contentores',
	},
	USyncSettings: {
		settings: 'Definições do uSync',
		filesAndFolders: 'Ficheiros e pastas',
		handlerDefaults: 'Predefinições dos handlers',

		processingMode: 'Modo de processamento',
		processingModeDesc:
			'Como o processo uSync é executado: em segundo plano ou de forma interativa (Normal)',

		importAtStartup: 'Importar no arranque',
		importAtStartupDesc: 'Executar uma importação dos ficheiros do disco quando o Umbraco arranca',

		exportAtStartup: 'Exportar no arranque',
		exportAtStartupDesc: 'Exportar as definições do Umbraco quando o site arranca',

		exportOnSave: 'Exportar ao guardar',
		exportOnSaveDesc: 'Gerar ficheiros uSync quando os itens são guardados',

		uiEnabledGroups: 'Grupos ativos na interface',
		uiEnabledGroupsDesc: 'Grupos de handlers que podem ser vistos/usados no painel',

		failOnMissingParent: 'Falhar se o pai estiver em falta',
		failOnMissingParentDesc: 'Falhar a importação de um item quando o item pai estiver em falta',

		currentHandlerSet: 'Conjunto atual',

		handlerSet: 'Conjunto de handlers predefinido',
		handlerSetDesc: 'O conjunto de handlers predefinido a usar para o site',

		flatStructure: 'Estrutura plana',
		flatStructureDesc: 'Todos os itens de um tipo são guardados numa estrutura de pastas plana',

		guidNames: 'Usar GUIDs nos nomes de ficheiro',
		guidNamesDesc: 'Usar o GUID de um item como nome de ficheiro',

		handlerGroups: 'Grupos de handlers',
		handlerGroupsDesc: 'Grupos aos quais limitar o conjunto de handlers',

		disabledHandlers: 'Handlers desativados',
		disabledHandlersDesc: 'Handlers explicitamente desativados para este conjunto de handlers',

		folders: 'Pastas',
		foldersDesc:
			'Pastas onde o uSync procura ficheiros (os itens são normalmente guardados na última pasta da lista)',

		rootSite: 'Site raiz',
		rootSiteDesc: 'Este site é a raiz de outros sites?',

		rootLocked: 'Raiz bloqueada',
		rootLockedDesc: 'As alterações a itens provenientes do site raiz estão bloqueadas?',

		help: 'As definições são controladas através do ficheiro appsettings.json. <a href="https://docs.jumoo.co.uk/usync/uSync/reference/config" target="_blank" rel="noopener">consulte a nossa documentação</a>',

		bootSettings: 'Definições do primeiro arranque 🥾',

		firstBoot: 'Importar no primeiro arranque',
		firstBootDesc: 'Executar o processo de importação no primeiro arranque do site',

		firstBootGroup: 'Grupos do primeiro arranque',
		firstBootGroupDesc: 'Os grupos a executar no primeiro arranque',
	},
};
