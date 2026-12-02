// Personas de la cena (id = nombre de la foto en /fotos)
window.PEOPLE = [
  { id: "almu", name: "Almu" },
  { id: "ana", name: "Ana" },
  { id: "ana-diaz", name: "Ana Díaz" },
  { id: "barbara", name: "Bárbara" },
  { id: "cristina", name: "Cristina Miquel" },
  { id: "elena-f", name: "Elena F. de Castro" },
  { id: "elena-v", name: "Elena Velasco" },
  { id: "emma", name: "Emma" },
  { id: "ester", name: "Ester" },
  { id: "fede", name: "Fede" },
  { id: "jaime", name: "Jaime" },
  { id: "javi", name: "Javi" },
  { id: "jessica", name: "Jessica" },
  { id: "jose-antonio", name: "Jose Antonio" },
  { id: "julio", name: "Julio" },
  { id: "lola", name: "Lola" },
  { id: "marina", name: "Marina" },
  { id: "marta", name: "Marta" },
  { id: "moi", name: "Moi" }
];

// Premios, en orden. exclude = quién no puede recibirlo; only = si se rellena, solo esas personas son candidatas.
window.AWARDS = [
  { title: "Mejor Meme Creator", desc: "Premio al mejor meme en el chat" },
  { title: "Mejor Actuación de Fondo en un Meet", desc: "Cámara puesta, alma ausente" },
  { title: "Más Puntual (cuando le da la gana)", desc: "Llega a su hora… algunos días" },
  { title: "Paciencia Infinita", desc: "Ante los clientes más pesados" },
  { title: "Resiliencia Elástica", desc: "Te estiras, te doblas, pero no te rompes. Tres clientes preguntando a la vez, el sistema caído y el orden del día al garete… y aun así todo sale adelante" },
  { title: "Apagafuegos de los Rodajes", desc: "Si arde algo en el set, ahí está" },
  { title: "Trend Vidente", desc: "Adivina qué vídeo va a petar en redes o qué meme va a ser viral" },
  { title: "Ojo de Halcón", desc: "Ve un frame mal encuadrado o un color fuera de la paleta a 3 kilómetros" },
  { title: "Procrastinator Pro", desc: "Siempre con el cronómetro en la mano, entrega en el último segundo del plazo" },
  { title: "Deadline Fighter", desc: "Se crece ante la presión del último minuto" },
  { title: "Tea Spiller (Derrama-tés)", desc: "La agencia EFE de la oficina" },
  { title: "Intérprete de Fede", desc: "Siempre entiende lo que pide el jefe a la primera", exclude: ["fede"] },
  { title: "Búho de la Ofi", desc: "Correos a las 2 de la madrugada, o responde más rápido que nadie a cualquier hora" },
  { title: "Modo Avión", desc: "«Ay, pues no me he enterao»… menos mal que su capacidad resolutiva es infinita" },
  { title: "Pegamento del Equipo", desc: "Siempre consigue que todos estén a gusto" },
  { title: "La Energía Inexplicable", desc: "Aparece con energía cuando nadie entiende cómo" },
  { title: "El Comentario Innecesario pero Necesario", desc: "Siempre tiene la mejor ocurrencia" },
  { title: "Becaria, pero no básica", desc: "Llegó a aprender y ha acabado desbloqueando el modo supervivencia de la agencia" }
];
