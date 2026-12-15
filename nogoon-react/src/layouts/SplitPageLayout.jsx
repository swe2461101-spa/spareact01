import PageLayout from "./PageLayout.jsx";

// Зүүн талд газрын зураг, баруун талд текст гэх мэт 2 хэсэгт хуваасан хуудас
export default function SplitPageLayout({
  left,
  right,
  pageId = "",
  pageTitle = "",
  leftClass = "column is-12-mobile is-7-tablet is-8-desktop",
  rightClass = "column is-12-mobile is-5-tablet is-4-desktop content",
  columnsClass = "columns is-variable is-2",
}) {
  return (
    <PageLayout
      id={pageId}
      title={pageTitle}
      titleClass="is-size-4-mobile is-size-3-tablet has-text-weight-semibold app-title-underline"
    >
      <div className={columnsClass}>
        <div className={leftClass}>{left}</div>
        <div className={rightClass}>{right}</div>
      </div>
    </PageLayout>
  );
}
