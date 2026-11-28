import PageCard from "@/components/PageCard";
import QuoteItem from "./QuoteItem";

import "@/styles/legacy.css";
import "@/styles/shared/home.css";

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

      {/*  <!-- SEPARADOR -->
      <!-- Limpié los div mal cerrados y los puntos y comas sueltos --> */}
      <div className="col-4 mx-auto my-4"></div>

      {/* <!-- SECCIÓN 2: VETERINARIOS Y TALENTO --> */}
      <section className="container py-5 seccion-cards border border-1 border-light-subtle">
        <div className="row px-5">
          <div className="col-5">
            <img
              className="img-fluid mx-auto d-block rounded-4"
              alt="500x500"
              src="img/doctor.jpg"
            />
          </div>

          <div className="col-7">
            <h2 className="texto-fuerte display-6 text-center">
              Talento médico y calidad de atención
            </h2>

            <p className="texto-normal mt-3">
              Nuestro mayor orgullo en Clínica jKiltro es el increíble talento
              humano que nos respalda. Contamos con un equipo de médicos
              veterinarios apasionados y altamente capacitados, cuya vocación
              principal es el amor y respeto por cada animal que cruza nuestras
              puertas.
            </p>

            {/*  <!-- AGREGADO: Nuevo contenedor oculto, esta vez con id="articuloVeterinarios" --> */}
            <div className="collapse" id="articuloVeterinarios">
              <p className="texto-normal mt-2">
                Entendemos que traer a tu mascota a la clínica puede generar
                estrés, por lo que nuestros doctores se esfuerzan en brindar una
                atención empática, paciente y cercana. Se toman el tiempo
                necesario para escuchar tus dudas y examinar a tu compañero con
                la mayor delicadeza. Además, nuestro equipo está en constante
                actualización médica para ofrecer diagnósticos precisos y
                tratamientos de vanguardia. Desde chequeos preventivos hasta
                casos más complejos, trabajamos en conjunto para garantizar la
                mejor calidad de vida para tu mascota.
              </p>
            </div>

            <div className="d-grid gap-2 col-6 mx-auto mt-4">
              {/* <!-- AGREGADO: El botón ahora apunta al id "articuloVeterinarios" --> */}
              <button
                className="btn btn-primary"
                type="button"
                data-bs-toggle="collapse"
                data-bs-target="#articuloVeterinarios"
                aria-expanded="false"
                aria-controls="articuloVeterinarios"
              >
                Ver más
              </button>
            </div>
          </div>
        </div>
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
