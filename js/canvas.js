/**
 * ============================================================================
 * HTML5 CANVAS ENGINE: Constelação de Dados + Modo Easter Egg "Data Rain"
 * ============================================================================
 * Demonstra o uso profissional da API <canvas> 2D com:
 * - Suporte a telas HiDPI / Retina (devicePixelRatio)
 * - Loop otimizado com requestAnimationFrame
 * - Pausa automática quando a aba não está visível (visibilitychange)
 * - Respeito a prefers-reduced-motion
 */

(function initCanvasEngine() {
  const canvas = document.getElementById('constellationCanvas');
  if (!canvas) return;

  const ctx = canvas.getContext('2d');
  const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');

  let width = 0;
  let height = 0;
  let dpr = Math.min(window.devicePixelRatio || 1, 2);
  let animationFrameId = null;
  let mode = 'constellation'; // 'constellation' | 'matrix'

  const pointer = { x: null, y: null, radius: 145 };
  let nodes = [];
  let rainDrops = [];

  const DATA_TOKENS = ['0', '1', 'SQL', 'SAS', 'JSX', 'CSS', '=>', 'KPI', '{}', 'AVG', 'SUM'];

  function getPalette() {
    const isLight = document.documentElement.getAttribute('data-theme') === 'light';
    return isLight
      ? {
          nodePrimary: 'rgba(5, 150, 105, 0.55)',
          nodeSecondary: 'rgba(2, 132, 199, 0.45)',
          lineRgb: '5, 150, 105',
          rainFade: 'rgba(244, 247, 251, 0.16)',
          rainText: 'rgba(5, 150, 105, 0.55)'
        }
      : {
          nodePrimary: 'rgba(0, 245, 155, 0.65)',
          nodeSecondary: 'rgba(56, 189, 248, 0.55)',
          lineRgb: '0, 245, 155',
          rainFade: 'rgba(6, 9, 17, 0.14)',
          rainText: 'rgba(0, 245, 155, 0.62)'
        };
  }

  function resize() {
    width = window.innerWidth;
    height = window.innerHeight;
    dpr = Math.min(window.devicePixelRatio || 1, 2);

    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    createNodes();
    createRainDrops();
  }

  function createNodes() {
    // Densidade adaptativa para manter 60fps tanto em celulares quanto em monitores 4K
    const targetCount = Math.max(24, Math.min(68, Math.floor((width * height) / 22000)));
    nodes = Array.from({ length: targetCount }, (_, i) => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.48,
      vy: (Math.random() - 0.5) * 0.48,
      radius: Math.random() * 2 + 1.3,
      isSecondary: i % 3 === 0
    }));
  }

  function createRainDrops() {
    const columnWidth = 28;
    const cols = Math.ceil(width / columnWidth);
    rainDrops = Array.from({ length: cols }, () => Math.random() * -40);
  }

  function drawConstellation() {
    const palette = getPalette();
    ctx.clearRect(0, 0, width, height);

    const maxDistance = 135;

    for (let i = 0; i < nodes.length; i++) {
      const node = nodes[i];

      node.x += node.vx;
      node.y += node.vy;

      // Rebate suavemente nas bordas da tela
      if (node.x < 0 || node.x > width) node.vx *= -1;
      if (node.y < 0 || node.y > height) node.vy *= -1;

      // Atração sutil perto do cursor
      if (pointer.x !== null && pointer.y !== null) {
        const dx = pointer.x - node.x;
        const dy = pointer.y - node.y;
        const dist = Math.hypot(dx, dy);
        if (dist < pointer.radius && dist > 18) {
          node.x += dx * 0.004;
          node.y += dy * 0.004;
        }
      }

      // Desenha o nó (ponto de dado)
      ctx.beginPath();
      ctx.arc(node.x, node.y, node.radius, 0, Math.PI * 2);
      ctx.fillStyle = node.isSecondary ? palette.nodeSecondary : palette.nodePrimary;
      ctx.fill();

      // Conecta nós próximos com linhas proporcionais à distância
      for (let j = i + 1; j < nodes.length; j++) {
        const other = nodes[j];
        const dist = Math.hypot(node.x - other.x, node.y - other.y);
        if (dist < maxDistance) {
          const alpha = (1 - dist / maxDistance) * 0.24;
          ctx.beginPath();
          ctx.moveTo(node.x, node.y);
          ctx.lineTo(other.x, other.y);
          ctx.strokeStyle = `rgba(${palette.lineRgb}, ${alpha.toFixed(3)})`;
          ctx.lineWidth = 1;
          ctx.stroke();
        }
      }

      // Conecta nós ao cursor do mouse
      if (pointer.x !== null && pointer.y !== null) {
        const distMouse = Math.hypot(node.x - pointer.x, node.y - pointer.y);
        if (distMouse < pointer.radius) {
          const alpha = (1 - distMouse / pointer.radius) * 0.38;
          ctx.beginPath();
          ctx.moveTo(node.x, node.y);
          ctx.lineTo(pointer.x, pointer.y);
          ctx.strokeStyle = `rgba(${palette.lineRgb}, ${alpha.toFixed(3)})`;
          ctx.lineWidth = 1.1;
          ctx.stroke();
        }
      }
    }
  }

  let lastRainTick = 0;
  function drawMatrixRain(timestamp) {
    if (timestamp - lastRainTick < 55) return;
    lastRainTick = timestamp;

    const palette = getPalette();
    ctx.fillStyle = palette.rainFade;
    ctx.fillRect(0, 0, width, height);

    ctx.fillStyle = palette.rainText;
    ctx.font = '600 12px "JetBrains Mono", monospace';

    const colWidth = 28;
    for (let i = 0; i < rainDrops.length; i++) {
      const token = DATA_TOKENS[(Math.floor(Math.random() * DATA_TOKENS.length))];
      const x = i * colWidth + 6;
      const y = rainDrops[i] * 22;

      if (y > 0) {
        ctx.fillText(token, x, y);
      }

      if (y > height && Math.random() > 0.96) {
        rainDrops[i] = 0;
      } else {
        rainDrops[i] += 1;
      }
    }
  }

  function loop(timestamp) {
    if (mode === 'matrix') {
      drawMatrixRain(timestamp);
    } else {
      drawConstellation();
    }
    animationFrameId = window.requestAnimationFrame(loop);
  }

  function start() {
    if (reducedMotionQuery.matches) {
      drawConstellation(); // Desenha um frame estático elegante
      return;
    }
    if (!animationFrameId) {
      animationFrameId = window.requestAnimationFrame(loop);
    }
  }

  function stop() {
    if (animationFrameId) {
      window.cancelAnimationFrame(animationFrameId);
      animationFrameId = null;
    }
  }

  // Eventos
  window.addEventListener('resize', resize);
  window.addEventListener('mousemove', (e) => {
    pointer.x = e.clientX;
    pointer.y = e.clientY;
  }, { passive: true });
  window.addEventListener('mouseleave', () => {
    pointer.x = null;
    pointer.y = null;
  });

  document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
      stop();
    } else {
      start();
    }
  });

  // API pública para o main.js controlar o Easter Egg e mudanças de tema
  window.CanvasEngine = {
    toggleMatrixMode() {
      mode = mode === 'constellation' ? 'matrix' : 'constellation';
      ctx.clearRect(0, 0, width, height);
      if (mode === 'matrix') {
        createRainDrops();
      }
      return mode === 'matrix';
    },
    isMatrixMode() {
      return mode === 'matrix';
    },
    refresh() {
      if (reducedMotionQuery.matches) {
        drawConstellation();
      }
    }
  };

  resize();
  start();
})();
