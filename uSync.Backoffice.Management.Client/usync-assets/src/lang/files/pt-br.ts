export default {
	uSync: {
		section: 'Sincronização',
		name: 'uSync',
		banner: 'uSync em tudo',

		migrate: 'Migrar',
		defaultView: 'Padrão',
		settingsView: 'Configurações',
		addons: 'Complementos',

		groupEverything: 'Tudo',
		groupContent: 'Conteúdo',
		groupSettings: 'Configurações',
		groupForms: 'Formulários',
		groupMedia: 'Mídia',
		groupMembers: 'Membros',

		Report: 'Relatório',
		Import: 'Importar',
		Export: 'Exportar',
		ImportForce: 'Importar (Forçar)',
		ExportClean: 'Exportar (Limpo)',
		ExportFile: 'Exportar para arquivo',
		ImportFile: 'Importar de arquivo',

		noChange: 'Nada foi alterado',
		showAll: 'Mostrar todos os itens',

		detailHeadline: 'Alterações detectadas',
		detailHeader: 'O que está diferente',
		detailPosition: '%0% de %1%',

		changesTab: 'Alterações',
		diffTab: 'Diferenças',
		previewCurrent: 'Atual (este site)',
		previewIncoming: 'Recebido (arquivos uSync)',
		previewNotInSite: 'Este item ainda não existe no site',
		previewDeleted: 'Este item será excluído ou renomeado pela importação',
		previewFailed: 'Não foi possível montar o item recebido para a pré-visualização',
		previewEditor: 'Pré-visualização do editor',
		previewEditorDesc: 'Como este tipo de dado aparece para os editores',
		previewConfiguration: 'Configuração',
		previewNoConfiguration: 'Sem configuração',
		previewPropertyEditor: 'Editor de propriedade',
		previewPropertyEditorUi: 'UI do editor de propriedade',
		previewDocumentType: 'Tipo de documento',
		previewMediaType: 'Tipo de mídia',
		previewMemberType: 'Tipo de membro',
		previewElementType: 'Tipo de elemento',
		previewAllowedAtRoot: 'Permitido na raiz',
		previewVariesByCulture: 'Varia por cultura',
		previewVariesBySegment: 'Varia por segmento',
		previewCompositions: 'Composições',
		previewGenericTab: 'Genérico',
		previewNoProperties: 'Sem propriedades',
		previewMissingDataType: 'o tipo de dado desta propriedade ainda não existe no site',
		previewNewDataType: 'novo tipo de dado',
		previewNew: 'novo',
		previewParent: 'Pai',
		previewRoot: '(raiz)',
		previewSortOrder: 'Ordem de classificação',
		previewTemplate: 'Modelo',
		previewPublished: 'Publicado',
		previewNotPublished: 'Não publicado',
		previewTrashed: 'Na lixeira',
		previewCulture: 'Idioma',
		previewOnlyChanges: 'Mostrar apenas alterações',
		previewNoValueChanges: 'Nenhum valor alterado',

		runningInBackground:
			'O uSync está executando este processo em segundo plano. Se você sair desta página, ele continuará em execução.',

		dismissBackgroundRun: 'Não está realmente em execução? Redefinir esta visualização',

		connectionLost:
			'a conexão com o servidor foi perdida. O processo continuará em segundo plano, mas você não verá atualizações aqui.',

		importSingle: 'Importar',
		importSingleWarning:
			'Isto importará este item para o Umbraco. Se o item tiver dependências, elas não serão importadas e precisarão ser resolvidas manualmente.',
		importSingleSuccess: 'O item foi importado com sucesso',
		importSingleFailed: `<p>Ocorreu um erro ao importar o item</p><strong>%0%</strong>`,

		changeAction: 'Ação',
		changeItem: 'Item',
		changeDifference: 'Diferença',

		changeProperty: 'Propriedade',
		changeRawXml: 'XML bruto',
		changeError: 'Erro',
		changeWarning: 'Aviso',

		diffOneChange: '1 alteração',
		diffChangeCount: '{0} alterações',
		diffChangeCapped: '{0} de {1} alterações',
		diffMoreChanges: '+{0} alterações',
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
		diffTooLargeShort: 'Grande demais para comparar',
		diffTooLarge: 'Este valor é grande demais para comparar; exibindo os valores brutos',
		diffDegraded:
			'Esta comparação era grande demais para ser calculada por completo, por isso foi simplificada',

		diffAdded: 'Adicionado',
		diffRemoved: 'Removido',
		diffChanged: 'Alterado',
		diffOldValue: 'Valor antigo',
		diffNewValue: 'Valor novo',

		diffShowRaw: 'Mostrar valores brutos',
		diffHideRaw: 'Ocultar valores brutos',
		diffPath: 'Caminho: {0}',
		diffCopyPath: 'Copiar caminho',
		diffExpandedNote: 'Este valor contém JSON codificado, que foi expandido',

		changeCreate: 'Este item não existe no Umbraco e está sendo criado',
		noChangesImport: 'Nenhuma alteração foi feita neste item',
		noChangesReport: 'Nenhuma alteração detectada',
		noChangesDelete: 'Este item foi excluído do Umbraco',
		// a change with no property details (files report this way), so not "no changes".
		noChangesUpdate: 'Este item será atualizado',
		noChangesWillChange: 'Este item será alterado',

		importHeader: 'Importar de arquivo',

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
		changeTypeDelete: 'Excluir',
		changeTypeWillChange: 'Será alterado',
		changeTypeInformation: 'Informação',
		changeTypeRolledback: 'Revertido',
		changeTypeFail: 'Falhou',
		changeTypeImportFail: 'Falha na importação',
		changeTypeMismatch: 'Incompatível',
		changeTypeParentMissing: 'Pai ausente',
		changeTypeHidden: 'Oculto',
		changeTypeClean: 'Limpar',
		changeTypeRemoved: 'Removido',

		legacyInfo: `<p>O uSync encontrou uma pasta legada do uSync em <strong>%0%</strong>.<br />
						É provável que o conteúdo dela precise ser convertido de alguma forma</p>`,

		legacyObsolete: `<h4>Tipos de dado obsoletos</h4>
				<ul>%0%</ul>
				<p>Você pode converter estes tipos de dado usando
					<a href="https://github.com/Jumoo/uSyncMigrations" target="_blank">uSync.Migrations</a><br />
					<em>(Na versão completa do uSync, a conversão acontecerá aqui.)</em></p>`,

		legacyCopy: `<h4>Copiar para %1%</h4>
					<p>Você pode copiar sua pasta %0% para a pasta %1%<br />e executar uma importação.</p>
					<p>Se nada precisar ser convertido, tudo deverá ser importado.</p>
					<p><strong>Remova ou renomeie a pasta %0% para não ver mais esta janela</strong></p>`,

		hmacMismatch: `<h4>HMAC incompatível <uui-icon name="alert"></uui-icon></h4>
			<p>Parece que a configuração <code>Imaging:HMAC</code> usada para gerar os arquivos na pasta uSync não corresponde à configuração atual deste site.</p>
			<p>Imagens dentro de controles RTE terão o valor HMAC anexado à URL e, sem configuração adicional, essas imagens podem não ser exibidas corretamente.</p>
			<ul><li>Você pode ativar o "mapeamento HMAC" no uSync,</li>
			<li>ou garantir que o valor HMAC na configuração <code>Imaging:HMAC</code> corresponda ao valor usado para gerar os arquivos na pasta uSync</li></ul>`,
		formatMismatch:
			'A versão do formato dos arquivos de sincronização não corresponde à versão esperada. Isso pode indicar um possível problema de compatibilidade.',

		legacyBanner:
			'Este site contém arquivos de uma versão anterior do uSync. Veja os detalhes na aba legado.',

		legacyCopyTitle: 'Substituir arquivos v%0%',
		legacyCopyContent:
			'Tem certeza de que deseja substituir o conteúdo da pasta %0% pelos arquivos da pasta legada do uSync?',

		legacyIgnoreTitle: 'Ignorar arquivos legados',
		legacyIgnoreContent:
			'Tem certeza de que deseja ignorar os arquivos da pasta legada do uSync?',

		legacyHeadline: 'Pasta legada do uSync detectada',
		legacyFilesHeadline: 'Arquivos legados do uSync detectados',
		legacyFound: 'O uSync encontrou uma pasta antiga do uSync em <strong>%0%</strong>. É provável que o conteúdo precise ser convertido de alguma forma.',
		legacyObsoleteHeadline: 'Tipos de dado obsoletos',
		legacyObsoleteIntro: 'Os seguintes tipos de dado, encontrados na pasta legada, não são mais suportados no Umbraco 14+ e precisarão ser convertidos.',
		legacyConvert: 'Você pode converter estes tipos de dado usando <a href="https://github.com/Jumoo/uSyncMigrations" target="_blank" rel="noopener">uSync.Migrations</a>',
		legacyOverwrite: 'Substituir a pasta v%0%',
		legacyOverwriteDesc: 'Copiar o conteúdo da pasta legada para a nova pasta %0%',
		legacyCopyConfirm: 'Copiar',
		legacyIgnore: 'Ignorar pasta legada',
		legacyIgnoreDesc: 'Ignorar a pasta legada e continuar',
		legacyIgnoreConfirm: 'Ignorar',

		errorHeader:
			'Este item encontrou um erro durante o processo. Os detalhes estão abaixo:',

		uploadIntro: 'Selecione um arquivo zip com os arquivos uSync que deseja enviar',
		uploadSuccess: 'Os arquivos foram enviados e extraídos para a pasta uSync',
		uploadError: 'Ocorreu um erro ao enviar os arquivos',
		selectZipFile: 'Selecionar arquivo zip do uSync',
		viewError: 'Ver erro',
		findOutMore: 'Saiba mais',

		itemTypeILanguage: 'Idioma',
		itemTypeIDictionaryItem: 'Item de dicionário',
		itemTypeIDataType: 'Tipo de dado',
		itemTypeITemplate: 'Modelo',
		itemTypeIContentType: 'Tipo de conteúdo',
		itemTypeIMediaType: 'Tipo de mídia',
		itemTypeIMemberType: 'Tipo de membro',
		itemTypeIContent: 'Conteúdo',
		itemTypeIMedia: 'Mídia',
		itemTypeIDomain: 'Domínio',
		itemTypeIWebhook: 'Webhook',
		itemTypeIRelationType: 'Tipo de relação',
		itemTypeMediaFile: 'Arquivo de mídia',

		ILanguage: 'Idioma',
		IDictionaryItem: 'Itens de dicionário',
		IDataType: 'Tipos de dado',
		ITemplate: 'Modelos',
		IContentType: 'Tipos de conteúdo',
		IMediaType: 'Tipos de mídia',
		IMemberType: 'Tipos de membro',
		IContent: 'Conteúdo',
		IMedia: 'Mídia',
		IDomain: 'Domínios',
		IWebhook: 'Webhooks',
		IRelationType: 'Tipos de relação',
		MediaFile: 'Arquivos de mídia',
		IFile: 'Arquivos',
		IScript: 'Scripts',
		IStylesheet: 'Folhas de estilo',
		IPartialView: 'Partial views',
		XElement: 'Outros',
		LanguageHandler: 'Idiomas',
		DictionaryHandler: 'Itens de dicionário',
		DataTypeHandler: 'Tipos de dado',
		TemplateHandler: 'Modelos',
		ContentTypeHandler: 'Tipos de conteúdo',
		MediaTypeHandler: 'Tipos de mídia',
		MemberTypeHandler: 'Tipos de membro',
		ContentHandler: 'Conteúdo',
		MediaHandler: 'Mídia',
		RelationTypeHandler: 'Tipos de relação',
		EntityContainer: 'Contêineres',
	},
	USyncSettings: {
		settings: 'Configurações do uSync',
		filesAndFolders: 'Arquivos e pastas',
		handlerDefaults: 'Padrões dos handlers',

		processingMode: 'Modo de processamento',
		processingModeDesc:
			'Como o processo do uSync é executado: em segundo plano ou de forma interativa (Normal)',

		importAtStartup: 'Importar na inicialização',
		importAtStartupDesc: 'Importa os arquivos do disco quando o Umbraco inicia',

		exportAtStartup: 'Exportar na inicialização',
		exportAtStartupDesc: 'Exporta as configurações do Umbraco quando o site inicia',

		exportOnSave: 'Exportar ao salvar',
		exportOnSaveDesc: 'Gera arquivos uSync quando itens são salvos',

		uiEnabledGroups: 'Grupos ativos na interface',
		uiEnabledGroupsDesc: 'Grupos de handlers que podem ser vistos/usados no painel',

		failOnMissingParent: 'Falhar se o pai estiver ausente',
		failOnMissingParentDesc: 'Falhar a importação de um item quando o item pai estiver ausente',

		currentHandlerSet: 'Conjunto atual',

		handlerSet: 'Conjunto de handlers padrão',
		handlerSetDesc: 'O conjunto de handlers padrão usado no site',

		flatStructure: 'Estrutura plana',
		flatStructureDesc: 'Todos os itens de um tipo são armazenados em uma estrutura de pastas plana',

		guidNames: 'Usar GUIDs como nomes de arquivo',
		guidNamesDesc: 'Usa o GUID de um item como nome do arquivo',

		handlerGroups: 'Grupos de handlers',
		handlerGroupsDesc: 'Grupos aos quais o conjunto de handlers é limitado',

		disabledHandlers: 'Handlers desativados',
		disabledHandlersDesc: 'Handlers desativados explicitamente para este conjunto',

		folders: 'Pastas',
		foldersDesc:
			'Pastas onde o uSync procura arquivos (os itens normalmente são salvos na última pasta da lista)',

		rootSite: 'Site raiz',
		rootSiteDesc: 'Este site é a raiz de outros sites?',

		rootLocked: 'Raiz bloqueada',
		rootLockedDesc: 'As alterações em itens vindos do site raiz estão bloqueadas?',

		help: 'As configurações são controladas pelo arquivo appsettings.json. <a href="https://docs.jumoo.co.uk/usync/uSync/reference/config" target="_blank" rel="noopener">veja nossa documentação</a>',

		bootSettings: 'Configurações da primeira inicialização 🥾',

		firstBoot: 'Importar na primeira inicialização',
		firstBootDesc: 'Executa a importação na primeira inicialização do site',

		firstBootGroup: 'Grupos da primeira inicialização',
		firstBootGroupDesc: 'Os grupos a executar na primeira inicialização',
	},
};
