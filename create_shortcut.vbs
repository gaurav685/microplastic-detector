' ============================================================
' MicroPlastic Detector - Desktop Shortcut Creator
' Creates a robust shortcut that works regardless of where
' the project folder is located.
' ============================================================

Set WshShell = CreateObject("WScript.Shell")
Set objFSO = CreateObject("Scripting.FileSystemObject")

' Resolve the project folder (where this script lives)
strProjectDir = objFSO.GetParentFolderName(WScript.ScriptFullName)
strBatPath    = objFSO.BuildPath(strProjectDir, "start_app.bat")
strIconPath   = objFSO.BuildPath(strProjectDir, "frontend\icon.ico")

' Desktop path (works for any user on any machine)
strDesktop = WshShell.SpecialFolders("Desktop")
strLnkPath = objFSO.BuildPath(strDesktop, "MicroPlastic Detector.lnk")

' Create the shortcut
Set oLink = WshShell.CreateShortcut(strLnkPath)
oLink.TargetPath       = strBatPath
oLink.WorkingDirectory  = strProjectDir
oLink.Description       = "Launch MicroPlastic Detector - AI-Powered Microplastic Analysis"
oLink.WindowStyle       = 7  ' Minimized — the console stays out of the way

' Use our icon if it exists, otherwise fall back to system icon
If objFSO.FileExists(strIconPath) Then
    oLink.IconLocation = strIconPath
Else
    oLink.IconLocation = "shell32.dll, 14"  ' Globe icon fallback
End If

oLink.Save

WScript.Echo "Desktop shortcut created successfully!" & vbCrLf & _
             "Location: " & strLnkPath & vbCrLf & _
             "Target:   " & strBatPath
