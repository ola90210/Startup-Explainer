function Reactors({ label }) {
  return (
    <svg viewBox="0 0 720 470" role="img" aria-label={label}>
<rect y="330" width="720" height="140" fill="#c9650a"/>
<path d="M85 150V105H635M195 150V105M305 150V105M415 150V105M525 150V105M635 105V205" fill="none" stroke="#fff3e6" strokeWidth="13"/>
{[85, 195, 305, 415, 525].map((x) => (
        <g key={x} transform={`translate(${x - 40} 150)`}>
          <rect width="80" height="230" rx="34" fill="#fff3e6" />
          <path d="M52 2q28 4 28 34v160q0 30-28 34z" fill="#e8c7a0" />
          <rect x="20" y="95" width="40" height="85" rx="8" fill="#0b3fd6" />
          <path d="M30 108v58M40 108v58M50 108v58" stroke="#9db8ff" strokeWidth="4" />
        </g>
      ))}
<rect x="566" y="205" width="138" height="62" rx="31" fill="#0b3fd6"/><path d="M600 205v62M635 205v62M670 205v62" stroke="#9db8ff" strokeWidth="6"/>
<path d="M635 267v28" stroke="#23140a" strokeWidth="8"/>
<rect x="566" y="290" width="138" height="90" fill="#23140a"/><path d="M582 310h106M582 332h106M582 354h106" stroke="#9db8ff" strokeWidth="8" strokeDasharray="14 6"/>
<text x="30" y="65">Heat becomes steam</text><text x="704" y="65" textAnchor="end">Turbine</text>
<text x="30" y="430">Five 10 MW reactors</text><text x="704" y="430" textAnchor="end">Data center</text>
</svg>
  );
}

function SoundVersusFire({ label }) {
  return (
    <svg viewBox="0 0 720 470" role="img" aria-label={label}>
<rect x="20" y="70" width="680" height="370" fill="#fff1ee"/><rect x="20" y="400" width="680" height="40" fill="#c9483a"/>
<rect x="50" y="250" width="120" height="150" rx="10" fill="#3a1fa8"/><circle cx="110" cy="325" r="42" fill="#c3b5ff"/><circle cx="110" cy="325" r="17" fill="#23140a"/>
<path d="M110 250V120H510V150" fill="none" stroke="#3a1fa8" strokeWidth="20"/><path d="M475 150h70l16 22H459z" fill="#3a1fa8"/>
<path d="M465 192q45 24 90 0M448 216q62 34 124 0M431 240q79 44 158 0" fill="none" stroke="#3a1fa8" strokeWidth="7" strokeLinecap="round"/>
<path d="M510 268q34 26 26 50q-6 18-26 18t-26-18q-4-16 10-26q2 10 8 12q2-18 8-36z" fill="#ff7a66"/><path d="M462 336h96l-8 18h-80z" fill="#23140a"/>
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
      {cells.map(([x, y]) => (
        <g key={`${x}-${y}`}>
          <path d={`M${x - 30} ${y - 12}L${x + 28} ${y + 14}M${x - 18} ${y + 26}L${x + 16} ${y - 28}`} stroke="#8a1150" strokeWidth="6" strokeLinecap="round" />
          <circle cx={x} cy={y} r="19" fill="#ff5fae" />
          <circle cx={x} cy={y} r="8" fill="#8a1150" />
        </g>
      ))}
      <path d="M388 205h58M432 190l17 15-17 15M448 275h-58M404 260l-17 15 17 15" fill="none" stroke="#23140a" strokeWidth="8" />
      <rect x="465" y="130" width="235" height="205" rx="14" fill="#23140a" />
      <path d="M582 152v162" stroke="#35c6a8" strokeWidth="4" strokeDasharray="12 12" />
      <path d="M490 180v60M676 225v60" stroke="#fff" strokeWidth="12" />
      <circle cx="628" cy="222" r="10" fill="#ff5fae" />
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
      <rect x="40" y="130" width="84" height="62" fill="#7cc4ff" />
      <rect x="286" y="130" width="84" height="62" fill="#7cc4ff" />
      <path d="M68 130v62M96 130v62M314 130v62M342 130v62" stroke="#102a4c" strokeWidth="4" />
      <path d="M124 161h162" stroke="#fff" strokeWidth="8" />
      <rect x="145" y="95" width="120" height="132" rx="8" fill="#f3efe8" />
      <path d="M235 95h22q8 0 8 8v116q0 8-8 8h-22z" fill="#cfc6b8" />
      <rect x="163" y="118" width="64" height="86" rx="6" fill="#b3261e" />
      <path d="M195 130l17 26-17 36-17-36z" fill="#ffd166" />
      <path d="M195 130l17 26h-34z" fill="#fff" />
      <path d="M390 150Q520 160 555 235" fill="none" stroke="#fff" strokeWidth="6" strokeDasharray="14 12" />
      <rect x="545" y="248" width="56" height="50" rx="5" fill="#f3efe8" />
      <path d="M492 300h162l-58 44h-46z" fill="#ff8a5c" />
      <path d="M573 300v44M532 300l20 44M614 300l-20 44" stroke="#b3261e" strokeWidth="4" />
      <text x="40" y="70" style={{ fill: "#fff" }}>Grow the crystal</text>
      <text x="355" y="290" style={{ fill: "#fff" }}>Bring it home</text>
    </svg>
  );
}

// Matches each data file's name to its picture.
const drawings = {
  "aalo-atomics": Reactors,
  "cortical-labs": BrainCellChip,
  "sonic-fire-tech": SoundVersusFire,
  "space-forge": SpaceFactory,
};

export default function Drawing({ name, label }) {
  const Picture = drawings[name];
  return Picture ? <Picture label={label} /> : null;
}
