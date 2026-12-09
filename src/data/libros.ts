const amz = (q: string) => 'https://www.amazon.com/s?k=' + encodeURIComponent(q);
// Cambia "buy" por tu enlace de afiliado si tienes uno
export const libros = [
  { t: 'Padre Rico Padre Pobre', a: 'Robert Kiyosaki', img: '/img/libros/padre-rico.png', r: 'La diferencia entre activos y pasivos explicada con dos padres opuestos. El punto de partida para cualquiera.' },
  { t: 'El cuadrante del flujo de dinero', a: 'Robert Kiyosaki', img: '/img/libros/cuadrante.png', r: 'Empleado, autoempleado, dueño o inversionista: te ayuda a ver en qué lado estás y cómo moverte.' },
  { t: 'Por qué los ricos se vuelven más ricos', a: 'Robert Kiyosaki', img: '/img/libros/ricos-mas-ricos.png', r: 'Educación financiera práctica: deuda buena, impuestos e inversión con ejemplos concretos.' },
  { t: 'Piense y hágase rico', a: 'Napoleon Hill', img: '/img/libros/piense-rico.png', r: 'Un clásico sobre mentalidad, deseo y persistencia. Se lee mejor con lápiz en la mano.' },
  { t: 'El toque de Midas', a: 'Kiyosaki y Trump', img: '/img/libros/toque-midas.png', r: 'Los cinco dedos del emprendedor: carácter, marca, control, foco y relaciones.' },
  { t: 'El hombre más rico de Babilonia', a: 'George S. Clason', img: '/img/libros/babilonia.png', r: 'Reglas simples sobre ahorro e inversión contadas como parábolas. Corto y directo.' },
  { t: 'Véndele a la mente, no a la gente', a: 'Jürgen Klaric', img: '/img/libros/vendele-mente.png', r: 'Neuroventas: cómo decide el cerebro al comprar y cómo usarlo al vender.' },
  { t: 'El arte de la guerra', a: 'Sun Tzu', img: '/img/libros/arte-guerra.png', r: 'Estrategia milenaria que aplica sorprendentemente bien a negocios y competencia.' },
].map((b) => ({ ...b, buy: amz(b.t + ' ' + b.a) }));
