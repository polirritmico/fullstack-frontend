import { Children } from "react";
import Carousel from "react-bootstrap/Carousel";

function Carrusel({
  children,
  intervalMs = 3000,
  className = "mb-4 rounded-4 overflow-hidden carousel-control-contrast",
  prevLabel = "Anterior",
  nextLabel = "Siguiente",
}) {
  const slides = Children.toArray(children);

  return (
    <Carousel
      interval={intervalMs}
      pause={false}
      className={className}
      prevLabel={prevLabel}
      nextLabel={nextLabel}
    >
      {slides.map((slide, idx) => (
        <Carousel.Item key={idx}>{slide}</Carousel.Item>
      ))}
    </Carousel>
  );
}

export default Carrusel;
