let pendingSectionId: string | null = null;

export function setPendingSectionId(id: string | null) {
  pendingSectionId = id;
}

export function consumePendingSectionId(): string | null {
  const id = pendingSectionId;
  pendingSectionId = null;
  return id;
}

export function scrollToSectionById(id: string, headerOffset = 110) {
  if (typeof window === "undefined") return;

  if (id === "home") {
    window.scrollTo({ top: 0, behavior: "smooth" });
    return;
  }

  const element = document.getElementById(id);
  if (element) {
    const elementPosition = element.getBoundingClientRect().top;
    const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
    window.scrollTo({
      top: offsetPosition,
      behavior: "smooth",
    });
  }
}
