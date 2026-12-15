import {
	css,
	customElement,
	html,
	nothing,
	state,
} from '@umbraco-cms/backoffice/external/lit';
import { UmbLitElement } from '@umbraco-cms/backoffice/lit-element';
import {
	UMB_CONFIRM_MODAL,
	UMB_MODAL_MANAGER_CONTEXT,
} from '@umbraco-cms/backoffice/modal';
import {
	uSyncWorkspaceContext,
	USYNC_CORE_CONTEXT_TOKEN,
	SyncLegacyCheckResponse,
} from '@jumoo/uSync';

@customElement('usync-sync-legacy-files')
export class SyncLegacyFilesElement extends UmbLitElement {
	#actionContext?: uSyncWorkspaceContext;

	@state()
	_legacy?: SyncLegacyCheckResponse;

	constructor() {
		super();

		this.consumeContext(USYNC_CORE_CONTEXT_TOKEN, (_instance) => {
			if (!_instance) return;

			this.#actionContext = _instance;

			this.observe(_instance.legacy, (_legacy) => {
				this._legacy = _legacy;
			});
		});
	}

	async #onCopy() {
		const modalContext = await this.getContext(UMB_MODAL_MANAGER_CONTEXT);

		const confirmContext = modalContext?.open(this, UMB_CONFIRM_MODAL, {
			data: {
				headline: this.localize.termOrDefault('uSync_legacyCopyTitle', 'Overwrite files', this._legacy?.latestVersion),
				content: html`${this.localize.termOrDefault('uSync_legacyCopyContent', 'Are you sure you want to overwrite the contents of the folder with the legacy uSync folder files?', this._legacy?.latestFolder)}`,
				color: 'danger',
				confirmLabel: this.localize.termOrDefault('uSync_legacyCopyConfirm', 'Copy'),
			},
		});

		confirmContext
			?.onSubmit()
			.then(async () => {
				await this.#actionContext?.copyLegacy();
				window.location.reload();
			})
			.catch(() => {
				console.log('copy cancelled by user');
			});
	}

	async #onIgnore() {
		const modalContext = await this.getContext(UMB_MODAL_MANAGER_CONTEXT);
		const confirmContext = modalContext?.open(this, UMB_CONFIRM_MODAL, {
			data: {
				headline: this.localize.termOrDefault('uSync_legacyIgnoreTitle', 'Ignore legacy files'),
				content: html`${this.localize.termOrDefault('uSync_legacyIgnoreContent', 'Are you sure you want to ignore the files in the legacy uSync folder?')}`,
				color: 'danger',
				confirmLabel: this.localize.termOrDefault('uSync_legacyIgnoreConfirm', 'Ignore'),
			},
		});

		confirmContext
			?.onSubmit()
			.then(async () => {
				await this.#actionContext?.ignoreLegacy();
				window.location.reload();
			})
			.catch(() => {
				console.log('ignore cancelled by user');
			});
	}

	render() {
		return html`<umb-body-layout>
			${this.renderLegacyNote()} ${this.renderActions()}
		</umb-body-layout>`;
	}

	renderLegacyNote() {
		return html` <uui-box
			headline=${this.localize.termOrDefault('uSync_legacyFilesHeadline', 'Legacy uSync files detected')}>
			<p>
				<umb-localize key="uSync_legacyFound" .args=${[this._legacy?.legacyFolder ?? '']}
					>uSync has found an old uSync folder</umb-localize
				>
			</p>
			${this.renderLegacyTypes(this._legacy?.legacyTypes)}
		</uui-box>`;
	}

	renderLegacyTypes(legacyTypes: Array<string> | undefined) {
		if (legacyTypes == undefined || legacyTypes.length == 0) {
			return nothing;
		}

		const legacyTypeHtml = legacyTypes.map((datatype) => {
			return html`<li>${datatype}</li>`;
		});

		return html`
			<div>
				<h3>
					${this.localize.termOrDefault('uSync_legacyObsoleteHeadline', 'Obsolete DataTypes')}
				</h3>
				<p>
					${this.localize.termOrDefault(
						'uSync_legacyObsoleteIntro',
						'The following DataTypes - found in the legacy folder - are no longer supported in Umbraco 14+ and will need to be converted.',
					)}
				</p>
				<ul>
					${legacyTypeHtml}
				</ul>
				<p>
					<umb-localize key="uSync_legacyConvert"
						>You can convert these DataTypes using uSync.Migrations</umb-localize
					>
				</p>
			</div>
		`;
	}

	renderActions() {
		return html`
			<div class="legacy-actions">
				<uui-box>
					<div class="actions">
						<uui-button
							label=${this.localize.termOrDefault(
								'uSync_legacyOverwrite',
								'Overwrite folder',
								this._legacy?.latestVersion,
							)}
							color="positive"
							look="primary"
							@click=${this.#onCopy}></uui-button>
						<p>
							${this.localize.termOrDefault(
								'uSync_legacyOverwriteDesc',
								'Copy the contents of the legacy folder to the new folder',
								this._legacy?.latestFolder,
							)}
						</p>
					</div>
				</uui-box>

				<uui-box>
					<div class="actions">
						<uui-button
							label=${this.localize.termOrDefault('uSync_legacyIgnore', 'Ignore legacy folder')}
							color="warning"
							look="primary"
							@click=${this.#onIgnore}></uui-button>
						<p>
							${this.localize.termOrDefault(
								'uSync_legacyIgnoreDesc',
								'Ignore the legacy folder and continue',
							)}
						</p>
					</div>
				</uui-box>
			</div>
		`;
	}

	static styles = css`
		uui-box {
			margin-bottom: var(--uui-size-3);
		}

		.legacy-actions {
			display: flex;
			gap: var(--uui-size-space-4);
			justify-content: space-between;
		}

		.legacy-actions uui-box {
			flex-basis: 50%;
		}

		.legacy-actions .actions {
			display: flex;
			flex-direction: column;
			align-items: center;
		}

		uui-button {
			font-size: var(--uui-type-h5-size);
		}
	`;
}

export default SyncLegacyFilesElement;
