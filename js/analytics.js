/**
 * ============================================================================
 * ANALYTICS & DATA VISUALIZATION ENGINE (SVG Charts + SQL/SAS Sandbox)
 * ============================================================================
 * Constrói visualizações de dados 100% nativas com SVG + Matemática JS,
 * sem depender de bibliotecas externas pesadas (Chart.js / D3), e executa
 * consultas interativas sobre o dataset do portfólio.
 */

(function initAnalyticsEngine() {
  const DATA = window.PORTFOLIO_DATA;
  if (!DATA) return;

  const SVG_NS = 'http://www.w3.org/2000/svg';

  function createSvgEl(tag, attrs = {}) {
    const el = document.createElementNS(SVG_NS, tag);
    Object.entries(attrs).forEach(([k, v]) => el.setAttribute(k, String(v)));
    return el;
  }

  /* --------------------------------------------------------------------------
     1. HERO SPARKLINE INTERATIVO (SVG com curva suave e pontos clicáveis/hover)
     -------------------------------------------------------------------------- */
  function initHeroSparkline() {
    const svg = document.getElementById('heroSparkline');
    const readout = document.getElementById('sparklineReadout');
    if (!svg || !readout) return;

    const points = [
      { label: 'HTML/CSS', score: 94, x: 14, y: 58 },
      { label: 'JS ES6+', score: 90, x: 74, y: 44 },
      { label: 'React', score: 88, x: 134, y: 48 },
      { label: 'SQL', score: 88, x: 194, y: 34 },
      { label: 'SAS', score: 84, x: 254, y: 39 },
      { label: 'Data UI', score: 94, x: 306, y: 16 }
    ];

    svg.innerHTML = '';

    // Definição de gradiente SVG
    const defs = createSvgEl('defs');
    const grad = createSvgEl('linearGradient', { id: 'sparkAreaGrad', x1: '0', y1: '0', x2: '0', y2: '1' });
    grad.appendChild(createSvgEl('stop', { offset: '0%', 'stop-color': 'var(--accent-primary)', 'stop-opacity': '0.38' }));
    grad.appendChild(createSvgEl('stop', { offset: '100%', 'stop-color': 'var(--accent-primary)', 'stop-opacity': '0.0' }));
    defs.appendChild(grad);
    svg.appendChild(defs);

    // Linhas guia horizontais
    [22, 50, 78].forEach((y) => {
      svg.appendChild(createSvgEl('line', {
        x1: 0, y1: y, x2: 320, y2: y,
        stroke: 'var(--border-subtle)',
        'stroke-dasharray': '4 4',
        'stroke-width': 1
      }));
    });

    // Constrói caminho (path) da linha e área
    const lineD = points.map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x} ${p.y}`).join(' ');
    const areaD = `${lineD} L ${points[points.length - 1].x} 86 L ${points[0].x} 86 Z`;

    svg.appendChild(createSvgEl('path', {
      d: areaD,
      fill: 'url(#sparkAreaGrad)'
    }));

    svg.appendChild(createSvgEl('path', {
      d: lineD,
      fill: 'none',
      stroke: 'var(--accent-primary)',
      'stroke-width': 2.6,
      'stroke-linecap': 'round',
      'stroke-linejoin': 'round'
    }));

    // Pontos interativos
    points.forEach((pt) => {
      const dot = createSvgEl('circle', {
        cx: pt.x,
        cy: pt.y,
        r: 4.5,
        fill: 'var(--bg-main)',
        stroke: 'var(--accent-primary)',
        'stroke-width': 2.5,
        class: 'sparkline-dot'
      });

      const handleActivate = () => {
        readout.textContent = `${pt.label}: ${pt.score}%`;
        svg.querySelectorAll('.sparkline-dot').forEach((d) => d.setAttribute('r', '4.5'));
        dot.setAttribute('r', '7');
      };

      dot.addEventListener('mouseenter', handleActivate);
      dot.addEventListener('click', handleActivate);
      svg.appendChild(dot);
    });
  }

  /* --------------------------------------------------------------------------
     2. GRÁFICO RADAR DE COMPETÊNCIAS (Trigonometria + SVG Dinâmico)
     -------------------------------------------------------------------------- */
  function initRadarChart() {
    const svg = document.getElementById('skillsRadarSvg');
    const scoreEl = document.getElementById('radarScore');
    const labelEl = document.getElementById('radarScoreLabel');
    const highlightEl = document.getElementById('radarHighlight');
    const buttons = document.querySelectorAll('[data-radar]');
    if (!svg) return;

    const cx = 180;
    const cy = 160;
    const maxR = 104;
    const levels = 4;
    const axisCount = 6;

    // Calcula coordenadas (x, y) de um ponto polar (ângulo, raio)
    function polarToCartesian(index, valuePct) {
      const angle = (Math.PI * 2 * index) / axisCount - Math.PI / 2;
      const r = (valuePct / 100) * maxR;
      return {
        x: cx + Math.cos(angle) * r,
        y: cy + Math.sin(angle) * r
      };
    }

    // Desenha estrutura estática da teia (grade hexagonal + eixos)
    svg.innerHTML = '';

    const defs = createSvgEl('defs');
    const polyGrad = createSvgEl('linearGradient', { id: 'radarFillGrad', x1: '0%', y1: '0%', x2: '100%', y2: '100%' });
    polyGrad.appendChild(createSvgEl('stop', { offset: '0%', 'stop-color': 'var(--accent-primary)', 'stop-opacity': '0.42' }));
    polyGrad.appendChild(createSvgEl('stop', { offset: '100%', 'stop-color': 'var(--accent-secondary)', 'stop-opacity': '0.28' }));
    defs.appendChild(polyGrad);
    svg.appendChild(defs);

    const gridGroup = createSvgEl('g');
    for (let lvl = 1; lvl <= levels; lvl++) {
      const pct = (lvl / levels) * 100;
      const pts = Array.from({ length: axisCount }, (_, i) => {
        const p = polarToCartesian(i, pct);
        return `${p.x.toFixed(1)},${p.y.toFixed(1)}`;
      }).join(' ');

      gridGroup.appendChild(createSvgEl('polygon', {
        points: pts,
        fill: 'none',
        stroke: 'var(--border-strong)',
        'stroke-width': lvl === levels ? 1.2 : 0.8,
        'stroke-dasharray': lvl === levels ? '' : '3 3'
      }));
    }

    const baseAxes = DATA.radarProfiles.all.axes;
    baseAxes.forEach((axis, i) => {
      const outer = polarToCartesian(i, 100);
      gridGroup.appendChild(createSvgEl('line', {
        x1: cx, y1: cy,
        x2: outer.x.toFixed(1), y2: outer.y.toFixed(1),
        stroke: 'var(--border-subtle)',
        'stroke-width': 1
      }));

      // Rótulo de cada eixo
      const labelPos = polarToCartesian(i, 124);
      const text = createSvgEl('text', {
        x: labelPos.x.toFixed(1),
        y: (labelPos.y + 4).toFixed(1),
        'text-anchor': 'middle',
        fill: 'var(--text-secondary)',
        'font-size': '11.5',
        'font-weight': '700',
        'font-family': 'var(--font-mono)'
      });
      text.textContent = axis.label;
      gridGroup.appendChild(text);
    });
    svg.appendChild(gridGroup);

    // Polígono animado e pontos dos vértices
    const dataPolygon = createSvgEl('polygon', {
      fill: 'url(#radarFillGrad)',
      stroke: 'var(--accent-primary)',
      'stroke-width': 2.4,
      'stroke-linejoin': 'round',
      class: 'radar-polygon'
    });
    svg.appendChild(dataPolygon);

    const dotsGroup = createSvgEl('g');
    const dotNodes = [];
    const valueLabels = [];

    for (let i = 0; i < axisCount; i++) {
      const dot = createSvgEl('circle', {
        r: 4.5,
        fill: 'var(--bg-main)',
        stroke: 'var(--accent-primary)',
        'stroke-width': 2.5
      });
      const valText = createSvgEl('text', {
        'text-anchor': 'middle',
        fill: 'var(--accent-primary)',
        'font-size': '10',
        'font-weight': '700',
        'font-family': 'var(--font-mono)'
      });
      dotsGroup.appendChild(dot);
      dotsGroup.appendChild(valText);
      dotNodes.push(dot);
      valueLabels.push(valText);
    }
    svg.appendChild(dotsGroup);

    let currentValues = DATA.radarProfiles.all.axes.map((a) => a.value);
    let radarAnimId = null;

    function renderValues(values) {
      const pointsStr = values
        .map((val, i) => {
          const p = polarToCartesian(i, val);
          dotNodes[i].setAttribute('cx', p.x.toFixed(1));
          dotNodes[i].setAttribute('cy', p.y.toFixed(1));

          const vPos = polarToCartesian(i, Math.max(20, val - 14));
          valueLabels[i].setAttribute('x', vPos.x.toFixed(1));
          valueLabels[i].setAttribute('y', (vPos.y + 3).toFixed(1));
          valueLabels[i].textContent = `${Math.round(val)}`;

          return `${p.x.toFixed(1)},${p.y.toFixed(1)}`;
        })
        .join(' ');

      dataPolygon.setAttribute('points', pointsStr);
    }

    function animateToProfile(profileKey) {
      const profile = DATA.radarProfiles[profileKey];
      if (!profile) return;

      const targetValues = profile.axes.map((a) => a.value);
      const startValues = [...currentValues];
      const startTime = performance.now();
      const duration = 420;

      if (radarAnimId) cancelAnimationFrame(radarAnimId);

      function step(now) {
        const t = Math.min(1, (now - startTime) / duration);
        // Easing cubic out
        const eased = 1 - Math.pow(1 - t, 3);

        currentValues = startValues.map((start, i) => start + (targetValues[i] - start) * eased);
        renderValues(currentValues);

        if (t < 1) {
          radarAnimId = requestAnimationFrame(step);
        }
      }

      radarAnimId = requestAnimationFrame(step);

      if (scoreEl) scoreEl.textContent = profile.summary.focusScore;
      if (labelEl) labelEl.textContent = profile.summary.focusLabel;
      if (highlightEl) highlightEl.textContent = profile.summary.highlight;
    }

    buttons.forEach((btn) => {
      btn.addEventListener('click', () => {
        buttons.forEach((b) => {
          b.classList.remove('active');
          b.setAttribute('aria-selected', 'false');
        });
        btn.classList.add('active');
        btn.setAttribute('aria-selected', 'true');
        animateToProfile(btn.dataset.radar);
      });
    });

    renderValues(currentValues);
  }

  /* --------------------------------------------------------------------------
     3. SQL & SAS QUERY EXPLORER INTERATIVO
     -------------------------------------------------------------------------- */
  function initSqlPlayground() {
    const presetsWrap = document.getElementById('sqlPresets');
    const sqlInput = document.getElementById('sqlInput');
    const runBtn = document.getElementById('runSqlBtn');
    const metaEl = document.getElementById('sqlExecMeta');
    const tableEl = document.getElementById('sqlResultTable');
    const insightBox = document.getElementById('sqlInsight');

    if (!presetsWrap || !sqlInput || !tableEl) return;

    let activePresetId = DATA.sqlPresets[0].id;

    // Renderiza os botões de consultas prontas
    DATA.sqlPresets.forEach((preset, idx) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `preset-btn${idx === 0 ? ' active' : ''}`;
      btn.dataset.presetId = preset.id;
      btn.innerHTML = `<span class="preset-tag">${preset.badge}</span> ${preset.label}`;

      btn.addEventListener('click', () => {
        loadPreset(preset.id);
      });

      presetsWrap.appendChild(btn);
    });

    function renderResult({ columns, rows, metricColumn, execTimeMs, insight }) {
      const thead = tableEl.querySelector('thead');
      const tbody = tableEl.querySelector('tbody');

      thead.innerHTML = `<tr>${columns.map((c) => `<th>${c}</th>`).join('')}</tr>`;

      if (!rows.length) {
        tbody.innerHTML = `<tr><td colspan="${columns.length}">Nenhum registro encontrado para esse filtro. Tente "React", "SQL", "SAS", "Node" ou clique em um preset acima.</td></tr>`;
      } else {
        tbody.innerHTML = rows
          .map((row) => {
            const cells = columns
              .map((col) => {
                const val = row[col];
                if (col === metricColumn && typeof val === 'number') {
                  return `
                    <td>
                      <div class="metric-cell">
                        <span class="mono"><strong>${val}%</strong></span>
                        <div class="metric-bar-track">
                          <div class="metric-bar-fill" style="width: ${Math.min(100, val)}%"></div>
                        </div>
                      </div>
                    </td>`;
                }
                return `<td>${val}</td>`;
              })
              .join('');
            return `<tr>${cells}</tr>`;
          })
          .join('');
      }

      if (metaEl) {
        metaEl.textContent = `${execTimeMs} ms • ${rows.length} ${rows.length === 1 ? 'row' : 'rows'}`;
      }
      if (insightBox) {
        insightBox.querySelector('p').textContent = insight;
      }
    }

    function loadPreset(presetId) {
      const preset = DATA.sqlPresets.find((p) => p.id === presetId) || DATA.sqlPresets[0];
      activePresetId = preset.id;

      presetsWrap.querySelectorAll('.preset-btn').forEach((b) => {
        b.classList.toggle('active', b.dataset.presetId === preset.id);
      });

      sqlInput.value = preset.query;
      renderResult(preset);
    }

    // Executa preset exato ou interpreta busca livre no dataset real de skills/projetos
    function executeQuery() {
      const raw = sqlInput.value.trim();
      const normalized = raw.toLowerCase();

      // 1) Se bater exatamente com algum preset, executa o preset
      const exactPreset = DATA.sqlPresets.find((p) => p.query.trim().toLowerCase() === normalized);
      if (exactPreset) {
        renderResult({
          ...exactPreset,
          execTimeMs: Math.floor(Math.random() * 7) + 6
        });
        return;
      }

      // 2) Se mencionar projetos
      if (normalized.includes('projeto') || normalized.includes('portfolio')) {
        const rows = DATA.projects.map((p) => ({
          projeto: p.title,
          categoria: p.categoryLabel,
          stack: p.tags.join(', '),
          ano: p.year
        }));
        renderResult({
          columns: ['projeto', 'categoria', 'stack', 'ano'],
          rows,
          metricColumn: null,
          execTimeMs: Math.floor(Math.random() * 8) + 5,
          insight: 'Consulta dinâmica executada sobre PORTFOLIO_DATA.projects — todos os projetos reais publicados.'
        });
        return;
      }

      // 3) Se mencionar idiomas / inglês / mandarim
      if (normalized.includes('idioma') || normalized.includes('ingl') || normalized.includes('mandarim') || normalized.includes('lang')) {
        const langPreset = DATA.sqlPresets.find((p) => p.id === 'idiomas');
        renderResult({ ...langPreset, execTimeMs: Math.floor(Math.random() * 6) + 5 });
        return;
      }

      // 4) Busca inteligente por palavra-chave nas skills
      const cleanedKeywords = normalized
        .replace(/select|from|where|order|by|desc|asc|like|proc|sql|quit|ygor_skills|;|'|%|"|=/g, ' ')
        .split(/\s+/)
        .filter((w) => w.length >= 2);

      // Mantém termos técnicos importantes como "sql" ou "sas" caso estejam no filtro explícito
      if (/\bsas\b/.test(normalized)) cleanedKeywords.push('sas');
      if (/'%?\s*sql\s*%?'/.test(normalized) || normalized === 'sql') cleanedKeywords.push('sql');

      const filteredSkills = cleanedKeywords.length
        ? DATA.skills.filter((skill) => {
            const haystack = `${skill.name} ${skill.area} ${skill.detail}`.toLowerCase();
            return cleanedKeywords.some((kw) => haystack.includes(kw));
          })
        : DATA.skills;

      const areaMap = { frontend: 'Front-end', data: 'Análise de Dados', tools: 'Core & Tools' };

      renderResult({
        columns: ['tecnologia', 'area', 'proficiencia_pct', 'detalhe'],
        metricColumn: 'proficiencia_pct',
        rows: filteredSkills.map((s) => ({
          tecnologia: s.name,
          area: areaMap[s.area] || s.area,
          proficiencia_pct: s.level,
          detalhe: s.detail
        })),
        execTimeMs: Math.floor(Math.random() * 9) + 6,
        insight: filteredSkills.length
          ? `Filtro dinâmico retornou ${filteredSkills.length} competência(s) diretamente da camada de dados em JavaScript.`
          : 'Dica: experimente filtrar por "React", "SQL", "SAS", "CSS", "Projetos" ou "Idiomas".'
      });
    }

    runBtn?.addEventListener('click', executeQuery);
    sqlInput.addEventListener('keydown', (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
        e.preventDefault();
        executeQuery();
      }
    });

    // API pública para atalhos do Hero e Command Palette
    window.AnalyticsLab = {
      runPreset(presetId) {
        loadPreset(presetId || activePresetId);
      }
    };

    // Inicia carregando a primeira query
    loadPreset(DATA.sqlPresets[0].id);
  }

  initHeroSparkline();
  initRadarChart();
  initSqlPlayground();
})();
