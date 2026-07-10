// Intentional addition — the source defines no distinct "your position" marker.
// Deliberately NOT red (no red exists anywhere in this file's palette) — uses the
// darkest brand indigo (--color-indigo-900) so it reads as "you" vs. the doctor
// pins' mid-indigo, while staying inside the sourced color system.
export function UserMarker({ className, style } = {}) {
  return (
    <div className={className} style={{ width: 20, height: 20, position: 'relative', ...style }}>
      <div style={{
        position: 'absolute',
        left: 4, top: 4,
        width: 12, height: 12,
        borderRadius: '50%',
        backgroundColor: 'var(--color-indigo-900)',
        boxShadow: '0 0 0 4px rgba(17,12,101,0.18)',
      }} />
    </div>
  );
}
export default UserMarker;
