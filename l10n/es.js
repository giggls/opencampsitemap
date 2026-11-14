// a poor mans l10n :)

var l10n = {
  "hints": "Indicaciones de los mapeadores",
  "edit_in_josm": "Editar en JOSM",
  "edit_in_id": "Editar en iD",
  "unnamed_campsite": "Zona de acampada sin nombre",
  "unnamed_shelter": "Refugio sin nombre",
  "nodeonly": "El sitio debe mapearse como área en vez de nodo.",
  "website": "Sitio web",
  "operator": "Operador",
  "email": "Correo Electrónico",
  "phone": "Teléfono",
  "fax": "Fax",
  "mobile": "Móvil",
  "coords": "Coordenadas",
  "address": "Dirección",
  "reservation_required": "Se requiere reserva previa",
  "no_reservation_required": "Sin reserva previa",
  "likely_untagged_features": "Posible ausencia de características",
  "noname": "La etiqueta <b>name</b> no existe",
  "notoilet": "La etiqueta <b>toilets</b> no existe",
  "noshower": "La etiqueta <b>shower</b> no existe",
  "notents": "La etiqueta <b>tents</b> no existe",
  "no_unavailable": "Usa explícitamente el atributo <b>no</b> si no está disponible",
  "tag_tents": "Indica si las tiendas están permitidas o no",
  "nocaravans": "La etiqueta <b>caravans</b> no existe",
  "tag_caravans": "Indica si las caravanas están permitidas o no",
  "tag_surface": "Por favor, mapee <b>surface</b>",
  "nocontact": "Sin información de contacto (sitio web, teléfono, correo electrónico)",
  "no_bugs_found": ["Parece que no se encontraron errores!", "El sitio parece estar etiquetado correctamente."],
  "backcountry": "zona de acampada remota",
  "group_only": "solo acampada para grupos",
  "nudist": "camping nudista",
  "standard": "camping",
  "camping": "camping de solo tiendas",
  "caravan": "lugar de caravanas",
  "shelter": "refugio",
  "attribution": 'Datos del mapa &copy; colaboradores de OpenStreetMap',
  "esri_attribution": 'Imágenes aéreas &copy; <a href="https://services.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer" target="_blank">ESRI World Imagery</a>',
  "mapstyle": "OSM (es)",
  "reception": "recepción",
  "fire-extinguisher": "extintor",
  "power-supply": "toma de corriente",
  "toilets": "aseos",
  "shower": "ducha",
  "drinking_water": "agua potable",
  "sanitary_dump_station": "estación de descarga sanitaria",
  "sink": "fregadero de cocina",
  "kitchen": "cocina",
  "capacity_persons": "número de personas",
  "capacity_tents": "número de tiendas de campaña",
  "capacity_caravans": "número de caravanas",
  "capacity_cabins": "número de cabañas",
  "capacity": 'La etiqueta <b>capacity</b> es ambigua. Preferiblemente usa <b>capacity:caravans</b>, <b>capacity:tents</b> o <b>capacity:persons</b>.',
  "maxtents": 'La etiqueta <b>maxtents</b> está obsoleta. Preferiblemente usa <b>capacity:tents</b>.',
  "invalidsiterel": 'Más de un objeto camping en la relación',
  "uselesssiterel": 'Relación tipo Site innecesaria',
  "site_inside": 'Lugar ubicado dentro de otro objeto etiquetado <b>tourism&nbsp;=&nbsp;camp_site</b>',
  "site_contains": 'El sitio contiene otros objetos etiquetados como <b>tourism&nbsp;=&nbsp;camp_site</b>',
  "add_review": 'Añadir reseña',
  "reviews": 'reseñas',
  "default_reviewer_name": 'Anónimo',
  "loading_reviews": 'Cargando, por favor espere...',
  "no_reviews_yet": 'No hay reseñas todavía.',
  "powered_by": 'desarrollado por',
  "import_route": "Importar ruta",
  "delete_all_routes": "Eliminar todas las rutas",
  "center_route": "Centrar ruta",
  "toggle_visibility": "Alternar visibilidad",
  "delete_route": "Eliminar ruta",
  "custom_color": "Color personalizado",
  "enable_javascript": 'Por favor habilite Javascript para ver el sitio en el mapa!',
  "tag_sleeping": 'Por favor, añade la etiqueta <b>sleeping</b>.<br />Dormir en refugios podría estar prohibido en algunas zonas.'
};

/*

list and description of campsite facilities (sport and others)

this is used for building site info bars and map legend

*/

/* supported tags */
var facilities = {
  "tents": {
    "yes": {
      "icon": "tent.svg",
      "text": "tiendas permitidas",
    },
    "no": {
      "icon": "no-tent.svg",
      "text": "no se permiten tiendas",
    }
  },
  "caravans": {
    "yes": {
      "icon": "caravan.svg",
      "text": "caravanas permitidas",
    },
    "no": {
      "icon": "no-caravan.svg",
      "text": "no se permiten caravanas",
    }
  },
  "motorhome": {
    "yes": {
      "icon": "motorhome.svg",
      "text": "autocaravanas permitidas"
    },
    "no": {
      "icon": "no-motorhome.svg",
      "text": "no se permiten autocaravanas"
    }
  },
  "static_caravans": {
    "yes": {
      "icon": "static_caravans.svg",
      "text": "alquiler de caravanas fijas",
    }
  },
  "shelter": {
    "yes": {
      "icon": "shelter.svg",
      "text": "refugio disponible"
    }
  },
  "cabins": {
    "yes": {
      "icon": "cabins.svg",
      "text": "alquiler de cabañas",
    }
  },
  "permanent_camping": {
    "yes": {
      "icon": "permanent.svg",
      "text": "parcelas disponibles para residentes permanentes",
    },
    "only": {
      "icon": "permanent.svg",
      "text": "solo residentes permanentes"
    }
  },
  "toilets": {
    "yes": {
      "icon": "toilet.svg",
      "text": "sitio con baños",
    },
    "no": {
      "icon": "no-toilet.svg",
      "text": "sitio sin baños",
    }
  },
  "shower": {
    "hot": {
      "icon": "shower-hot.svg",
      "text": "hot showers on site",
    },
    "cold": {
      "icon": "shower-cold.svg",
      "text": "only cold showers on site",
    },
    "yes": {
      "icon": "shower.svg",
      "text": "sitio con duchas",
    },
    "no": {
      "icon": "no-shower.svg",
      "text": "sitio sin duchas",
    }
  },
  "drinking_water": {
    "yes": {
      "icon": "drinking_water.svg",
      "text": "sitio con agua potable",
    },
    "no": {
      "icon": "no-drinking_water.svg",
      "text": "sitio sin agua potable",
    }
  },
  "power_supply": {
    "^(?!no$).+$": {
      "icon": "power_supply.svg",
      "text": "toma de corriente eléctrica disponible",
    },
    "no": {
      "icon": "no-power_supply.svg",
      "text": "sin toma de corriente eléctrica",
    }
  },
  "sanitary_dump_station": {
    "yes": {
      "icon": "sanitary_dump_station.svg",
      "text": "sanitary dump station"
    },
    "grey_water_and_chemical_toilet": {
      "icon": "sds_grey_water_and_chem_toilet.svg",
      "text": "dump station grey water and chemical toilet"
    },
    "grey_water": {
      "icon": "sds_grey_water.svg",
      "text": "sanitary dump station for grey water"
    },
    "chemical_toilet": {
      "icon": "sds_chem_toilet.svg",
      "text": "sanitary dump station for chemical toilet"
    },    
  },
  "shop": {
    "yes": {
      "icon": "shop.svg",
      "text": "tienda",
    }
  },
  "laundry": {
    "yes": {
      "icon": "laundry.svg",
      "text": "lavandería o lavadora en el sitio",
    }
  },
  "washing_machine": {
    "yes": {
      "icon": "laundry.svg",
      "text": "lavandería o lavadora en el sitio",
    }
  },
  "pub": {
    "yes": {
      "icon": "pub.svg",
      "text": "sitio con bar",
    }
  },
  "bar": {
    "yes": {
      "icon": "bar.svg",
      "text": "sitio con pub",
    }
  },
  "restaurant": {
    "yes": {
      "icon": "restaurant.svg",
      "text": "restaurante",
    }
  },
  "fast_food": {
    "yes": {
      "icon": "fast_food.svg",
      "text": "restaurante de comida rápida",
    }
  },
  "telephone": {
    "yes": {
      "icon": "telephone.svg",
      "text": "teléfono público",
    }
  },
  "post_box": {
    "yes": {
      "icon": "post_box.svg",
      "text": "buzón de correo",
    }
  },
  "playground": {
    "yes": {
      "icon": "playground.svg",
      "text": "parque infantil",
    }
  },
  "internet_access": {
    "yes": {
      "icon": "wifi.svg",
      "text": "acceso a Internet",
    },
    "no": {
      "icon": "no-wifi.svg",
      "text": "sin acceso a Internet",
    },
    "wifi": {
      "icon": "wifi.svg",
      "text": "acceso a Intertet Wifi",
    },
    "wlan": {
      "icon": "wifi.svg",
      "text": "acceso a Intertet Wifi",
    }
  },
  "bbq": {
    "yes": {
      "icon": "bbq.svg",
      "text": "zona de barbacoa",
    }
  },
  "picnic_table": {
    "yes": {
      "icon": "picnic_table.svg",
      "text": "mesa(s) de picnic disponible(s)",
    },
    "covered": {
      "icon": "picnic_table_covered.svg",
      "text": "mesa(s) de picnic cubierta disponible(s)",
    }
  },
  "kitchen": {
    "yes": {
      "icon": "kitchen.svg",
      "text": "cocina pública disponible",
    }
  },
  "fridge": {
    "yes": {
      "icon": "fridge.svg",
      "text": "nevera pública disponible",
    }
  },
  "sink": {
    "yes": {
      "icon": "sink.svg",
      "text": "fregadero de cocina disponible",
    }
  },
  "dog": {
    "^(?!no$)(?!leashed$).+$": {
      "icon": "dog.svg",
      "text": "perros permitidos"
    },
    "no": {
      "icon": "no-dog.svg",
      "text": "no se admiten perros"
    },
    "leashed": {
      "icon": "dog-leashed.svg",
      "text": "perros solo con correa"
    }
  },
  "motor_vehicle": {
    "yes": {
      "icon": "motor_vehicle.svg",
      "text": "vehículos a motor permitidos",
    },
    "no": {
      "icon": "no-motor_vehicle.svg",
      "text": "vehículos a motor no permitidos",
    }
  },
  "openfire": {
    "yes": {
      "icon": "firepit.svg",
      "text": "fuego al aire libre permitido",
    },
    "no": {
      "icon": "no-firepit.svg",
      "text": "prohibido el fuego al aire libre",
    }
  },
  "sauna": {
    "yes": {
      "icon": "sauna.svg",
      "text": "sauna",
    }
  },
  "fee": {
    "^(?!no).+$": {
      "icon": "fee.svg",
      "text": "El uso del camping es de pago"
    },
    "no": {
      "icon": "nofee.svg",
      "text": "El uso del camping es gratuito"
    }
  },
  "miniature_golf": {
    "yes": {
      "icon": "miniature_golf.svg",
      "text": "campo de mini-golf"
    }
  },
  "swimming_pool": {
    "yes": {
      "icon": "swimming_pool.svg",
      "text": "piscina"
    }
  },
  "golf_course": {
    "yes": {
      "icon": "sport-golf.svg",
      "text": "campo de golf"
    }
  },
  "bowling_alley": {
    "yes": {
      "icon": "bowling_alley.svg",
      "text": "bolera"
    }
  }
};

var camp_pitches = {
  "generic": {
    "icon": "../feature-icons/pitch-green.svg",
    "text": "parcela de acampada genérica"
  },
  "permanent": {
    "icon": "../feature-icons/pitch-blue.svg",
    "text": "parcela para residentes permanentes"
  },
  "tents": {
    "icon": "../feature-icons/pitch-red.svg",
    "text": "parcela de acampada para tiendas"
  }
}

var sport_facilities = {
  "swimming": {
    "icon": "swimming_pool.svg",
    "text": "piscina",
  },
  "golf": {
    "icon": "sport-golf.svg",
    "text": "campo de golf",
  },
  "tennis": {
    "icon": "sport-tennis.svg",
    "text": "campo de tenis",
  },
  "soccer": {
    "icon": "sport-soccer.svg",
    "text": "campo de fútbol",
  },
  "archery": {
    "icon": "sport-archery.svg",
    "text": "campo de tiro con arco"
  },
  "baseball": {
    "icon": "sport-baseball.svg",
    "text": "campo de béisbol"
  },
  "basketball": {
    "icon": "sport-basketball.svg",
    "text": "cancha de baloncesto"
  },
  "beachvolleyball": {
    "icon": "sport-beachvolleyball.svg",
    "text": "campo de voley-playa"
  },
  "equestrian": {
    "icon": "sport-equestrian.svg",
    "text": "pista de equitación"
  },
  "table_tennis": {
    "icon": "sport-table_tennis.svg",
    "text": "mesas de ping-pong"
  },
  "volleyball": {
    "icon": "sport-volleyball.svg",
    "text": "campo de voleibol"
  }
};

if (typeof window === 'undefined') {
  exports.facilities = facilities;
  exports.l10n = l10n;
  exports.sport_facilities = sport_facilities;
}
