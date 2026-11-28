import QuoteItem from "./QuoteItem";

function Testimonials() {
  return (
    <section className="testimonio-bg bg-cover-center container py-5">
      <QuoteItem
        author="Dr. Nicolás Herrera"
        role="Veterinario"
        avatar="/img/avatares/nicolas_herrera.jpg"
      >
        Contamos con un equipo de profesionales comprometidos con entregar una
        atención cercana y de calidad.
      </QuoteItem>

      <QuoteItem
        author="Carolina Martínez"
        role="Cliente"
        avatar="/img/avatares/carolina_martinez.jpg"
      >
        He encontrado productos de muy buena calidad y una atención excelente.
        La tienda tiene variedad para mis mascotas.
      </QuoteItem>
    </section>
  );
}

export default Testimonials;
