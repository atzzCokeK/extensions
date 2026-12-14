# Copy Notion Markdown Link Changelog

## [AI tool for the current Notion page] - {PR_MERGE_DATE}

- Add an AI tool that returns the Markdown link for the Notion page open in the Notion desktop app.
- The tool uses the same page lookup as Copy as Markdown Link and the Include Workspace Name preference (off by default).
- Share that preference between the copy command and the AI tool. If you had turned it on for the command, turn it on again in the extension preferences.

## [Omit workspace name from link title] - 2026-12-11

- Exclude the trailing Notion workspace name from the copied Markdown link title by default.
- Add an Include Workspace Name preference to keep the workspace name in the link text.

## [Support notion.com domain] - 2026-06-15

- Fix URL validation to accept `notion.com`, as Notion migrated to the new domain.

## [Remove tracking query parameter] - 2026-04-23

- Remove `source=copy_link` tracking query parameter from copied Notion URLs to produce cleaner markdown links.

## [Initial Version] - 2025-11-04
