// The module 'vscode' contains the VS Code extensibility API
// Import the module and reference it with the alias vscode in your code below
import * as vscode from 'vscode';

// This method is called when your extension is activated
// Your extension is activated the very first time the command is executed
export function activate(context: vscode.ExtensionContext) {
	const statusBarItem = vscode.window.createStatusBarItem(vscode.StatusBarAlignment.Left);
	statusBarItem.text = "$(circle-filled) NavMode";
	statusBarItem.command = 'nav-mode-toggle'; //toggles navmode

	let isNavMode = false;

	const toggleCommand = vscode.commands.registerCommand('nav-mode-toggle',async() =>{
		isNavMode = !isNavMode
		const editor = vscode.window.activeTextEditor;
		//this allows me to share the navmode context with the package.json
		await vscode.commands.executeCommand('setContext', 'myExt.isNavMode', isNavMode);
		if (isNavMode){
			statusBarItem.show();
			vscode.window.setStatusBarMessage('Nav Mode On',2000); 
			if(editor) editor.options.cursorStyle = vscode.TextEditorCursorStyle.Block;
		}
		else{
			statusBarItem.hide();
			vscode.window.setStatusBarMessage('Nav Mode OFF', 2000);
			if(editor) editor.options.cursorStyle = vscode.TextEditorCursorStyle.Line;
		
		}

	});
	context.subscriptions.push(toggleCommand);
	vscode.window.onDidChangeActiveTextEditor(editor =>{
		if(editor) {
			editor.options.cursorStyle = isNavMode
			? vscode.TextEditorCursorStyle.Block :
			vscode.TextEditorCursorStyle.Line;
		}
	},null,context.subscriptions);

	const blockTyping = vscode.commands.registerCommand('myExt.blockTyping', () => {
		// Intentionally swallow typed characters while in nav mode.
	});
	context.subscriptions.push(blockTyping);

	const noop = vscode.commands.registerCommand('myExt.noop', () => {
		// Intentionally do nothing.
	});
	context.subscriptions.push(noop);

	// const left  = vscode.commands.registerCommand('moveLeft', () =>{
		
	// })
	// context.subscriptions.push(startOfWork);
	// const disposable = vscode.commands.registerCommand('henry-m-keybinds.henryKeybinds', () => {
	// 	// The code you place here will be executed every time your command is executed
	// 	// Display a message box to the user
	// 	vscode.window.showInformationMessage('Henry, your keybinds are active');
	// });

	// context.subscriptions.push(disposable);
}

// This method is called when your extension is deactivated
export function deactivate() {}
