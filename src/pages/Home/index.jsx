import PageCard from "@/components/PageCard";
import QuoteItem from "./QuoteItem";

import "@/styles/legacy.css";
import "@/styles/shared/home.css";
import Article from "@/components/Article";

function Home() {
  return (
    <main className="d-flex flex-column gap-5 py-5">
      <section className="seccion-cards">
        <div className="container">
          <div className="row justify-content-center">
            <PageCard
              title="Veterinaria"
              to="/clinica"
              alt="Veterinarios atendiendo a un gato"
              img="img/pexels-helenalopes-7980680.jpg"
            >
              Agenda tu hora con nuestros veterinarios y conoce nuestros
              servicios de salud animal.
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

      <section className="container fondo-para-citas">
        <QuoteItem author="Dr. Nicolás Herrera" role="Veterinario" isFirst>
          Contamos con un equipo de profesionales comprometidos <br />
          con entregar una atención cercana y de calidad.
        </QuoteItem>

        <QuoteItem author="Carolina Martínez" role="Cliente">
          He encontrado productos de muy buena calidad <br />
          y una atención excelente. La tienda tiene variedad <br />
          para mis mascotas.
        </QuoteItem>
      </section>

      <section className="container d-flex flex-column py-5 gap-5 article-auto-pos-h">
        <Article img="img/comida.jpg" alt="Perro esperando por su comida">
          <h2>La mejor nutrición y accesorios para tu animal</h2>
          <p>
            En nuestra Clínica jKiltro, estamos convencidos de que la salud de
            tu compañero de cuatro patas comienza por su plato. Por eso, hemos
            seleccionado cuidadosamente una tienda con los mejores alimentos y
            artículos del mercado, pensando siempre en sus necesidades
            específicas.
          </p>

          <p>
            Trabajamos con marcas de nutrición premium que garantizan un aporte
            equilibrado, mejorando su pelaje, su digestión y su energía diaria.
            Además, sabemos que el bienestar no es solo salud física, sino
            también mental. En nuestra sección de accesorios, encontrarás desde
            juguetes interactivos que estimulan su inteligencia, hasta camas
            ergonómicas para un descanso reparador y accesorios de paseo
            seguros. Cada producto que ofrecemos ha sido revisado y aprobado por
            nuestros especialistas, asegurando que te lleves a casa solo lo
            mejor. ¡Ven a descubrir todo lo que tenemos para mimar a tu animal!
          </p>
        </Article>

        <Article
          img="img/doctor.jpg"
          alt="Veterinario diagnosticando a un perro junto a su dueña."
        >
          <h2>Talento médico y calidad de atención</h2>

          <p>
            Nuestro mayor orgullo en Clínica jKiltro es el increíble talento
            humano que nos respalda. Contamos con un equipo de médicos
            veterinarios apasionados y altamente capacitados, cuya vocación
            principal es el amor y respeto por cada animal que cruza nuestras
            puertas.
          </p>

          <p>
            Entendemos que traer a tu mascota a la clínica puede generar estrés,
            por lo que nuestros doctores se esfuerzan en brindar una atención
            empática, paciente y cercana. Se toman el tiempo necesario para
            escuchar tus dudas y examinar a tu compañero con la mayor
            delicadeza. Además, nuestro equipo está en constante actualización
            médica para ofrecer diagnósticos precisos y tratamientos de
            vanguardia. Desde chequeos preventivos hasta casos más complejos,
            trabajamos en conjunto para garantizar la mejor calidad de vida para
            tu mascota.
          </p>
        </Article>
      </section>

      {/*<!-- SEPARADOR -->*/}
      <div className="col-4 mx-auto my-5"></div>

      <section className="container" id="banners">
        <div className="row justify-content-center p-5">
          <div className="col-10">
            <div
              id="carouselExampleAutoplaying"
              className="carousel slide"
              data-bs-ride="carousel"
            >
              <div className="carousel-inner">
                <div className="carousel-item active">
                  <img
                    src="img/bannerUno.jpg"
                    className="d-block w-100"
                    alt="..."
                  />
                </div>
                <div className="carousel-item">
                  <img
                    src="img/bannerDos.png"
                    className="d-block w-100"
                    alt="..."
                  />
                </div>
                <div className="carousel-item">
                  <img
                    src="img/bannerTres.png"
                    className="d-block w-100"
                    alt="..."
                  />
                </div>
              </div>
              <button
                className="carousel-control-prev"
                type="button"
                data-bs-target="#carouselExampleAutoplaying"
                data-bs-slide="prev"
              >
                <span
                  className="carousel-control-prev-icon"
                  aria-hidden="true"
                ></span>
                <span className="visually-hidden">Previous</span>
              </button>
              <button
                className="carousel-control-next"
                type="button"
                data-bs-target="#carouselExampleAutoplaying"
                data-bs-slide="next"
              >
                <span
                  className="carousel-control-next-icon"
                  aria-hidden="true"
                ></span>
                <span className="visually-hidden">Next</span>
              </button>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

export default Home;
