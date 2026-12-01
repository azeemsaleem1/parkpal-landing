const PHRASES = [
  ['No more circling.', ''],
  ['No more guessing.', 'hi'],
  ['No more late.', 'gr'],
];

export default function Marquee() {
  // Repeated 4x so the -50% translate loops seamlessly.
  const items = Array.from({ length: 4 }, () => PHRASES).flat();
  return (
    <div className="marq" aria-hidden="true">
      <div>
        {items.map(([text, cls], i) => (
          <span key={i} className={cls}>{text}</span>
        ))}
      </div>
    </div>
  );
}
