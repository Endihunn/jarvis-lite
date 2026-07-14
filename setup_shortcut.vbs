Set WshShell = CreateObject("WScript.Shell")
userProfile = WshShell.ExpandEnvironmentStrings("%USERPROFILE%")
projectPath = userProfile & "\.gemini\antigravity\scratch\personal-assistant"
strDesktop = WshShell.SpecialFolders("Desktop")

Set oMyShortcut = WshShell.CreateShortcut(strDesktop & "\Jarvis Lite.lnk")
oMyShortcut.TargetPath = "wscript.exe"
' Pass the VBS launcher path as an argument to wscript
oMyShortcut.Arguments = """" & projectPath & "\launcher.vbs"""
oMyShortcut.WorkingDirectory = projectPath
oMyShortcut.Description = "Asistente Jarvis Lite"
oMyShortcut.IconLocation = projectPath & "\favicon.ico"
oMyShortcut.Save

WScript.Echo "Acceso directo creado con exito en tu Escritorio de Windows."
