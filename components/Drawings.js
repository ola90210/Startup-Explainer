function Reactors({ label }) {
  return (
    <svg viewBox="0 0 720 470" role="img" aria-label={label}>
<rect y="330" width="720" height="140" fill="#c9650a"/>
<path d="M85 150V105H635M195 150V105M305 150V105M415 150V105M525 150V105M635 105V205" fill="none" stroke="#fff3e6" strokeWidth="13"/>
<path className="m-steam" d="M85 150V105H635V205" fill="none" stroke="#0b3fd6" strokeWidth="5" strokeDasharray="12 20" />
{[85, 195, 305, 415, 525].map((x, i) => (
        <g key={x} transform={`translate(${x - 40} 150)`}>
          <rect width="80" height="230" rx="34" fill="#fff3e6" />
          <path d="M52 2q28 4 28 34v160q0 30-28 34z" fill="#e8c7a0" />
          <rect className="m-core" style={{ animationDelay: `${i * 0.12}s` }} x="20" y="95" width="40" height="85" rx="8" fill="#0b3fd6" />
          <path d="M30 108v58M40 108v58M50 108v58" stroke="#9db8ff" strokeWidth="4" />
        </g>
      ))}
<rect x="566" y="205" width="138" height="62" rx="31" fill="#0b3fd6"/><path d="M600 205v62M635 205v62M670 205v62" stroke="#9db8ff" strokeWidth="6"/>
<path d="M635 267v28" stroke="#23140a" strokeWidth="8"/>
<rect x="566" y="290" width="138" height="90" fill="#23140a"/><path className="m-lights" d="M582 310h106M582 332h106M582 354h106" stroke="#9db8ff" strokeWidth="8" strokeDasharray="14 6"/>
<text x="30" y="65">Heat becomes steam</text><text x="704" y="65" textAnchor="end">Turbine</text>
<text x="30" y="430">Five 10 MW reactors</text><text x="704" y="430" textAnchor="end">Data center</text>
</svg>
  );
}

function SoundVersusFire({ label }) {
  return (
    <svg viewBox="0 0 720 470" role="img" aria-label={label}>
<rect x="20" y="70" width="680" height="370" fill="#fff1ee"/><rect x="20" y="400" width="680" height="40" fill="#c9483a"/>
<rect x="50" y="250" width="120" height="150" rx="10" fill="#3a1fa8"/><circle className="m-cone" cx="110" cy="325" r="42" fill="#c3b5ff"/><circle cx="110" cy="325" r="17" fill="#23140a"/>
<path d="M110 250V120H510V150" fill="none" stroke="#3a1fa8" strokeWidth="20"/><path d="M475 150h70l16 22H459z" fill="#3a1fa8"/>
<g fill="none" stroke="#3a1fa8" strokeWidth="7" strokeLinecap="round"><path className="m-wave" d="M465 192q45 24 90 0"/><path className="m-wave m-d1" d="M448 216q62 34 124 0"/><path className="m-wave m-d2" d="M431 240q79 44 158 0"/></g>
<path className="m-flame" d="M510 268q34 26 26 50q-6 18-26 18t-26-18q-4-16 10-26q2 10 8 12q2-18 8-36z" fill="#ff7a66"/><path d="M462 336h96l-8 18h-80z" fill="#23140a"/>
<rect x="430" y="354" width="160" height="46" fill="#8b7bd8"/><circle cx="470" cy="377" r="8" fill="#23140a"/><circle cx="510" cy="377" r="8" fill="#23140a"/><circle cx="550" cy="377" r="8" fill="#23140a"/>
<text x="20" y="48">Sound travels through ceiling pipes</text><text x="190" y="330">Generator</text><text x="575" y="310">Fire</text></svg>
  );
}

function BrainCellChip({ label }) {
  const cells = [[110, 190], [215, 150], [300, 215], [185, 265], [95, 285], [300, 300]];
  const links = "M110 190L215 150L300 215L185 265L110 190M95 285L185 265L300 300M95 285L110 190M300 215V300";
  return (
    <svg viewBox="0 0 720 470" role="img" aria-label={label}>
      <path d="M90 100v290M150 100v290M210 100v290M270 100v290M330 100v290" stroke="#23140a" strokeWidth="14" />
      <rect x="40" y="118" width="330" height="246" rx="14" fill="#0d3b34" />
      <rect x="58" y="134" width="294" height="214" rx="90" fill="#ffd9ec" />
      <path d={links} fill="none" stroke="#8a1150" strokeWidth="7" strokeLinecap="round" />
      {cells.map(([x, y], i) => (
        <g key={`${x}-${y}`} className="m-cell" style={{ animationDelay: `${i * 0.13}s` }}>
          <path d={`M${x - 30} ${y - 12}L${x + 28} ${y + 14}M${x - 18} ${y + 26}L${x + 16} ${y - 28}`} stroke="#8a1150" strokeWidth="6" strokeLinecap="round" />
          <circle cx={x} cy={y} r="19" fill="#ff5fae" />
          <circle cx={x} cy={y} r="8" fill="#8a1150" />
        </g>
      ))}
      <path d="M388 205h58M432 190l17 15-17 15M448 275h-58M404 260l-17 15 17 15" fill="none" stroke="#23140a" strokeWidth="8" />
      <rect x="465" y="130" width="235" height="205" rx="14" fill="#23140a" />
      <path d="M582 152v162" stroke="#35c6a8" strokeWidth="4" strokeDasharray="12 12" />
      <path className="m-bat-left" d="M490 180v60" stroke="#fff" strokeWidth="12" />
      <path className="m-bat-right" d="M676 225v60" stroke="#fff" strokeWidth="12" />
      <circle className="m-ball" cx="628" cy="222" r="10" fill="#ff5fae" />
      <path d="M582 335v38M530 376h104" stroke="#23140a" strokeWidth="14" />
      <text x="40" y="70">Living cells on a chip</text>
      <text x="700" y="70" textAnchor="end">Game</text>
      <text x="360" y="440" textAnchor="middle">Signals go both ways</text>
    </svg>
  );
}

function SpaceFactory({ label }) {
  return (
    <svg viewBox="0 0 720 470" role="img" aria-label={label}>
      <rect width="720" height="470" fill="#102a4c" />
      <path d="M330 40h5M470 90h5M660 60h5M40 230h5M400 240h5" stroke="#fff" strokeWidth="6" strokeLinecap="round" />
      <path d="M0 400Q360 290 720 400V470H0Z" fill="#2f86d6" />
      <path d="M60 470q60-84 160-76t120 76zM470 470q40-70 130-62t90 62z" fill="#7bd08a" />
      <g className="m-bob">
      <rect x="40" y="130" width="84" height="62" fill="#7cc4ff" />
      <rect x="286" y="130" width="84" height="62" fill="#7cc4ff" />
      <path d="M68 130v62M96 130v62M314 130v62M342 130v62" stroke="#102a4c" strokeWidth="4" />
      <path d="M124 161h162" stroke="#fff" strokeWidth="8" />
      <rect x="145" y="95" width="120" height="132" rx="8" fill="#f3efe8" />
      <path d="M235 95h22q8 0 8 8v116q0 8-8 8h-22z" fill="#cfc6b8" />
      <rect x="163" y="118" width="64" height="86" rx="6" fill="#b3261e" />
      <g className="m-crystal"><path d="M195 130l17 26-17 36-17-36z" fill="#ffd166" /><path d="M195 130l17 26h-34z" fill="#fff" /></g>
      </g>
      <path d="M390 150Q520 160 555 235" fill="none" stroke="#fff" strokeWidth="6" strokeDasharray="14 12" />
      <g className="m-return">
      <rect x="545" y="248" width="56" height="50" rx="5" fill="#f3efe8" />
      <path d="M492 300h162l-58 44h-46z" fill="#ff8a5c" />
      <path d="M573 300v44M532 300l20 44M614 300l-20 44" stroke="#b3261e" strokeWidth="4" />
      </g>
      <text x="40" y="70" style={{ fill: "#fff" }}>Grow the crystal</text>
      <text x="355" y="290" style={{ fill: "#fff" }}>Bring it home</text>
    </svg>
  );
}

function SpaceMirror({ label }) {
  return (
    <svg viewBox="0 0 720 470" role="img" aria-label={label}>
      <rect width="720" height="470" fill="#1c1b5e" />
      <path d="M300 50h5M560 60h5M650 190h5M40 250h5M250 180h5" stroke="#fff" strokeWidth="6" strokeLinecap="round" />
      <circle cx="70" cy="80" r="62" fill="#ffd84d" />
      <path d="M130 92L420 112L470 168Z" fill="#ffd84d" opacity=".55" className="m-beam-in" />
      <path d="M425 110L480 170L610 382L440 382Z" fill="#ffe98a" opacity=".6" className="m-beam-out" />
      <path d="M410 88L510 180L492 194L396 106Z" fill="#dfe9ff" />
      <path d="M410 88L510 180" stroke="#fff" strokeWidth="6" />
      <rect x="474" y="96" width="46" height="34" rx="5" fill="#8b8cf0" transform="rotate(42 497 113)" />
      <rect y="382" width="720" height="88" fill="#11104a" />
      <path className="m-panels" d="M430 382l34-46h60l-34 46zM530 382l34-46h60l-34 46z" fill="#5fa8ff" />
      <path d="M447 359h60M547 359h60" stroke="#1c1b5e" strokeWidth="4" />
      <text x="150" y="60" style={{ fill: "#fff" }}>Sun</text>
      <text x="530" y="150" style={{ fill: "#fff" }}>Mirror</text>
      <text x="430" y="430" style={{ fill: "#fff" }}>Solar farm at night</text>
    </svg>
  );
}

function AsteroidMiner({ label }) {
  return (
    <svg viewBox="0 0 720 470" role="img" aria-label={label}>
      <rect width="720" height="470" fill="#1d1238" />
      <path d="M60 70h5M240 50h5M330 400h5M120 380h5M660 60h5M300 130h5" stroke="#fff" strokeWidth="6" strokeLinecap="round" />
      <g className="m-rock">
      <path d="M430 150L540 90L650 130L700 250L650 370L520 410L410 340L380 230Z" fill="#8d8396" />
      <path d="M650 130L700 250L650 370L520 410L590 300L610 200Z" fill="#5f5670" />
      <ellipse cx="480" cy="215" rx="38" ry="26" fill="#5f5670" /><ellipse cx="560" cy="170" rx="22" ry="14" fill="#5f5670" />
      <path className="m-gold" d="M450 310l22-22 26 12-8 28-30 4z" fill="#ffd166" /><path className="m-gold m-d1" d="M540 250l18-16 22 14-12 22h-24z" fill="#ffd166" /><path className="m-gold m-d2" d="M530 350l16-12 18 10-8 18h-20z" fill="#ffd166" />
      </g>
      <g className="m-craft">
      <rect x="40" y="218" width="76" height="54" fill="#b9a3ff" /><rect x="218" y="218" width="76" height="54" fill="#b9a3ff" />
      <path d="M65 218v54M91 218v54M243 218v54M269 218v54" stroke="#1d1238" strokeWidth="4" />
      <path d="M116 245h102" stroke="#fff" strokeWidth="7" />
      <rect x="134" y="205" width="66" height="80" rx="8" fill="#f3efe8" /><circle cx="167" cy="245" r="17" fill="#4a1d8c" />
      </g>
      <path className="m-arrow" d="M310 245h58M352 229l18 16-18 16" fill="none" stroke="#fff" strokeWidth="6" />
      <text x="40" y="180" style={{ fill: "#fff" }}>Small spacecraft</text>
      <text x="690" y="450" textAnchor="end" style={{ fill: "#fff" }}>Metal-rich asteroid</text>
    </svg>
  );
}

function BeamDrill({ label }) {
  return (
    <svg viewBox="0 0 720 470" role="img" aria-label={label}>
      <rect y="130" width="720" height="80" fill="#c98a45" />
      <rect y="210" width="720" height="100" fill="#8a5230" />
      <rect y="310" width="720" height="160" fill="#5a2a1c" />
      <path className="m-lava" d="M0 440q90-34 180 0t180 0t180 0t180 0t180 0t180 0v30H0z" fill="#ff6b2c" />
      <path d="M300 130L345 20h30L420 130" fill="none" stroke="#23140a" strokeWidth="10" /><path d="M318 88h84M332 54h56" stroke="#23140a" strokeWidth="7" />
      <rect x="450" y="72" width="120" height="58" rx="6" fill="#a12a12" /><path d="M450 100H378" stroke="#a12a12" strokeWidth="10" />
      <rect x="338" y="130" width="44" height="250" fill="#2a130c" />
      <path className="m-laser" d="M354 100h12v250h-12z" fill="#ffe08a" />
      <path className="m-spark" d="M360 330l34 46-18 4 8 26-24-14-24 14 8-26-18-4z" fill="#ffd166" />
      <text x="40" y="110">Rig</text><text x="590" y="110">Beam</text>
      <text x="690" y="270" textAnchor="end" style={{ fill: "#fff" }}>Hard rock</text>
      <text x="690" y="405" textAnchor="end" style={{ fill: "#fff" }}>Very hot rock</text>
    </svg>
  );
}

function DigitalNose({ label }) {
  return (
    <svg viewBox="0 0 720 470" role="img" aria-label={label}>
      {[0, 72, 144, 216, 288].map((a) => (
        <ellipse key={a} cx="120" cy="160" rx="27" ry="46" fill="#fff0f7" transform={`rotate(${a} 120 200)`} />
      ))}
      <path d="M120 220V370M120 310q44-40 66-8q-30 30-66 8" fill="#3f8a4a" stroke="#3f8a4a" strokeWidth="9" />
      <circle cx="120" cy="200" r="24" fill="#ffc83d" />
      <g fill="none" stroke="#7a1f5c" strokeWidth="8" strokeLinecap="round"><path className="m-scent" d="M190 170q24-18 48 0" /><path className="m-scent m-d1" d="M196 204q24-18 48 0" /><path className="m-scent m-d2" d="M190 238q24-18 48 0" /></g>
      <rect x="270" y="130" width="180" height="180" rx="16" fill="#7a1f5c" />
      <path d="M300 130v-18M360 130v-18M420 130v-18M300 328v-18M360 328v-18M420 328v-18" stroke="#7a1f5c" strokeWidth="12" />
      <path d="M315 190L360 165L405 190V242L360 270L315 242ZM360 165V130M405 242L435 260" fill="none" stroke="#ffa6cf" strokeWidth="7" />
      <g fill="#fff" className="m-nodes"><circle cx="315" cy="190" r="12" /><circle cx="360" cy="165" r="12" /><circle cx="405" cy="190" r="12" /><circle cx="405" cy="242" r="12" /><circle cx="360" cy="270" r="12" /><circle cx="315" cy="242" r="12" /></g>
      <path d="M468 220h48M500 204l18 16-18 16" fill="none" stroke="#23140a" strokeWidth="8" />
      <g className="m-bottle"><rect x="584" y="112" width="56" height="44" rx="5" fill="#23140a" /><rect x="598" y="156" width="28" height="24" fill="#ffc83d" />
      <rect x="545" y="180" width="134" height="180" rx="18" fill="#fff0f7" /><path d="M545 250h134v92q0 18-18 18h-98q-18 0-18-18z" fill="#ff7fb8" /></g>
      <text x="120" y="425" textAnchor="middle">Smell</text><text x="360" y="425" textAnchor="middle">Data</text><text x="612" y="425" textAnchor="middle">New scent</text>
    </svg>
  );
}

function ButterMachine({ label }) {
  return (
    <svg viewBox="0 0 720 470" role="img" aria-label={label}>
      <path d="M430 300h270" stroke="#23140a" strokeWidth="12" /><circle cx="470" cy="322" r="15" fill="#23140a" /><circle cx="565" cy="322" r="15" fill="#23140a" /><circle cx="660" cy="322" r="15" fill="#23140a" />
      <g className="m-butter">
      <path d="M490 225l30-30h160l-26 30z" fill="#fff3b0" /><path d="M490 225h164v69H490z" fill="#ffe066" /><path d="M654 225l26-30v69l-26 30z" fill="#e8bd3c" />
      <path d="M535 225v69" stroke="#e8bd3c" strokeWidth="5" />
      </g>
      <g fill="#fff" className="m-puff"><circle cx="60" cy="130" r="30" /><circle cx="115" cy="112" r="38" /><circle cx="165" cy="136" r="28" /><rect x="56" y="130" width="112" height="34" rx="17" /></g>
      <g fill="#d8f0ff" className="m-puff m-d1"><circle cx="60" cy="280" r="30" /><circle cx="115" cy="262" r="38" /><circle cx="165" cy="286" r="28" /><rect x="56" y="280" width="112" height="34" rx="17" /></g>
      <path d="M205 145h60M205 290h60" stroke="#23140a" strokeWidth="9" />
      <path d="M265 90h150q14 0 14 14v236q0 14-14 14H265z" fill="#1f5a2c" /><path d="M395 90h20q14 0 14 14v236q0 14-14 14h-20z" fill="#143e1e" />
      <circle cx="335" cy="170" r="42" fill="#e9f7dc" /><path className="m-needle" d="M335 170l22-24" stroke="#a83a1e" strokeWidth="8" strokeLinecap="round" />
      <path className="m-flicker" d="M335 244q34 34 14 62q-14 16-30 0q-18-24 16-62" fill="#ffb02e" />
      <text x="112" y="215" textAnchor="middle">Carbon gas</text><text x="112" y="365" textAnchor="middle">Hydrogen</text><text x="347" y="405" textAnchor="middle">Heat and chemistry</text><text x="585" y="165" textAnchor="middle">Butter</text>
    </svg>
  );
}

function BrickRobots({ label }) {
  return (
    <svg viewBox="0 0 720 470" role="img" aria-label={label}>
      <rect y="395" width="720" height="75" fill="#8497a3" />
      {Array.from({ length: 8 }, (_, row) =>
        Array.from({ length: row > 5 ? 3 : row > 3 ? 4 : 5 }, (_, i) => (
          <rect key={`${row}-${i}`} x={30 + i * 66 + (row % 2) * 33} y={365 - row * 34} width="60" height="28" fill={(row + i) % 3 ? "#c4502f" : "#a83a1e"} />
        ))
      )}
      <rect className="m-placed" x="228" y="161" width="60" height="28" fill="#c4502f" />
      <g className="m-robot">
      <rect x="500" y="300" width="120" height="66" rx="10" fill="#ffc83d" /><path d="M590 300h20q10 0 10 10v46q0 10-10 10h-20z" fill="#d99a12" />
      <circle cx="528" cy="378" r="20" fill="#23140a" /><circle cx="594" cy="378" r="20" fill="#23140a" />
      <path d="M560 300V95H330" fill="none" stroke="#23140a" strokeWidth="13" strokeLinejoin="round" />
      <path d="M560 160L490 95" stroke="#23140a" strokeWidth="8" />
      <rect className="m-cable" x="325" y="95" width="10" height="25" fill="#23140a" />
      <g className="m-grip"><rect x="316" y="118" width="28" height="16" fill="#23140a" /><rect className="m-held" x="300" y="134" width="60" height="28" fill="#c4502f" /></g>
      <circle cx="536" cy="330" r="13" fill="#fff" /><circle cx="536" cy="330" r="6" fill="#23140a" />
      </g>
      <rect x="640" y="367" width="60" height="28" fill="#c4502f" /><rect x="640" y="335" width="60" height="28" fill="#a83a1e" />
      <text x="690" y="70" textAnchor="end">Small crane arm</text><text x="30" y="445">Finished wall</text><text x="690" y="445" textAnchor="end">Electric robot</text>
    </svg>
  );
}

function SolarFridge({ label }) {
  return (
    <svg viewBox="0 0 720 470" role="img" aria-label={label}>
      <circle className="m-sun" cx="90" cy="85" r="46" fill="#ffc83d" />
      <rect y="400" width="720" height="70" fill="#c98a45" />
      <path d="M270 170h400v230H270z" fill="#fff" /><path d="M620 170h50v230h-50z" fill="#d3e4e8" />
      <path d="M250 170L300 112H690L670 170Z" fill="#173f8a" /><path d="M350 112l-22 58M440 112l-12 58M530 112l-3 58M615 112l5 58M275 141h404" stroke="#7fb0ff" strokeWidth="4" />
      <rect x="300" y="205" width="170" height="195" fill="#123a4a" />
      <g stroke="#bff4ff" strokeWidth="6" strokeLinecap="round"><path className="m-snow" d="M335 225v26M324 231l22 14M346 231l-22 14" /><path className="m-snow m-d1" d="M385 245v26M374 251l22 14M396 251l-22 14" /><path className="m-snow m-d2" d="M435 222v26M424 228l22 14M446 228l-22 14" /></g>
      <g className="m-crate"><rect x="70" y="330" width="130" height="70" rx="6" fill="#b02a1a" /><path d="M70 353h130M70 377h130" stroke="#7d1a0e" strokeWidth="6" /><circle cx="95" cy="316" r="18" fill="#ff5a3c" /><circle cx="135" cy="312" r="20" fill="#ff5a3c" /><circle cx="175" cy="316" r="18" fill="#ff5a3c" /><path d="M95 299v-8M135 293v-8M175 299v-8" stroke="#2f7d3a" strokeWidth="7" /></g>
      <text x="690" y="90" textAnchor="end">Solar roof</text><text x="490" y="300">Cold room</text><text x="70" y="446">Pay per crate</text>
    </svg>
  );
}

function FlowerFactory({ label }) {
  return (
    <svg viewBox="0 0 720 470" role="img" aria-label={label}>
      {[[95, 300], [165, 320], [125, 245], [195, 262], [60, 250]].map(([x, y], i) => (
        <g key={x} className="m-turn" style={{ animationDelay: `${i * 0.15}s` }}>
          {[0, 45, 90, 135].map((a) => <ellipse key={a} cx={x} cy={y} rx="42" ry="15" fill={i % 2 ? "#ff5a3c" : "#d81e5b"} transform={`rotate(${a} ${x} ${y})`} />)}
          <circle cx={x} cy={y} r="14" fill="#ffe066" />
        </g>
      ))}
      <path d="M255 280h60M299 264l18 16-18 16" fill="none" stroke="#23140a" strokeWidth="8" />
      <path d="M385 345L362 170M410 345V160M435 345L458 170" stroke="#5f3416" strokeWidth="8" strokeLinecap="round" />
      <path d="M362 170l3 22M410 160v22M458 170l-3 22" stroke="#ff5a3c" strokeWidth="9" strokeLinecap="round" />
      <g fill="none" stroke="#fff" strokeWidth="8" strokeLinecap="round"><path className="m-smoke" d="M362 148q-18-18 0-36t0-36" /><path className="m-smoke m-d1" d="M410 138q-18-18 0-36t0-36" /><path className="m-smoke m-d2" d="M458 148q-18-18 0-36t0-36" /></g>
      <rect x="355" y="340" width="110" height="34" rx="8" fill="#8a1c4a" />
      <g className="m-bag"><path d="M565 225v-25q0-44 45-44t45 44v25" fill="none" stroke="#5f3416" strokeWidth="12" /><path d="M530 220h160l14 154H516z" fill="#9a4a1f" /><path d="M530 220h160l5 54q-85 50-170 0z" fill="#7d3814" /><circle cx="610" cy="290" r="12" fill="#ffe066" /></g>
      <text x="128" y="425" textAnchor="middle">Temple flowers</text><text x="410" y="425" textAnchor="middle">Incense</text><text x="610" y="425" textAnchor="middle">Fleather</text>
    </svg>
  );
}

function MoonBuilder({ label }) {
  return (
    <svg viewBox="0 0 720 470" role="img" aria-label={label}>
      <rect width="720" height="470" fill="#14171d" />
      <path d="M50 60h5M190 110h5M330 50h5M610 170h5M260 160h5" stroke="#fff" strokeWidth="6" strokeLinecap="round" />
      <circle cx="630" cy="85" r="40" fill="#3b8fe0" /><path d="M605 70q20-18 34-4t-12 24q-22 2-22-20M642 98q18-6 22 4t-18 14z" fill="#7bd08a" />
      <path d="M0 360Q200 320 400 350T720 335V470H0Z" fill="#9aa1ab" /><ellipse cx="620" cy="390" rx="58" ry="14" fill="#7b828d" /><ellipse cx="70" cy="410" rx="40" ry="10" fill="#7b828d" />
      <path d="M430 352L455 150M530 352L505 150M434 320H526M440 270H520M446 220H514M434 320L520 270M526 320L440 270M440 270L514 220M520 270L446 220M446 220L508 170M514 220L452 170M452 150h56" stroke="#ffc83d" strokeWidth="8" strokeLinecap="round" />
      <path d="M480 141v9" stroke="#ffc83d" strokeWidth="6" /><circle className="m-beacon" cx="480" cy="128" r="13" fill="#c8102e" />
      <rect x="140" y="318" width="150" height="40" rx="12" fill="#e3e6ea" /><g fill="#4a515c"><circle cx="165" cy="366" r="22" /><circle cx="215" cy="366" r="22" /><circle cx="265" cy="366" r="22" /></g>
      <g className="m-arm"><path d="M215 318L240 220L345 190" fill="none" stroke="#e3e6ea" strokeWidth="22" strokeLinejoin="round" strokeLinecap="round" /><circle cx="240" cy="220" r="17" fill="#c8102e" /><path d="M345 190l28-18M345 190l32 12" stroke="#e3e6ea" strokeWidth="10" strokeLinecap="round" /><path d="M372 160l34 58" stroke="#ffc83d" strokeWidth="9" strokeLinecap="round" /></g><circle cx="215" cy="318" r="17" fill="#c8102e" />
      <text x="140" y="430">Robot arm</text><text x="480" y="440" textAnchor="middle">Tower</text><text x="575" y="92" textAnchor="end" style={{ fill: "#fff" }}>Earth</text>
    </svg>
  );
}

function PlasticBlocks({ label }) {
  return (
    <svg viewBox="0 0 720 470" role="img" aria-label={label}>
      <rect y="395" width="720" height="75" fill="#c9b92c" />
      {[[60, "#8fd3ff", "#c8102e"], [125, "#b7f0c8", "#1b6b57"], [190, "#ffd0e4", "#c8102e"]].map(([x, body, cap], i) => (
        <g key={x} className="m-trash" style={{ animationDelay: `${i * 0.2}s` }}>
          <rect x={x + 12} y="225" width="20" height="18" fill={cap} />
          <path d={`M${x + 12} 244h20q0 22 14 34v105q0 12-12 12h-24q-12 0-12-12V278q14-12 14-34z`} fill={body} />
          <path d={`M${x - 2} 310h48v34h-48z`} fill="#fff" opacity=".75" />
        </g>
      ))}
      <path d="M265 310h56M305 294l18 16-18 16" fill="none" stroke="#23140a" strokeWidth="8" />
      {[0, 1, 2].map((row) => [0, 1, 2].slice(0, row === 2 ? 2 : 3).map((i) => (
        <g key={`${row}-${i}`} fill={(row + i) % 2 ? "#1b6b57" : "#2b9478"}>
          <rect x={355 + i * 108} y={331 - row * 76} width="102" height="64" rx="5" />
          <path d={`M${369 + i * 108} ${331 - row * 76}v-12h24v12M${419 + i * 108} ${331 - row * 76}v-12h24v12`} />
        </g>
      )))}
      <g className="m-snap" fill="#2b9478"><rect x="571" y="179" width="102" height="64" rx="5" /><path d="M585 179v-12h24v12M635 179v-12h24v12" /></g>
      <text x="147" y="440" textAnchor="middle">Plastic waste</text><text x="515" y="440" textAnchor="middle">Wall with no cement</text>
    </svg>
  );
}

// Matches each data file's name to its picture.
const drawings = {
  "coldhubs": SolarFridge,
  "gitai": MoonBuilder,
  "kubik": PlasticBlocks,
  "phool": FlowerFactory,
  "aalo-atomics": Reactors,
  "astroforge": AsteroidMiner,
  "cortical-labs": BrainCellChip,
  "monumental": BrickRobots,
  "osmo": DigitalNose,
  "quaise-energy": BeamDrill,
  "reflect-orbital": SpaceMirror,
  "savor": ButterMachine,
  "sonic-fire-tech": SoundVersusFire,
  "space-forge": SpaceFactory,
};

export default function Drawing({ name, label }) {
  const Picture = drawings[name];
  return Picture ? <Picture label={label} /> : null;
}
