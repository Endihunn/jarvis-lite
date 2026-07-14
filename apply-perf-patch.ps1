<#
  apply-perf-patch.ps1
  Aplica las optimizaciones de rendimiento de Jarvis Lite al app.js de OTRA
  instalacion. Quirurgico: reemplaza solo bloques exactos, idempotente
  (re-ejecutable sin doble-aplicar) y no destructivo (backup previo).

  Cambios:
    1. Pausa el canvas (rAF) cuando la ventana esta oculta/minimizada.
    2. Pausa el polling al servidor cuando esta oculta; poll inmediato al volver.
    3. Cap de particulas del tema 'stark' 70 -> 60.
    4. Throttle del bucle de animacion a ~30fps.
    5. Cache de gradiente del tema 'stark' (sprites pre-renderizados).

  Uso:
    .\apply-perf-patch.ps1 -Path "C:\ruta\a\personal-assistant\app.js"
    .\apply-perf-patch.ps1 -Path "...\app.js" -WhatIf   # simula, no escribe
#>

[CmdletBinding(SupportsShouldProcess = $true)]
param(
  [Parameter(Mandatory = $true)]
  [string]$Path
)

$ErrorActionPreference = 'Stop'

if ((Split-Path $Path -Leaf).ToLower() -ne 'app.js') {
  Write-Host "ADVERTENCIA: el archivo no se llama app.js ($Path)." -ForegroundColor Yellow
}

# Leer y normalizar: CRLF->LF y quitar espacios al final de cada linea, para
# que los bloques (que incluyen lineas en blanco) hagan match de forma estable.
# Intentamos leer directo (mas fiable que Test-Path en FS virtualizados).
try {
  $raw = [IO.File]::ReadAllText($Path)
} catch {
  Write-Host "ERROR: no se pudo leer el archivo: $Path" -ForegroundColor Red
  Write-Host "       $($_.Exception.Message)" -ForegroundColor DarkGray
  exit 1
}
$content = $raw -replace "`r`n", "`n"
$content = $content -replace "[ `t]+(?=`n)", ""
$original = $content

function Norm([string]$s) {
  ($s -replace "`r`n", "`n") -replace "[ `t]+(?=`n)", ""
}

# --- Definicion de los hunks (old -> new, con marcador de "ya aplicado") ---
$hunks = @()

# 1. Pausa del canvas + handler global de visibilitychange
$old1 = @'
    themeAnimationId = requestAnimationFrame(animate);
  }

  themeAnimationId = requestAnimationFrame(animate);
}
'@
$new1 = @'
    // No quemar CPU/bateria pintando cuando la ventana esta oculta o
    // minimizada: detener el bucle y reanudarlo al volver a ser visible.
    if (document.hidden) {
      themeAnimationId = null;
      return;
    }

    themeAnimationId = requestAnimationFrame(animate);
  }

  // Permite que el handler global de visibilitychange relance ESTE bucle
  // (con sus particulas) sin reconstruir todo el tema.
  resumeThemeAnimation = () => {
    if (!themeAnimationId && !document.hidden) {
      themeAnimationId = requestAnimationFrame(animate);
    }
  };

  themeAnimationId = requestAnimationFrame(animate);
}

// Handle de reanudacion del tema activo (lo setea initThemeAnimation).
let resumeThemeAnimation = null;
document.addEventListener('visibilitychange', () => {
  if (!document.hidden && typeof resumeThemeAnimation === 'function') {
    resumeThemeAnimation();
  }
});
'@
$hunks += [pscustomobject]@{ Name = '1/5 pausa canvas oculto'; Old = $old1; New = $new1; Marker = 'let resumeThemeAnimation = null;' }

# 2. Pausa del polling cuando esta oculto
$old2 = @'
    pollServerUpdates();
    fetchOpenClawStatus();
  });
  setInterval(pollServerUpdates, 4000);
'@
$new2 = @'
    pollServerUpdates();
    fetchOpenClawStatus();
  });
  // No sondear al servidor mientras la ventana esta oculta/minimizada: evita
  // despertar a node y leer disco cada 4s sin nadie mirando. Al volver a ser
  // visible se hace un poll inmediato para refrescar.
  setInterval(() => {
    if (document.hidden) return;
    pollServerUpdates();
  }, 4000);
  document.addEventListener('visibilitychange', () => {
    if (!document.hidden) pollServerUpdates();
  });
'@
$hunks += [pscustomobject]@{ Name = '2/5 pausa polling oculto'; Old = $old2; New = $new2; Marker = 'if (document.hidden) return;' }

# 3. Cap de particulas stark 70 -> 60
$old3 = 'const count = Math.min(70, Math.round((width * height) / 26000));'
$new3 = 'const count = Math.min(60, Math.round((width * height) / 26000));'
$hunks += [pscustomobject]@{ Name = '3/5 cap particulas 60'; Old = $old3; New = $new3; Marker = 'Math.min(60, Math.round((width * height) / 26000))' }

# 4. Throttle ~30fps
$old4 = @'
  let waveTime = 0;

  function animate() {
    const w = canvas.width;
    const h = canvas.height;
'@
$new4 = @'
  let waveTime = 0;
  let themeFrame = 0;

  function animate() {
    // Throttle ~30fps: pintar 1 de cada 2 frames. A opacity 0.16 es
    // imperceptible y baja el costo de dibujo a la mitad.
    themeFrame = (themeFrame + 1) & 1;
    if (themeFrame) {
      themeAnimationId = requestAnimationFrame(animate);
      return;
    }
    const w = canvas.width;
    const h = canvas.height;
'@
$hunks += [pscustomobject]@{ Name = '4/5 throttle 30fps'; Old = $old4; New = $new4; Marker = 'let themeFrame = 0;' }

# 5a. Constructor de sprites de halo (cache de gradiente)
$old5a = @'
  // Setup particles/state based on theme
  let particles = [];
'@
$new5a = @'
  // Setup particles/state based on theme
  let particles = [];

  // Sprites de halo pre-renderizados (tema stark). Se construyen UNA vez en
  // vez de crear un createRadialGradient por particula por frame (~1800/s).
  // El falloff es el mismo gradiente radial; globalAlpha reproduce el brillo.
  let glowSpriteAmber = null;
  let glowSpriteCyan = null;
  function buildGlowSprite(rgb) {
    const s = 64;
    const spr = document.createElement('canvas');
    spr.width = spr.height = s;
    const g2 = spr.getContext('2d');
    const grad = g2.createRadialGradient(s / 2, s / 2, 0, s / 2, s / 2, s / 2);
    grad.addColorStop(0, `rgba(${rgb}, 1)`);
    grad.addColorStop(1, `rgba(${rgb}, 0)`);
    g2.fillStyle = grad;
    g2.fillRect(0, 0, s, s);
    return spr;
  }
'@
$hunks += [pscustomobject]@{ Name = '5a/5 constructor sprites'; Old = $old5a; New = $new5a; Marker = 'function buildGlowSprite(rgb)' }

# 5b. Construir sprites al entrar al tema stark
$old5b = '    // Holographic neural mesh: drifting data nodes that wire up when close.'
$new5b = @'
    // Holographic neural mesh: drifting data nodes that wire up when close.
    glowSpriteAmber = buildGlowSprite('255, 179, 71');
    glowSpriteCyan = buildGlowSprite('120, 240, 255');
'@
$hunks += [pscustomobject]@{ Name = '5b/5 build sprites stark'; Old = $old5b; New = $new5b; Marker = "glowSpriteAmber = buildGlowSprite('255, 179, 71');" }

# 5c. Usar drawImage en vez de gradiente vivo por particula
$old5c = @'
        const col = p.bright ? '255, 179, 71' : '120, 240, 255';

        const g = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, radius * 4);
        g.addColorStop(0, `rgba(${col}, ${glow})`);
        g.addColorStop(1, 'rgba(0,0,0,0)');
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(p.x, p.y, radius * 4, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = `rgba(${col}, ${Math.min(1, glow + 0.3)})`;
'@
$new5c = @'
        const col = p.bright ? '255, 179, 71' : '120, 240, 255';

        // Halo desde sprite cacheado (cero allocs/frame). globalAlpha=glow
        // reproduce el brillo central del antiguo gradiente vivo.
        const halo = radius * 4;
        const sprite = p.bright ? glowSpriteAmber : glowSpriteCyan;
        ctx.globalAlpha = glow;
        ctx.drawImage(sprite, p.x - halo, p.y - halo, halo * 2, halo * 2);
        ctx.globalAlpha = 1;

        ctx.fillStyle = `rgba(${col}, ${Math.min(1, glow + 0.3)})`;
'@
$hunks += [pscustomobject]@{ Name = '5c/5 drawImage halo'; Old = $old5c; New = $new5c; Marker = 'ctx.drawImage(sprite, p.x - halo' }

# --- Aplicar ---
$applied = 0; $already = 0; $failed = 0
Write-Host "`nParcheando: $Path`n" -ForegroundColor Cyan

foreach ($h in $hunks) {
  $oldN = Norm $h.Old
  $newN = Norm $h.New
  if ($content.Contains($h.Marker)) {
    Write-Host ("  [ya] {0}" -f $h.Name) -ForegroundColor DarkGray
    $already++
  }
  elseif ($content.Contains($oldN)) {
    $content = $content.Replace($oldN, $newN)
    Write-Host ("  [OK] {0}" -f $h.Name) -ForegroundColor Green
    $applied++
  }
  else {
    Write-Host ("  [!!] {0}  -- bloque original NO encontrado (revisar manual)" -f $h.Name) -ForegroundColor Red
    $failed++
  }
}

Write-Host ("`nResumen: {0} aplicados, {1} ya estaban, {2} no encontrados." -f $applied, $already, $failed)

if ($applied -eq 0) {
  Write-Host "Sin cambios que escribir." -ForegroundColor Yellow
  exit ([int]($failed -gt 0))
}

# Backup + escritura (respeta -WhatIf)
$stamp = Get-Date -Format 'yyyyMMdd-HHmmss'
$backup = "$Path.bak-$stamp"
if ($PSCmdlet.ShouldProcess($Path, "backup -> $backup y escribir parche")) {
  Copy-Item -LiteralPath $Path -Destination $backup -Force
  $utf8NoBom = New-Object System.Text.UTF8Encoding($false)
  [IO.File]::WriteAllText($Path, $content, $utf8NoBom)
  Write-Host "Backup: $backup" -ForegroundColor Cyan
  Write-Host "Escrito: $Path" -ForegroundColor Cyan

  # Validacion de sintaxis si node esta disponible
  $node = (Get-Command node -ErrorAction SilentlyContinue)
  if ($node) {
    & $node.Source --check $Path
    if ($?) {
      Write-Host "node --check: app.js OK" -ForegroundColor Green
    } else {
      Write-Host "node --check FALLO. Restaurando backup..." -ForegroundColor Red
      Copy-Item -LiteralPath $backup -Destination $Path -Force
      Write-Host "Restaurado desde $backup" -ForegroundColor Yellow
      exit 1
    }
  } else {
    Write-Host "node no encontrado en PATH; omitida la validacion de sintaxis." -ForegroundColor DarkGray
  }
  Write-Host "`nListo. Recarga la ventana de Jarvis Lite (Ctrl+R) para activar." -ForegroundColor Green
}
