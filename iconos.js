// Biblioteca de iconos de Realtor SpA (la usan index.html y admin.html)
// Para agregar una característica nueva, copia una línea de CARACTERISTICAS y cambia k (clave sin espacios), t (texto) e i (icono).

const ICON_BASE = {
  dorm: '<svg viewBox="0 0 24 24"><path d="M3 5v14"/><path d="M3 16h18"/><path d="M21 19v-7a2 2 0 0 0-2-2h-9v6"/><rect x="5.5" y="9.5" width="3.5" height="2.5" rx="1"/></svg>',
  banos: '<svg viewBox="0 0 24 24"><path d="M6 12V6a3 3 0 0 1 3-3h3v2"/><path d="M10.5 5h5l-1 2.2h-3z"/><path d="M11.5 9.5v1.2M13 9.5v1.2M14.5 9.5v1.2"/><path d="M3 12h18v2a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4z"/><path d="M6 18l-1 2M18 18l1 2"/></svg>',
  area: '<svg viewBox="0 0 24 24"><path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/></svg>',
  auto: '<svg viewBox="0 0 24 24"><path d="M5 16v-5l2-5h10l2 5v5z"/><path d="M5 12h14"/><circle cx="8" cy="16" r="1.5"/><circle cx="16" cy="16" r="1.5"/></svg>',
  caja: '<svg viewBox="0 0 24 24"><path d="M3 7l9-4 9 4-9 4z"/><path d="M3 7v10l9 4 9-4V7"/><path d="M12 11v10"/></svg>',
  edif: '<svg viewBox="0 0 24 24"><rect x="5" y="3" width="14" height="18" rx="1"/><path d="M9 7h2M13 7h2M9 11h2M13 11h2M9 15h2M13 15h2"/></svg>',
  check: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M8 12.5l2.7 2.7L16 9.5"/></svg>'
};

const CARACTERISTICAS = [
  { k: "living", t: "Living-comedor", i: '<svg viewBox="0 0 24 24"><path d="M5 12V9a3 3 0 0 1 3-3h8a3 3 0 0 1 3 3v3"/><path d="M3 12a2 2 0 0 1 4 0v2h10v-2a2 2 0 0 1 4 0v5H3z"/><path d="M5 17v2M19 17v2"/></svg>' },
  { k: "cocina", t: "Cocina equipada", i: '<svg viewBox="0 0 24 24"><rect x="4" y="3" width="16" height="18" rx="2"/><path d="M4 9h16"/><circle cx="9" cy="15" r="2"/><circle cx="15" cy="15" r="2"/></svg>' },
  { k: "lavado", t: "Sala de lavado", i: '<svg viewBox="0 0 24 24"><rect x="5" y="3" width="14" height="18" rx="2"/><circle cx="12" cy="13" r="4"/><path d="M8 7h.01M11 7h2"/></svg>' },
  { k: "patio", t: "Patio / jardín", i: '<svg viewBox="0 0 24 24"><path d="M12 21v-9"/><path d="M12 12c-4 0-6-3-6-6 4 0 6 2 6 6z"/><path d="M12 14c0-3 2-5 6-5 0 3-2 5-6 5z"/></svg>' },
  { k: "terraza", t: "Terraza", i: '<svg viewBox="0 0 24 24"><circle cx="17" cy="7" r="2.5"/><path d="M4 20v-7h16v7"/><path d="M8 13v7M12 13v7M16 13v7"/></svg>' },
  { k: "estacionamiento", t: "Estacionamiento", i: '<svg viewBox="0 0 24 24"><rect x="4" y="4" width="16" height="16" rx="3"/><path d="M10 16V8h3a2.5 2.5 0 0 1 0 5h-3"/></svg>' },
  { k: "piscina", t: "Piscina", i: '<svg viewBox="0 0 24 24"><path d="M8 4v10M15 4v10"/><path d="M8 7h7M8 11h7"/><path d="M3 17c1.5 0 1.5 1.2 3 1.2S7.5 17 9 17s1.5 1.2 3 1.2 1.5-1.2 3-1.2 1.5 1.2 3 1.2 1.5-1.2 3-1.2"/></svg>' },
  { k: "quincho", t: "Quincho", i: '<svg viewBox="0 0 24 24"><path d="M4 10h16a8 8 0 0 1-16 0z"/><path d="M9 18l-1 3M15 18l1 3"/><path d="M9 3c-1 1.5 1 2 0 4M13 3c-1 1.5 1 2 0 4"/></svg>' },
  { k: "calefaccion", t: "Calefacción", i: '<svg viewBox="0 0 24 24"><path d="M12 3c1 3 5 5 5 10a5 5 0 0 1-10 0c0-2 1-3 2-4 0 2 1 3 2 3 0-3-1-5 1-9z"/></svg>' },
  { k: "aire", t: "Aire acondicionado", i: '<svg viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="7" rx="1.5"/><path d="M7 15c0 1.5-1 1.5-1 3M12 15c0 1.5-1 1.5-1 3M17 15c0 1.5-1 1.5-1 3"/></svg>' },
  { k: "conserjeria", t: "Conserjería 24/7", i: '<svg viewBox="0 0 24 24"><path d="M5 17a7 7 0 0 1 14 0"/><path d="M4 17h16"/><path d="M12 7V5M10 5h4"/><path d="M3 20h18"/></svg>' },
  { k: "seguridad", t: "Seguridad", i: '<svg viewBox="0 0 24 24"><path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/><path d="M9 12l2 2 4-4"/></svg>' },
  { k: "condominio", t: "Condominio", i: '<svg viewBox="0 0 24 24"><path d="M3 11l9-8 9 8"/><path d="M5 10v10h14V10"/><path d="M10 20v-6h4v6"/></svg>' },
  { k: "ascensor", t: "Ascensor", i: '<svg viewBox="0 0 24 24"><rect x="5" y="3" width="14" height="18" rx="1.5"/><path d="M12 3v18"/><path d="M8.5 9L10 7l1.5 2M13.5 15l1.5 2 1.5-2"/></svg>' },
  { k: "gimnasio", t: "Gimnasio", i: '<svg viewBox="0 0 24 24"><path d="M6.5 6.5v11M17.5 6.5v11M3.5 9v6M20.5 9v6M6.5 12h11"/></svg>' },
  { k: "areas", t: "Áreas verdes", i: '<svg viewBox="0 0 24 24"><circle cx="12" cy="9" r="5"/><path d="M12 14v7M9 21h6"/></svg>' },
  { k: "closet", t: "Walk-in closet", i: '<svg viewBox="0 0 24 24"><rect x="5" y="3" width="14" height="18" rx="1"/><path d="M12 3v18"/><path d="M9.5 12v2M14.5 12v2"/></svg>' },
  { k: "amoblado", t: "Amoblado", i: '<svg viewBox="0 0 24 24"><path d="M8 3h8l3 9H5z"/><path d="M12 12v8M8 20h8"/></svg>' },
  { k: "mascotas", t: "Acepta mascotas", i: '<svg viewBox="0 0 24 24"><circle cx="6" cy="10" r="1.8"/><circle cx="10" cy="6" r="1.8"/><circle cx="15" cy="6" r="1.8"/><circle cx="19" cy="10" r="1.8"/><path d="M12.5 11c-3 0-5.5 3-5.5 5.5 0 1.7 1.3 2.5 2.7 2.5 1 0 1.8-.5 2.8-.5s1.8.5 2.8.5c1.4 0 2.7-.8 2.7-2.5 0-2.5-2.5-5.5-5.5-5.5z"/></svg>' },
  { k: "vista", t: "Vista despejada", i: '<svg viewBox="0 0 24 24"><path d="M3 19l6-9 4 5 3-4 5 8z"/><circle cx="17" cy="6" r="1.8"/></svg>' },
  { k: "internet", t: "Fibra óptica", i: '<svg viewBox="0 0 24 24"><path d="M3 9a14 14 0 0 1 18 0M6 12.5a9.5 9.5 0 0 1 12 0M9 16a5 5 0 0 1 6 0"/><path d="M12 19.5h.01"/></svg>' },
  { k: "luz", t: "Buena luz natural", i: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M5 5l1.5 1.5M17.5 17.5L19 19M19 5l-1.5 1.5M6.5 17.5L5 19"/></svg>' },
  { k: "banopriv", t: "Baño privado", i: '<svg viewBox="0 0 24 24"><path d="M6 12V6a3 3 0 0 1 3-3h3v2"/><path d="M10.5 5h5l-1 2.2h-3z"/><path d="M11.5 9.5v1.2M13 9.5v1.2M14.5 9.5v1.2"/><path d="M3 12h18v2a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4z"/><path d="M6 18l-1 2M18 18l1 2"/></svg>' },
  { k: "vitrina", t: "Vitrina a la calle", i: '<svg viewBox="0 0 24 24"><path d="M4 10l1.5-6h13L20 10"/><path d="M4 10a2.7 2.7 0 0 0 5.3 0 2.7 2.7 0 0 0 5.4 0 2.7 2.7 0 0 0 5.3 0"/><path d="M5 12.5V20h14v-7.5"/></svg>' },
  { k: "rol", t: "Rol propio", i: '<svg viewBox="0 0 24 24"><path d="M7 3h7l4 4v14H7z"/><path d="M14 3v4h4M10 12h5M10 16h5"/></svg>' },
  { k: "acceso", t: "Acceso expedito", i: '<svg viewBox="0 0 24 24"><path d="M9 3L5 21M15 3l4 18M12 5v3M12 11v3M12 17v3"/></svg>' },
  { k: "electricidad", t: "Electricidad", i: '<svg viewBox="0 0 24 24"><path d="M13 2L5 14h6l-1 8 8-12h-6z"/></svg>' },
  { k: "agua", t: "Agua potable", i: '<svg viewBox="0 0 24 24"><path d="M12 3s6 6.5 6 11a6 6 0 0 1-12 0c0-4.5 6-11 6-11z"/></svg>' }
];

// Busca una característica por su clave o por su texto
const buscarCaract = (s) => {
  s = String(s).trim().toLowerCase();
  return CARACTERISTICAS.find((c) => c.k === s || c.t.toLowerCase() === s) || null;
};
