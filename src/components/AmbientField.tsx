/**
 * Three soft bodies of colour that drift behind the page.
 *
 * Decoration only, so the whole field is aria-hidden and cannot be focused. It is
 * rendered on every route and sits at z-index 0 with pointer-events off, so it never
 * intercepts a click or sits above reading content.
 *
 * There is no blur filter. A full-viewport blur repaints the whole screen on every
 * frame, which is the trap this project already paid for once; radial gradients are
 * soft for free and the movement stays on the compositor.
 *
 * Under Calm the field renders but stays at zero opacity, so nothing is fabricated and
 * nothing moves. The rules that animate it live in lively.css beside every other
 * lively-only effect.
 */
export function AmbientField() {
  return (
    <div className="aurora-field" aria-hidden="true" data-testid="aurora-field">
      <span className="aurora-a" />
      <span className="aurora-b" />
      <span className="aurora-c" />
    </div>
  );
}
