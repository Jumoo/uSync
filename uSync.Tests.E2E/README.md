# uSync end-to-end tests

Playwright tests that drive the uSync backoffice in a real Umbraco site.

These run locally only. They are not part of the GitHub workflows, because the
test sites they run against are not in the repo.

## What runs

- `@smoke`: the uSync dashboard and its views open, and every group shows its
  actions.
- Reports: a report runs, and its results can be searched.
- `@import`: a dictionary item goes in through a uSync file. It is reported,
  imported, then changed in the file and imported again, and the value is
  checked in Umbraco each time. The item and its files are removed afterwards.
  This imports the whole Content group on the site it runs against.
- Previews of new data types, content types and pages, and of changed content.

The import and preview tests write files into the site's uSync folder, so they
run against `uSyncSource.Site` or a throwaway test site, and skip on any other
site. The content previews also need the starter kit's About and Contact pages.

Every test fails on a browser console error or on a uSync API call that
returns 400 or above (`tests/fixtures.ts`).

## On a throwaway test site

`Invoke-TestSiteE2E` in the JumooTestSites module (jumoo-context) makes a test
site, boots it on an in-memory database, runs these tests against it and
deletes it. It passes the site's folder in `UMBRACO_SITE_PATH`:

```powershell
Import-Module C:\Source\Jumoo\.context\scripts\JumooTestSites
Invoke-TestSiteE2E -TestsPath (Resolve-Path .) -UmbracoVersion 17.9.0 `
  -Packages 'uSync' -LocalPackages C:\Source\Testing\_packages\uSync
```

`-LocalPackages` is a folder of packages packed from this branch. Test sites
sign the browser in by themselves, so no password is needed.

## Setup

From the repo root:

    npm run install-e2e

## Running

    npm run test-e2e

With no configuration the tests start `uSyncSource.Site` on
`https://localhost:44398` (or reuse it when it is already running). When the
site shows the login form, the tests sign in as the unattended install user, read from the
`UMBRACO__CMS__UNATTENDED__UNATTENDEDUSEREMAIL` and
`UMBRACO__CMS__UNATTENDED__UNATTENDEDUSERPASSWORD` environment variables.

To test another site or sign in as a different user, copy `.env.example` to
`.env` and set the values there.

From this folder, `npm run test:ui` opens the Playwright UI and
`npm run report` shows the last HTML report.
