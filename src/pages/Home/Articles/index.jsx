import Article from "@/components/Article";

function Articles() {
  return (
    <section className="container d-flex flex-column py-5 gap-5 auto-alternate-h-pos">
      <hr />
      <Article
        img="/img/articulos/comida.jpg"
        alt="Perro esperando por su comida"
      >
        <h2>La mejor nutrición y accesorios para tu animal</h2>
        <p>
          En nuestra Clínica jKiltro, estamos convencidos de que la salud de tu
          compañero de cuatro patas comienza por su plato. Por eso, hemos
          seleccionado cuidadosamente una tienda con los mejores alimentos y
          artículos del mercado, pensando siempre en sus necesidades
          específicas.
        </p>

        <p>
          Trabajamos con marcas de nutrición premium que garantizan un aporte
          equilibrado, mejorando su pelaje, su digestión y su energía diaria.
          Además, sabemos que el bienestar no es solo salud física, sino también
          mental. En nuestra sección de accesorios, encontrarás desde juguetes
          interactivos que estimulan su inteligencia, hasta camas ergonómicas
          para un descanso reparador y accesorios de paseo seguros. Cada
          producto que ofrecemos ha sido revisado y aprobado por nuestros
          especialistas, asegurando que te lleves a casa solo lo mejor. ¡Ven a
          descubrir todo lo que tenemos para mimar a tu animal!
        </p>
      </Article>

      <hr />

      <Article
        img="/img/articulos/doctor.jpg"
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
          escuchar tus dudas y examinar a tu compañero con la mayor delicadeza.
          Además, nuestro equipo está en constante actualización médica para
          ofrecer diagnósticos precisos y tratamientos de vanguardia. Desde
          chequeos preventivos hasta casos más complejos, trabajamos en conjunto
          para garantizar la mejor calidad de vida para tu mascota.
        </p>
      </Article>

      <hr />
    </section>
  );
}

export default Articles;
