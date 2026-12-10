$ErrorActionPreference = 'Stop'
Push-Location $PSScriptRoot
try {
    tar.exe -a -cf extension.zip -C extension-chrome manifest.json background.js content.js popup.html popup.js privacy.html icons/icon16.png icons/icon48.png icons/icon128.png
    if ($LASTEXITCODE -ne 0) { throw 'No se pudo empaquetar la extensión.' }
    $compiler = "$env:WINDIR/Microsoft.NET/Framework64/v4.0.30319/csc.exe"
    & $compiler /nologo /target:winexe /codepage:65001 /out:Instalar-Shaak4VR.exe /win32icon:Shaak4VR.ico /r:System.Windows.Forms.dll /r:System.Drawing.dll /r:System.IO.Compression.dll /r:System.IO.Compression.FileSystem.dll /resource:extension.zip /resource:Chrome.png /resource:Firefox.png /resource:actividad.txt /resource:permisos.txt Instalador.cs
    if ($LASTEXITCODE -ne 0) { throw 'No se pudo compilar el instalador.' }
} finally {
    Pop-Location
}

