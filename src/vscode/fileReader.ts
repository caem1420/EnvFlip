import { workspace, window, Uri } from "vscode";

export async function readFileContent(fileUri: Uri) {
  try {
    const fileBytes = await workspace.fs.readFile(fileUri);
    const content = new TextDecoder("utf-8").decode(fileBytes);
    return content;
  } catch {
    window.showErrorMessage("Error leyendo archivo");
  }
}
