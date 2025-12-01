import Breadcrumb from "../Breadcrumb";

export default function BreadcrumbExample() {
  return (
    <div className="p-6">
      <Breadcrumb items={[
        { label: "Artikel lernen", href: "/topic/articles" },
        { label: "Kapitel 1: Tiere" },
      ]} />
    </div>
  );
}
