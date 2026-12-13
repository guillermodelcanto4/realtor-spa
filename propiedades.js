const MAX_DESTACADAS = 6;
const PROPIEDADES = [
  {
    titulo: "Casa de Prueba (Ejemplo)", op: "venta", cat: "Casa", precio: "3.900 UF", meta: "3 Dorm. · 2 Baños · Temuco",
    dorm: "3", banos: "2",
    img: "fotos/casa-prueba/fachada.webp",
    fotos: [
      "Fachada | fotos/casa-prueba/fachada.webp",
      "Plano 2D | fotos/casa-prueba/plano.webp",
      "Vista aérea | fotos/casa-prueba/vista-aerea.webp",
      "Living-comedor | fotos/casa-prueba/living.webp",
      "Sala de estar | fotos/casa-prueba/sala.webp",
      "Cocina | fotos/casa-prueba/cocina.webp",
      "Cocina 2 | fotos/casa-prueba/cocina2.webp",
      "Dormitorio principal | fotos/casa-prueba/dormitorio1.webp",
      "Dormitorio 2 | fotos/casa-prueba/dormitorio2.webp",
      "Baño | fotos/casa-prueba/bano.webp",
      "Vista del sector | fotos/casa-prueba/sector1.webp",
      "Sector 2 | fotos/casa-prueba/sector2.webp",
      "Desde arriba | fotos/casa-prueba/desde-arriba.webp"
    ],
    desc: "Propiedad de ejemplo para probar el diseño. Casa de un piso con espacios luminosos, cocina moderna, patio y estacionamiento.",
    caract: ["living", "cocina", "Sala de estar", "patio", "estacionamiento", "lavado"],
    ubicacion: "Temuco, Chile",
    entorno: "Sector residencial tranquilo, con buen acceso a servicios y avenidas principales.",
    cerca: [["🛒", "Supermercado", "5 min en auto"], ["🏫", "Colegios", "6 min en auto"], ["🚌", "Transporte público", "3 min a pie"], ["🌳", "Áreas verdes", "8 min a pie"]]
  },
  {
    titulo: "Casa Sector El Carmen", op: "venta", cat: "Casa", precio: "4.200 UF", meta: "3 Dorm. · 2 Baños · Temuco",
    dorm: "3", banos: "2",
    img: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80",
    desc: "Casa familiar en un sector residencial de Temuco, con espacios luminosos y buena conectividad.",
    caract: ["living", "Cocina independiente", "estacionamiento", "patio"],
    ubicacion: "El Carmen, Temuco, Chile",
    video: "https://youtu.be/UEYgnQmd_uc",
    entorno: "Sector residencial tranquilo, con buen acceso a avenidas principales.",
    cerca: [["🛒", "Supermercado", "5 min en auto"], ["🏬", "Centro comercial", "12 min en auto"], ["🏫", "Colegios", "5 min en auto"], ["🌳", "Áreas verdes", "8 min a pie"]]
  },
  {
    titulo: "Depto. Avenida Alemania", op: "arriendo", cat: "Departamento", precio: "$450.000 / mes", meta: "2 Dorm. · 2 Baños · Temuco",
    dorm: "2", banos: "2",
    img: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=800&q=80",
    desc: "Departamento bien ubicado, cerca de servicios, comercio y transporte.",
    caract: ["living", "cocina"],
    ubicacion: "Avenida Alemania, Temuco, Chile",
    entorno: "Zona conectada, con comercio y servicios a pasos.",
    cerca: [["🛒", "Supermercado", "4 min a pie"], ["🚌", "Transporte público", "2 min a pie"], ["☕", "Cafés y restaurantes", "5 min a pie"], ["🏬", "Centro comercial", "10 min en auto"]]
  },
  {
    titulo: "Casa Condominio Los Conquistadores", op: "venta", cat: "Casa", precio: "5.150 UF", meta: "3 Dorm. · 3 Baños · Temuco",
    dorm: "3", banos: "3",
    img: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=800&q=80",
    desc: "Casa en condominio, pensada para vivir con tranquilidad y seguridad.",
    caract: ["condominio", "estacionamiento", "patio"],
    ubicacion: "Los Conquistadores, Temuco, Chile",
    entorno: "Entorno residencial de condominios, tranquilo y bien conectado.",
    cerca: [["🛒", "Supermercado", "6 min en auto"], ["🏫", "Colegios", "7 min en auto"], ["🏬", "Centro comercial", "12 min en auto"], ["🚗", "Centro de Temuco", "15 min en auto"]]
  },
  {
    titulo: "Oficina Centro Comercial", op: "arriendo", cat: "Oficina", precio: "$480.000 / mes", meta: "45 m² · 1 Baño · Temuco",
    banos: "1", m2: "45",
    img: "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=800&q=80",
    desc: "Oficina en un punto céntrico, ideal para atender clientes o instalar tu equipo.",
    caract: ["banopriv", "luz"],
    ubicacion: "Centro, Temuco, Chile",
    entorno: "En pleno centro, con servicios y transporte cerca.",
    cerca: [["🏦", "Bancos y servicios", "2 min a pie"], ["🚌", "Transporte público", "3 min a pie"], ["🍽️", "Restaurantes", "3 min a pie"], ["🅿️", "Estacionamientos", "5 min a pie"]]
  },
  {
    titulo: "Local Comercial Eje Principal", op: "arriendo", cat: "Comercial", precio: "$950.000 / mes", meta: "92 m² · 2 Baños · Temuco",
    banos: "2", m2: "92",
    img: "https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&w=800&q=80",
    desc: "Local comercial en un eje de alto tránsito, con buena visibilidad para tu negocio.",
    caract: ["vitrina"],
    ubicacion: "Centro, Temuco, Chile",
    entorno: "Eje comercial con alto flujo de personas y buena visibilidad.",
    cerca: [["🚶", "Alto flujo peatonal", "en la puerta"], ["🏦", "Bancos", "3 min a pie"], ["🚌", "Transporte público", "2 min a pie"], ["🅿️", "Estacionamientos", "5 min a pie"]]
  },
  {
    titulo: "Parcela 5.000 m² con Rol Propio", op: "venta", cat: "Parcela", precio: "2.350 UF", meta: "5.000 m² · Acceso expedito · Temuco",
    m2: "5.000",
    img: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=800&q=80",
    desc: "Parcela con rol propio y acceso expedito, para construir tu proyecto o inversión.",
    caract: ["rol", "acceso"],
    ubicacion: "Temuco, Chile",
    entorno: "Entorno tranquilo, a una distancia cómoda de la ciudad.",
    cerca: [["🚗", "Centro de Temuco", "20 min en auto"], ["🛒", "Supermercado", "15 min en auto"], ["⛽", "Servicentro", "10 min en auto"], ["🛣️", "Ruta principal", "5 min en auto"]]
  }
];
