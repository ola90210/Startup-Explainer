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

function RobotDoll({ label }) {
  return (
    <svg viewBox="0 0 720 470" role="img" aria-label={label}>
      <rect y="400" width="720" height="70" fill="#d9a7b4" />
      <path d="M60 400V250q0-40 40-40h150q40 0 40 40v150z" fill="#7a4b5a" />
      <circle cx="175" cy="150" r="52" fill="#f2c9a0" /><path d="M123 140q4-58 52-58t52 58q-20-30-52-30t-52 30z" fill="#e8e8ee" />
      <circle cx="157" cy="150" r="5" fill="#23140a" /><circle cx="193" cy="150" r="5" fill="#23140a" /><path d="M160 172q15 10 30 0" fill="none" stroke="#23140a" strokeWidth="5" strokeLinecap="round" />
      <path d="M120 250h110v150H120z" fill="#c25b7a" />
      <g className="m-bob">
        <circle cx="390" cy="268" r="44" fill="#ffe0c2" />
        <path d="M346 262q4-52 44-52t44 52q-10-28-44-28t-44 28z" fill="#5a3418" /><circle cx="342" cy="268" r="14" fill="#5a3418" /><circle cx="438" cy="268" r="14" fill="#5a3418" />
        <circle cx="374" cy="270" r="6" fill="#23140a" /><circle cx="406" cy="270" r="6" fill="#23140a" /><path d="M378 290q12 9 24 0" fill="none" stroke="#23140a" strokeWidth="5" strokeLinecap="round" />
        <path d="M352 312h76l14 88h-104z" fill="#ff8fb0" /><path d="M352 340h90" stroke="#fff" strokeWidth="6" strokeDasharray="10 8" />
      </g>
      <g className="m-speech">
        <path d="M430 92h240q16 0 16 16v66q0 16-16 16H500l-34 30 6-30h-42q-16 0-16-16v-66q0-16 16-16z" fill="#fff" />
        <text x="550" y="150" textAnchor="middle">Medicine time!</text>
      </g>
      <g fill="none" stroke="#b0234f" strokeWidth="7" strokeLinecap="round">
        <path className="m-wave" d="M520 300q18 18 0 36" /><path className="m-wave m-d1" d="M545 284q32 34 0 68" /><path className="m-wave m-d2" d="M570 268q46 50 0 100" />
      </g>
      <rect x="610" y="270" width="64" height="110" rx="12" fill="#23140a" /><rect x="618" y="284" width="48" height="76" rx="4" fill="#8fd3ff" />
      <text x="40" y="445">Lives alone</text><text x="390" y="445" textAnchor="middle">Talking doll</text><text x="690" y="445" textAnchor="end">Carer's app</text>
    </svg>
  );
}

function Mammoth({ label }) {
  return (
    <svg viewBox="0 0 720 470" role="img" aria-label={label}>
      <rect y="400" width="720" height="70" fill="#cfd8dc" />
      <g className="m-helix" fill="none" strokeLinecap="round"><path d="M82.4 110.0H117.6M73.0 130.0H127.0M82.4 150.0H117.6M82.4 190.0H117.6M73.0 210.0H127.0M82.4 230.0H117.6M82.4 270.0H117.6M73.0 290.0H127.0M82.4 310.0H117.6M82.4 350.0H117.6" stroke="#23140a" strokeWidth="5" /><path d="M100.0 90.0 L106.2 95.0 L112.2 100.0 L117.8 105.0 L122.6 110.0 L126.6 115.0 L129.6 120.0 L131.4 125.0 L132.0 130.0 L131.4 135.0 L129.6 140.0 L126.6 145.0 L122.6 150.0 L117.8 155.0 L112.2 160.0 L106.2 165.0 L100.0 170.0 L93.8 175.0 L87.8 180.0 L82.2 185.0 L77.4 190.0 L73.4 195.0 L70.4 200.0 L68.6 205.0 L68.0 210.0 L68.6 215.0 L70.4 220.0 L73.4 225.0 L77.4 230.0 L82.2 235.0 L87.8 240.0 L93.8 245.0 L100.0 250.0 L106.2 255.0 L112.2 260.0 L117.8 265.0 L122.6 270.0 L126.6 275.0 L129.6 280.0 L131.4 285.0 L132.0 290.0 L131.4 295.0 L129.6 300.0 L126.6 305.0 L122.6 310.0 L117.8 315.0 L112.2 320.0 L106.2 325.0 L100.0 330.0 L93.8 335.0 L87.8 340.0 L82.2 345.0 L77.4 350.0 L73.4 355.0 L70.4 360.0 L68.6 365.0 L68.0 370.0" stroke="#8a4b12" strokeWidth="9" /><path d="M100.0 90.0 L93.8 95.0 L87.8 100.0 L82.2 105.0 L77.4 110.0 L73.4 115.0 L70.4 120.0 L68.6 125.0 L68.0 130.0 L68.6 135.0 L70.4 140.0 L73.4 145.0 L77.4 150.0 L82.2 155.0 L87.8 160.0 L93.8 165.0 L100.0 170.0 L106.2 175.0 L112.2 180.0 L117.8 185.0 L122.6 190.0 L126.6 195.0 L129.6 200.0 L131.4 205.0 L132.0 210.0 L131.4 215.0 L129.6 220.0 L126.6 225.0 L122.6 230.0 L117.8 235.0 L112.2 240.0 L106.2 245.0 L100.0 250.0 L93.8 255.0 L87.8 260.0 L82.2 265.0 L77.4 270.0 L73.4 275.0 L70.4 280.0 L68.6 285.0 L68.0 290.0 L68.6 295.0 L70.4 300.0 L73.4 305.0 L77.4 310.0 L82.2 315.0 L87.8 320.0 L93.8 325.0 L100.0 330.0 L106.2 335.0 L112.2 340.0 L117.8 345.0 L122.6 350.0 L126.6 355.0 L129.6 360.0 L131.4 365.0 L132.0 370.0" stroke="#3b82c4" strokeWidth="9" /></g>
      <path className="m-arrow" d="M160 230h56m-22-20l22 20-22 20" fill="none" stroke="#23140a" strokeWidth="9" strokeLinecap="round" strokeLinejoin="round" />
      <g transform="translate(40 0)"><g className="m-bob">
        <path d="M300 220q0-110 140-110h90q110 0 110 120v40q0 30-30 30H330q-30 0-30-30z" fill="#8a5a2e" />
        <g stroke="#6b4220" strokeWidth="6" strokeLinecap="round"><path d="M340 160l-10 30M380 140l-8 34M420 132l-6 36M460 132l-4 36M500 134l-2 36M540 140l2 34M580 150l6 32" /></g>
        <rect x="330" y="290" width="44" height="110" rx="14" fill="#7a4d24" /><rect x="400" y="290" width="44" height="110" rx="14" fill="#7a4d24" /><rect x="520" y="290" width="44" height="110" rx="14" fill="#7a4d24" /><rect x="590" y="290" width="40" height="110" rx="14" fill="#7a4d24" />
        <circle cx="318" cy="205" r="62" fill="#8a5a2e" /><path d="M270 168q10-40 50-46" fill="none" stroke="#6b4220" strokeWidth="6" strokeLinecap="round" /><path d="M300 210q-50 10-50 80t30 90" fill="none" stroke="#8a5a2e" strokeWidth="34" strokeLinecap="round" />
        <path d="M310 280q-40 60 30 90" fill="none" stroke="#fff6e8" strokeWidth="14" strokeLinecap="round" />
        <circle cx="330" cy="200" r="9" fill="#23140a" /><path d="M350 165q30-20 46 10" fill="none" stroke="#6b4220" strokeWidth="10" strokeLinecap="round" />
      </g></g>
      <text x="100" y="60" textAnchor="middle">Mammoth DNA</text><text x="470" y="445" textAnchor="middle">Hairy, mammoth-like elephant</text>
    </svg>
  );
}

function SeaweedBubble({ label }) {
  return (
    <svg viewBox="0 0 720 470" role="img" aria-label={label}>
      <rect y="380" width="720" height="90" fill="#2a8f9e" />
      <g fill="#2f9e4f" className="m-sway"><path d="M60 470q-30-80 10-160t-10-150q40 60 20 150t10 160z" /><path d="M120 470q30-90-10-170t20-130q20 70 10 140t0 160z" fill="#43b866" /></g>
      <g fill="#2f9e4f" className="m-sway m-d1"><path d="M180 470q-20-70 10-140t-5-120q30 50 15 120t5 140z" /></g>
      <path className="m-arrow" d="M235 260h60m-22-20l22 20-22 20" fill="none" stroke="#23140a" strokeWidth="9" strokeLinecap="round" strokeLinejoin="round" />
      <g className="m-wobble">
        <circle cx="400" cy="250" r="74" fill="#dff6ff" opacity=".9" /><circle cx="400" cy="250" r="74" fill="none" stroke="#7fc6db" strokeWidth="6" />
        <path d="M352 230q12-30 40-36" fill="none" stroke="#fff" strokeWidth="10" strokeLinecap="round" />
      </g>
      <g className="m-bob">
        <path d="M530 230h150l-18 150H548z" fill="#f2e2c4" /><path d="M530 230l30-40h90l30 40" fill="#e5cfa6" /><path d="M542 250h126" stroke="#7fcf8a" strokeWidth="8" />
      </g>
      <text x="400" y="365" textAnchor="middle">Edible drink bubble</text><text x="605" y="160" textAnchor="middle">Seaweed-lined box</text><text x="30" y="60">Seaweed</text>
    </svg>
  );
}

function CarbonToGraphite({ label }) {
  return (
    <svg viewBox="0 0 720 470" role="img" aria-label={label}>
      <rect y="400" width="720" height="70" fill="#8497a3" />
      <path d="M50 400V170h70v230z" fill="#6b7682" /><path d="M40 160h90v20H40z" fill="#4b5560" />
      <g fill="#c9d1dc" className="m-puff"><circle cx="85" cy="120" r="28" /><circle cx="130" cy="100" r="32" /><circle cx="175" cy="118" r="24" /></g>
      <text x="130" y="60" textAnchor="middle">CO₂</text>
      <path d="M120 240h110" stroke="#23140a" strokeWidth="10" />
      <path d="M230 160h210v220q0 20-20 20H250q-20 0-20-20z" fill="#3a4250" />
      <path className="m-lava" d="M245 250q30-14 60 0t60 0t60 0v120q0 14-14 14H259q-14 0-14-14z" fill="#ff8a2e" />
      <rect x="275" y="180" width="18" height="190" fill="#c9d1dc" /><rect x="377" y="180" width="18" height="190" fill="#23140a" />
      <path className="m-flicker" d="M330 110l-24 40h22l-14 36 40-50h-24l16-26z" fill="#ffd23d" />
      <path className="m-arrow" d="M455 290h60m-22-20l22 20-22 20" fill="none" stroke="#23140a" strokeWidth="9" strokeLinecap="round" strokeLinejoin="round" />
      <g className="m-crystal" fill="#4a5568"><path d="M540 360l30-18 30 18-30 18z" /><path d="M560 330l30-18 30 18-30 18z" fill="#5f6b80" /><path d="M590 360l30-18 30 18-30 18z" fill="#3a4250" /></g>
      <rect x="560" y="170" width="90" height="140" rx="12" fill="#35508f" /><rect x="588" y="156" width="34" height="16" rx="4" fill="#35508f" /><path d="M605 205v40m-20-20h40" stroke="#fff" strokeWidth="9" strokeLinecap="round" />
      <text x="335" y="445" textAnchor="middle">Molten salt + electricity</text><text x="700" y="135" textAnchor="end">Graphite for batteries</text>
    </svg>
  );
}

function DesertMicrobes({ label }) {
  return (
    <svg viewBox="0 0 720 470" role="img" aria-label={label}>
      <path d="M0 260l90-110 70 70 80-120 110 160H0z" fill="#c98f7a" />
      <rect y="260" width="350" height="210" fill="#f6e3dc" /><path d="M30 300h110M180 330h120" stroke="#fff" strokeWidth="8" strokeLinecap="round" />
      <g className="m-cell" fill="#a8461d">
        <rect x="70" y="380" width="44" height="20" rx="10" /><rect x="150" y="395" width="44" height="20" rx="10" transform="rotate(-20 172 405)" /><rect x="230" y="375" width="44" height="20" rx="10" transform="rotate(15 252 385)" />
      </g>
      <path className="m-arrow" d="M370 360h60m-22-20l22 20-22 20" fill="none" stroke="#23140a" strokeWidth="9" strokeLinecap="round" strokeLinejoin="round" />
      <rect x="440" y="400" width="280" height="70" fill="#8a5a3c" />
      <ellipse cx="520" cy="392" rx="34" ry="22" fill="#e7c27d" /><g fill="#a8461d"><circle cx="505" cy="385" r="5" /><circle cx="528" cy="396" r="5" /><circle cx="538" cy="382" r="5" /></g>
      <g className="m-sway">
        <path d="M630 400V230" stroke="#3d8f3a" strokeWidth="10" strokeLinecap="round" />
        <path d="M630 300q-60-10-70-60 50 0 70 45z" fill="#55b04f" /><path d="M630 260q60-10 70-60-50 0-70 45z" fill="#55b04f" /><path d="M630 230q-30-40 0-80 30 40 0 80z" fill="#6cc565" />
      </g>
      <text x="20" y="60">Salt flat in the Andes</text><text x="175" y="455" textAnchor="middle" fill="#23140a">Tough bacteria</text><text x="520" y="350" textAnchor="middle">Coated seed</text><text x="700" y="130" textAnchor="end">Stronger crop</text>
    </svg>
  );
}

function PhageChicken({ label }) {
  return (
    <svg viewBox="0 0 720 470" role="img" aria-label={label}>
      <g className="m-bob">
        <path d="M150 70l40 23v46l-40 23-40-23V93z" fill="#6a3fb5" /><path d="M150 162v90" stroke="#6a3fb5" strokeWidth="14" />
        <path d="M150 250l-40 40M150 250l40 40M150 250l-55 10M150 250l55 10" stroke="#6a3fb5" strokeWidth="7" strokeLinecap="round" />
      </g>
      <g className="m-wobble"><rect x="70" y="310" width="160" height="70" rx="35" fill="#e9a23b" /><path d="M90 345q-30-10-50 10M210 345q30-10 50 10" stroke="#e9a23b" strokeWidth="6" fill="none" /><circle cx="120" cy="340" r="8" fill="#b06b10" /><circle cx="175" cy="352" r="8" fill="#b06b10" /></g>
      <path className="m-arrow" d="M255 300h50m-20-20l20 20-20 20" fill="none" stroke="#23140a" strokeWidth="9" strokeLinecap="round" strokeLinejoin="round" />
      <rect y="420" width="720" height="50" fill="#d9c49a" />
      <path d="M380 420v-80h70v80z" fill="#9db7c9" /><path d="M370 340h90v-14h-90z" fill="#5c7a8f" /><path d="M392 380h46" stroke="#7fc6db" strokeWidth="18" />
      <g className="m-bob m-d1">
        <ellipse cx="590" cy="330" rx="90" ry="70" fill="#fff" /><circle cx="650" cy="250" r="40" fill="#fff" />
        <path d="M640 210q10-25 20-5 10-25 20 0" fill="#e0453a" /><path d="M688 252l26 8-26 8z" fill="#f2b632" /><circle cx="660" cy="245" r="6" fill="#23140a" />
        <path d="M560 400v20M610 400v20" stroke="#f2b632" strokeWidth="8" strokeLinecap="round" />
        <path d="M520 320q30 30 70 10" fill="none" stroke="#e8e2d6" strokeWidth="8" strokeLinecap="round" />
      </g>
      <text x="215" y="110">Phage (a virus)</text><text x="150" y="410" textAnchor="middle">Salmonella</text><text x="415" y="455" textAnchor="middle">Drinking water</text><text x="590" y="170" textAnchor="middle">Healthy chicken</text>
    </svg>
  );
}

function CarbonToStone({ label }) {
  return (
    <svg viewBox="0 0 720 470" role="img" aria-label={label}>
      <g fill="#c9d1dc" className="m-puff"><circle cx="90" cy="110" r="28" /><circle cx="135" cy="92" r="32" /><circle cx="180" cy="110" r="24" /></g>
      <text x="135" y="50" textAnchor="middle">CO₂</text>
      <path d="M0 240l150-130 120 90 140-150 170 140 140-80v380H0z" fill="#6f7a45" />
      <path d="M0 300l150-110 120 80 140-130 170 120 140-60v300H0z" fill="#4f5a2c" />
      <path d="M135 150v220" stroke="#23140a" strokeWidth="14" /><path d="M115 150h40" stroke="#23140a" strokeWidth="14" strokeLinecap="round" />
      <path className="m-arrow" d="M135 250v60m-20-22l20 22 20-22" fill="none" stroke="#fff" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" />
      <g className="m-crystal" fill="#f3efe2">
        <path d="M150 380l40-14 50 10 30-18 50 12-20 24-60 6-40-8z" /><path d="M250 410l40-10 40 14-30 16-50-4z" /><path d="M330 370l30-12 40 6-10 20-40 4z" />
      </g>
      <text x="500" y="320" textAnchor="middle" fill="#fff">Peridotite rock</text><text x="300" y="455" textAnchor="middle" fill="#fff">CO₂ turned to stone</text>
    </svg>
  );
}

function FlyingPicker({ label }) {
  return (
    <svg viewBox="0 0 720 470" role="img" aria-label={label}>
      <rect y="420" width="720" height="50" fill="#9bc77a" />
      <path d="M450 420V270" stroke="#7a4b2a" strokeWidth="26" />
      <circle cx="450" cy="190" r="140" fill="#4e9a45" /><circle cx="380" cy="140" r="70" fill="#5fae55" />
      <g fill="#e0453a"><circle cx="405" cy="235" r="16" /><circle cx="510" cy="150" r="16" /><circle cx="440" cy="320" r="16" /><circle cx="540" cy="220" r="16" /><circle cx="420" cy="120" r="16" /></g>
      <rect x="70" y="350" width="190" height="60" rx="10" fill="#3a4250" /><circle cx="110" cy="420" r="18" fill="#23140a" /><circle cx="220" cy="420" r="18" fill="#23140a" />
      <rect x="90" y="300" width="80" height="50" fill="#c98f4f" /><circle cx="115" cy="300" r="12" fill="#e0453a" /><circle cx="142" cy="296" r="12" fill="#e0453a" />
      <path d="M230 350q30-110 100-130" fill="none" stroke="#23140a" strokeWidth="4" strokeDasharray="10 8" />
      <path d="M245 350q30-40 90-40" fill="none" stroke="#23140a" strokeWidth="4" strokeDasharray="10 8" />
      <g className="m-bob">
        <rect x="300" y="200" width="80" height="32" rx="9" fill="#ffd23d" /><path d="M292 190h44M344 190h44M314 190v10M366 190v10" stroke="#23140a" strokeWidth="6" strokeLinecap="round" />
        <path d="M380 216h12" stroke="#23140a" strokeWidth="9" strokeLinecap="round" />
      </g>
      <g className="m-bob m-d1">
        <rect x="335" y="296" width="80" height="32" rx="9" fill="#ffd23d" /><path d="M327 286h44M379 286h44M349 286v10M401 286v10" stroke="#23140a" strokeWidth="6" strokeLinecap="round" />
        <path d="M415 312h12" stroke="#23140a" strokeWidth="9" strokeLinecap="round" />
      </g>
      <text x="250" y="165" textAnchor="middle">Flying pickers</text><text x="130" y="280" textAnchor="middle">Fruit bin</text><text x="20" y="200">Cable for power</text>
    </svg>
  );
}

// Matches each data file's name to its picture.
const drawings = {
  "coldhubs": SolarFridge,
  "aalo-atomics": Reactors,
  "astroforge": AsteroidMiner,
  "cortical-labs": BrainCellChip,
  "monumental": BrickRobots,
  "osmo": DigitalNose,
  "quaise-energy": BeamDrill,
  "reflect-orbital": SpaceMirror,
  "savor": ButterMachine,
  "space-forge": SpaceFactory,
  "hyodol": RobotDoll,
  "colossal-biosciences": Mammoth,
  "notpla": SeaweedBubble,
  "up-catalyst": CarbonToGraphite,
  "puna-bio": DesertMicrobes,
  "phagelab": PhageChicken,
  "44-01": CarbonToStone,
  "tevel": FlyingPicker,
};

export default function Drawing({ name, label }) {
  const Picture = drawings[name];
  return Picture ? <Picture label={label} /> : null;
}
