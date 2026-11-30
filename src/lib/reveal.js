// Svelte action: fades an element in when it scrolls into view.
export function reveal(node, delay = 0) {
  node.classList.add('reveal');
  node.style.transitionDelay = `${delay}ms`;
  if (!('IntersectionObserver' in window)) {
    node.classList.add('shown');
    return {};
  }
  const io = new IntersectionObserver(
    (entries) => {
      for (const e of entries) {
        if (e.isIntersecting) {
          node.classList.add('shown');
          io.unobserve(node);
        }
      }
    },
    { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
  );
  io.observe(node);
  return { destroy: () => io.disconnect() };
}
