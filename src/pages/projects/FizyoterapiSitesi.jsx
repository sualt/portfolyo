import ProjectPageShell from "../../components/ProjectPageShell";

export default function FizyoterapiSitesi() {
  return (
    <ProjectPageShell
      slug="fizyoterapi-sitesi"
      title="Fizyoterapi Web Sitesi"
      role="Kişisel proje"
      status="repo"
      description="Bir fizyoterapi kliniği için hazırlanan, React, Vite, Tailwind CSS ve Framer Motion ile geliştirilmiş tanıtım sitesi. Bu portfolyodaki animasyon yaklaşımının ilk denendiği proje — sayfa geçişleri ve mikro-etkileşimler Framer Motion ile kuruldu."
      features={[
        "React Router ile çok sayfalı yapı",
        "Framer Motion ile akıcı sayfa/öğe geçişleri",
        "React Icons ile tutarlı ikon dili",
        "Tailwind CSS ile responsive tasarım",
      ]}
      stack={["React", "Vite", "Tailwind CSS", "Framer Motion"]}
      repo="https://github.com/sualt/Fizyoterapi"
      live={null}
      images={[]}
    />
  );
}