# VSCode Go To Diagnostic

Go to the previous or next diagnostic within the file, without any popups, prioritizing the highest severity.

The extension adds the following commands:

- `goToDiagnostic.nextDiagnosticWithoutPopup`: Go to Next Diagnostic (No Popup)
- `goToDiagnostic.previousDiagnosticWithoutPopup`: Go to Previous Diagnostic (No Popup)

It’s up to you to add keyboard shortcuts for them (or use the command palette).

## Install

I have not put this on the VSCode Marketplace, so you need to download a `.vsix` file from the [releases](https://github.com/lydell/vscode-go-to-diagnostic/releases) page and open it in VSCode.

## Build

```
npx @vscode/vsce package
```
