# Who can use uSync

**Treat access to uSync as a privileged permission.** Only give it to people, and API users, you
would trust with the Settings section.

## What gives access

A user can use uSync when one of their user groups has either of these sections:

- **Settings**
- **uSync** (`usync.section`), the section uSync adds when `uSync:Settings:MoveToSection` is `true`

Either one gives access to the uSync dashboard and to the uSync API. There is no read-only level.

## What it allows

uSync does not check the user's other Umbraco permissions, item by item, when it imports. Someone
with only the uSync section can:

- import everything in the site's uSync folder, including document types, data types, templates,
  webhooks, content and media, even where they couldn't edit those in Umbraco themselves
- export the site to the uSync folder, and clean that folder first
- see uSync's reports, history and settings

An import can overwrite or delete what is on the site, and templates contain Razor code that runs
on the server. So anyone who can also change the files in the uSync folder, for example through
source control or a deployment, can change anything that uSync imports.

## What needs an administrator

Uploading a zip to import, and downloading the uSync folder as a zip, need a user in the
Administrators group.

## API users

The same rules apply to Umbraco API users. A pipeline that only reads the
[startup import status](startup-import-status.md) still needs access to uSync, and its credentials
can also run imports and exports. Create an API user just for that pipeline, don't add it to the
Administrators group, and store its client secret as you would an administrator's password.
