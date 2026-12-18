// =========================================================
// GameStore - DATOS de los productos
// Aquí está toda la información de cada juego en un array de objetos.
// El HTML (tarjetas) solo muestra; los datos viven aquí.
//
// >>> PRECIOS: cámbialos SOLO aquí (versiones.estandar.precio y versiones.premium.precio).
//     La tarjeta ("Desde Bs. ...") y el modal se actualizan solos.
// =========================================================

const productos = [
  {
    id: 'god-of-war',
    nombre: 'God of War Ragnarök',
    imagen: 'img/god-of-war-banner.jpg',
    posicionImagen: 'center 20%',
    plataformas: ['PS5', 'PS4', 'PC'],
    genero: 'Acción',
    desarrollador: 'Santa Monica Studio',
    lanzamiento: '2022',
    clasificacion: 'M (17+)',
    jugadores: '1 jugador',
    descripcion: 'Kratos y Atreus recorren los nueve reinos mientras se acerca el Ragnarök. Combina combates intensos con hacha y espadas, exploración y una historia sobre la relación entre un padre y su hijo.',
    versiones: {
      estandar: {
        precio: 380,
        incluye: ['Juego base (descarga digital)', 'Actualizaciones gratuitas']
      },
      premium: {
        precio: 580,  // <-- define tu precio Premium
        incluye: ['Juego base (descarga digital)', 'Steelbook coleccionable', 'Figuritas de Kratos y Atreus', 'Extras: libro de arte digital, banda sonora y armaduras exclusivas']
      }
    }
  },
  {
    id: 'minecraft',
    nombre: 'Minecraft',
    imagen: 'img/minecraft-banner.jpg',
    posicionImagen: 'center',
    plataformas: ['PC', 'PlayStation', 'Xbox', 'Switch', 'Móvil'],
    genero: 'Sandbox',
    desarrollador: 'Mojang Studios',
    lanzamiento: '2011',
    clasificacion: 'E10+ (10+)',
    jugadores: '1 jugador / multijugador en línea',
    descripcion: 'Un mundo hecho de bloques donde puedes construir, explorar y sobrevivir. Juega en modo creativo sin límites o en modo supervivencia, solo o con amigos.',
    versiones: {
      estandar: {
        precio: 210,
        incluye: ['Juego base (descarga digital)', 'Actualizaciones gratuitas']
      },
      premium: {
        precio: 410,  // <-- define tu precio Premium
        incluye: ['Juego base (descarga digital)', 'Caja metálica coleccionable', 'Figuritas de Steve, Alex y Creeper', 'Extras: paquete de skins y mapas exclusivos']
      }
    }
  },
  {
    id: 'spiderman-2',
    nombre: "Marvel's Spider-Man 2",
    imagen: 'img/spiderman2-banner.jpg',
    posicionImagen: 'center',
    plataformas: ['PS5', 'PC'],
    genero: 'Aventura',
    desarrollador: 'Insomniac Games',
    lanzamiento: '2023',
    clasificacion: 'T (13+)',
    jugadores: '1 jugador',
    descripcion: 'Peter Parker y Miles Morales se turnan para proteger una Nueva York más grande que nunca. Balancéate entre edificios, usa las nuevas alas de telaraña y enfrenta a Venom.',
    versiones: {
      estandar: {
        precio: 480,
        incluye: ['Juego base (descarga digital)', 'Actualizaciones gratuitas']
      },
      premium: {
        precio: 680,  // <-- define tu precio Premium
        incluye: ['Juego base (descarga digital)', 'Steelbook coleccionable', 'Figuritas de Peter y Miles', 'Extras: trajes adicionales y libro de arte digital']
      }
    }
  },
  {
    id: 'horizon-fw',
    nombre: 'Horizon Forbidden West',
    imagen: 'img/horizon-banner.jpg',
    posicionImagen: 'center',
    plataformas: ['PS5', 'PS4', 'PC'],
    genero: 'RPG',
    desarrollador: 'Guerrilla Games',
    lanzamiento: '2022',
    clasificacion: 'T (13+)',
    jugadores: '1 jugador',
    descripcion: 'Aloy viaja al Oeste Prohibido para detener una plaga que destruye la vida en la Tierra. Explora paisajes enormes y enfrenta máquinas gigantes con arco, trampas y estrategia.',
    versiones: {
      estandar: {
        precio: 430,
        incluye: ['Juego base (descarga digital)', 'Actualizaciones gratuitas']
      },
      premium: {
        precio: 630,  // <-- define tu precio Premium
        incluye: ['Juego base (descarga digital)', 'Steelbook coleccionable', 'Figurita de Aloy', 'Extras: expansión descargable y atuendos exclusivos']
      }
    }
  },
  {
    id: 'sekiro',
    nombre: 'Sekiro: Shadows Die Twice',
    imagen: 'img/sekiro-banner.jpg',
    posicionImagen: 'center 20%',
    plataformas: ['PC', 'PS4', 'Xbox One'],
    genero: 'Acción',
    desarrollador: 'FromSoftware',
    lanzamiento: '2019',
    clasificacion: 'M (17+)',
    jugadores: '1 jugador',
    descripcion: 'Un shinobi con un brazo protésico busca venganza en el Japón de la era Sengoku. Combates exigentes de katana donde la precisión y el bloqueo en el momento justo lo son todo.',
    versiones: {
      estandar: {
        precio: 350,
        incluye: ['Juego base (descarga digital)', 'Actualizaciones gratuitas']
      },
      premium: {
        precio: 550,  // <-- define tu precio Premium
        incluye: ['Juego base (descarga digital)', 'Steelbook coleccionable', 'Figurita del Shinobi', 'Extras: banda sonora digital y libro de arte']
      }
    }
  },
  {
    id: 'helldivers-2',
    nombre: 'Helldivers 2',
    imagen: 'img/helldivers2-card.jpg',
    posicionImagen: 'center 30%',
    plataformas: ['PS5', 'PC', 'Xbox Series X|S'],
    genero: 'Shooter',
    desarrollador: 'Arrowhead Game Studios',
    lanzamiento: '2024',
    clasificacion: 'M (17+)',
    jugadores: '1 a 4 jugadores (cooperativo en línea)',
    descripcion: 'Únete a los Helldivers y defiende la Súper Tierra en misiones cooperativas contra insectos y robots. El fuego amigo está activado: coordinarse con el equipo es clave.',
    versiones: {
      estandar: {
        precio: 200,
        incluye: ['Juego base (descarga digital)', 'Actualizaciones gratuitas']
      },
      premium: {
        precio: 400,  // <-- define tu precio Premium
        incluye: ['Juego base (descarga digital)', 'Steelbook coleccionable', 'Set de figuritas de Helldivers', 'Extras: armaduras, armas y capa exclusivas']
      }
    }
  }
];
