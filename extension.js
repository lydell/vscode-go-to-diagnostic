const vscode = require('vscode');

function getHighestSeverityDiagnostics(diagnostics) {
  for (let severity = 0; severity <= 3; severity++) {
    const filtered = diagnostics.filter(d => d.severity === severity);
    if (filtered.length > 0) return filtered;
  }
  return [];
}

function activate(context) {
  context.subscriptions.push(
    vscode.commands.registerCommand(
      'goToDiagnostic.nextDiagnosticWithoutPopup',
      async function () {
        const editor = vscode.window.activeTextEditor;
        if (!editor) return;

        const document = editor.document;
        const position = editor.selection.active;

        const allDiagnostics = vscode.languages.getDiagnostics(document.uri);
        const diagnosticsBySeverity = getHighestSeverityDiagnostics(allDiagnostics);
        const diagnostics = diagnosticsBySeverity
          .filter(d => !d.range.contains(position) && d.range.start.isAfter(position))
          .sort((a, b) => a.range.start.compareTo(b.range.start));

        if (diagnostics.length === 0) {
          vscode.window.setStatusBarMessage('No next diagnostic', 2000);
          return;
        }

        const next = diagnostics[0];
        const nextPos = next.range.start;

        editor.selection = new vscode.Selection(nextPos, nextPos);

        const visibleRange = editor.visibleRanges[0];
        if (!visibleRange.contains(nextPos)) {
          editor.revealRange(next.range, vscode.TextEditorRevealType.InCenter);
        }
      }
    ),

    vscode.commands.registerCommand(
      'goToDiagnostic.previousDiagnosticWithoutPopup',
      async function () {
        const editor = vscode.window.activeTextEditor;
        if (!editor) return;

        const document = editor.document;
        const position = editor.selection.active;

        const allDiagnostics = vscode.languages.getDiagnostics(document.uri);
        const diagnosticsBySeverity = getHighestSeverityDiagnostics(allDiagnostics);
        const diagnostics = diagnosticsBySeverity
          .filter(d => d.range.start.isBefore(position))
          .sort((a, b) => b.range.start.compareTo(a.range.start)); // reverse order

        if (diagnostics.length === 0) {
          vscode.window.setStatusBarMessage('No previous diagnostic', 2000);
          return;
        }

        const prev = diagnostics[0];
        const prevPos = prev.range.start;

        editor.selection = new vscode.Selection(prevPos, prevPos);

        const visibleRange = editor.visibleRanges[0];
        if (!visibleRange.contains(prevPos)) {
          editor.revealRange(prev.range, vscode.TextEditorRevealType.InCenter);
        }
      }
    )
  );
}

function deactivate() {}

module.exports = {
  activate,
  deactivate
};
