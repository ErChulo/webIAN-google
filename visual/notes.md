# Visual observations before the supplied starting patch

The previously recorded browser screenshots `test/artifacts/before.png` and
`test/artifacts/after.png` were inspected before editing the CSS. In the before
image the status is nearly as large as the principal and hangs low; the due
dots are well above the letter. In the after image the status is smaller and
closer to the principal baseline, and drawn dots sit above the `a`; precedence
numbers are above their respective status characters. These are browser-only
images made before the bundled-font change, not independent reference crops.
No visual conclusion about the requested LaTeX tolerances can be drawn from them.

The supplied patch did not apply cleanly because the current implementation
already has an earlier grid fix and a CSS-drawn due accent. Its measured script
scale and shifts, capital-bar rule, and ring position were applied manually.
Its spacing-diaeresis position was not applied: the current due accent is a
drawn shape, and restoring a detached spacing glyph would conflict with the
prior requirement. The old `.accent-mark` now represents tilde, so applying
the patch's diaeresis offset to it would change an unmeasured tilde. Those two
accents, non-ASCII capital detection, per-superscript lower shifts, and line
clearance remain unverified until reference measurements are available.
