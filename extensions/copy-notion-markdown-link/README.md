# Copy Notion Markdown Link

Copy the current Notion page as a Markdown link in the format `[title](url)`.

## Requirements

- macOS
- [Notion desktop app](https://www.notion.so/desktop) (does not work with browser version)
- Accessibility permissions for Raycast

## Features

- Works with both normal and fullscreen Notion windows
- Automatically extracts page title and URL
- Copies the page title without the trailing workspace name
- Escapes special characters in titles
- Preserves clipboard content on failure
- Raycast AI can return the same link for the page you are viewing

## Preferences

**Include Workspace Name** is off by default. It applies to both Copy as Markdown Link and the AI tool.

Notion's window title is the page title, then ` | `, then the workspace name. Links use the page title only. Turn this preference on to keep the workspace name in the link text.

The page title itself is preserved. A full-width pipe (`｜`) is not a separator, and an earlier `|` in the title stays. A window title with no ` | ` suffix is unchanged.

## Usage

1. Open a Notion page in the Notion desktop app
2. Trigger the extension via Raycast
3. The Markdown link is copied to your clipboard

**Example output:**
```markdown
[My Project Documentation](https://www.notion.so/My-Project-Documentation-abc123)
```

### Raycast AI

In Raycast AI, mention `@copy-notion-markdown-link` and ask for the page you are viewing. For example: "write a Slack progress note with a link to the Notion page I'm viewing."

The tool returns the Markdown link. It does not replace your clipboard. Notion must be running with the page open. The tool briefly focuses Notion so the page URL can be read, then the link comes back to the chat. Notion in a browser is not supported.

## Troubleshooting

If the extension doesn't work:
- For the copy command, make sure the Notion desktop app is the frontmost application
- For the AI tool, make sure the page is open in the Notion desktop app
- Check Raycast has Accessibility permissions in System Settings → Privacy & Security → Accessibility
- Verify you're on a valid Notion page (not settings or empty views)
