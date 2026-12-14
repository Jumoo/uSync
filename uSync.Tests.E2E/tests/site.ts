import { existsSync } from 'fs';
import { dirname, join } from 'path';
import { fileURLToPath } from 'url';

// Some tests put their own files in the site's uSync folder. That works on the
// local uSyncSource.Site, and on a throwaway test site, whose folder
// Invoke-TestSiteE2E passes in UMBRACO_SITE_PATH. On any other site set with
// UMBRACO_URL there is no folder, and those tests skip.
const root = dirname(fileURLToPath(import.meta.url));
const site = process.env.UMBRACO_SITE_PATH ?? (process.env.UMBRACO_URL ? undefined : join(root, '../../uSyncSource.Site'));

export const syncFolder = site ? join(site, 'uSync/v19') : '';
export const canWriteFixtures = !!site && existsSync(syncFolder);
