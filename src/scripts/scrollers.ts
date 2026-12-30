/**
 * A row that scrolls sideways on small screens needs keyboard focus, so arrow keys can move it.
 * Where the row fits, focus would do nothing, so it's taken away. Without this script it stays.
 */
const widths = new ResizeObserver((entries) => {
  for (const { target } of entries) {
    if (target.scrollWidth > target.clientWidth) target.setAttribute('tabindex', '0');
    else target.removeAttribute('tabindex');
  }
});
for (const row of document.querySelectorAll('.screens')) widths.observe(row);
