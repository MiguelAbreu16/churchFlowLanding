/** Fixed AppBar offset so in-page anchors are not hidden under the nav. */
const NAV_OFFSET = 88;

export function scrollToSection(id, { behavior = "smooth" } = {}) {
  if (!id) return false;
  const el = document.getElementById(id);
  if (!el) return false;
  const top = el.getBoundingClientRect().top + window.scrollY - NAV_OFFSET;
  window.scrollTo({ top: Math.max(0, top), behavior });
  return true;
}

/** Navigate home if needed, then scroll to a section id. */
export function goToSection(navigate, pathname, id) {
  if (!id) return;
  const run = () => {
    if (!scrollToSection(id)) {
      // Section may mount a tick later after route change
      window.setTimeout(() => scrollToSection(id), 80);
      window.setTimeout(() => scrollToSection(id), 240);
    }
    if (`#${id}` !== window.location.hash) {
      window.history.replaceState(null, "", `/#${id}`);
    }
  };

  if (pathname !== "/") {
    navigate("/");
    window.setTimeout(run, 60);
  } else {
    run();
  }
}
