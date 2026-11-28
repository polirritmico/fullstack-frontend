import PageCard from "@/components/PageCard";

function MainPageSections() {
  return (
    <section className="seccion-cards">
      <div className="container">
        <div className="row justify-content-center">
          <PageCard
            title="Veterinaria"
            to="/clinica"
            alt="Veterinario cuidando un gato mientras come"
            img="/img/generales/gatos-comiendo.jpg"
          >
            Agenda tu hora con nuestros veterinarios y conoce nuestros servicios
            de salud animal.
          </PageCard>

          <PageCard
            title="Tienda"
            to="/tienda"
            alt="Varios gatos comiendo juntos en una escalera"
            img="/img/generales/gatos-escalera.jpg"
          >
            Conoce nuestra tienda virtual con envíos disponibles a lo largo de
            todo Chile.
          </PageCard>
        </div>
      </div>
    </section>
  );
}

export default MainPageSections;
