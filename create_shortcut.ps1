$WshShell = New-Object -ComObject WScript.Shell
$DesktopPath = [Environment]::GetFolderPath('Desktop')
$ShortcutPath = Join-Path $DesktopPath 'MicroPlastic Detector.lnk'
$Shortcut = $WshShell.CreateShortcut($ShortcutPath)
$Shortcut.TargetPath = 'C:\Users\gmalh\OneDrive\Desktop\microplastic-detection\start_app.bat'
$Shortcut.WorkingDirectory = 'C:\Users\gmalh\OneDrive\Desktop\microplastic-detection'
$Shortcut.Description = 'Launch MicroPlastic Detector - AI-Powered Microplastic Analysis'
$Shortcut.IconLocation = 'shell32.dll,13'
$Shortcut.Save()
Write-Host 'Desktop shortcut created successfully at:' $ShortcutPath
