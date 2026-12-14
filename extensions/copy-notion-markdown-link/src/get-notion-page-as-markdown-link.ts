import { showHUD, Clipboard, getFrontmostApplication, closeMainWindow, getPreferenceValues } from "@raycast/api";
import { NotionPageReadError, notionPageLink, readFrontmostNotionPage } from "./read-notion-page";

export default async function main() {
  try {
    // Check if Notion is the frontmost application
    const frontmostApp = await getFrontmostApplication();
    if (frontmostApp.name !== "Notion") {
      await showHUD(`Please open Notion (current: ${frontmostApp.name})`);
      return;
    }

    // Close Raycast window immediately
    await closeMainWindow();

    // Wait for Raycast to fully close
    await new Promise((resolve) => setTimeout(resolve, 200));

    // Save current clipboard content
    const previousClipboard = await Clipboard.readText();

    let windowTitle: string;
    let cleanedUrl: string;
    try {
      ({ windowTitle, url: cleanedUrl } = await readFrontmostNotionPage());
    } catch (error) {
      if (error instanceof NotionPageReadError) {
        await showHUD(error.message);
        if (previousClipboard) {
          await Clipboard.copy(previousClipboard);
        }
        return;
      }
      throw error;
    }

    const { includeWorkspaceName } = getPreferenceValues<Preferences>();
    const { markdownLink } = notionPageLink(windowTitle, cleanedUrl, includeWorkspaceName);

    await Clipboard.copy(markdownLink);

    await showHUD(`Copied: ${markdownLink}`);
  } catch (error) {
    await showHUD(`No Notion page link detected: ${error instanceof Error ? error.message : String(error)}`);
  }
}
