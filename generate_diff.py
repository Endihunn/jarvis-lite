# Genera apply-perf-patch.diff: diff unificado de las 5 optimizaciones.
# Lee el app.js YA parcheado, reconstruye el original (reverso NEW->OLD) y
# emite el diff a/app.js -> b/app.js con difflib.
import difflib, sys, os

APP = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'app.js')
OUT = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'apply-perf-patch.diff')

def norm(t):
    t = t.replace('\r\n', '\n')
    return '\n'.join(line.rstrip() for line in t.split('\n'))

with open(APP, 'r', encoding='utf-8') as f:
    patched = norm(f.read())

# (NEW, OLD) por hunk. NEW = como esta en el archivo; OLD = codigo original.
pairs = []

pairs.append(('''  // Setup particles/state based on theme
  let particles = [];

  // Sprites de halo pre-renderizados (tema stark). Se construyen UNA vez en
  // vez de crear un createRadialGradient por partícula por frame (~1800/s).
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
  }''', '''  // Setup particles/state based on theme
  let particles = [];'''))

pairs.append(('''    // Holographic neural mesh: drifting data nodes that wire up when close.
    glowSpriteAmber = buildGlowSprite('255, 179, 71');
    glowSpriteCyan = buildGlowSprite('120, 240, 255');''', '''    // Holographic neural mesh: drifting data nodes that wire up when close.'''))

pairs.append(('''    const count = Math.min(60, Math.round((width * height) / 26000));''',
              '''    const count = Math.min(70, Math.round((width * height) / 26000));'''))

pairs.append(('''  let waveTime = 0;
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
    const h = canvas.height;''', '''  let waveTime = 0;

  function animate() {
    const w = canvas.width;
    const h = canvas.height;'''))

pairs.append(('''        const col = p.bright ? '255, 179, 71' : '120, 240, 255';

        // Halo desde sprite cacheado (cero allocs/frame). globalAlpha=glow
        // reproduce el brillo central del antiguo gradiente vivo.
        const halo = radius * 4;
        const sprite = p.bright ? glowSpriteAmber : glowSpriteCyan;
        ctx.globalAlpha = glow;
        ctx.drawImage(sprite, p.x - halo, p.y - halo, halo * 2, halo * 2);
        ctx.globalAlpha = 1;

        ctx.fillStyle = `rgba(${col}, ${Math.min(1, glow + 0.3)})`;''',
              '''        const col = p.bright ? '255, 179, 71' : '120, 240, 255';

        const g = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, radius * 4);
        g.addColorStop(0, `rgba(${col}, ${glow})`);
        g.addColorStop(1, 'rgba(0,0,0,0)');
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(p.x, p.y, radius * 4, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = `rgba(${col}, ${Math.min(1, glow + 0.3)})`;'''))

pairs.append(('''    // No quemar CPU/batería pintando cuando la ventana está oculta o
    // minimizada: detener el bucle y reanudarlo al volver a ser visible.
    if (document.hidden) {
      themeAnimationId = null;
      return;
    }

    themeAnimationId = requestAnimationFrame(animate);
  }

  // Permite que el handler global de visibilitychange relance ESTE bucle
  // (con sus partículas) sin reconstruir todo el tema.
  resumeThemeAnimation = () => {
    if (!themeAnimationId && !document.hidden) {
      themeAnimationId = requestAnimationFrame(animate);
    }
  };

  themeAnimationId = requestAnimationFrame(animate);
}

// Handle de reanudación del tema activo (lo setea initThemeAnimation).
let resumeThemeAnimation = null;
document.addEventListener('visibilitychange', () => {
  if (!document.hidden && typeof resumeThemeAnimation === 'function') {
    resumeThemeAnimation();
  }
});''', '''    themeAnimationId = requestAnimationFrame(animate);
  }

  themeAnimationId = requestAnimationFrame(animate);
}'''))

pairs.append(('''    pollServerUpdates();
    fetchOpenClawStatus();
  });
  // No sondear al servidor mientras la ventana está oculta/minimizada: evita
  // despertar a node y leer disco cada 4s sin nadie mirando. Al volver a ser
  // visible se hace un poll inmediato para refrescar.
  setInterval(() => {
    if (document.hidden) return;
    pollServerUpdates();
  }, 4000);
  document.addEventListener('visibilitychange', () => {
    if (!document.hidden) pollServerUpdates();
  });''', '''    pollServerUpdates();
    fetchOpenClawStatus();
  });
  setInterval(pollServerUpdates, 4000);'''))

original = patched
ok = 0
for i, (new, old) in enumerate(pairs, 1):
    new = norm(new); old = norm(old)
    if new not in original:
        print('HUNK %d: bloque NEW no encontrado en app.js' % i)
        sys.exit(1)
    original = original.replace(new, old)
    ok += 1

diff = difflib.unified_diff(
    original.splitlines(keepends=True),
    patched.splitlines(keepends=True),
    fromfile='a/app.js', tofile='b/app.js', n=3)
text = ''.join(diff)
if not text.endswith('\n'):
    text += '\n'

with open(OUT, 'w', encoding='utf-8', newline='\n') as f:
    f.write(text)

hunks = sum(1 for l in text.splitlines() if l.startswith('@@ '))
print('OK: %d bloques reverso aplicados, %d hunks @@, %d lineas en el diff.'
      % (ok, hunks, len(text.splitlines())))
print('Escrito: ' + OUT)
