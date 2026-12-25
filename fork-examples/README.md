# Accessible icon controls

Open [index.html](index.html); no build, package install, font download or account is needed. Only the existing star and heart SVGs in this fork are used under the original [license](../LICENSE.txt).

The star is decorative (`alt=""`, `aria-hidden="true"`). The icon-only native button has the stable name **Save example**, `aria-pressed`, and a live status message. The name stays stable while the pressed state expresses on/off. No icon assets or credits were replaced.

Check that Tab reaches the button, Space or Enter changes state once, and a second activation restores it. Screen-reader behavior remains a separate manual check; automated role/state checks do not certify every assistive technology. State is local to the page and resets on reload.
