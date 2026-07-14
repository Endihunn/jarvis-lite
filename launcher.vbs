Set WshShell = CreateObject("WScript.Shell")
Set FSO = CreateObject("Scripting.FileSystemObject")
userProfile = WshShell.ExpandEnvironmentStrings("%USERPROFILE%")
projectPath = userProfile & "\.gemini\antigravity\scratch\personal-assistant"

' Prefer local Electron from this project. EduTrack remains only as fallback.
localElectronExe = projectPath & "\node_modules\electron\dist\electron.exe"
sharedElectronExe = userProfile & "\EduTrack-Desktop\node_modules\electron\dist\electron.exe"
If FSO.FileExists(localElectronExe) Then
  electronExe = localElectronExe
Else
  electronExe = sharedElectronExe
End If
' Keep the durable store on the mounted Google Drive requested for this app.
' If Drive is offline, fall back to LocalAppData instead of creating a fake
' "Google Drive" folder under the user profile.
driveRoot = "G:\Mi unidad"
If FSO.FolderExists(driveRoot) Then
  dataDir = driveRoot & "\mis apps\Jarvis Lite Data"
Else
  dataDir = WshShell.ExpandEnvironmentStrings("%LOCALAPPDATA%") & "\JarvisLite\data"
End If
WshShell.Environment("PROCESS")("JARVIS_LITE_DATA_DIR") = dataDir

' Change working directory to ensure local config file is loaded
WshShell.CurrentDirectory = projectPath

' electron-main.js arranca node server.js por su cuenta si el puerto 8081 esta libre,
' y abre la ventana frameless con titlebar y botones HUD propios.
' OJO: estilo de ventana 1 (normal) — con 0 (hidden) Electron hereda SW_HIDE
' y la ventana nunca se muestra.
WshShell.Run """" & electronExe & """ """ & projectPath & "\electron-main.js""", 1, False

' --- Fallback anterior (Edge app mode, ventana con marco nativo) ---
' WshShell.Run "node server.js", 0, False
' WScript.Sleep 1000
' WshShell.Run "msedge --app=http://localhost:8081/", 1, False
