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

// Matches each data file's name to its picture.
const drawings = { "aalo-atomics": Reactors, "sonic-fire-tech": SoundVersusFire };

export default function Drawing({ name, label }) {
  const Picture = drawings[name];
  return Picture ? <Picture label={label} /> : null;
}
