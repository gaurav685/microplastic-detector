Set objShell = CreateObject("WScript.Shell")
strPath = WScript.ScriptFullName
Set objFSO = CreateObject("Scripting.FileSystemObject")
strFolder = objFSO.GetParentFolderName(strPath)

' Run the batch file hidden
objShell.Run "cmd /c """ & strFolder & "\start_app.bat""", 0, False
