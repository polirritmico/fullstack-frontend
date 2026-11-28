import QuoteItem from "./QuoteItem";

function Testimonials() {
  return (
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
  );
}

export default Testimonials;
