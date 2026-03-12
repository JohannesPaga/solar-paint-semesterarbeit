// ── THEME TOGGLE ──
const html = document.documentElement;
const themeBtn = document.getElementById('themeToggle');
function getTheme() {
  return html.getAttribute('data-theme') || (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
}
themeBtn.addEventListener('click', () => {
  html.setAttribute('data-theme', getTheme() === 'dark' ? 'light' : 'dark');
});

// ── HAMBURGER ──
const hamburger = document.getElementById('hamburger');
const nav = document.getElementById('mainNav');
hamburger.addEventListener('click', () => nav.classList.toggle('open'));
document.addEventListener('click', (e) => {
  if (!nav.contains(e.target) && !hamburger.contains(e.target)) nav.classList.remove('open');
});

// ── ACTIVE NAV ──
const sections = document.querySelectorAll('.content-section, .hero');
const navLinks = document.querySelectorAll('.nav-link');
const observer = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      navLinks.forEach(l => l.classList.remove('active'));
      const link = document.querySelector(`.nav-link[data-section="${e.target.id}"]`);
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

// ── LAYER DATA (Schichtdicken nach Literatur 2024/2025) ──
const layerData = [
  {
    name: 'Schutzlack / Topcoat',
    thickness: '2–5 µm',
    material: 'UV-stabiler Fluorlack (PVDF) oder Silikonharz-Klarlack',
    function: 'Mechanischer Schutz, UV-Stabilisierung und Feuchtigkeitssperre für alle darunterliegenden funktionellen Schichten. Muss hochtransparent (&gt;90 % bei 400–800 nm) und dauerhaft witterungsbeständig sein.',
    params: [
      { k: 'Schichtdicke', v: '2–5 µm' },
      { k: 'Transmission (sichtbar)', v: '> 90 %' },
      { k: 'UV-Prüfung', v: '≥ 1.000 h QUV (DIN EN ISO 4892-3)' },
      { k: 'Haftung (Gitterschnitt)', v: 'Gt0 oder Gt1 (DIN ISO 2409)' },
      { k: 'Wasseraufnahme', v: '< 1 % (24 h, 23°C)' },
    ],
    tip: 'PVDF-basierte Lacke (Kynar, Daikin) bieten beste Langzeitstabilität auf Metallfassaden. Für Automobil: kratzfeste Nano-Keramik-Topcoats bevorzugt.',
    source: 'Allg. Beschichtungsnorm; Solvay PVDF Datenblatt',
  },
  {
    name: 'Transparente Elektrode (AgNW)',
    thickness: '80–120 nm',
    material: 'Silber-Nanodrähte (AgNW, ⌀ 20–50 nm) oder ITO; Alternativen: PEDOT:PSS, AZO',
    function: 'Obere Elektrode: sammelt die erzeugten Ladungsträger aus der HTL ab, ohne das einfallende Licht merklich zu blockieren. Schichtwiderstand und Transmission stehen im Zielkonflikt.',
    params: [
      { k: 'Schichtdicke (AgNW-Netz)', v: '80–120 nm' },
      { k: 'Schichtwiderstand', v: '10–20 Ω/sq' },
      { k: 'Transmission @ 550 nm', v: '> 85 %' },
      { k: 'Flexibilität', v: 'Erhalten bei Biegeradius ≥ 5 mm' },
      { k: 'Auftragung', v: 'Meyer-Stab oder Sprühbeschichtung' },
    ],
    tip: 'AgNW ist ITO für flexible Substrate überlegen. ITO ist spröde — auf Trapezblech oder gebogenen Karosserieteilen nicht geeignet.',
    source: 'ACS Appl. Mater. Interfaces 2020; Wiley Adv. Mater. 2025',
  },
  {
    name: 'HTL — Lochleiter',
    thickness: '100–200 nm',
    material: 'Spiro-OMeTAD (klassisch) oder NiOₓ (anorganisch, stabiler)',
    function: 'Hole Transport Layer: transportiert Löcher (positive Ladungsträger) zur oberen Elektrode, blockiert gleichzeitig Elektronen. Entscheidend für Wirkungsgrad und Stabilität.',
    params: [
      { k: 'Schichtdicke', v: '100–200 nm' },
      { k: 'HOMO (Spiro-OMeTAD)', v: '−5,22 eV' },
      { k: 'HOMO (NiOₓ)', v: '−5,4 eV' },
      { k: 'Auftragung', v: 'Spincoating 4.000 rpm / 20 s' },
      { k: 'Stabilität Spiro', v: 'Feuchteempfindlich → Kapselung nötig' },
      { k: 'Stabilität NiOₓ', v: 'Deutlich robuster, für Industrie geeignet' },
    ],
    tip: 'NiOₓ wird für industrielle Anwendungen bevorzugt: bessere Thermostabilität, kein Dopant nötig. Nachteil: höherer Prozessaufwand (Sputtern oder Nasschemie bei 150–200°C).',
    source: 'Nature Energy 2023; Fraunhofer ISE Jahresbericht 2024',
  },
  {
    name: '★ Perowskit-Aktivschicht',
    thickness: '400–600 nm',
    material: 'MAPbI₃, FAPbI₃ oder Mischperowskit (Cs/FA/MA); bleifreie Alt.: CsSnI₃, Bi-Perowskit',
    function: 'Das Herzstück — absorbiert Sonnenlicht und erzeugt Elektron-Loch-Paare. Die Bandlücke von ~1,55 eV ist nahezu optimal für das AM1.5G-Sonnenspektrum. Diffusionslänge über 4 µm (Rekordwerte 2024).',
    params: [
      { k: 'Schichtdicke (optimal)', v: '400–600 nm (sub-µm)' },
      { k: 'Bandlücke (MAPbI₃)', v: '1,55 eV' },
      { k: 'Absorptionskoeffizient', v: '~10⁵ cm⁻¹' },
      { k: 'Diffusionslänge (Rekord)', v: '> 4 µm (Nature Commun. 2024)' },
      { k: 'PCE Labor-Rekord', v: '> 26 % (NREL/Fraunhofer 2025)' },
      { k: 'PCE Sprühbeschichtung', v: '17–21 % (ACS Appl. Mater. 2020)' },
      { k: 'Stabilität', v: '> 1.100 h @ 85°C, 95 % Initialleistung' },
    ],
    tip: 'Dicke &gt;1 µm senkt die PCE durch Gitterverspannung (strain relaxation) signifikant. Optimum liegt klar bei 400–600 nm. Dickere Schichten nur für texturierte Substrate (Si-Tandem).',
    source: 'Nature Commun. 2024 (DOI: 10.1038/s41467-024-47019-8); NREL Efficiency Chart 2025',
  },
  {
    name: 'ETL — Elektronenleiter (SnO₂)',
    thickness: '20–40 nm',
    material: 'SnO₂ (aus wässriger Dispersion, Niedertemperatur) oder kompaktes TiO₂ (Hochtemperatur)',
    function: 'Electron Transport Layer: leitet Elektronen zur unteren Elektrode (Kathode), blockiert Löcher. SnO₂ hat gegenüber TiO₂ entscheidende Vorteile für Metallsubstrat-Anwendungen.',
    params: [
      { k: 'Schichtdicke', v: '20–40 nm' },
      { k: 'Bandlücke SnO₂', v: '3,6 eV (breiter → weniger UV-Absorption)' },
      { k: 'Prozesstemperatur SnO₂', v: '100–150°C (metallverträglich)' },
      { k: 'Prozesstemperatur TiO₂', v: '450–500°C (für Metall ungeeignet)' },
      { k: 'Auftragung', v: 'Spincoating oder Slot-Die aus wässriger Disp.' },
      { k: 'Elektronenmobilität', v: '~240 cm²/Vs (SnO₂)' },
    ],
    tip: 'SnO₂ ist die klare Wahl für Metallsubstrate: Niedertemperaturprozess unter 150°C, kompatibel mit verzinktem Stahl und Aluminium. TiO₂ nur für starre Glassubstrate sinnvoll.',
    source: 'Joule 2022; ScienceDirect Slot-Die Review 2020',
  },
  {
    name: 'Leitfähiger Primer (ITO / AZO)',
    thickness: '100–150 nm',
    material: 'ITO (Indiumzinnoxid) oder AZO (ZnO:Al, 2 % Al) als kostengünstige Alternative',
    function: 'Untere transparente Elektrode: elektrische Verbindung zwischen Metallsubstrat und ETL. Muss leitfähig, transparent und chemisch kompatibel mit dem Korrosionsschutzprimer sein.',
    params: [
      { k: 'Schichtdicke', v: '100–150 nm' },
      { k: 'Schichtwiderstand ITO', v: '< 10 Ω/sq' },
      { k: 'Schichtwiderstand AZO', v: '10–20 Ω/sq' },
      { k: 'Transmission @ 550 nm', v: '> 80 %' },
      { k: 'Auftragung', v: 'DC-Sputtern (Argon-Atmosphäre, 50–100 W)' },
      { k: 'Kosten', v: 'AZO ~3× günstiger als ITO (kein Indium)' },
    ],
    tip: 'AZO (ZnO:Al) ist die bevorzugte Alternative zu ITO für großflächige Industrieanwendungen — günstiger, kein seltenes Indium, ausreichende Leitfähigkeit für Solar-Paint-Anwendung.',
    source: 'Solar Energy Materials and Solar Cells 2023',
  },
  {
    name: 'Korrosionsschutz (Zinkphosphat-Primer)',
    thickness: '5–20 µm',
    material: 'Zinkphosphat-Epoxid-Primer (Stahl) oder Cr-freier Zr/Ti-Primer (Aluminium)',
    function: 'Schützt das Metallsubstrat vor Korrosion und sorgt für Haftung aller Folgeschichten. Muss mit dem leitfähigen Primer chemisch und mechanisch kompatibel sein.',
    params: [
      { k: 'Schichtdicke', v: '5–20 µm' },
      { k: 'Haftfestigkeit', v: '> 5 MPa (Haftzugtest DIN EN ISO 4624)' },
      { k: 'Salzsprühtest', v: '> 500 h (DIN EN ISO 9227)' },
      { k: 'Trocknungszeit', v: '20–60 min @ 80°C' },
      { k: 'Alu-Substrat', v: 'Cr(VI)-freie Konversionsschicht (EU-REACH)' },
      { k: 'Schichtgewicht', v: '2–3 g/m² (Zinkphosphat)' },
    ],
    tip: 'Für Aluminiumsubstrate (Automobil) sind Cr(VI)-freie Zirkonium/Titan-Konversionsschichten vorgeschrieben (EU REACH-Verordnung). Kompatibilitätstest mit ITO/AZO-Primer durchführen.',
    source: 'DIN EN ISO 9227; Hempel/AkzoNobel Produktdatenblatt',
  },
  {
    name: 'Metallsubstrat',
    thickness: '0,5–3 mm',
    material: 'Verzinkter Stahl DX51D (Industriehalle) oder Aluminium AA6022-T4 (Automobil)',
    function: 'Mechanischer Träger des gesamten Schichtsystems. Muss vor der Beschichtung sorgfältig entfettet, gereinigt und aktiviert werden. Rauigkeit beeinflusst alle Folgeschichten direkt.',
    params: [
      { k: 'Industriehalle (Trapezblech)', v: 'DX51D, t = 0,6–1,5 mm, Zn 275 g/m²' },
      { k: 'Automobil', v: 'AA6022-T4, t = 0,8–1,2 mm' },
      { k: 'Ziel-Rauigkeit', v: 'Ra < 0,8 µm (Profilometer)' },
      { k: 'Vorbereitung Schritt 1', v: 'Entfetten: Aceton-Ultraschallbad 10 min' },
      { k: 'Vorbereitung Schritt 2', v: 'Spülen: IPA-Bad 5 min' },
      { k: 'Vorbereitung Schritt 3', v: 'Aktivieren: O₂-Plasma 2 min, 100 W' },
    ],
    tip: 'Kontaminationsfreiheit ist entscheidend — Fingerabdrücke oder Öl-Rückstände führen zu Schichtdefekten und stark reduzierter PCE. Immer mit Nitril-Handschuhen arbeiten.',
    source: 'EN 10346 (Trapezblech); Aluminium Handbook 2023',
  },
];

const layerItems = document.querySelectorAll('.layer-item');
const layerDetail = document.getElementById('layerDetail');

function renderLayerDetail(idx) {
  const d = layerData[idx];
  layerDetail.innerHTML = `
    <div style="margin-bottom:var(--space-5)">
      <div style="font-size:var(--text-xs);color:var(--accent);font-weight:700;text-transform:uppercase;letter-spacing:.08em;margin-bottom:var(--space-2)">Schicht ${8 - idx}</div>
      <div style="font-family:var(--font-display);font-size:var(--text-lg);font-weight:700;margin-bottom:var(--space-2)">${d.name}</div>
      <span style="font-size:var(--text-xs);color:var(--accent);background:var(--accent-dim);border:1px solid var(--accent-glow);border-radius:999px;padding:2px 12px;display:inline-block">${d.thickness}</span>
    </div>
    <div style="font-size:var(--text-xs);font-weight:700;text-transform:uppercase;letter-spacing:.06em;color:var(--color-text-muted);margin-bottom:var(--space-2)">Material</div>
    <div style="font-size:var(--text-sm);background:var(--color-surface-offset);padding:var(--space-3);border-radius:var(--radius-sm);margin-bottom:var(--space-4)">${d.material}</div>
    <div style="font-size:var(--text-xs);font-weight:700;text-transform:uppercase;letter-spacing:.06em;color:var(--color-text-muted);margin-bottom:var(--space-2)">Funktion</div>
    <div style="font-size:var(--text-sm);color:var(--color-text-muted);margin-bottom:var(--space-4)">${d.function}</div>
    <div style="font-size:var(--text-xs);font-weight:700;text-transform:uppercase;letter-spacing:.06em;color:var(--color-text-muted);margin-bottom:var(--space-3)">Kennwerte</div>
    <div style="display:flex;flex-direction:column;gap:var(--space-1);margin-bottom:var(--space-4)">
      ${d.params.map(p=>`
        <div style="display:flex;justify-content:space-between;align-items:baseline;font-size:var(--text-sm);padding:var(--space-2) var(--space-3);background:var(--color-surface-offset);border-radius:var(--radius-sm)">
          <span style="color:var(--color-text-muted);flex-shrink:0;margin-right:var(--space-4)">${p.k}</span>
          <span style="font-weight:500;text-align:right">${p.v}</span>
        </div>`).join('')}
    </div>
    <div style="background:var(--color-surface-offset);border-left:3px solid var(--accent);padding:var(--space-3) var(--space-4);border-radius:0 var(--radius-sm) var(--radius-sm) 0;font-size:var(--text-sm);color:var(--color-text-muted);margin-bottom:var(--space-3)">
      <strong style="color:var(--color-text)">Praxistipp:</strong> ${d.tip}
    </div>
    <div style="font-size:var(--text-xs);color:var(--color-text-faint)">Quelle: ${d.source}</div>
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
    title: 'Anwendungsfeld A — Industriehallen (Trapezblech)',
    content: `
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:var(--space-6)">
        <div>
          <div style="font-size:var(--text-xs);font-weight:700;text-transform:uppercase;letter-spacing:.08em;color:var(--accent);margin-bottom:var(--space-4)">Substrat &amp; Herausforderungen</div>
          <div style="background:var(--color-surface-offset);border-radius:var(--radius-md);padding:var(--space-4);margin-bottom:var(--space-4)">
            <div style="font-size:var(--text-sm);font-weight:600;margin-bottom:var(--space-2)">Trapezblech DX51D</div>
            <div style="display:flex;flex-direction:column;gap:var(--space-1)">
              ${[['Material','Verzinkter Stahl, Zn 275 g/m²'],['Dicke','0,6–1,5 mm'],['Rauigkeit (Ziel)','Ra &lt; 0,8 µm'],['Flächenpotenzial DE','&gt; 5 Mrd. m² Hallendächer']].map(([k,v])=>`
              <div style="display:flex;justify-content:space-between;font-size:var(--text-sm);padding:var(--space-1) 0;border-bottom:1px solid var(--color-divider)"><span style="color:var(--color-text-muted)">${k}</span><span style="font-weight:500">${v}</span></div>`).join('')}
            </div>
          </div>
          <ul style="font-size:var(--text-sm);color:var(--color-text-muted);display:flex;flex-direction:column;gap:var(--space-2)">
            ${['Trapezprofil: konturfolgende Beschichtung nötig (Slot-Die bevorzugt)','Thermische Ausdehnung: Schichtsystem muss rissüberbrückend sein','Große Flächen (&gt;1.000 m²): gleichmäßige Schichtdicke kritisch','Witterung: Hagel, UV, Frost — hohe Anforderungen an Topcoat','Kontaktierung: Sammelschienen entlang Wellenrippen platzieren'].map(t=>`<li style="padding-left:1.2rem;position:relative"><span style="position:absolute;left:0;color:var(--accent)">→</span>${t}</li>`).join('')}
          </ul>
        </div>
        <div>
          <div style="font-size:var(--text-xs);font-weight:700;text-transform:uppercase;letter-spacing:.08em;color:var(--accent);margin-bottom:var(--space-4)">Wirtschaftlichkeit (NPV, 20 Jahre)</div>
          <div style="display:flex;flex-direction:column;gap:var(--space-3)">
            ${[{s:'Optimistisch',npv:'+446 €/m²',amor:'1,7 Jahre',bg:'rgba(134,196,78,0.1)',bc:'rgba(134,196,78,0.3)',c:'#86c44e',pce:'20% PCE, 0,30 €/kWh'},
               {s:'Basisfall',   npv:'+119 €/m²',amor:'6,8 Jahre',bg:'rgba(245,158,11,0.1)',bc:'rgba(245,158,11,0.3)',c:'var(--accent)',pce:'15% PCE, 0,22 €/kWh'},
               {s:'Pessimistisch',npv:'−79 €/m²', amor:'Keine',   bg:'rgba(239,68,68,0.1)', bc:'rgba(239,68,68,0.3)', c:'#ef4444',pce:'8% PCE, 0,15 €/kWh'}].map(n=>`
            <div style="background:${n.bg};border:1px solid ${n.bc};border-radius:var(--radius-md);padding:var(--space-4)">
              <div style="font-size:var(--text-xs);font-weight:700;color:${n.c};text-transform:uppercase;margin-bottom:var(--space-1)">${n.s}</div>
              <div style="font-family:var(--font-display);font-size:var(--text-xl);font-weight:700;color:${n.c}">${n.npv}</div>
              <div style="font-size:var(--text-xs);color:var(--color-text-muted)">Amortisation: ${n.amor} · ${n.pce}</div>
            </div>`).join('')}
          </div>
        </div>
      </div>`,
  },
  auto: {
    title: 'Anwendungsfeld B — Automobil (Karosserie)',
    content: `
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:var(--space-6)">
        <div>
          <div style="font-size:var(--text-xs);font-weight:700;text-transform:uppercase;letter-spacing:.08em;color:var(--accent);margin-bottom:var(--space-4)">Referenz: Mercedes Vision Iconic</div>
          <div style="background:var(--color-surface-offset);border-radius:var(--radius-md);padding:var(--space-4);margin-bottom:var(--space-4)">
            <div style="font-size:var(--text-sm);font-weight:600;margin-bottom:var(--space-2)">Technische Eckdaten (Ziel)</div>
            ${[['Substrat','AA6022-T4 Aluminium'],['Schichtdicke Aktivschicht','5 µm (Gesamtaufbau)'],['Wirkungsgrad (Ziel)','~20 % PCE'],['Lackprozess','Integration in KTL-Linie'],['Max. Prozesstemperatur','180°C (KTL-Kompatibilität)']].map(([k,v])=>`
            <div style="display:flex;justify-content:space-between;font-size:var(--text-sm);padding:var(--space-1) 0;border-bottom:1px solid var(--color-divider)"><span style="color:var(--color-text-muted)">${k}</span><span style="font-weight:500">${v}</span></div>`).join('')}
          </div>
          <ul style="font-size:var(--text-sm);color:var(--color-text-muted);display:flex;flex-direction:column;gap:var(--space-2)">
            ${['Kratzfestigkeit: Alltagsbelastung (Autowäsche, Steinschlag)','Farbtransparenz: Fahrzeugfarbe muss erkennbar bleiben','Temperaturen: bis 85°C auf dunklen Karosserieflächen im Sommer','OEM-Integration: KTL-Prozess-Kompatibilität zwingend','Kontaktierung: Dachantenne oder Dachrahmen als Busbar nutzen'].map(t=>`<li style="padding-left:1.2rem;position:relative"><span style="position:absolute;left:0;color:var(--accent)">→</span>${t}</li>`).join('')}
          </ul>
        </div>
        <div>
          <div style="font-size:var(--text-xs);font-weight:700;text-transform:uppercase;letter-spacing:.08em;color:var(--accent);margin-bottom:var(--space-4)">Energiepotenzial (Hochrechnung)</div>
          <div style="background:var(--color-surface-offset);border-radius:var(--radius-lg);padding:var(--space-5)">
            <div style="font-size:var(--text-xs);color:var(--color-text-muted);margin-bottom:var(--space-4)">Annahmen: 6 m² Dachfläche, 18 % PCE, Einstrahlung DE ~1.100 kWh/m²/a</div>
            <div style="font-family:var(--font-display);font-size:var(--text-2xl);font-weight:700;color:var(--accent);margin-bottom:var(--space-1)">~1.190 kWh/a</div>
            <div style="font-size:var(--text-sm);color:var(--color-text-muted);margin-bottom:var(--space-5)">Theoretischer Jahresertrag</div>
            ${[['Reichweite EV','+200–300 km/a'],['CO₂-Einsparung','~480 kg/a'],['Benzinäquivalent','~119 Liter/a'],['Amortisation (Basis)','~12–15 Jahre']].map(([k,v])=>`
            <div style="display:flex;justify-content:space-between;font-size:var(--text-sm);padding:var(--space-2) 0;border-bottom:1px solid var(--color-divider)"><span style="color:var(--color-text-muted)">${k}</span><span style="font-weight:600">${v}</span></div>`).join('')}
          </div>
        </div>
      </div>`,
  },
  vergleich: {
    title: 'Direktvergleich — Industriehalle vs. Automobil',
    content: `
      <div style="overflow-x:auto">
        <table style="width:100%;border-collapse:collapse;font-size:var(--text-sm)">
          <thead>
            <tr style="border-bottom:2px solid var(--color-border)">
              <th style="padding:var(--space-3) var(--space-4);text-align:left;color:var(--color-text-muted);font-size:var(--text-xs);text-transform:uppercase;letter-spacing:.05em">Parameter</th>
              <th style="padding:var(--space-3) var(--space-4);text-align:center;color:var(--accent);font-weight:700">Industriehalle</th>
              <th style="padding:var(--space-3) var(--space-4);text-align:center;color:var(--color-text-muted);font-weight:700">Automobil</th>
            </tr>
          </thead>
          <tbody>
            ${[
              ['Substrat','Trapezblech (Stahl DX51D)','Aluminium AA6022-T4'],
              ['Schicht 1 — Korrosionsschutz','Zinkphosphat-Primer (5–20 µm)','Cr-freier Zr/Ti-Primer'],
              ['Schicht 3 — leitf. Primer','ITO oder AZO (100–150 nm)','ITO gesputtert (100–150 nm)'],
              ['Schicht 4 — ETL','SnO₂ aus Lösung (20–40 nm)','SnO₂ aus Lösung (20–40 nm)'],
              ['Schicht 5 — Aktivschicht','MAPbI₃ / FAPbI₃ (400–600 nm)','MAPbI₃ / FAPbI₃ (400–600 nm)'],
              ['Schicht 6 — HTL','NiOₓ (100–200 nm)','NiOₓ oder Spiro (100–200 nm)'],
              ['Schicht 7 — Elektrode','AgNW-Netz (80–120 nm)','AgNW-Netz (80–120 nm)'],
              ['Schicht 8 — Topcoat','PVDF-Klarlack (2–5 µm)','Nano-Keramik-Klarlack (2–3 µm)'],
              ['Wirkungsgrad Ziel','17–20 %','18–22 %'],
              ['Max. Prozesstemperatur','< 200°C','< 180°C (KTL)'],
              ['Flächenpotenzial','Sehr groß (> 1.000 m²)','Klein (~6–8 m²/Fahrzeug)'],
              ['TRL aktuell','3–4','2–3'],
              ['Hauptherausforderung','Konturfolge Trapezprofil','Kratzfestigkeit, KTL-Integration'],
            ].map(([p,a,b])=>`
              <tr style="border-bottom:1px solid var(--color-divider)">
                <td style="padding:var(--space-3) var(--space-4);color:var(--color-text-muted)">${p}</td>
                <td style="padding:var(--space-3) var(--space-4);text-align:center;font-weight:500">${a}</td>
                <td style="padding:var(--space-3) var(--space-4);text-align:center;font-weight:500">${b}</td>
              </tr>`).join('')}
          </tbody>
        </table>
      </div>`,
  },
};

const appTabs = document.querySelectorAll('.app-tab');
const appContent = document.getElementById('appContent');
function renderApp(key) {
  const d = appData[key];
  appContent.innerHTML = `<h3 style="font-family:var(--font-display);font-size:var(--text-lg);font-weight:700;margin-bottom:var(--space-6)">${d.title}</h3>${d.content}`;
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
    title: 'Phase 1 — Substrat-Vorbereitung',
    steps: [
      {n:'1', t:'Substrat zuschneiden', d:'5×5 cm aus Trapezblech / Aluminiumblech sägen oder scheren'},
      {n:'2', t:'Entfetten', d:'Aceton-Ultraschallbad 10 min, danach IPA-Bad 5 min'},
      {n:'3', t:'Trocknen', d:'N₂-Strom, anschließend 80°C Ofen 15 min'},
      {n:'4', t:'Rauigkeit prüfen', d:'Profilometer: Ra < 0,8 µm sicherstellen; ggf. Nassschliff P1200'},
      {n:'5', t:'Plasma-Aktivierung', d:'O₂-Plasma 2 min, 100 W — verbessert Haftung des Primers um 30–50 %'},
      {n:'6', t:'Korrosionsschutz aufbringen', d:'Zinkphosphat-Primer sprühen (5–20 µm), 80°C / 30 min aushärten'},
      {n:'7', t:'Haftungsprüfung', d:'Gitterschnitt DIN ISO 2409 → Ziel Gt0 oder Gt1'},
      {n:'8', t:'Dokumentation', d:'Fotos, Gewicht (Schichtgewicht Primer berechnen), Probenbezeichnung'},
    ],
  },
  {
    title: 'Phase 2 — Funktionsbeschichtung',
    steps: [
      {n:'9',  t:'Leitfähigen Primer (AZO) aufbringen', d:'DC-Sputtern: Ar-Atmosphäre, 50–100 W, Ziel 100–150 nm; alternativ: leitf. Lack per Spincoating 2.000 rpm/30 s'},
      {n:'10', t:'Schichtwiderstand messen', d:'4-Punkt-Messung → Zielwert < 20 Ω/sq'},
      {n:'11', t:'ETL (SnO₂) aufbringen', d:'SnO₂-Dispersion (2,67 mg/ml in H₂O), Spincoating 3.000 rpm/30 s, UV-Ozon 20 min, 150°C/30 min → 20–40 nm'},
      {n:'12', t:'Perowskit-Lösung vorbereiten', d:'Glovebox (< 10 ppm H₂O): PbI₂ + MAI (1:1 mol) in DMF/DMSO (4:1), 60°C rühren 1h, filtrieren 0,45 µm PTFE'},
      {n:'13', t:'Perowskit aufbringen', d:'Spincoating: 1.000 rpm/10 s → 6.000 rpm/20 s; Antisolvent Chlorbenzol bei 10 s aufgeben; 100°C/10 min aushärten → 400–600 nm'},
      {n:'14', t:'Perowskit-Qualitätskontrolle', d:'Optisch: gleichmäßige braun-schwarze Farbe, keine Pinholes. XRD: Perowskit-Peaks @ 14° und 28° bestätigen'},
      {n:'15', t:'HTL (NiOₓ oder Spiro-OMeTAD) aufbringen', d:'NiOₓ: Spincoating aus EtOH-Dispersion 3.000 rpm/20 s, 150°C/30 min; Spiro: 4.000 rpm/20 s aus CBz-Lösung, 24h Oxidation bei 25°C'},
      {n:'16', t:'Transparente Elektrode (AgNW)', d:'AgNW-Suspension (0,5 mg/ml in EtOH) per Meyer-Stab aufbringen, 100°C/10 min trocknen → 80–120 nm'},
    ],
  },
  {
    title: 'Phase 3 — Kontaktierung &amp; Kapselung',
    steps: [
      {n:'17', t:'Elektroden abschattieren', d:'Klebestreifen-Maske setzen (2 mm Rand freilassen für Kontakte)'},
      {n:'18', t:'Silberleitlack aufbringen', d:'Ag-Paste (z.B. Heraeus SOL9510) auf Kontaktflächen, 120°C/20 min aushärten'},
      {n:'19', t:'Drähte / Kupferband befestigen', d:'Kontaktdrähte mit leitf. Kleber befestigen; elektrische Isolation zwischen + und − Pol prüfen'},
      {n:'20', t:'Topcoat aufbringen', d:'PVDF-Fluorlack sprühen (2–5 µm), 80°C/30 min; Transmission > 90 % prüfen'},
      {n:'21', t:'Kapselung (optional)', d:'UV-härtendes Epoxid für erweiterten Feuchtigkeitsschutz, besonders bei Außenanwendung'},
      {n:'22', t:'Gesamtschichtdicke messen', d:'Profilometer-Messung über Kantenabzug: alle Einzeldicken dokumentieren und mit Zielwerten vergleichen'},
    ],
  },
  {
    title: 'Phase 4 — Charakterisierung &amp; Auswertung',
    steps: [
      {n:'23', t:'J-V-Kennlinie messen', d:'Sonnensimulator AM1.5G, 100 mW/cm²; Vorwärtsscan 1,2→−0,1 V und Rückscan; Schrittweite 10 mV'},
      {n:'24', t:'PCE berechnen', d:'PCE = (JSC × VOC × FF) / Pin; Stabilisierter Wirkungsgrad: MPP-Tracking 60 s'},
      {n:'25', t:'EQE / IPCE messen', d:'Externe Quantenausbeute 300–800 nm; Integration ergibt JSC (Konsistenzcheck)'},
      {n:'26', t:'Haftzugtest', d:'DIN EN ISO 4624: Zielwert > 3 MPa; Bruchbild auswerten (kohäsiv besser als adhäsiv)'},
      {n:'27', t:'Biegetest (Rissüberbrückung)', d:'10 mm Dorn, 100 Zyklen; Leitfähigkeit vor/nach messen (< 10 % Änderung = bestanden)'},
      {n:'28', t:'Alterungstest beschleunigt', d:'QUV-Gerät: 8h UV @ 60°C + 4h Kondensation @ 50°C; 200 h Zyklus; PCE vor/nach vergleichen'},
      {n:'29', t:'85/85-Test', d:'85°C / 85 % rel. Feuchte, 500 h (IEC 61215-Norm); Perowskit-Degradation zu PbI₂ überwachen'},
      {n:'30', t:'REM/SEM-Querschliff', d:'Probekörper einbetten, polieren; Schichtdicken und Grenzflächen im Elektronenmikroskop dokumentieren'},
      {n:'31', t:'XRD-Analyse', d:'Kristallstruktur bestätigen; Degradationsindikator PbI₂-Peak @ 12,6° detektieren'},
      {n:'32', t:'Thermokamera-Messung', d:'Unter Halogenlampe: Temperaturverteilung auf Probekörper aufnehmen; Hot-Spots = Schichtdefekte'},
      {n:'33', t:'Daten auswerten', d:'Python/Excel: J-V-Kurven, Boxplots Reproduzierbarkeit, Vergleichstabelle n ≥ 5 Proben'},
      {n:'34', t:'Semesterarbeit schreiben', d:'Alle Ergebnisse mit Fotos, Diagrammen, Quellenangaben (APA 7) systematisch dokumentieren'},
    ],
  },
];

const phaseBtns = document.querySelectorAll('.phase-btn');
const phaseContent = document.getElementById('phaseContent');
function renderPhase(idx) {
  const d = phaseData[idx];
  phaseContent.innerHTML = `
    <h3 style="font-family:var(--font-display);font-size:var(--text-lg);font-weight:700;margin-bottom:var(--space-6);color:var(--accent)">${d.title}</h3>
    <div class="step-list">
      ${d.steps.map(s=>`
        <div class="step-item">
          <div class="step-num">${s.n}</div>
          <div><div class="step-text">${s.t}</div><div class="step-detail">${s.d}</div></div>
        </div>`).join('')}
    </div>`;
}
phaseBtns.forEach((btn, idx) => {
  btn.addEventListener('click', () => {
    phaseBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    renderPhase(idx);
  });
});
renderPhase(0);

// Materials
const materials = [
  {name:'CH₃NH₃I (MAI)',       role:'Perowskit — A-Komponente',         source:'Greatcell Solar / Sigma-Aldrich'},
  {name:'PbI₂',                role:'Perowskit — B-Komponente',         source:'Sigma-Aldrich, 99,999 %'},
  {name:'SnO₂-Dispersion',     role:'ETL-Schicht (20–40 nm)',           source:'Alfa Aesar / Lumtec'},
  {name:'NiOₓ-Nanopartikel',   role:'HTL-Schicht (100–200 nm)',         source:'Sigma-Aldrich / Strem Chemicals'},
  {name:'Spiro-OMeTAD',        role:'HTL-Schicht (Alternative)',        source:'Merck, ≥ 99 %'},
  {name:'AgNW-Suspension',     role:'Transparente Elektrode (80–120 nm)',source:'Sigma-Aldrich / Kechuang'},
  {name:'DMF / DMSO (4:1)',    role:'Lösemittel Perowskit-Tinte',       source:'VWR / Carl Roth, wasserfrei'},
  {name:'Chlorbenzol',         role:'Antisolvent',                      source:'Sigma-Aldrich, wasserfrei'},
  {name:'Zinkphosphat-Primer', role:'Korrosionsschutz (5–20 µm)',       source:'Hempel / AkzoNobel'},
  {name:'PVDF-Klarlack',       role:'UV-stabiler Topcoat (2–5 µm)',     source:'Daikin Kynar / Solvay'},
  {name:'Ag-Leitpaste',        role:'Kontaktierung Sammelschienen',     source:'Heraeus SOL9510'},
  {name:'AZO-Target (ZnO:Al)', role:'Leitfähiger Primer (Sputtern)',    source:'Kurt J. Lesker / PI-KEM'},
];
document.getElementById('materialsGrid').innerHTML = materials.map(m=>`
  <div class="mat-card">
    <div class="mat-name">${m.name}</div>
    <div class="mat-role">${m.role}</div>
    <div class="mat-source">${m.source}</div>
  </div>`).join('');

// ── MARKET ──
document.getElementById('maturityBars').innerHTML = [
  {label:'Konventionelle PV-Module (Silizium)',     pct:100, tag:'tag-mass',  text:'Massenmarkt'},
  {label:'Organische PV-Beschichtungen (OPV)',      pct:55,  tag:'tag-pilot', text:'Pilotphase'},
  {label:'Perowskit auf Glas (starr)',              pct:45,  tag:'tag-pilot', text:'Early Market'},
  {label:'Perowskit Sprühbeschichtung (flexibel)',  pct:25,  tag:'tag-lab',   text:'Erprobung'},
  {label:'Solar Paint auf Trapezblech',             pct:15,  tag:'tag-lab',   text:'Labor TRL 3–4'},
  {label:'Solar Paint auf Automobil-Karosserie',    pct:10,  tag:'tag-lab',   text:'Labor TRL 2–3'},
].map(m=>`
  <div class="maturity-item">
    <div class="maturity-label"><span>${m.label}</span><span class="maturity-tag ${m.tag}">${m.text}</span></div>
    <div class="maturity-bar-bg"><div class="maturity-bar-fill" style="width:${m.pct}%"></div></div>
  </div>`).join('');

document.getElementById('npvScenarios').innerHTML = [
  {s:'Optimistisch (20 % PCE, 0,30 €/kWh)', v:'+446 €/m²', sub:'Amortisation: 1,7 Jahre', w:'100%', c:'#86c44e', bg:'#86c44e'},
  {s:'Basisfall (15 % PCE, 0,22 €/kWh)',    v:'+119 €/m²', sub:'Amortisation: 6,8 Jahre', w:'65%',  c:'var(--accent)', bg:'var(--accent)'},
  {s:'Pessimistisch (8 % PCE, 0,15 €/kWh)', v:'−79 €/m²',  sub:'Keine Amortisation',      w:'25%',  c:'#ef4444', bg:'#ef4444'},
].map(n=>`
  <div class="npv-item">
    <div class="npv-header"><span class="npv-scenario">${n.s}</span><span class="npv-value" style="color:${n.c}">${n.v}</span></div>
    <div class="npv-bar-bg"><div class="npv-bar-fill" style="width:${n.w};background:${n.bg}"></div></div>
    <div class="npv-sub">${n.sub}</div>
  </div>`).join('');

document.getElementById('euDev').innerHTML = `
  <div class="eu-grid">
    ${[
      {country:'Deutschland', org:'Fraunhofer ISE (Freiburg)',       desc:'Perowskit-Tandem-Zellen, aktuell 29,8 % PCE (2-fach Si/Perowskit). BMBF-Projekt „Perowskit-Solar". Fokus: Skalierung und Langzeitstabilität.'},
      {country:'Deutschland', org:'Helmholtz-Zentrum Berlin (HZB)',  desc:'Perowskit/Silizium-Tandem, 29,8 % PCE Weltrekord 2024. Kooperation REC Group für Industrialisierung.'},
      {country:'Schweiz',     org:'EPFL Lausanne (Grätzel-Lab)',     desc:'Perowskit-Grundlagenforschung, Wirkungsgradrekorde. Kommerzialisierung via Saule Technologies.'},
      {country:'Polen',       org:'Saule Technologies',              desc:'Erste kommerzielle Perowskit-Fassadenmodule (2022). Produktionslinie in Wrocław. Bleifreie Zinn-Perowskite in Entwicklung.'},
      {country:'Niederlande', org:'ECN / TNO (Petten)',              desc:'Rolle-zu-Rolle Druckbeschichtung für Perowskit-Module. EU-Projekt VIPERLAB: gemeinsame Infrastruktur für PSC-Validierung.'},
      {country:'EU-weit',     org:'VIPERLAB / PEARL PV',             desc:'Europäische Netzwerke für Perowskit-Validierung, gemeinsame Testprotokolle nach IEC-Norm und Skalierbarkeitsforschung.'},
    ].map(e=>`
      <div class="eu-item">
        <div class="eu-country">${e.country}</div>
        <div class="eu-org">${e.org}</div>
        <div class="eu-desc">${e.desc}</div>
      </div>`).join('')}
  </div>`;

// ── ROADMAP ──
const roadmapData = {
  semester: `
    <div class="gantt">
      <div class="gantt-weeks">${Array.from({length:14},(_,i)=>`<div class="gantt-week">W${i+1}</div>`).join('')}</div>
      ${[
        {phase:'Phase 1 — Literatur &amp; Planung (W1–3)', rows:[
          {label:'Literaturrecherche Perowskit',start:0,dur:3},
          {label:'Materialauswahl &amp; Bestellung',start:1,dur:2},
          {label:'Versuchsmatrix erstellen',start:2,dur:1},
        ]},
        {phase:'Phase 2 — Substrat &amp; Beschichtung (W4–7)', rows:[
          {label:'Substrat-Vorbereitung',start:3,dur:1},
          {label:'Korrosionsschutz &amp; leitf. Primer',start:3,dur:2},
          {label:'ETL (SnO₂) aufbringen',start:4,dur:1},
          {label:'Perowskit-Beschichtung',start:4,dur:2},
          {label:'HTL &amp; AgNW-Elektrode',start:5,dur:2},
        ]},
        {phase:'Phase 3 — Tests &amp; Charakterisierung (W8–11)', rows:[
          {label:'J-V-Kennlinien (PCE)',start:7,dur:2},
          {label:'Haftzug &amp; Biegetest',start:8,dur:2},
          {label:'Alterung / 85-85-Test',start:8,dur:3},
          {label:'SEM / XRD-Analyse',start:9,dur:2},
        ]},
        {phase:'Phase 4 — Auswertung &amp; Schreiben (W12–14)', rows:[
          {label:'Datenauswertung Python',start:11,dur:2},
          {label:'Semesterarbeit schreiben',start:11,dur:3},
          {label:'Präsentation vorbereiten',start:13,dur:1},
        ]},
      ].map(phase=>`
        <div class="gantt-phase">
          <div class="gantt-phase-title">${phase.phase}</div>
          ${phase.rows.map(r=>`
            <div class="gantt-row">
              <div class="gantt-label">${r.label}</div>
              <div class="gantt-track"><div class="gantt-bar" style="left:${(r.start/14*100).toFixed(1)}%;width:${(r.dur/14*100).toFixed(1)}%"></div></div>
            </div>`).join('')}
        </div>`).join('')}
    </div>`,
  tech: `
    <div class="tech-timeline">
      <div class="tech-stage current">
        <div class="tech-year">Heute — 2026 (Deine Arbeit)</div>
        <div class="tech-title">Stufe 1: Labor &amp; Machbarkeitsnachweis (TRL 3–4)</div>
        <div class="tech-desc">5×5 cm Demokörper auf Metallsubstrat. PCE 17–21 % (Sprühbeschichtung), instabile Perowskite. Fokus: Schichtaufbau, Haftung, erste J-V-Messungen. Deine Semesterarbeit sitzt hier.</div>
      </div>
      <div class="tech-stage">
        <div class="tech-year">2027–2030</div>
        <div class="tech-title">Stufe 2: Pilotprojekte &amp; Nischenanwendungen (TRL 5–6)</div>
        <div class="tech-desc">Stabile Formulierungen (&gt;1.000 h @ 85°C), erste Demonstratoren auf Spezialfassaden und Fahrzeugdächern. Kosten ~300 €/m², aber erste kommerzielle Piloten. Bleifreie Alternativen erreichen 20 % PCE.</div>
      </div>
      <div class="tech-stage">
        <div class="tech-year">2031–2035</div>
        <div class="tech-title">Stufe 3: Serienreife &amp; Markteintritt (TRL 7–8)</div>
        <div class="tech-desc">Solar Paint in OEM-Lackierlinien integriert. Kosten unter 100 €/m², PCE über 22 % auf flexiblem Substrat. EU-Normen (IEC-Erweiterung) für Solarfassaden-Lacke eingeführt. Erste Großprojekte auf Industriehallen.</div>
      </div>
      <div class="tech-stage">
        <div class="tech-year">2036–2040+</div>
        <div class="tech-title">Stufe 4: Massenmarkt &amp; Kreislaufwirtschaft (TRL 9)</div>
        <div class="tech-desc">Solar Paint als Standardprodukt in Bau- und Automobilindustrie. PCE &gt;25 % (Tandem-Integration mit Si), Recyclingkonzepte für bleihaltige Altschichten (WEEE-Richtlinie). Kosten &lt;50 €/m².</div>
      </div>
    </div>`,
};

const rmTabs = document.querySelectorAll('.rm-tab');
const rmContent = document.getElementById('roadmapContent');
rmTabs.forEach(btn => {
  btn.addEventListener('click', () => {
    rmTabs.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    rmContent.innerHTML = roadmapData[btn.dataset.rm];
  });
});
rmContent.innerHTML = roadmapData['semester'];
