const menuToggle = document.querySelector(".menu-toggle");
const mobileNavigation = document.querySelector("#mobile-navigation");
const menuClose = document.querySelector(".menu-close");
const desktopNavigation = document.querySelector(".site-navigation__desktop-nav");

const desktopBreakpoint = window.matchMedia("(min-width: 1024px)");

let isMenuOpen = false;

// =========================================
// MENU STATE
// =========================================

function setMenuOpen(nextState) {
  isMenuOpen = nextState;

  menuToggle.setAttribute("aria-expanded", String(isMenuOpen));

  menuToggle.setAttribute(
    "aria-label",
    isMenuOpen ? "Close navigation menu" : "Open navigation menu"
  );

  // Prevent background scrolling while the dialog is open.
  document.documentElement.classList.toggle("menu-open", isMenuOpen);
  document.body.classList.toggle("menu-open", isMenuOpen);
}

// =========================================
// OPEN MOBILE NAVIGATION
// =========================================

function openMobileNavigation() {
  if (mobileNavigation.open) {
    return;
  }

  mobileNavigation.showModal();
  setMenuOpen(true);
}

// =========================================
// CLOSE MOBILE NAVIGATION
// =========================================

function closeMobileNavigation() {
  if (!mobileNavigation.open) {
    return;
  }

  mobileNavigation.close();
}

// =========================================
// DIALOG CLOSE EVENT
// =========================================

function handleDialogClose() {
  setMenuOpen(false);
}

// =========================================
// DESKTOP BREAKPOINT
// =========================================

function handleBreakpointChange(event) {
  if (!event.matches || !mobileNavigation.open) {
    return;
  }

  // Identify the currently focused mobile link.
  const focusedLink = document.activeElement.closest("a");
  const focusedHref = focusedLink?.href;

  // Close the mobile dialog.
  mobileNavigation.close();

  // Find the corresponding desktop navigation link.
  const desktopLinks = desktopNavigation.querySelectorAll("a");

  const matchingLink = Array.from(desktopLinks).find((link) => {
    return link.href === focusedHref;
  });

  // Move focus to the corresponding link,
  // or the first desktop link if the close button had focus.
  const focusTarget = matchingLink || desktopLinks[0];

  focusTarget?.focus();
}

// =========================================
// EVENT LISTENERS
// =========================================

if (menuToggle && mobileNavigation && menuClose && desktopNavigation) {
  menuToggle.addEventListener("click", openMobileNavigation);

  menuClose.addEventListener("click", closeMobileNavigation);

  mobileNavigation.addEventListener("close", handleDialogClose);

  desktopBreakpoint.addEventListener("change", handleBreakpointChange);
}
