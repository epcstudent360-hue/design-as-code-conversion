/** Every "₹49" button on the page: takes the visitor to the booking form (#cta). */
export function PayLink({ className, children }) {
  function onClick(e) {
    const form = document.getElementById('cta');
    if (!form) return;
    e.preventDefault();
    form.scrollIntoView({ behavior: 'smooth', block: 'start' });
    history.replaceState(null, '', '#cta');
  }
  return <a className={`${className} js-pay`} href="#cta" onClick={onClick}>{children}</a>;
}
