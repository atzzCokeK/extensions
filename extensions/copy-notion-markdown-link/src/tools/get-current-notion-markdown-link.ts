import { Clipboard, closeMainWindow, getPreferenceValues } from "@raycast/api";
import { runAppleScript } from "@raycast/utils";
import { NotionPageReadError, notionPageLink, readFrontmostNotionPage } from "../read-notion-page";

/**
 * Returns the Markdown link for the Notion page open in the frontmost Notion desktop window.
 * Call this when the user wants a link to the page they are viewing. Does not copy the link
 * to the clipboard. The link title omits the workspace name unless Include Workspace Name is enabled.
 * Requires the Notion desktop app; Notion in a browser cannot be read.
 */
export default async function getCurrentNotionMarkdownLink(): Promise<{
  title: string;
  url: string;
  markdownLink: string;
}> {
  const notionIsRunning = await runAppleScript(`
    tell application "System Events"
      return (name of processes) contains "Notion"
    end tell
  `);

  if (notionIsRunning.trim() !== "true") {
    throw new Error("The Notion desktop app is not running. Open the page in Notion, then try again.");
  }

  // Same focus handoff as the copy command, so Notion receives the copy-link shortcut.
  await closeMainWindow();
  await new Promise((resolve) => setTimeout(resolve, 200));

  const previousClipboard = await Clipboard.read();
  try {
    const { windowTitle, url } = await readFrontmostNotionPage();
    const { includeWorkspaceName } = getPreferenceValues<Preferences>();
    return notionPageLink(windowTitle, url, includeWorkspaceName);
  } catch (error) {
    if (error instanceof NotionPageReadError) {
      throw new Error(error.message);
    }
    throw new Error(`No Notion page link detected: ${error instanceof Error ? error.message : String(error)}`);
  } finally {
    if (previousClipboard.text || previousClipboard.file || previousClipboard.html) {
      await Clipboard.copy(previousClipboard);
    } else {
      await Clipboard.clear();
    }
  }
}
