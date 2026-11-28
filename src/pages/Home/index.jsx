import Carrusel from "@/components/Carrusel";
import MainPageSections from "./MainSections";
import Testimonials from "./Testimonials";
import Articles from "./Articles";

import "@/styles/shared/home.css";

function Home() {
  return (
    <main className="d-flex flex-column gap-5 py-5">
      <MainPageSections />

      <Testimonials />

      <Articles />

      <section className="container" id="banners">
        <Carrusel intervalMs={5000}>
          <img src="/img/banners/nosotros.jpg" alt="¿Quiénes somos?" />
          <img src="/img/banners/conecta.png" alt="Conecta con jKiltro" />
          <img src="/img/banners/gracias.png" alt="¡Muchas gracias!" />
        </Carrusel>
      </section>
    </main>
  );
}

export default Home;
