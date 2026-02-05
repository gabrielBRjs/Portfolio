import { useEffect, useState } from "react";

function Header() {
  const [active, setActive] = useState("home");

  useEffect(() => {
    const sections = document.querySelectorAll("section");

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActive(entry.target.id);
          }
        });
      },
      {
        threshold: 0.6,
      }
    );

    sections.forEach((section) => observer.observe(section));

    return () => observer.disconnect();
  }, []);

  return (
    <aside className="sidebar">
      <div className="brand">Gabriel</div>

      <nav>
        <a href="#home" className={active === "home" ? "active" : ""}>
          Início
        </a>
        <a href="#about" className={active === "about" ? "active" : ""}>
          Sobre
        </a>
        <a href="#projects" className={active === "projects" ? "active" : ""}>
          Projetos
        </a>
        <a href="#contact" className={active === "contact" ? "active" : ""}>
          Contato
        </a>
      </nav>
    </aside>
  );
}

export default Header;
