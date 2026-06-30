const baseDatasets = [
  {
    id: 'ds-cits-vitoria-pcap', title: 'Capturas C-ITS/V2X Vitoria-Gasteiz', sector: 'cits', access: 'restricted',
    provider: 'Laboratorio ITS Euskadi', format: 'PCAP/PCAPNG', coverage: 'Vitoria-Gasteiz - Corredor urbano', frequency: 'Batch por campaña', quality: '92%', sensitivity: 'Alta', recommended: true,
    description: 'Capturas brutas de comunicaciones C-ITS/V2X recogidas durante pruebas de infraestructura conectada. Requieren acceso restringido por su nivel de detalle técnico.',
    policy: ['Uso permitido para validación técnica y auditoría', 'Prohibida la redistribución del PCAP completo', 'Acceso máximo recomendado: 30 días', 'Preferencia por derivados agregados'],
    qualityMetrics: { completitud: 93, cobertura: 88, parsing: 99, metadatos: 86 }
  },
  {
    id: 'ds-cam-denm-derived', title: 'Mensajes CAM/DENM agregados', sector: 'cits', access: 'controlled',
    provider: 'Pipeline PCAP C-ITS', format: 'NDJSON / PostgreSQL', coverage: 'Euskadi - Pilotos C-ITS', frequency: 'Diaria o por lote', quality: '96%', sensitivity: 'Media',
    description: 'Dataset derivado con conteos, tipos de mensaje, estaciones detectadas y series temporales extraídas de capturas PCAP.',
    policy: ['Permitido para análisis de movilidad', 'Acceso a datos estructurados bajo propósito declarado', 'Sin identificadores técnicos innecesarios', 'Duración máxima: 90 días'],
    qualityMetrics: { completitud: 97, cobertura: 94, parsing: 99, metadatos: 94 }
  },
  {
    id: 'ds-v2x-geo-events', title: 'Eventos geográficos derivados V2X', sector: 'geo', access: 'open',
    provider: 'Data Space Movilidad Euskadi', format: 'GeoJSON / JSON', coverage: 'Euskadi', frequency: 'Por campaña', quality: '94%', sensitivity: 'Baja',
    description: 'Eventos agregados y posiciones aproximadas generadas a partir de mensajes C-ITS/V2X para explotación visual y análisis territorial.',
    policy: ['Uso permitido para visualización y análisis agregado', 'No contiene PCAP bruto', 'Reutilización permitida citando origen', 'Sin datos personales'],
    qualityMetrics: { completitud: 94, cobertura: 91, parsing: 97, metadatos: 93 }
  },
  {
    id: 'ds-v2x-quality', title: 'Calidad de comunicaciones V2X', sector: 'quality', access: 'controlled',
    provider: 'Operador de infraestructura conectada', format: 'SQL views / CSV', coverage: 'Corredores ITS seleccionados', frequency: 'Semanal', quality: '91%', sensitivity: 'Media',
    description: 'Indicadores de completitud, volumen, errores de parsing, continuidad temporal y cobertura de estaciones para auditoría técnica.',
    policy: ['Uso permitido para mejora operativa', 'No apto para decisiones sancionadoras', 'Debe conservarse trazabilidad de la captura origen', 'Acceso máximo: 90 días'],
    qualityMetrics: { completitud: 90, cobertura: 87, parsing: 98, metadatos: 89 }
  }
];

const storageKey = 'citsDataSpacePublishedDatasets';
let requestCount = 0;
let lastDecision = null;
let lastPipelineRun = null;

function loadPublishedDatasets() {
  try { return JSON.parse(localStorage.getItem(storageKey) || '[]'); }
  catch { return []; }
}

function savePublishedDatasets(items) {
  localStorage.setItem(storageKey, JSON.stringify(items));
}

let datasets = [...baseDatasets, ...loadPublishedDatasets()];
let selectedDataset = datasets[0];
const panels = document.querySelectorAll('.panel');
const navButtons = document.querySelectorAll('.nav-button');
const catalogGrid = document.getElementById('catalogGrid');
const requestDataset = document.getElementById('requestDataset');

function badgeClass(value) {
  if (value === 'open') return 'green';
  if (value === 'restricted') return 'red';
  if (value === 'controlled') return 'amber';
  return 'teal';
}

function accessLabel(value) {
  return { open: 'Abierto agregado', restricted: 'Restringido', controlled: 'Controlado' }[value] || value;
}

function sectorLabel(value) {
  return { cits: 'C-ITS/V2X', quality: 'Calidad', geo: 'Geográfico' }[value] || value;
}

function showPanel(id) {
  panels.forEach(panel => panel.classList.toggle('active', panel.id === id));
  navButtons.forEach(button => button.classList.toggle('active', button.dataset.panel === id));
  if (id === 'detail') renderDetail();
  if (id === 'access') syncRequestDataset();
  if (id === 'publish') renderPublishedTable();
}

navButtons.forEach(button => button.addEventListener('click', () => showPanel(button.dataset.panel)));

function updateDatasetMetric() {
  document.getElementById('metricDatasets').textContent = datasets.length;
}

function renderCatalog() {
  updateDatasetMetric();
  const q = document.getElementById('search').value.trim().toLowerCase();
  const sector = document.getElementById('sectorFilter').value;
  const access = document.getElementById('accessFilter').value;
  const filtered = datasets.filter(dataset => {
    const matchesText = !q || dataset.title.toLowerCase().includes(q) || dataset.description.toLowerCase().includes(q) || dataset.provider.toLowerCase().includes(q);
    const matchesSector = sector === 'all' || dataset.sector === sector;
    const matchesAccess = access === 'all' || dataset.access === access;
    return matchesText && matchesSector && matchesAccess;
  });

  catalogGrid.innerHTML = filtered.map(dataset => `
    <article class="dataset">
      <header>
        <h2>${dataset.title}</h2>
        <span class="badge ${badgeClass(dataset.access)}">${accessLabel(dataset.access)}</span>
      </header>
      <p>${dataset.description}</p>
      <div class="badge-row">
        <span class="badge teal">${dataset.format}</span>
        <span class="badge">${sectorLabel(dataset.sector)}</span>
        <span class="badge green">Calidad ${dataset.quality}</span>
        ${dataset.published ? '<span class="badge amber">Publicado en demo</span>' : ''}
      </div>
      <div class="dataset-meta">
        <div><span>Proveedor</span><strong>${dataset.provider}</strong></div>
        <div><span>Cobertura</span><strong>${dataset.coverage}</strong></div>
        <div><span>Frecuencia</span><strong>${dataset.frequency}</strong></div>
        <div><span>Sensibilidad</span><strong>${dataset.sensitivity}</strong></div>
      </div>
      <button class="button secondary" data-select="${dataset.id}">Ver ficha</button>
    </article>
  `).join('');

  document.querySelectorAll('[data-select]').forEach(button => {
    button.addEventListener('click', () => {
      selectedDataset = datasets.find(dataset => dataset.id === button.dataset.select);
      showPanel('detail');
    });
  });
}

function renderDetail() {
  document.getElementById('detailTitle').textContent = selectedDataset.title;
  document.getElementById('detailDescription').textContent = selectedDataset.description;
  document.getElementById('detailBadges').innerHTML = `
    <span class="badge ${badgeClass(selectedDataset.access)}">${accessLabel(selectedDataset.access)}</span>
    <span class="badge teal">${selectedDataset.format}</span>
    <span class="badge green">Calidad ${selectedDataset.quality}</span>
    <span class="badge amber">Sensibilidad ${selectedDataset.sensitivity}</span>
  `;
  document.getElementById('metadataTable').innerHTML = `
    <tr><th>Identificador</th><td>${selectedDataset.id}</td></tr>
    <tr><th>Proveedor</th><td>${selectedDataset.provider}</td></tr>
    <tr><th>Formato</th><td>${selectedDataset.format}</td></tr>
    <tr><th>Cobertura espacial</th><td>${selectedDataset.coverage}</td></tr>
    <tr><th>Frecuencia</th><td>${selectedDataset.frequency}</td></tr>
    <tr><th>Sensibilidad</th><td>${selectedDataset.sensitivity}</td></tr>
  `;
  document.getElementById('policyList').innerHTML = selectedDataset.policy.map(item => `<li>${item}</li>`).join('');
  renderQuality();
}

function renderQuality() {
  const metrics = selectedDataset.qualityMetrics || { completitud: 90, cobertura: 85, parsing: 95, metadatos: 88 };
  document.getElementById('qualityGrid').innerHTML = Object.entries(metrics).map(([key, value]) => `
    <div class="quality-item"><span>${key}</span><strong>${value}%</strong></div>
  `).join('');
  const riskText = selectedDataset.sensitivity === 'Alta'
    ? 'Riesgo alto: se recomienda no compartir PCAP bruto salvo autorización expresa.'
    : selectedDataset.sensitivity === 'Media'
      ? 'Riesgo medio: preferible compartir derivados estructurados o agregados.'
      : 'Riesgo bajo: apto para uso agregado con trazabilidad básica.';
  document.getElementById('riskCard').textContent = riskText;
}

function syncRequestDataset() {
  requestDataset.innerHTML = datasets.map(dataset => `<option value="${dataset.id}">${dataset.title}</option>`).join('');
  requestDataset.value = selectedDataset.id;
}

function downloadFile(filename, content, mime = 'application/json') {
  const blob = new Blob([content], { type: mime });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  link.click();
  URL.revokeObjectURL(url);
}

function buildSample(dataset) {
  return {
    dataset_id: dataset.id,
    title: dataset.title,
    generated_at: new Date().toISOString(),
    note: 'Muestra sintética generada por la demo. No procede de BBDD real.',
    records: [
      { ts: '2026-06-25T08:00:00Z', message_type: 'CAM', station_id_hash: 'st_a91f', count: 1280, quality: dataset.quality },
      { ts: '2026-06-25T08:05:00Z', message_type: 'DENM', station_id_hash: 'st_b42c', count: 84, quality: dataset.quality },
      { ts: '2026-06-25T08:10:00Z', message_type: 'SPATEM', station_id_hash: 'st_c77d', count: 31, quality: dataset.quality }
    ]
  };
}

function downloadSample() {
  downloadFile(`${selectedDataset.id}_sample.json`, JSON.stringify(buildSample(selectedDataset), null, 2));
}
function evaluatePolicy(dataset, role, duration, level, purpose) {
  const rules = [
    { name: 'Propósito declarado suficientemente concreto', ok: purpose.length > 20 },
    { name: 'PCAP bruto restringido salvo autorización expresa', ok: !(dataset.access === 'restricted' && level === 'raw') },
    { name: 'Duración compatible con política del dataset', ok: !(dataset.access !== 'open' && duration > 90) },
    { name: 'Uso comercial no validado limitado a agregados', ok: !(role === 'comercial' && level !== 'aggregated') },
    { name: 'Datos abiertos solo si el nivel solicitado no eleva el riesgo', ok: !(dataset.access === 'open' && level === 'raw') }
  ];
  return { rules, allowed: rules.every(rule => rule.ok) };
}

function renderRules(rules) {
  document.getElementById('rulesTable').innerHTML = rules.map(rule => `
    <tr><td>${rule.name}</td><td class="${rule.ok ? 'rule-ok' : 'rule-no'}">${rule.ok ? 'OK' : 'NO'}</td></tr>
  `).join('');
}

function renderContract(decision) {
  const card = document.getElementById('contractCard');
  if (!decision.allowed) {
    card.innerHTML = '<h3>Contrato simulado</h3><p>No se genera contrato porque la solicitud ha sido denegada.</p>';
    return;
  }
  const contractId = `CTR-${Date.now().toString().slice(-6)}`;
  decision.contractId = contractId;
  card.innerHTML = `
    <h3>Contrato simulado ${contractId}</h3>
    <table>
      <tbody>
        <tr><th>Dataset</th><td>${decision.dataset.title}</td></tr>
        <tr><th>Consumidor</th><td>${decision.role}</td></tr>
        <tr><th>Propósito</th><td>${decision.purpose}</td></tr>
        <tr><th>Duración</th><td>${decision.duration} días</td></tr>
        <tr><th>Permiso</th><td>Acceso a ${decision.level}</td></tr>
        <tr><th>Obligación</th><td>Mantener trazabilidad y citar dataset origen</td></tr>
        <tr><th>Prohibición</th><td>Redistribución fuera del propósito autorizado</td></tr>
      </tbody>
    </table>
  `;
}

document.getElementById('goAccess').addEventListener('click', () => showPanel('access'));
document.getElementById('downloadSample').addEventListener('click', downloadSample);

document.getElementById('accessForm').addEventListener('submit', event => {
  event.preventDefault();
  selectedDataset = datasets.find(dataset => dataset.id === requestDataset.value);
  requestCount += 1;
  document.getElementById('metricRequests').textContent = requestCount;

  const role = document.getElementById('requestRole').value;
  const duration = Number(document.getElementById('requestDuration').value);
  const level = document.getElementById('requestLevel').value;
  const purpose = document.getElementById('requestPurpose').value.trim();
  const evaluation = evaluatePolicy(selectedDataset, role, duration, level, purpose);
  const decisionBox = document.getElementById('decisionBox');

  lastDecision = { dataset: selectedDataset, role, duration, level, purpose, allowed: evaluation.allowed, rules: evaluation.rules, timestamp: new Date().toISOString() };
  decisionBox.className = `decision ${evaluation.allowed ? 'ok' : 'no'}`;
  decisionBox.innerHTML = evaluation.allowed
    ? `<strong>Acceso aprobado.</strong><br>Se concede acceso a ${accessLabel(selectedDataset.access).toLowerCase()} durante ${duration} días para el propósito declarado.`
    : `<strong>Acceso denegado.</strong><br>La política simulada no permite esta combinación de dataset, nivel solicitado, rol o duración.`;

  renderRules(evaluation.rules);
  renderContract(lastDecision);
  document.getElementById('auditLog').textContent = [
    `[audit] Solicitud #${requestCount}`,
    `[identity] consumidor=${role} token=jwt-demo keycloak=ok`,
    `[contract] dataset=${selectedDataset.id} nivel=${level} duracion=${duration}d`,
    `[policy] odrl/opa decision=${evaluation.allowed ? 'allow' : 'deny'}`,
    `[reason] ${evaluation.allowed ? 'purpose_validated; constraints_ok' : 'constraint_violation'}`
  ].join('\n');
});

function buildEvidence() {
  return {
    generated_at: new Date().toISOString(),
    demo: 'Data Space C-ITS/V2X',
    selected_dataset: selectedDataset,
    last_access_decision: lastDecision,
    last_pipeline_run: lastPipelineRun,
    published_datasets: loadPublishedDatasets(),
    note: 'Evidencia sintética generada por demo local. No contiene datos reales ni escritura en BBDD.'
  };
}

document.getElementById('exportEvidence').addEventListener('click', () => {
  downloadFile('evidencia_demo_data_space.json', JSON.stringify(buildEvidence(), null, 2));
});

function renderPublishedTable() {
  const published = loadPublishedDatasets();
  document.getElementById('publishedTable').innerHTML = published.length
    ? published.map(item => `<tr><td><strong>${item.title}</strong><br>${item.provider} · ${item.format} · ${accessLabel(item.access)}</td></tr>`).join('')
    : '<tr><td>No hay datasets añadidos todavía.</td></tr>';
}

document.getElementById('publishForm').addEventListener('submit', event => {
  event.preventDefault();
  const title = document.getElementById('publishTitle').value.trim();
  const newDataset = {
    id: `pub-${Date.now()}`,
    title,
    provider: document.getElementById('publishProvider').value.trim(),
    sector: document.getElementById('publishSector').value,
    access: document.getElementById('publishAccess').value,
    format: document.getElementById('publishFormat').value.trim(),
    coverage: document.getElementById('publishCoverage').value.trim(),
    sensitivity: document.getElementById('publishSensitivity').value,
    quality: document.getElementById('publishQuality').value.trim(),
    frequency: 'Definida por proveedor',
    description: document.getElementById('publishDescription').value.trim(),
    policy: ['Propósito declarado obligatorio', 'Trazabilidad de acceso requerida', 'Redistribución no permitida sin autorización'],
    qualityMetrics: { completitud: 90, cobertura: 88, parsing: 95, metadatos: 92 },
    published: true
  };
  const published = loadPublishedDatasets();
  published.push(newDataset);
  savePublishedDatasets(published);
  datasets = [...baseDatasets, ...published];
  selectedDataset = newDataset;
  document.getElementById('publishResult').innerHTML = `<strong>Dataset publicado.</strong><br>${title} ya aparece en el catálogo y queda persistido en este navegador.`;
  renderPublishedTable();
  renderCatalog();
  syncRequestDataset();
  updateDatasetMetric();
});

document.getElementById('clearPublished').addEventListener('click', () => {
  savePublishedDatasets([]);
  datasets = [...baseDatasets];
  selectedDataset = datasets[0];
  renderPublishedTable();
  renderCatalog();
  syncRequestDataset();
  updateDatasetMetric();
  document.getElementById('publishResult').textContent = 'Datasets añadidos eliminados del navegador.';
});
document.getElementById('runPipeline').addEventListener('click', () => {
  document.getElementById('metricPipeline').textContent = 'OK';
  lastPipelineRun = {
    dataset_id: selectedDataset.id,
    timestamp: new Date().toISOString(),
    mode: 'mock-no-db-write',
    outputs: ['NDJSON sintético', 'vistas SQL simuladas', 'dashboard actualizado']
  };
  document.getElementById('pipelineLog').textContent = [
    `[pipeline] dataset=${selectedDataset.id}`,
    '[download] referencia API validada; no se descargan datos reales',
    '[pcap2db] simulando extraccion: CAM=97.612 DENM=17.881 SPATEM=8.994 MAPEM=3.943',
    '[ndjson] generando salida mock trazable',
    '[postgres] escritura omitida: modo demo sin BBDD real',
    '[views] vw_capture_summary, vw_message_type_counts, vw_dataset_quality',
    '[done] indicadores actualizados en dashboard'
  ].join('\n');
  document.getElementById('messagesMetric').textContent = '128.430';
});

document.getElementById('clearPipeline').addEventListener('click', () => {
  document.getElementById('metricPipeline').textContent = 'Listo';
  lastPipelineRun = null;
  document.getElementById('pipelineLog').textContent = '[pipeline] Listo para simular transformación.';
});

document.getElementById('resetDemo').addEventListener('click', () => {
  selectedDataset = datasets[0];
  requestCount = 0;
  lastDecision = null;
  lastPipelineRun = null;
  document.getElementById('metricRequests').textContent = '0';
  document.getElementById('decisionBox').className = 'decision';
  document.getElementById('decisionBox').textContent = 'Pendiente de evaluación.';
  document.getElementById('rulesTable').innerHTML = '<tr><td>Sin evaluación todavía</td><td>-</td></tr>';
  document.getElementById('contractCard').innerHTML = '<h3>Contrato simulado</h3><p>Se generará cuando una solicitud sea aprobada.</p>';
  document.getElementById('auditLog').textContent = '[audit] Esperando solicitud de acceso...';
  document.getElementById('pipelineLog').textContent = '[pipeline] Listo para simular transformación.';
  document.getElementById('metricPipeline').textContent = 'Listo';
  showPanel('catalog');
  renderCatalog();
});

function guidedStep(panel, delay) {
  return new Promise(resolve => setTimeout(() => { showPanel(panel); resolve(); }, delay));
}

document.getElementById('guidedDemo').addEventListener('click', async () => {
  selectedDataset = datasets.find(dataset => dataset.recommended) || datasets[0];
  renderCatalog();
  await guidedStep('detail', 350);
  await guidedStep('access', 900);
  document.getElementById('requestDataset').value = selectedDataset.id;
  document.getElementById('requestRole').value = 'administracion';
  document.getElementById('requestDuration').value = '30';
  document.getElementById('requestLevel').value = 'aggregated';
  document.getElementById('requestPurpose').value = 'Validación técnica de infraestructura C-ITS/V2X y análisis de calidad de comunicaciones.';
  document.getElementById('accessForm').dispatchEvent(new Event('submit', { cancelable: true }));
  await guidedStep('pipeline', 1200);
  document.getElementById('runPipeline').click();
  await guidedStep('dashboard', 1200);
});

['search', 'sectorFilter', 'accessFilter'].forEach(id => document.getElementById(id).addEventListener('input', renderCatalog));
document.getElementById('selectRecommended').addEventListener('click', () => {
  selectedDataset = datasets.find(dataset => dataset.recommended) || datasets[0];
  showPanel('detail');
});

renderCatalog();
renderDetail();
syncRequestDataset();
renderPublishedTable();
updateDatasetMetric();
