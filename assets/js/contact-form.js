const contactWidget = document.getElementById("contact-widget");

function hasLabel(option, text) {
  return Array.from(option.labels).some((label) => label.textContent.trim() === text);
}

function selectDefaultContactMethod() {
  const radios = Array.from(contactWidget.querySelectorAll('input[type="radio"]'));
  const phone = radios.find((option) => hasLabel(option, "Phone") &&
    radios.some((peer) => peer.name === option.name && hasLabel(peer, "Email")));
  if (!phone) return;

  // Use a native click so Elfsight updates the contact fields that depend on this choice.
  contactObserver.disconnect();
  if (!radios.some((option) => option.name === phone.name && option.checked)) phone.click();
}

// Elfsight renders the form when visitors reach the contact section.
const contactObserver = new MutationObserver(selectDefaultContactMethod);
contactObserver.observe(contactWidget, { childList: true, subtree: true });
selectDefaultContactMethod();
