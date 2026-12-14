import { runAppleScript } from "@raycast/utils";
import { markdownLinkTitle } from "./page-title";

/** Failure while reading the frontmost Notion window. The message is shown as-is by the copy command. */
export class NotionPageReadError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "NotionPageReadError";
  }
}

export type NotionPageLink = {
  /** Link text. Square brackets are escaped, and the workspace name is omitted unless requested. */
  title: string;
  /** Page URL with Notion's `source` tracking parameter removed. */
  url: string;
  /** Markdown link in `[title](url)` form. */
  markdownLink: string;
};

/**
 * Reads the frontmost Notion desktop window via the same AppleScript the copy command uses.
 * Notion's copy-link shortcut writes the URL to the clipboard; the caller saves and restores it.
 */
export async function readFrontmostNotionPage(): Promise<{ windowTitle: string; url: string }> {
  const script = `
      tell application "Notion"
        activate
      end tell

      tell application "System Events"
        tell process "Notion"
          -- Get window title (works for both fullscreen and normal windows)
          set windowTitle to ""
          try
            set windowElements to (every UI element whose role is "AXWindow")
            repeat with elem in windowElements
              try
                set elemTitle to value of attribute "AXTitle" of elem
                if elemTitle is not "" then
                  set windowTitle to elemTitle
                  exit repeat
                end if
              end try
            end repeat
          end try
          
          -- Explicitly focus the window
          try
            perform action "AXRaise" of front window
          on error
            -- Ignore error for fullscreen display
          end try
          
          delay 0.2
          
          -- Copy URL with Cmd + L
          keystroke "l" using command down
          delay 0.3
          set linkUrl to the clipboard as text
          
          return windowTitle & "|||" & linkUrl
        end tell
      end tell
    `;

  const result = await runAppleScript(script);

  // Validate separator exists exactly once
  const separatorCount = (result.match(/\|\|\|/g) || []).length;
  if (separatorCount !== 1) {
    throw new NotionPageReadError("Failed to parse Notion page information. Please try again.");
  }

  const parts = result.split("|||");
  const windowTitle = parts[0];
  const linkUrl = parts[1];

  // URL validation
  if (!linkUrl || !linkUrl.includes("notion.com")) {
    throw new NotionPageReadError("Failed to copy Notion link. Please try again.");
  }

  // Remove tracking query parameter
  const url = new URL(linkUrl);
  url.searchParams.delete("source");

  return { windowTitle, url: url.toString() };
}

/** Builds the Markdown link, honoring Include Workspace Name. */
export function notionPageLink(windowTitle: string, url: string, includeWorkspaceName: boolean): NotionPageLink {
  const title = markdownLinkTitle(windowTitle, includeWorkspaceName);
  return {
    title,
    url,
    markdownLink: `[${title}](${url})`,
  };
}
