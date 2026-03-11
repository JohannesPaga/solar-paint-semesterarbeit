// ── THEME TOGGLE ──
const html = document.documentElement;
const themeBtn = document.getElementById('themeToggle');
function getTheme() {
  return html.getAttribute('data-theme') || (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
}
themeBtn.addEventListener('click', () => {
  const current = getTheme();
  html.setAttribute('data-theme', current === 'dark' ? 'light' : 'dark');
});

// ── HAMBURGER ──
const hamburger = document.getElementById('hamburger');
const nav = document.getElementById('mainNav');
hamburger.addEventListener('click', () => nav.classList.toggle('open'));
document.addEventListener('click', (e) => {
  if (!nav.contains(e.target) && !hamburger.contains(e.target)) nav.classList.remove('open');
});

// ── ACTIVE NAV ON SCROLL ──
const sections = document.querySelectorAll('.content-section, .hero');
const navLinks = document.querySelectorAll('.nav-link');
const observer = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      navLinks.forEach(l => l.classList.remove('active'));
      const id = e.target.id;
      const link = document.querySelector(`.nav-link[data-section="${id}"]`);
      if (link) link.classList.add('active');
    }
  });
}, { rootMargin: '-40% 0px -55% 0px' });
sections.forEach(s => observer.observe(s));

// ── EXPANDABLE CARDS ──
document.querySelectorAll('.card.expandable').forEach(card => {
  card.querySelector('.card-header').addEventListener('click', () => {
    const isOpen = card.classList.contains('open');
    document.querySelectorAll('.card.expandable').forEach(c => c.classList.remove('open'));
    if (!isOpen) card.classList.add('open');
  });
});

// ── LAYER EXPLORER DATA ──
const layerData = [
  {
    name: 'Schutzlack / Topcoat',
    thickness: '2–5 µm',
    material: 'UV-stabiler Klarlack (Silikonharz / Fluorpolymere)',
    function: 'Mechanischer und UV-Schutz der darunter liegenden Schichten. Muss hochtransparent und wetterbeständig sein.',
    params: [
      { k: 'Transmission', v: '> 90 % im sichtbaren Bereich' },
      { k: 'UV-Stabilität', v: '1000+ Stunden QUV-Prüfung' },
      { k: 'Haftung', v: 'Gitterschnitt-Test ≥ Gt0' },
    ],
    tip: 'Fluorpolymere (PVDF, PTFE-basiert) bieten die beste Langzeitstabilität auf Fassaden.',
  },
  {
    name: 'Transparente Elektrode (AgNW/ITO)',
    thickness: '80–200 nm',
    material: 'Silber-Nanodrähte (AgNW) oder Indiumzinnoxid (ITO), alternativ PEDOT:PSS',
    function: 'Sammelt den erzeugten Strom aus der Aktivschicht und leitet ihn ab, ohne das einfallende Licht merklich zu blockieren.',
    params: [
      { k: 'Schichtwiderstand', v: '< 20 Ω/sq' },
      { k: 'Transmission', v: '> 85 % @ 550 nm' },
      { k: 'Flexibilität', v: 'Notwendig für Wellblech/Karosserie' },
    ],
    tip: 'AgNW ist bevorzugt für flexible Substrate, ITO für starre Untergründe.',
  },
  {
    name: 'HTL — Lochleiter (Spiro-OMeTAD)',
    thickness: '150–300 nm',
    material: 'Spiro-OMeTAD, PTAA oder NiOₓ (bleifreie Alternative)',
    function: 'Transportiert die erzeugten Löcher (positive Ladungsträger) zur Elektrode. Verhindert Rekombination.',
    params: [
      { k: 'HOMO-Level', v: '−5,22 eV (Spiro-OMeTAD)' },
      { k: 'Auftragung', v: 'Spin-Coating oder Schlitzdüse' },
      { k: 'Stabilität', v: 'Anfällig für Feuchte → Kapselung nötig' },
    ],
    tip: 'NiOₓ als anorganische Alternative zeigt bessere Langzeitstabilität und ist für industrielle Prozesse geeignet.',
  },
  {
    name: '★ Perowskit-Aktivschicht',
    thickness: '400–600 nm',
    material: 'CH₃NH₃PbI₃ (MAPbI₃) oder bleifreie Alternative: CsSnI₃, Bi-Perowskit',
    function: 'Das Herzstück der Solarzelle. Absorbiert Sonnenlicht und erzeugt Elektron-Loch-Paare (Exzitonen). Bandlücke ~1,55 eV optimal für Sonnenlicht.',
    params: [
      { k: 'Wirkungsgrad', v: '> 26 % (Labor), 17–21 % (Sprühbeschichtung)' },
      { k: 'Bandlücke', v: '1,55 eV (MAPbI₃)' },
      { k: 'Stabilität', v: '> 1100 h @ 85°C mit 95 % Initialleistung' },
      { k: 'Schichtdicke', v: '~500 nm' },
    ],
    tip: 'Bleifreie Alternativen (Sn, Bi, Cu-Perowskite) sind für EU-Markt wichtig, aktuell aber noch 5–10 % PCE niedriger.',
  },
  {
    name: 'ETL — Elektronenleiter (TiO₂/SnO₂)',
    thickness: '20–50 nm',
    material: 'TiO₂ (kompakt, gesputert) oder SnO₂ (aus Lösung, für Niedertemperatur)',
    function: 'Transportiert Elektronen zur Elektrode, blockiert Löcher. Schlüssel zur Effizienz und Stabilität.',
    params: [
      { k: 'Bandlücke', v: '3,2 eV (TiO₂), 3,6 eV (SnO₂)' },
      { k: 'Prozesstemperatur', v: 'TiO₂: 500°C, SnO₂: 150°C (bevorzugt)' },
      { k: 'Auftragung', v: 'Spin-Coating oder ALD' },
    ],
    tip: 'SnO₂ wird bevorzugt, da es bei Niedertemperatur verarbeitbar ist — wichtig für temperaturempfindliche Substrate.',
  },
  {
    name: 'Leitfähiger Primer (ITO/ZnO)',
    thickness: '100–150 nm',
    material: 'ITO (Indiumzinnoxid) oder ZnO:Al (AZO) als kostengünstige Alternative',
    function: 'Untere Elektrode (Kathode oder Anode). Verbindet die Aktivschicht elektrisch mit dem Metallsubstrat.',
    params: [
      { k: 'Schichtwiderstand', v: '< 15 Ω/sq' },
      { k: 'Transmission', v: '> 80 % @ 550 nm' },
      { k: 'Auftragung', v: 'Sputtern oder Slot-Die-Coating' },
    ],
    tip: 'AZO (ZnO:Al) ist die bevorzugte Alternative zu ITO — günstiger, ohne Indium, aber etwas höherer Widerstand.',
  },
  {
    name: 'Korrosionsschutz (Zinkphosphat)',
    thickness: '5–20 µm',
    material: 'Zinkphosphat-Primer oder Epoxid-Grundierung für Stahl, Chromat-frei für Aluminium',
    function: 'Verhindert Korrosion des Metallsubstrats. Basis für die Haftung aller Folgeschichten.',
    params: [
      { k: 'Haftfestigkeit', v: '> 5 MPa (Haftzugtest)' },
      { k: 'Salzsprühtest', v: '> 500 h (DIN EN ISO 9227)' },
      { k: 'Trocknungszeit', v: '20–60 min @ 80°C' },
    ],
    tip: 'Für Aluminiumsubstrate (Automobil) werden chromfreie Konversionsschichten (Zr/Ti-basiert) eingesetzt.',
  },
  {
    name: 'Metallsubstrat (Stahl/Aluminium)',
    thickness: '0,5–3 mm',
    material: 'Verzinkter Stahl (Industriehallen/Trapezblech) oder Aluminiumblech (Automobil, Karosserieteile)',
    function: 'Mechanische Basis und Träger aller Schichten. Muss entfettet, gereinigt und ggf. angeschliffen werden.',
    params: [
      { k: 'Industriehalle', v: 'Trapezblech DX51D, Zn 275 g/m²' },
      { k: 'Automobil', v: 'AA6022-T4 Aluminium (Mercedes-Referenz)' },
      { k: 'Vorbereitung', v: 'Entfetten → Ultraschallbad → Plasma-Aktivierung' },
    ],
    tip: 'Oberflächen-Rauigkeit Ra < 0,8 µm sicherstellen für gleichmäßige Schichtauftragung. Konturfolgende Beschichtung auf Trapezblech bleibt Herausforderung.',
  },
];

const layerItems = document.querySelectorAll('.layer-item');
const layerDetail = document.getElementById('layerDetail');

function renderLayerDetail(idx) {
  const d = layerData[idx];
  layerDetail.innerHTML = `
    <div style="margin-bottom: var(--space-4)">
      <div style="font-size: var(--text-xs); color: var(--accent); font-weight: 700; text-transform: uppercase; letter-spacing: .08em; margin-bottom: var(--space-2)">Schicht ${8 - idx}</div>
      <div style="font-family: var(--font-display); font-size: var(--text-lg); font-weight: 700; margin-bottom: var(--space-2)">${d.name}</div>
      <div style="font-size: var(--text-xs); color: var(--color-text-muted); background: var(--accent-dim); border: 1px solid var(--accent-glow); border-radius: 999px; display: inline-block; padding: 2px 10px; margin-bottom: var(--space-4)">${d.thickness}</div>
    </div>
    <div style="font-size: var(--text-sm); font-weight: 600; margin-bottom: var(--space-2)">Material</div>
    <div style="font-size: var(--text-sm); color: var(--color-text-muted); background: var(--color-surface-offset); padding: var(--space-3); border-radius: var(--radius-sm); margin-bottom: var(--space-4)">${d.material}</div>
    <div style="font-size: var(--text-sm); font-weight: 600; margin-bottom: var(--space-2)">Funktion</div>
    <div style="font-size: var(--text-sm); color: var(--color-text-muted); margin-bottom: var(--space-4)">${d.function}</div>
    <div style="font-size: var(--text-sm); font-weight: 600; margin-bottom: var(--space-3)">Kennwerte</div>
    <div style="display: flex; flex-direction: column; gap: var(--space-2); margin-bottom: var(--space-4)">
      ${d.params.map(p => `<div style="display: flex; justify-content: space-between; font-size: var(--text-sm); padding: var(--space-2) var(--space-3); background: var(--color-surface-offset); border-radius: var(--radius-sm)"><span style="color: var(--color-text-muted)">${p.k}</span><span style="font-weight: 500; color: var(--color-text)">${p.v}</span></div>`).join('')}
    </div>
    <div style="background: var(--color-surface-offset); border-left: 3px solid var(--accent); padding: var(--space-3) var(--space-4); border-radius: 0 var(--radius-sm) var(--radius-sm) 0; font-size: var(--text-sm); color: var(--color-text-muted)"><strong style="color: var(--color-text)">Praxistipp:</strong> ${d.tip}</div>
  `;
}

layerItems.forEach((item, idx) => {
  item.addEventListener('click', () => {
    layerItems.forEach(i => i.classList.remove('active'));
    item.classList.add('active');
    renderLayerDetail(idx);
  });
});
renderLayerDetail(0);

// ── APPLICATIONS ──
const appData = {
  industrie: {
    title: 'Anwendungsfeld A: Industriehallen (Trapezblech)',
    content: `
      <div style="display: grid; grid-template-columns: 1fr 1fr; gap: var(--space-6)">
        <div>
          <div style="font-size: var(--text-sm); font-weight: 700; text-transform: uppercase; letter-spacing: .08em; color: var(--accent); margin-bottom: var(--space-4)">Typisches Substrat</div>
          <div style="background: var(--color-surface-offset); border-radius: var(--radius-md); padding: var(--space-4); margin-bottom: var(--space-4)">
            <div style="font-size: var(--text-sm); font-weight: 600; margin-bottom: var(--space-2)">Trapezblech DX51D</div>
            <div style="font-size: var(--text-sm); color: var(--color-text-muted)">Verzinkter Stahl, typisch 0,6–1,5 mm dick, Zinkauflage 275 g/m²</div>
          </div>
          <div style="font-size: var(--text-sm); font-weight: 700; text-transform: uppercase; letter-spacing: .08em; color: var(--accent); margin-bottom: var(--space-3)">Herausforderungen</div>
          <ul style="font-size: var(--text-sm); color: var(--color-text-muted); display: flex; flex-direction: column; gap: var(--space-2)">
            <li style="padding-left: 1.25rem; position: relative"><span style="position: absolute; left: 0; color: var(--accent)">→</span>Trapezförmiges Profil: konturfolgende Beschichtung nötig</li>
            <li style="padding-left: 1.25rem; position: relative"><span style="position: absolute; left: 0; color: var(--accent)">→</span>Thermische Ausdehnung: Schicht muss rissüberbrückend sein</li>
            <li style="padding-left: 1.25rem; position: relative"><span style="position: absolute; left: 0; color: var(--accent)">→</span>Große Flächen: Gleichmäßigkeit der Sprühbeschichtung</li>
            <li style="padding-left: 1.25rem; position: relative"><span style="position: absolute; left: 0; color: var(--accent)">→</span>Hagel, UV, Feuchtigkeit: hohe Anforderungen an Topcoat</li>
          </ul>
        </div>
        <div>
          <div style="font-size: var(--text-sm); font-weight: 700; text-transform: uppercase; letter-spacing: .08em; color: var(--accent); margin-bottom: var(--space-4)">Wirtschaftliches Potenzial</div>
          <div style="display: flex; flex-direction: column; gap: var(--space-3)">
            <div style="background: rgba(134,196,78,0.1); border: 1px solid rgba(134,196,78,0.3); border-radius: var(--radius-md); padding: var(--space-4)">
              <div style="font-size: var(--text-xs); font-weight: 700; color: #86c44e; text-transform: uppercase">Optimistisch</div>
              <div style="font-family: var(--font-display); font-size: var(--text-xl); font-weight: 700; color: #86c44e">+446 €/m²</div>
              <div style="font-size: var(--text-xs); color: var(--color-text-muted)">Amortisation: 1,7 Jahre</div>
            </div>
            <div style="background: rgba(245,158,11,0.1); border: 1px solid rgba(245,158,11,0.3); border-radius: var(--radius-md); padding: var(--space-4)">
              <div style="font-size: var(--text-xs); font-weight: 700; color: var(--accent); text-transform: uppercase">Basis</div>
              <div style="font-family: var(--font-display); font-size: var(--text-xl); font-weight: 700; color: var(--accent)">+119 €/m²</div>
              <div style="font-size: var(--text-xs); color: var(--color-text-muted)">Amortisation: 6,8 Jahre</div>
            </div>
            <div style="background: rgba(239,68,68,0.1); border: 1px solid rgba(239,68,68,0.3); border-radius: var(--radius-md); padding: var(--space-4)">
              <div style="font-size: var(--text-xs); font-weight: 700; color: #ef4444; text-transform: uppercase">Pessimistisch</div>
              <div style="font-family: var(--font-display); font-size: var(--text-xl); font-weight: 700; color: #ef4444">−79 €/m²</div>
              <div style="font-size: var(--text-xs); color: var(--color-text-muted)">Keine Amortisation</div>
            </div>
          </div>
        </div>
      </div>
    `,
  },
  auto: {
    title: 'Anwendungsfeld B: Automobil',
    content: `
      <div style="display: grid; grid-template-columns: 1fr 1fr; gap: var(--space-6)">
        <div>
          <div style="font-size: var(--text-sm); font-weight: 700; text-transform: uppercase; letter-spacing: .08em; color: var(--accent); margin-bottom: var(--space-4)">Referenz: Mercedes Vision Iconic</div>
          <div style="background: var(--color-surface-offset); border-radius: var(--radius-md); padding: var(--space-4); margin-bottom: var(--space-4)">
            <div style="font-size: var(--text-sm); font-weight: 600; margin-bottom: var(--space-2)">Technische Spezifikation (Zieldaten)</div>
            <div style="display: flex; flex-direction: column; gap: var(--space-2)">
              <div style="display: flex; justify-content: space-between; font-size: var(--text-sm)"><span style="color: var(--color-text-muted)">Schichtdicke Aktivschicht</span><span style="font-weight: 600">5 µm</span></div>
              <div style="display: flex; justify-content: space-between; font-size: var(--text-sm)"><span style="color: var(--color-text-muted)">Wirkungsgrad (Ziel)</span><span style="font-weight: 600">~20%</span></div>
              <div style="display: flex; justify-content: space-between; font-size: var(--text-sm)"><span style="color: var(--color-text-muted)">Substrat</span><span style="font-weight: 600">AA6022-T4 Aluminium</span></div>
              <div style="display: flex; justify-content: space-between; font-size: var(--text-sm)"><span style="color: var(--color-text-muted)">Formgebung</span><span style="font-weight: 600">Hochglanz, konturfolgendes</span></div>
            </div>
          </div>
          <ul style="font-size: var(--text-sm); color: var(--color-text-muted); display: flex; flex-direction: column; gap: var(--space-2)">
            <li style="padding-left: 1.25rem; position: relative"><span style="position: absolute; left: 0; color: var(--accent)">→</span>Integration in OEM-Lackierlinie (KTL-Prozess)</li>
            <li style="padding-left: 1.25rem; position: relative"><span style="position: absolute; left: 0; color: var(--accent)">→</span>Kratzfestigkeit: im Alltag hohe Belastung</li>
            <li style="padding-left: 1.25rem; position: relative"><span style="position: absolute; left: 0; color: var(--accent)">→</span>Farbtransparenz: Fahrzeugfarbe bleibt sichtbar</li>
            <li style="padding-left: 1.25rem; position: relative"><span style="position: absolute; left: 0; color: var(--accent)">→</span>Temperaturen: bis 85°C im Sommer auf Karosserie</li>
          </ul>
        </div>
        <div>
          <div style="font-size: var(--text-sm); font-weight: 700; text-transform: uppercase; letter-spacing: .08em; color: var(--accent); margin-bottom: var(--space-4)">Stromerzeugung Schätzung</div>
          <div style="background: var(--color-surface-offset); border-radius: var(--radius-md); padding: var(--space-5)">
            <div style="font-size: var(--text-sm); color: var(--color-text-muted); margin-bottom: var(--space-4)">Annahmen: 6 m² Dachfläche, Wirkungsgrad 18%, Sonneneinstrahlung DE ~1.100 kWh/m²/a</div>
            <div style="font-family: var(--font-display); font-size: var(--text-2xl); font-weight: 700; color: var(--accent); margin-bottom: var(--space-2)">~1.190 kWh/a</div>
            <div style="font-size: var(--text-sm); color: var(--color-text-muted); margin-bottom: var(--space-4)">Theoretischer Jahresertrag</div>
            <div style="display: flex; flex-direction: column; gap: var(--space-2)">
              <div style="display: flex; justify-content: space-between; font-size: var(--text-sm)"><span style="color: var(--color-text-muted)">Reichweitenverlängerung EV</span><span style="font-weight: 600">+200–300 km/a</span></div>
              <div style="display: flex; justify-content: space-between; font-size: var(--text-sm)"><span style="color: var(--color-text-muted)">CO₂-Einsparung</span><span style="font-weight: 600">~480 kg/a</span></div>
              <div style="display: flex; justify-content: space-between; font-size: var(--text-sm)"><span style="color: var(--color-text-muted)">Energieäquivalent</span><span style="font-weight: 600">~119 l Benzin</span></div>
            </div>
          </div>
        </div>
      </div>
    `,
  },
  vergleich: {
    title: 'Vergleich der Anwendungsfelder',
    content: `
      <div style="overflow-x: auto">
        <table style="width: 100%; border-collapse: collapse; font-size: var(--text-sm)">
          <thead>
            <tr style="border-bottom: 2px solid var(--color-border)">
              <th style="padding: var(--space-3) var(--space-4); text-align: left; color: var(--color-text-muted); font-size: var(--text-xs); text-transform: uppercase; letter-spacing: .05em">Parameter</th>
              <th style="padding: var(--space-3) var(--space-4); text-align: center; color: var(--accent); font-weight: 700">Industriehalle</th>
              <th style="padding: var(--space-3) var(--space-4); text-align: center; color: var(--color-text-muted); font-weight: 700">Automobil</th>
            </tr>
          </thead>
          <tbody>
            ${[
              ['Substrat','Trapezblech (Stahl)','Aluminiumblech AA6022'],
              ['Flächenpotenzial','Sehr groß (> 1.000 m²)','Klein (~6–8 m²/Fahrzeug)'],
              ['Wirkungsgrad (Ziel)','17–20 %','18–22 %'],
              ['Mechanische Belastung','Mittel (Hagel, Ausdehnung)','Hoch (Kratzer, Wäsche)'],
              ['Prozesstemperatur','Bis 200°C möglich','Max. 180°C (KTL-Prozess)'],
              ['Marktpotenzial DE','> 5 Mrd. m² Dachfläche','45 Mio. PKW (DE-Bestand)'],
              ['Komplexität Kontaktierung','Mittel (Sammelschienen)','Hoch (OEM-Integration)'],
              ['TRL aktuell','3–4 (Laborprototyp)','2–3 (Konzeptphase)'],
              ['Investitionskosten','~150–250 €/m²','~300–500 €/m²'],
              ['Amortisation (Basisfall)','~6–7 Jahre','~12–15 Jahre'],
            ].map(([p,a,b]) => `
              <tr style="border-bottom: 1px solid var(--color-divider)">
                <td style="padding: var(--space-3) var(--space-4); color: var(--color-text-muted)">${p}</td>
                <td style="padding: var(--space-3) var(--space-4); text-align: center; color: var(--color-text); font-weight: 500">${a}</td>
                <td style="padding: var(--space-3) var(--space-4); text-align: center; color: var(--color-text); font-weight: 500">${b}</td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      </div>
    `,
  },
};

const appTabs = document.querySelectorAll('.app-tab');
const appContent = document.getElementById('appContent');
function renderApp(key) {
  const d = appData[key];
  appContent.innerHTML = `<h3 style="font-family: var(--font-display); font-size: var(--text-lg); font-weight: 700; margin-bottom: var(--space-6)">${d.title}</h3>${d.content}`;
}
appTabs.forEach(btn => {
  btn.addEventListener('click', () => {
    appTabs.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    renderApp(btn.dataset.app);
  });
});
renderApp('industrie');

// ── LAB PHASES ──
const phaseData = [
  {
    title: 'Phase 1: Substrat-Vorbereitung',
    steps: [
      { n: '1', t: 'Substrat zuschneiden', d: '5×5 cm Probekörper aus Trapezblech / Aluminiumblech sägen' },
      { n: '2', t: 'Entfetten', d: 'Aceton-Ultraschallbad 10 min, danach Isopropanol-Bad 5 min' },
      { n: '3', t: 'Trocknen', d: 'Stickstoff-Strom, anschließend 80°C Ofen 15 min' },
      { n: '4', t: 'Rauigkeit messen', d: 'Profilometer: Ra < 0,8 µm sicherstellen, ggf. Nassschliff P1200' },
      { n: '5', t: 'Plasma-Aktivierung', d: 'O₂-Plasma 2 min (100 W) für optimale Haftung des Primers' },
      { n: '6', t: 'Korrosionsschutz aufbringen', d: 'Zinkphosphat-Primer sprühen, 80°C/30 min aushärten' },
      { n: '7', t: 'Qualitätskontrolle', d: 'Gitterschnitt-Test DIN ISO 2409 → Ergebnis Gt0 oder Gt1' },
      { n: '8', t: 'Dokumentation', d: 'Fotos, Gewichtsmessung (Schichtgewicht Primer berechnen)' },
    ],
  },
  {
    title: 'Phase 2: Funktionsbeschichtung',
    steps: [
      { n: '9', t: 'Leitfähigen Primer aufbringen', d: 'ITO/AZO via Sputtern (50 W, Ar-Atmosphäre, 10 min) oder leitfähiger Lack per Spincoating (2000 rpm, 30 s)' },
      { n: '10', t: 'Schichtwiderstand messen', d: '4-Punkt-Messung → Zielwert < 15 Ω/sq' },
      { n: '11', t: 'ETL (SnO₂) aufbringen', d: 'SnO₂-Dispersion (2,67 mg/ml in Wasser), Spincoating 3000 rpm/30s, UV-Ozon 20 min, 150°C/30 min' },
      { n: '12', t: 'Perowskit-Lösung vorbereitung', d: 'Glovebox: PbI₂ + MAI in DMF/DMSO (1:4 Vol), Rühren 60°C/1h, filtrieren 0,45 µm PTFE' },
      { n: '13', t: 'Perowskit-Schicht aufbringen', d: 'Spincoating: 1000 rpm/10s → 6000 rpm/20s, Antisolvent Chlorbenzol @ 10s, 100°C/10 min' },
      { n: '14', t: 'Perowskit-Qualitätskontrolle', d: 'Optische Prüfung: gleichmäßige braune/schwarze Farbe, keine Pinholes. XRD-Messung auf Perowskit-Peaks' },
      { n: '15', t: 'HTL (Spiro-OMeTAD) aufbringen', d: 'Spincoating 4000 rpm/20s aus CBz-Lösung, 25°C, dunkel lagern 24h für Oxidation' },
      { n: '16', t: 'Transparente Elektrode', d: 'AgNW-Suspension (0,5 mg/ml EtOH) per Meyer-Stab aufbringen, 100°C/10 min trocknen' },
    ],
  },
  {
    title: 'Phase 3: Kontaktierung & Kapselung',
    steps: [
      { n: '17', t: 'Elektroden abschattieren', d: 'Klebestreifen-Maske setzen (2 mm Rand freilassen), überschüssiges AgNW entfernen' },
      { n: '18', t: 'Silberleitlack auftragen', d: 'Kontaktflächen mit Ag-Paste (Heraeus) bestreichen, 120°C/20 min aushärten' },
      { n: '19', t: 'Drahtbonden / Kupferband', d: 'Kontaktdrähte mit leitfähigem Kleber befestigen, isolierende Zwischenschicht prüfen' },
      { n: '20', t: 'Topcoat (Schutzlack)', d: 'UV-stabiler Fluorlack (PVDF-Basis) sprühen, 2–5 µm, 80°C/30 min' },
      { n: '21', t: 'Kapselung', d: 'Optionale Verkapselung mit UV-härtendem Epoxid für Feuchtigkeitsschutz' },
      { n: '22', t: 'Schichtdickenmessung', d: 'Profilometer-Messung über Kante: Gesamtauftrag dokumentieren' },
    ],
  },
  {
    title: 'Phase 4: Charakterisierung',
    steps: [
      { n: '23', t: 'IV-Kennlinie (J-V-Messung)', d: 'Sonnensimulator AM1.5G, 100 mW/cm², Vorwärtsscan 1,2→−0,1 V, Rückscan −0,1→1,2 V' },
      { n: '24', t: 'Wirkungsgrad ermitteln', d: 'PCE = (JSC × VOC × FF) / Pin, Stabilisierter Wirkungsgrad (MPP tracking 60 s)' },
      { n: '25', t: 'EQE / IPCE messen', d: 'Externe Quantenausbeute über Wellenlänge 300–800 nm, Integrationsprüfung' },
      { n: '26', t: 'Haftzugtest', d: 'Haftzug-Gerät: > 3 MPa Zielwert, Bruchbild auswerten (kohäsiv vs. adhäsiv)' },
      { n: '27', t: 'Rissüberbrückung', d: 'Biegetest 10 mm Dorn, 100 Zyklen: Leitfähigkeit vor/nach messen' },
      { n: '28', t: 'Alterungstest (beschleunigt)', d: 'QUV-Gerät: 8h UV (340 nm) + 4h Kondensation, 200 h Zyklus' },
      { n: '29', t: 'Feuchtebeständigkeit', d: '85°C/85% rel. Feuchte, 500h: Effizienz vor/nach vergleichen' },
      { n: '30', t: 'REM/SEM-Aufnahmen', d: 'Querschliff herstellen, Schichtdicken und Grenzflächen dokumentieren' },
      { n: '31', t: 'XRD-Analyse', d: 'Kristallstruktur Perowskit bestätigen, Degradationsphase (PbI₂) detektieren' },
      { n: '32', t: 'Thermische Messung', d: 'Probekörper unter Halogenlampe, Thermokamera: Temperaturverteilung messen' },
      { n: '33', t: 'Daten auswerten', d: 'Excel/Python: J-V-Kurven, Boxplots für Reproduzierbarkeit, Vergleichstabelle' },
      { n: '34', t: 'Dokumentation & Semesterarbeit', d: 'Alle Ergebnisse mit Fotos, Diagrammen und Quellenangaben in Bericht einfügen' },
    ],
  },
];

const phaseBtns = document.querySelectorAll('.phase-btn');
const phaseContent = document.getElementById('phaseContent');

function renderPhase(idx) {
  const d = phaseData[idx];
  phaseContent.innerHTML = `
    <h3 style="font-family: var(--font-display); font-size: var(--text-lg); font-weight: 700; margin-bottom: var(--space-6); color: var(--accent)">${d.title}</h3>
    <div class="step-list">
      ${d.steps.map(s => `
        <div class="step-item">
          <div class="step-num">${s.n}</div>
          <div>
            <div class="step-text">${s.t}</div>
            <div class="step-detail">${s.d}</div>
          </div>
        </div>
      `).join('')}
    </div>
  `;
}

phaseBtns.forEach((btn, idx) => {
  btn.addEventListener('click', () => {
    phaseBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    renderPhase(idx);
  });
});
renderPhase(0);

// Materials Grid
const materials = [
  { name: 'CH₃NH₃I (MAI)', role: 'Perowskit-Vorläufer A-Komponente', source: 'Sigma-Aldrich / Greatcell Solar' },
  { name: 'PbI₂', role: 'Perowskit-Vorläufer B-Komponente', source: 'Sigma-Aldrich 99,999 %' },
  { name: 'SnO₂-Dispersion', role: 'ETL-Schicht', source: 'Alfa Aesar / Lumtec' },
  { name: 'Spiro-OMeTAD', role: 'HTL-Schicht', source: 'Merck, ≥ 99 %' },
  { name: 'Silber-Nanodrähte (AgNW)', role: 'Transparente Elektrode', source: 'Sigma-Aldrich / Kechuang' },
  { name: 'DMF / DMSO', role: 'Lösemittel (Perowskit)', source: 'VWR / Carl Roth' },
  { name: 'Chlorbenzol', role: 'Antisolvent', source: 'Sigma-Aldrich, wasserfrei' },
  { name: 'Zinkphosphat-Primer', role: 'Korrosionsschutz-Schicht', source: 'Hempel / AkzoNobel' },
  { name: 'PVDF-Klarlack', role: 'UV-stabiler Topcoat', source: 'Daikin / Solvay' },
];
const mg = document.getElementById('materialsGrid');
mg.innerHTML = materials.map(m => `
  <div class="mat-card">
    <div class="mat-name">${m.name}</div>
    <div class="mat-role">${m.role}</div>
    <div class="mat-source">${m.source}</div>
  </div>
`).join('');

// ── MARKET DATA ──
// Maturity bars
const maturity = [
  { label: 'Cool-Roof-Beschichtungen (statisch)', pct: 95, tag: 'tag-mass', tagText: 'Massenmarkt' },
  { label: 'PCM-Fassadenfarben', pct: 45, tag: 'tag-pilot', tagText: 'Pilotphase' },
  { label: 'Thermochrome VO₂-Beschichtungen', pct: 30, tag: 'tag-pilot', tagText: 'Erprobung' },
  { label: 'TARC-Adaptive Beschichtungen', pct: 20, tag: 'tag-lab', tagText: 'Forschung' },
  { label: 'Perowskit Solar-Paint (Sprüh)', pct: 15, tag: 'tag-lab', tagText: 'Labor' },
];
document.getElementById('maturityBars').innerHTML = maturity.map(m => `
  <div class="maturity-item">
    <div class="maturity-label">
      <span>${m.label}</span>
      <span class="maturity-tag ${m.tag}">${m.tagText}</span>
    </div>
    <div class="maturity-bar-bg"><div class="maturity-bar-fill" style="width:${m.pct}%"></div></div>
  </div>
`).join('');

// NPV
document.getElementById('npvScenarios').innerHTML = `
  <div class="npv-item">
    <div class="npv-header">
      <span class="npv-scenario">Optimistisch (20% PCE, 0,30 €/kWh)</span>
      <span class="npv-value npv-positive">+446 €/m²</span>
    </div>
    <div class="npv-bar-bg"><div class="npv-bar-fill" style="width:100%; background:#86c44e"></div></div>
    <div class="npv-sub">Amortisation: 1,7 Jahre</div>
  </div>
  <div class="npv-item">
    <div class="npv-header">
      <span class="npv-scenario">Basisfall (15% PCE, 0,22 €/kWh)</span>
      <span class="npv-value" style="color:var(--accent)">+119 €/m²</span>
    </div>
    <div class="npv-bar-bg"><div class="npv-bar-fill" style="width:65%; background:var(--accent)"></div></div>
    <div class="npv-sub">Amortisation: 6,8 Jahre</div>
  </div>
  <div class="npv-item">
    <div class="npv-header">
      <span class="npv-scenario">Pessimistisch (8% PCE, 0,15 €/kWh)</span>
      <span class="npv-value npv-negative">−79 €/m²</span>
    </div>
    <div class="npv-bar-bg"><div class="npv-bar-fill" style="width:25%; background:#ef4444"></div></div>
    <div class="npv-sub">Keine Amortisation über 20 Jahre</div>
  </div>
`;

// EU Dev
document.getElementById('euDev').innerHTML = `
  <div class="eu-grid">
    ${[
      { country: 'Deutschland', org: 'Fraunhofer ISE (Freiburg)', desc: 'Marktführer in Perowskit-Tandem-Zellen; aktuell 29,8 % PCE (2-fach Tandem), Fokus auf Skalierung und Langzeitstabilität. BMBF-Förderung "Perowskit-Solar".' },
      { country: 'Deutschland', org: 'Helmholtz-Zentrum Berlin', desc: 'Perowskit/Silizium Tandem, 29,8 % PCE Rekord (2024). Kooperation mit REC Group für Industrialisierung.' },
      { country: 'Niederlande', org: 'ECN / TNO (Petten)', desc: 'Rol-zu-Rol Druckbeschichtung für Perowskit-Module. EU-Projekt VIPERLAB: gemeinsame Infrastruktur.' },
      { country: 'Frankreich', org: 'CEA / INES (Chambery)', desc: 'TARC-Pilotfassaden in HORIZON-Projekten. Thermochrome Fassadenpaneele im Demonstrationsmaßstab.' },
      { country: 'Schweiz', org: 'EPFL (Lausanne)', desc: 'Grätzel-Lab: Perowskit-Grundlagenforschung, Wirkungsgradrekorde, Kommerzialisierung via Saule Technologies.' },
      { country: 'EU-weit', org: 'VIPERLAB / PEARL PV', desc: 'Europäische Netzwerke für Perowskit-Validierung, gemeinsame Testprotokolle und Skalierbarkeitsforschung.' },
    ].map(e => `
      <div class="eu-item">
        <div class="eu-country">${e.country}</div>
        <div class="eu-org">${e.org}</div>
        <div class="eu-desc">${e.desc}</div>
      </div>
    `).join('')}
  </div>
`;

// ── ROADMAP ──
const roadmapData = {
  semester: `
    <div class="gantt">
      <div class="gantt-weeks">
        ${Array.from({length: 14}, (_,i) => `<div class="gantt-week">W${i+1}</div>`).join('')}
      </div>
      ${[
        { phase: 'Phase 1 — Literatur & Planung (W1–3)', rows: [
          { label: 'Literaturrecherche', start: 0, dur: 3 },
          { label: 'Materialauswahl', start: 1, dur: 2 },
          { label: 'Versuchsmatrix erstellen', start: 2, dur: 1 },
        ]},
        { phase: 'Phase 2 — Substrat & Beschichtung (W4–7)', rows: [
          { label: 'Substrat-Vorbereitung', start: 3, dur: 1 },
          { label: 'Primer & ETL', start: 3, dur: 2 },
          { label: 'Perowskit-Beschichtung', start: 4, dur: 2 },
          { label: 'HTL & Elektrode', start: 5, dur: 2 },
        ]},
        { phase: 'Phase 3 — Messung & Tests (W8–11)', rows: [
          { label: 'IV-Kennlinien & PCE', start: 7, dur: 2 },
          { label: 'Haftung & Risstest', start: 8, dur: 2 },
          { label: 'Alterungsversuche', start: 8, dur: 3 },
          { label: 'SEM / XRD-Analyse', start: 9, dur: 2 },
        ]},
        { phase: 'Phase 4 — Auswertung & Schreiben (W12–14)', rows: [
          { label: 'Datenauswertung', start: 11, dur: 2 },
          { label: 'Semesterarbeit schreiben', start: 11, dur: 3 },
          { label: 'Präsentation', start: 13, dur: 1 },
        ]},
      ].map(phase => `
        <div class="gantt-phase">
          <div class="gantt-phase-title">${phase.phase}</div>
          ${phase.rows.map(r => `
            <div class="gantt-row">
              <div class="gantt-label">${r.label}</div>
              <div class="gantt-track">
                <div class="gantt-bar" style="left: ${(r.start/14*100).toFixed(1)}%; width: ${(r.dur/14*100).toFixed(1)}%"></div>
              </div>
            </div>
          `).join('')}
        </div>
      `).join('')}
    </div>
  `,
  tech: `
    <div class="tech-timeline">
      <div class="tech-stage current">
        <div class="tech-year">Heute — 2026 (Deine Arbeit)</div>
        <div class="tech-title">Stufe 1: Labor &amp; Machbarkeitsnachweis</div>
        <div class="tech-desc">Kleine 5×5 cm Demokörper, instabile Perowskite, PCE 17–21 % (Sprühbeschichtung). Fokus: Schichtaufbau verstehen, Haftung und erste Messungen. Deine Semesterarbeit sitzt genau hier.</div>
      </div>
      <div class="tech-stage">
        <div class="tech-year">2027–2030</div>
        <div class="tech-title">Stufe 2: Pilotprojekte &amp; erste Nischenanwendungen</div>
        <div class="tech-desc">Stabile Formulierungen (> 1000 h @ 85°C), erste Nischenanwendungen auf Spezialfassaden und Fahrzeugdächern. Kosten noch hoch (~300 €/m²), aber erste kommerzielle Piloten. Bleifreie Alternativen erreichen 20 % PCE.</div>
      </div>
      <div class="tech-stage">
        <div class="tech-year">2031–2035</div>
        <div class="tech-title">Stufe 3: Serienreife &amp; Markteinführung</div>
        <div class="tech-desc">Standardisierte Solar-Paint-Systeme in OEM-Lackierlinien integriert. Kosten unter 100 €/m², PCE über 22 % auf flexiblem Substrat. EU-Normen für Solarfassaden eingeführt. Erste Großprojekte auf Industriehallen.</div>
      </div>
      <div class="tech-stage">
        <div class="tech-year">2036–2040+</div>
        <div class="tech-title">Stufe 4: Massenmarkt &amp; Kreislaufwirtschaft</div>
        <div class="tech-desc">Solar-Paint als Standardprodukt in Bau- und Automobilindustrie. PCE > 25 % (Tandem-Integration), Recyclingkonzepte für bleihaltige Altschichten. Kombination mit TARC und PCM zu vollintegriertem „Smart Envelope".</div>
      </div>
    </div>
  `,
};

const rmTabs = document.querySelectorAll('.rm-tab');
const rmContent = document.getElementById('roadmapContent');
function renderRoadmap(key) {
  rmContent.innerHTML = roadmapData[key];
}
rmTabs.forEach(btn => {
  btn.addEventListener('click', () => {
    rmTabs.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    renderRoadmap(btn.dataset.rm);
  });
});
renderRoadmap('semester');
