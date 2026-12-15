import { css, customElement, html, nothing, unsafeHTML } from '@umbraco-cms/backoffice/external/lit';
import { escapeHTML } from '@umbraco-cms/backoffice/utils';
import { UmbModalBaseElement, UmbModalToken } from '@umbraco-cms/backoffice/modal';
import { SyncLegacyCheckResponse } from '@jumoo/uSync';

@customElement('usync-legacy-modal')
export class uSyncLegacyModalElement extends UmbModalBaseElement<
	SyncLegacyCheckResponse,
	string
> {
	#onClose() {
		this.modalContext?.reject();
	}

	render() {
		return html`
			<umb-body-layout
				headline=${this.localize.termOrDefault('uSync_legacyHeadline', 'Legacy uSync folder detected')}>
				<div class="content">
					${this.renderLegacyFolder(this.data?.legacyFolder)}
					${this.renderLegacyTypes(this.data?.legacyTypes)} ${this.renderCopy()}
				</div>
				<div slot="actions">
					<uui-button
						id="cancel"
						label=${this.localize.term('general_close')}
						@click=${this.#onClose}>
						${this.localize.term('general_close')}
					</uui-button>
				</div>
			</umb-body-layout>
		`;
	}

	renderLegacyFolder(folder: string | null | undefined) {
		return folder === undefined || folder === null
			? nothing
			: html`<umb-localize key="uSync_legacyInfo" .args=${[folder]}
					>uSync has found a legacy uSync folder</umb-localize
				>`;
	}

	renderLegacyTypes(legacyTypes: Array<string> | undefined) {
		if (legacyTypes == undefined || legacyTypes.length == 0) {
			return nothing;
		}

		// the term holds the <ul>, so the list items go in as HTML, with the names escaped.
		const legacyTypeHtml = legacyTypes
			.map((datatype) => `<li>${escapeHTML(datatype)}</li>`)
			.join('');

		return html`<div>
			${unsafeHTML(
				this.localize.termOrDefault('uSync_legacyObsolete', 'Obsolete DataTypes', legacyTypeHtml),
			)}
		</div>`;
	}

	renderCopy() {
		return html`<umb-localize
			key="uSync_legacyCopy"
			.args=${[this.data?.legacyFolder ?? '', this.data?.latestFolder ?? '']}
			>Copy to uSync folder</umb-localize
		>`;
	}

	static styles = css`
		.content {
			margin: -10px 0;
		}

		em {
			color: var(--uui-color-positive);
		}
	`;
}

export default uSyncLegacyModalElement;

export const USYNC_LEGACY_MODAL = new UmbModalToken<SyncLegacyCheckResponse, string>(
	'usync.legacy.modal',
	{
		modal: {
			type: 'dialog',
			size: 'small',
		},
	},
);
