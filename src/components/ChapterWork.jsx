import { useEffect, useMemo, useRef, useState } from 'react';
import { PROFILE, RBM_SCREENS, SLOTTED_DATA, WORK_SYSTEMS } from '../data/portfolioData';

function computeVoltage(posCm, row) {
  const mid = (row.vmax + row.vmin) / 2;
  const amp = (row.vmax - row.vmin) / 2;
  const halfWave = Math.abs(row.vminPos - row.vmaxPos) || 15;
  return mid + amp * Math.cos((Math.PI * (posCm - row.vmaxPos)) / halfWave);
}

function SlottedStage({ copy, onOpenLightbox }) {
  const [subTab, setSubTab] = useState('bench');
  const [freqId, setFreqId] = useState('3mhz');
  const [pos, setPos] = useState(0.5);
  const [dragging, setDragging] = useState(false);
  const trackRef = useRef(null);

  const cur = SLOTTED_DATA.find((r) => r.id === freqId) ?? SLOTTED_DATA[2];
  const volt = computeVoltage(pos, cur);

  const updateFromX = (clientX) => {
    const el = trackRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const ratio = Math.max(0, Math.min(1, (clientX - rect.left) / Math.max(1, rect.width)));
    setPos(Math.round(ratio * 60) / 2);
  };

  const pathD = useMemo(() => {
    const pts = [];
    for (let cm = 0; cm <= 30; cm += 0.5) {
      const x = 34 + (cm / 30) * 442;
      const y = 14 + ((11.4 - computeVoltage(cm, cur)) / 4.6) * 124;
      pts.push(`${cm === 0 ? 'M' : 'L'} ${x.toFixed(1)} ${y.toFixed(1)}`);
    }
    return pts.join(' ');
  }, [cur]);

  const probeX = 34 + (pos / 30) * 442;
  const probeY = 14 + ((11.4 - volt) / 4.6) * 124;

  return (
    <div className="rf-stage-inner">
      <div className="ws-subbar">
        <div className="ws-seg-group">
          {['bench', 'schematic', 'photos'].map((tab) => (
            <button
              key={tab}
              type="button"
              className={`ws-seg-btn ${subTab === tab ? 'is-active' : ''}`}
              onClick={() => setSubTab(tab)}
            >
              {copy.rfTabs[tab]}
            </button>
          ))}
        </div>
        <span className="mono-micro">
          x = {pos.toFixed(1)} cm · {volt.toFixed(2)} V · VSWR {cur.vswr.toFixed(2)}
        </span>
      </div>

      {subTab === 'bench' && (
        <div className="rf-stage-bench">
          <div className="rf-freq-bar">
            {SLOTTED_DATA.map((row) => (
              <button
                key={row.id}
                type="button"
                className={`rf-freq-pill ${freqId === row.id ? 'is-active' : ''}`}
                onClick={() => {
                  setFreqId(row.id);
                  setPos(row.vmaxPos);
                }}
              >
                {row.freq} · VSWR {row.vswr}
              </button>
            ))}
          </div>

          <div
            ref={trackRef}
            className={`ws-al-pipe ${dragging ? 'is-dragging' : ''}`}
            onPointerDown={(e) => {
              try {
                e.currentTarget.setPointerCapture?.(e.pointerId);
              } catch {
                // Safe fallback
              }
              setDragging(true);
              updateFromX(e.clientX);
            }}
            onPointerMove={(e) => {
              if (dragging) updateFromX(e.clientX);
            }}
            onPointerUp={() => setDragging(false)}
            onPointerCancel={() => setDragging(false)}
          >
            <div className="ws-al-slot" aria-hidden="true" />
            <div className="ws-al-ticks" aria-hidden="true">
              {[0, 5, 10, 15, 20, 25, 30].map((cm) => (
                <span key={cm} style={{ left: `${(cm / 30) * 100}%` }}>
                  {cm}
                </span>
              ))}
            </div>
            <div className="ws-al-probe" style={{ left: `${(pos / 30) * 100}%` }} aria-hidden="true">
              <span className="ws-al-head" />
              <span className="ws-al-pin" />
            </div>
          </div>

          <svg viewBox="0 0 490 156" className="ws-rf-svg" role="img" aria-label={`Standing wave at ${cur.freq}`}>
            {[7, 8, 9, 10, 11].map((v) => {
              const y = 14 + ((11.4 - v) / 4.6) * 124;
              return (
                <g key={v}>
                  <line x1="34" y1={y} x2="476" y2={y} stroke="rgba(11,15,23,0.12)" strokeDasharray="3 4" />
                  <text x="28" y={y + 3} textAnchor="end" fontSize="9.5" fill="#4B576A" fontFamily="JetBrains Mono">
                    {v}V
                  </text>
                </g>
              );
            })}
            <path d={pathD} fill="none" stroke="#0F3CC9" strokeWidth="2.5" />
            <line x1={probeX} y1="14" x2={probeX} y2="140" stroke="#C42F16" strokeWidth="1.3" strokeDasharray="3 3" />
            <circle cx={probeX} cy={probeY} r="6.5" fill="#FFFFFF" stroke="#C42F16" strokeWidth="2.6" />
          </svg>
          <span className="mono-micro">{copy.rfHint}</span>
        </div>
      )}

      {subTab === 'schematic' && (
        <button
          type="button"
          className="ws-photo-stage"
          onClick={() =>
            onOpenLightbox(
              [{ src: PROFILE.media.slottedDesign, caption: '40 cm Coaxial Slotted Line Architecture & 1N4148 Detector Schematic' }],
              0
            )
          }
        >
          <img src={PROFILE.media.slottedDesign} alt="Slotted line hardware architecture schematic" />
        </button>
      )}

      {subTab === 'photos' && (
        <div className="ws-photo-pair">
          <button
            type="button"
            className="ws-photo-stage"
            onClick={() =>
              onOpenLightbox(
                [
                  { src: PROFILE.media.slottedTest, caption: 'Probe & Digital Multimeter Measurement Bench' },
                  { src: PROFILE.media.slottedTeam, caption: 'Saluran Transmisi Lab Session at UPI Purwakarta' },
                ],
                0
              )
            }
          >
            <img src={PROFILE.media.slottedTest} alt="Multimeter probe measurement on slotted line" />
          </button>
          <button
            type="button"
            className="ws-photo-stage"
            onClick={() =>
              onOpenLightbox(
                [
                  { src: PROFILE.media.slottedTest, caption: 'Probe & Digital Multimeter Measurement Bench' },
                  { src: PROFILE.media.slottedTeam, caption: 'Saluran Transmisi Lab Session at UPI Purwakarta' },
                ],
                1
              )
            }
          >
            <img src={PROFILE.media.slottedTeam} alt="Lab team testing slotted line" style={{ objectPosition: 'center 62%' }} />
          </button>
        </div>
      )}
    </div>
  );
}

function TcpStage({ copy }) {
  const [mode, setMode] = useState('ge');
  const [lossPct, setLossPct] = useState(2.5);
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    let rafId = 0;
    let tick = 0;
    const samples = 84;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(280, Math.floor(rect.width * dpr));
      canvas.height = Math.max(150, Math.floor(rect.height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener('resize', resize);

    const draw = () => {
      const rect = canvas.getBoundingClientRect();
      const w = rect.width;
      const h = rect.height;
      const padL = 34;
      const padR = 12;
      const padT = 14;
      const padB = 18;
      const pw = w - padL - padR;
      const ph = h - padT - padB;
      const k = lossPct / 2.0;

      ctx.clearRect(0, 0, w, h);

      ctx.strokeStyle = 'rgba(9, 28, 66, 0.14)';
      ctx.fillStyle = '#091C42';
      ctx.font = '10px "JetBrains Mono", monospace';
      for (const m of [0, 5, 10]) {
        const y = padT + ((10 - m) / 10) * ph;
        ctx.beginPath();
        ctx.moveTo(padL, y);
        ctx.lineTo(w - padR, y);
        ctx.stroke();
        ctx.fillText(`${m}M`, 4, y + 3);
      }

      if (mode === 'ge') {
        for (let i = 0; i < samples; i++) {
          const phase = (i + Math.floor(tick)) % 44;
          if (phase >= 16 && phase <= 24) {
            const x = padL + (i / (samples - 1)) * pw;
            ctx.fillStyle = 'rgba(196, 47, 22, 0.16)';
            ctx.fillRect(x, padT, pw / samples + 1, ph);
          }
        }
      }

      const series = { bbr: [], cubic: [], reno: [] };
      for (let i = 0; i < samples; i++) {
        const t = i + Math.floor(tick);
        const phase = t % 44;
        const burst = mode === 'ge' && phase >= 16 && phase <= 24;
        const iid = mode === 'iid' && t % Math.max(6, Math.round(16 - lossPct * 2)) === 0;
        let bbr = 9.0 - k * 0.5 + Math.sin(t * 0.22) * 0.25;
        let cubic = 7.8 - k * 0.8 + Math.sin(t * 0.3) * 0.4;
        let reno = 6.1 - k * 0.9 + Math.sin(t * 0.2) * 0.35;
        if (burst) {
          bbr -= 0.7 * k;
          cubic = Math.max(1.3, cubic - 3.1 * k);
          reno = Math.max(0.7, reno - 3.3 * k);
        } else if (iid) {
          cubic = Math.max(2.5, cubic - 1.5 * k);
          reno = Math.max(1.7, reno - 2.1 * k);
        }
        series.bbr.push(Math.max(0.6, Math.min(9.5, bbr)));
        series.cubic.push(Math.max(0.6, Math.min(9.0, cubic)));
        series.reno.push(Math.max(0.5, Math.min(8.5, reno)));
      }

      const plot = (pts, color, lw) => {
        ctx.strokeStyle = color;
        ctx.lineWidth = lw;
        ctx.beginPath();
        pts.forEach((v, idx) => {
          const x = padL + (idx / (samples - 1)) * pw;
          const y = padT + ((10 - v) / 10) * ph;
          if (idx === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        });
        ctx.stroke();
      };
      plot(series.reno, '#C42F16', 1.9);
      plot(series.cubic, '#9F6A00', 2.0);
      plot(series.bbr, '#0F3CC9', 2.6);

      if (!reduced) {
        tick += 0.32;
        rafId = requestAnimationFrame(draw);
      }
    };

    draw();
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
    };
  }, [mode, lossPct]);

  return (
    <div className="tcp-stage-inner">
      <div className="ws-subbar">
        <div className="ws-seg-group">
          <button type="button" className={`ws-seg-btn ${mode === 'iid' ? 'is-active' : ''}`} onClick={() => setMode('iid')}>
            {copy.tcpIid}
          </button>
          <button type="button" className={`ws-seg-btn ${mode === 'ge' ? 'is-active' : ''}`} onClick={() => setMode('ge')}>
            {copy.tcpGe}
          </button>
        </div>
        <label className="tcp-inline-slider">
          <span className="mono-micro">
            {copy.tcpLoss}: {lossPct.toFixed(1)}%
          </span>
          <input
            type="range"
            min="0.5"
            max="5.0"
            step="0.5"
            value={lossPct}
            onChange={(e) => setLossPct(Number(e.target.value))}
          />
        </label>
      </div>

      <div className="ws-tcp-canvas-box">
        <canvas ref={canvasRef} className="ws-tcp-canvas" role="img" aria-label="Wireless TCP congestion control simulator" />
      </div>

      <div className="ws-tcp-legend mono-micro">
        <span style={{ color: '#0F3CC9' }}>━ TCP BBR</span>
        <span style={{ color: '#8A5B00' }}>━ TCP CUBIC</span>
        <span style={{ color: '#C42F16' }}>━ TCP Reno</span>
      </div>
    </div>
  );
}

function WaveguideStage({ copy, onOpenLightbox }) {
  const [view, setView] = useState('bench');
  const [partIdx, setPartIdx] = useState(0);

  const parts = copy.wgParts ?? [];
  const activePart = parts[partIdx] ?? parts[0];

  const gallery = [
    { src: PROFILE.media.labBench, caption: 'Microwave Waveguide Bench, Twin Pyramidal Horn Antennas & Trainer Consoles (UPI Purwakarta)' },
    { src: PROFILE.media.waveguideAssembly, caption: 'Waveguide Components, Protective Hard Case, Twin Horn Antennas & Schematic Reference' },
    { src: PROFILE.media.labDemo, caption: 'Laboratory Tour Exhibition: Live Microwave Waveguide & Horn Antenna Demonstration' },
    { src: PROFILE.media.waveguideTeam, caption: 'Telecommunication Systems Lab Team & Microwave Waveguide Setup at UPI Purwakarta' },
  ];

  const tabOrder = ['bench', 'assembly', 'demo', 'team'];
  const viewIdx = Math.max(0, tabOrder.indexOf(view));
  const activeImg = gallery[viewIdx];

  return (
    <div className="wg-stage-inner">
      <div className="ws-subbar">
        <div className="ws-seg-group">
          {tabOrder.map((tab) => (
            <button
              key={tab}
              type="button"
              className={`ws-seg-btn ${view === tab ? 'is-active' : ''}`}
              onClick={() => setView(tab)}
            >
              {copy.wgTabs[tab]}
            </button>
          ))}
        </div>

        <button
          type="button"
          className="ws-text-btn"
          onClick={() => onOpenLightbox(gallery, viewIdx)}
        >
          {copy.viewGallery}
        </button>
      </div>

      <button
        type="button"
        className="ws-photo-stage ws-photo-stage--tall"
        onClick={() => onOpenLightbox(gallery, viewIdx)}
      >
        <img
          src={activeImg.src}
          alt={activeImg.caption}
          style={view === 'team' || view === 'assembly' ? { objectFit: 'contain', background: '#090C11' } : undefined}
        />
      </button>

      {parts.length > 0 && (
        <div className="wg-inspector">
          <div className="wg-part-pills" role="tablist" aria-label="Waveguide bench components">
            {parts.map((part, idx) => (
              <button
                key={part.id}
                type="button"
                role="tab"
                aria-selected={idx === partIdx}
                className={`ws-screen-chip ${idx === partIdx ? 'is-active' : ''}`}
                onClick={() => setPartIdx(idx)}
              >
                0{idx + 1} · {part.label}
              </button>
            ))}
          </div>
          {activePart && <p className="wg-part-note">{activePart.note}</p>}
        </div>
      )}
    </div>
  );
}

function IotFeederStage({ copy, onOpenLightbox }) {
  const [tab, setTab] = useState('dash');

  const gallery = [
    { src: PROFILE.media.iotDashboard, caption: 'Node-RED Dashboard 2.0: Real-Time Feed Stock (%), Ultrasonic Distance & Manual Trigger' },
    { src: PROFILE.media.iotWiring, caption: 'NodeMCU ESP8266 Detailed Wiring: HC-SR04, DS18B20 (4.7k), MG90S Servo & 470uF Capacitors' },
    { src: PROFILE.media.iotHardware, caption: 'Physical Breadboard & NodeMCU ESP8266 Prototype Assembly' },
  ];

  const order = ['dash', 'wiring', 'hardware'];
  const idx = Math.max(0, order.indexOf(tab));
  const active = gallery[idx];

  return (
    <div className="wg-stage-inner">
      <div className="ws-subbar">
        <div className="ws-seg-group">
          {order.map((key) => (
            <button
              key={key}
              type="button"
              className={`ws-seg-btn ${tab === key ? 'is-active' : ''}`}
              onClick={() => setTab(key)}
            >
              {copy.iotTabs[key]}
            </button>
          ))}
        </div>

        <button
          type="button"
          className="ws-text-btn"
          onClick={() => onOpenLightbox(gallery, idx)}
        >
          {copy.viewGallery}
        </button>
      </div>

      <button
        type="button"
        className="ws-photo-stage ws-photo-stage--tall"
        onClick={() => onOpenLightbox(gallery, idx)}
      >
        <img
          src={active.src}
          alt={active.caption}
          style={{ objectFit: 'contain', background: '#090C11' }}
        />
      </button>
    </div>
  );
}

function FreeRiderStage({ copy, onOpenLightbox }) {
  const [tab, setTab] = useState('milestones');

  const screens = [
    {
      id: 'milestones',
      url: 'freerider-shield.vercel.app/milestones',
      src: PROFILE.media.freeriderMilestones,
      caption: 'FreeRider Shield: Weighted Chapter Contracts, Overdue Takeover & SHA-256 Ledger',
    },
    {
      id: 'receipt',
      url: 'freerider-shield.vercel.app/receipt',
      src: PROFILE.media.freeriderReceipt,
      caption: 'FreeRider Shield: 1-Page Auditable Verified Contribution Receipt & Peer Token Split',
    },
  ];

  const idx = tab === 'milestones' ? 0 : 1;
  const current = screens[idx];

  return (
    <div className="wg-stage-inner">
      <div className="ws-subbar">
        <div className="ws-seg-group">
          {screens.map((sc) => (
            <button
              key={sc.id}
              type="button"
              className={`ws-seg-btn ${tab === sc.id ? 'is-active' : ''}`}
              onClick={() => setTab(sc.id)}
            >
              {copy.freeriderTabs[sc.id]}
            </button>
          ))}
        </div>

        <button
          type="button"
          className="ws-text-btn"
          onClick={() => onOpenLightbox(screens, idx)}
        >
          {copy.viewGallery}
        </button>
      </div>

      <div className="ws-device-stage">
        <button
          type="button"
          className="ws-laptop-bezel"
          onClick={() => onOpenLightbox(screens, idx)}
        >
          <div className="ws-bezel-bar">
            <span className="ws-dots" aria-hidden="true">
              <i /><i /><i />
            </span>
            <span className="mono-micro">{current.url}</span>
          </div>
          <img src={current.src} alt={current.caption} />
        </button>
      </div>
    </div>
  );
}

export function ChapterWork({ copy, lang, onOpenLightbox }) {
  const [selectedIdx, setSelectedIdx] = useState(0);
  const [rbmDevice, setRbmDevice] = useState('desktop');
  const [rbmIdx, setRbmIdx] = useState(0);

  const system = WORK_SYSTEMS[selectedIdx] ?? WORK_SYSTEMS[0];
  const sysCopy = system[lang] ?? system.en;
  const rbmScreen = RBM_SCREENS[rbmIdx] ?? RBM_SCREENS[0];

  const openRbmGallery = () => {
    const gallery = RBM_SCREENS.map((s) => ({
      src: rbmDevice === 'mobile' ? s.mobile : s.desktop,
      caption: `RBM Bimbel (${rbmDevice === 'mobile' ? 'Mobile' : 'Desktop'}): ${lang === 'id' ? s.idLabel : s.en}`,
    }));
    onOpenLightbox(gallery, rbmIdx);
  };

  return (
    <section id="work" className="chapter chapter--dark chapter--work">
      <div className="wrap work-inner">
        <div className="work-head">
          <div>
            <span className="mono-micro mono-sky">{copy.eyebrow}</span>
            <h2 className="mega-h2 mega-h2--white">{copy.title}</h2>
          </div>
          <span className="work-count-pill">{copy.countPill}</span>
        </div>

        <div className="work-grid">
          {/* LEFT: INTERACTIVE POP-UP FOLDERS LIST */}
          <div className="work-index">
            <div className="work-index-top">
              <span className="mono-micro">
                {copy.chooseLabel} · {system.num} / 0{WORK_SYSTEMS.length}
              </span>
              <div className="work-arrows">
                <button
                  type="button"
                  aria-label="Previous system"
                  onClick={() =>
                    setSelectedIdx((i) => (i - 1 + WORK_SYSTEMS.length) % WORK_SYSTEMS.length)
                  }
                >
                  ‹
                </button>
                <button
                  type="button"
                  aria-label="Next system"
                  onClick={() => setSelectedIdx((i) => (i + 1) % WORK_SYSTEMS.length)}
                >
                  ›
                </button>
              </div>
            </div>

            <div className="folder-list" role="tablist" aria-label={copy.chooseLabel}>
              {WORK_SYSTEMS.map((item, idx) => {
                const isActive = idx === selectedIdx;
                return (
                  <button
                    key={item.slug}
                    id={`work-folder-${item.slug}`}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    className={`folder-row ${isActive ? 'is-active' : ''}`}
                    onClick={() => setSelectedIdx(idx)}
                  >
                    {/* ANIMATED MINIATURE POP-UP FOLDER */}
                    <span className="mini-folder" aria-hidden="true">
                      <span className="mini-folder-back" />
                      <img src={item.thumb2} alt="" className="mini-folder-card mini-folder-card--2" />
                      <img src={item.thumb} alt="" className="mini-folder-card mini-folder-card--1" />
                      <span className="mini-folder-front" />
                    </span>

                    <span className="folder-meta">
                      <strong>{item.name}</strong>
                      <span className="folder-status">• {item.status}</span>
                    </span>

                    <span className="folder-num">{item.num}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* RIGHT: PER-PROJECT CHROMATIC MORPHING STAGE CARD */}
          <div className={`ws-stage ws-stage--${system.theme}`} role="tabpanel">
            <div key={system.slug} className="ws-stage-anim">
            {system.slug === 'rbm' && (
              <div className="rbm-ws-wrap">
                <div className="ws-subbar">
                  <div className="ws-seg-group">
                    <button
                      type="button"
                      className={`ws-seg-btn ${rbmDevice === 'desktop' ? 'is-active' : ''}`}
                      onClick={() => setRbmDevice('desktop')}
                    >
                      {copy.desktop}
                    </button>
                    <button
                      type="button"
                      className={`ws-seg-btn ${rbmDevice === 'mobile' ? 'is-active' : ''}`}
                      onClick={() => setRbmDevice('mobile')}
                    >
                      {copy.mobile}
                    </button>
                  </div>

                  <div className="ws-rbm-actions">
                    <span className="mono-micro">
                      0{rbmIdx + 1} / 0{RBM_SCREENS.length}
                    </span>
                    <button type="button" className="ws-text-btn" onClick={openRbmGallery}>
                      {copy.viewGallery}
                    </button>
                  </div>
                </div>

                <div className="ws-rbm-pills">
                  {RBM_SCREENS.map((sc, i) => (
                    <button
                      key={sc.id}
                      type="button"
                      className={`ws-screen-chip ${i === rbmIdx ? 'is-active' : ''}`}
                      onClick={() => setRbmIdx(i)}
                    >
                      {lang === 'id' ? sc.idLabel : sc.en}
                    </button>
                  ))}
                </div>

                <div className={`ws-device-stage ws-device-stage--${rbmDevice}`}>
                  {rbmDevice === 'desktop' ? (
                    <button type="button" className="ws-laptop-bezel" onClick={openRbmGallery}>
                      <div className="ws-bezel-bar">
                        <span className="ws-dots" aria-hidden="true">
                          <i /><i /><i />
                        </span>
                        <span className="mono-micro">{rbmScreen.url}</span>
                      </div>
                      <img src={rbmScreen.desktop} alt={rbmScreen.en} />
                    </button>
                  ) : (
                    <button type="button" className="ws-phone-bezel" onClick={openRbmGallery}>
                      <span className="ws-phone-notch" aria-hidden="true" />
                      <img src={rbmScreen.mobile} alt={rbmScreen.en} />
                    </button>
                  )}
                </div>
              </div>
            )}

            {system.slug === 'slotted' && (
              <SlottedStage copy={copy} onOpenLightbox={onOpenLightbox} />
            )}

            {system.slug === 'jaic-tcp' && <TcpStage copy={copy} />}

            {system.slug === 'pkm-hki' && (
              <button
                type="button"
                className="ws-photo-stage ws-photo-stage--tall"
                onClick={() =>
                  onOpenLightbox(
                    [
                      { src: PROFILE.media.pkmCibatu, caption: 'PkM SMKN 1 Cibatu: 31 TKJ Students Experimental Signal Workshop' },
                      { src: PROFILE.media.labDemo, caption: 'Laboratory Tour Exhibition: Microwave Waveguide & Horn Antenna Demo' },
                    ],
                    0
                  )
                }
              >
                <img src={PROFILE.media.pkmCibatu} alt="PkM SMKN 1 Cibatu experimental signal workshop" />
              </button>
            )}

            {system.slug === 'dl-icdsg' && (
              <button
                type="button"
                className="ws-photo-stage ws-photo-stage--tall"
                onClick={() =>
                  onOpenLightbox(
                    [
                      { src: PROFILE.media.icdsgRevision, caption: 'ICDSG 2026 Conference Registration & Research Coordination at UPI Purwakarta' },
                      { src: PROFILE.media.labDemo, caption: 'UPI Purwakarta Telecommunication Systems Lab Exhibition' },
                    ],
                    0
                  )
                }
              >
                <img src={PROFILE.media.icdsgRevision} alt="ICDSG 2026 research coordination team" />
              </button>
            )}

            {system.slug === 'waveguide' && (
              <WaveguideStage copy={copy} onOpenLightbox={onOpenLightbox} />
            )}

            {system.slug === 'freerider' && (
              <FreeRiderStage copy={copy} onOpenLightbox={onOpenLightbox} />
            )}

            {system.slug === 'iot-feeder' && (
              <IotFeederStage copy={copy} onOpenLightbox={onOpenLightbox} />
            )}

            <div className="ws-stage-foot">
              <div className="ws-stage-foot-top">
                <div>
                  <span className="mono-micro">
                    {system.num} · {sysCopy.subtitle}
                  </span>
                  <h3>{system.name}</h3>
                </div>
                <div className="ws-stage-foot-right">
                  <div className="ws-tag-row">
                    {sysCopy.tags.map((t) => (
                      <span key={t} className="ws-tag">
                        {t}
                      </span>
                    ))}
                  </div>
                  {system.doi && (
                    <a href={system.doi} target="_blank" rel="noopener noreferrer" className="ws-doi-link">
                      {copy.openDoi}
                    </a>
                  )}
                  {system.liveUrl && (
                    <a href={system.liveUrl} target="_blank" rel="noopener noreferrer" className="ws-doi-link">
                      {copy.openLive}
                    </a>
                  )}
                </div>
              </div>
              <p className="ws-stage-desc">{sysCopy.summary}</p>
            </div>
            </div>
          </div>
        </div>
      </div>

      {/* DOUBLE CRISS-CROSSING DIAGONAL X-RIBBON */}
      <div className="x-ribbon-stage" aria-hidden="true">
        <div className="x-ribbon x-ribbon--white">
          <div className="x-ribbon-track">
            {Array.from({ length: 6 }).map((_, i) => (
              <span key={i}>RF HARDWARE * FULL-STACK * WIRELESS RESEARCH * 40 CM SLOTTED LINE *&nbsp;</span>
            ))}
          </div>
        </div>
        <div className="x-ribbon x-ribbon--cobalt">
          <div className="x-ribbon-track x-ribbon-track--rev">
            {Array.from({ length: 6 }).map((_, i) => (
              <span key={i}>RBM BIMBEL * JAIC FIRST AUTHOR * HKI 001447044 * PILMAPRES HARAPAN 2 *&nbsp;</span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
