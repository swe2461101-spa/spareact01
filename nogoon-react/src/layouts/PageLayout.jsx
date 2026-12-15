// <section class="section">
//   <div class="container">
//     <h1> title </h1>
//     children
//   </div>
// </section>
export default function PageLayout({
  id,
  title,
  children,
  sectionClass = "section",
  containerClass = "container",
  titleClass = "is-size-4-mobile is-size-3-tablet has-text-weight-semibold has-text-centered mb-5",
}) {
  return (
    <section id={id || undefined} className={sectionClass}>
      <div className={containerClass}>
        {title ? <h1 className={titleClass}>{title}</h1> : null}
        {children}
      </div>
    </section>
  );
}
