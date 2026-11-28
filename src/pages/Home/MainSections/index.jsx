import PageCard from "@/components/PageCard";

function MainPageSections() {
  return (
    <section className="seccion-cards">
      <div className="container">
        <div className="row justify-content-center">
          <PageCard
            title="Veterinaria"
            to="/clinica"
            alt="Veterinarios atendiendo a un gato"
            img="img/pexels-helenalopes-7980680.jpg"
          >
            Agenda tu hora con nuestros veterinarios y conoce nuestros servicios
            de salud animal.
          </PageCard>

          <PageCard
            title="Tienda"
            to="/tienda"
            alt="Varios gatos comiendo juntos"
            img="img/pexels-1433506698-34667593.jpg"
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
