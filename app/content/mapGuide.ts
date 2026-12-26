export type MapLocale = "fr" | "en";

export const mapGuidePaths = {
  "fr": "/carte-chemin-de-nietzsche",
  "en": "/en/nietzsche-path-map"
} as const;

export const mapGuideCopy = {
  "fr": {
    "h1": "Carte du Chemin de Nietzsche et d’Èze — cinq itinéraires entre mer et collines",
    "title": "Carte du Chemin de Nietzsche et d’Èze | 5 itinéraires",
    "desc": "Choisissez votre itinéraire autour d’Èze : sentier de Nietzsche, patrimoine, bord de mer, sortie en famille ou arrière-pays. Préparez vos trajets.",
    "heading": "Cinq itinéraires autour d’Èze",
    "tipsHeading": "Préparer la sortie",
    "faqHeading": "Questions sur les itinéraires",
    "mapName": "Carte du sentier et itinéraires autour d’Èze",
    "intro": "Repérez d’abord les trois niveaux d’Èze : la gare et la plage sur le littoral, le village perché et la Grande Corniche au-dessus. Choisissez une demi-journée de patrimoine, la montée du Chemin de Nietzsche, une promenade littorale, Monaco en famille ou une escapade dans l’arrière-pays. Décidez du transport de retour avant de quitter la gare ou le village.",
    "routes": [
      {
        "id": "heritage",
        "title": "Patrimoine à Èze Village",
        "plan": "2–3 h sur place, à pied depuis l’arrêt Èze Village. Pour découvrir les savoir-faire et le patrimoine du village sans randonnée.",
        "stops": [
          {
            "name": "Usine-laboratoire Fragonard",
            "description": "30–45 min le matin. Comptez 5–10 min à pied depuis l’arrêt Èze Village. Visite guidée gratuite, avec horaires et langues à vérifier auprès de l’usine.",
            "link": {
              "label": "Histoire d’Èze",
              "href": "/histoire-chemin-de-nietzsche-eze"
            }
          },
          {
            "name": "Église Notre-Dame-de-l’Assomption",
            "description": "10–20 min, à 5–10 min à pied en remontant depuis l’usine. Voir l’extérieur ou entrer si l’église accueille les visiteurs. Accès libre quand elle est ouverte, en dehors des offices."
          },
          {
            "name": "Ruelles du village médiéval",
            "description": "40–60 min, à quelques minutes de l’église. Arrivez tôt pour parcourir les ruelles publiques et les marches pavées au calme, en accès libre."
          }
        ],
        "advice": "Vérifiez le bus retour avant la visite. La visite de l’usine et les ruelles se font librement sans excursion. Une visite guidée gratuite de l’usine peut dépendre du prochain départ disponible.",
        "sources": [
          {
            "label": "Visites Fragonard",
            "href": "https://usines-parfum.fragonard.com/visite/"
          },
          {
            "label": "Église d’Èze",
            "href": "https://www.explorenicecotedazur.com/culture/eglise-notre-dame-de-lassomption/"
          }
        ]
      },
      {
        "id": "ecology",
        "title": "Nature du littoral au jardin perché",
        "plan": "3–4 h environ de la gare au village, pauses et attente du bus comprises. Pour les marcheurs à l’aise sur un sentier pentu et irrégulier.",
        "stops": [
          {
            "name": "Plage de la baie d’Èze",
            "description": "15–25 min tôt le matin. La plage de galets est à 5–10 min à pied de la gare. Accès libre sur la partie publique."
          },
          {
            "name": "Chemin de Nietzsche",
            "description": "Rejoignez le départ côté mer en 5–15 min à pied depuis la plage, via la gare et la Basse Corniche. Prévoyez 1 h à 1 h 30 de montée, hors longues pauses. Environ 2,1 km et 350–400 m de dénivelé positif selon les repères officiels. Sentier gratuit, avec marches, pierres irrégulières et exposition au soleil."
          },
          {
            "name": "Jardin exotique d’Èze",
            "description": "45–60 min. Prévoyez 10–15 min sur les ruelles montantes depuis le haut du sentier. Entrée payante, horaires saisonniers et dernière entrée à vérifier auprès du jardin."
          }
        ],
        "advice": "En été, partez tôt. Si les pierres sont mouillées ou que vos appuis sont incertains, prenez le bus 83 entre gare et village si le service circule. Respectez les fermetures et restez sur le sentier balisé. Jardin facultatif, billet officiel si souhaité.",
        "sources": [
          {
            "label": "Fiche officielle du sentier",
            "href": "https://cotedazurfrance.fr/offres/chemin-de-nietzsche-eze-fr-3271414/"
          },
          {
            "label": "Plage de la baie d’Èze",
            "href": "https://www.explorenicecotedazur.com/structure/plage-de-la-baie-deze/"
          },
          {
            "label": "Jardin exotique : accès et billets",
            "href": "https://cotedazurfrance.fr/offres/jardin-exotique-deze-entree-eze-fr-5733827/"
          }
        ]
      },
      {
        "id": "coast",
        "title": "Littoral de Beaulieu à Saint-Jean-Cap-Ferrat",
        "plan": "2–3 h depuis la gare de Beaulieu-sur-Mer jusqu’au port de Saint-Jean-Cap-Ferrat, pause et attente du retour comprises. Pour marcher près de l’eau sans la pente d’Èze.",
        "stops": [
          {
            "name": "Plage de la baie des Fourmis",
            "description": "20–35 min, à 10–15 min à pied de la gare de Beaulieu. Partie publique gratuite, galets et baignade selon les conditions et la signalisation."
          },
          {
            "name": "Promenade Maurice Rouvier",
            "description": "Comptez 25–40 min avec des pauses pour cette promenade gratuite d’environ 1,3 km. Rejoignez son départ côté Beaulieu en 0–5 min depuis la baie. Marchez le matin ou en fin de journée."
          },
          {
            "name": "Port de Saint-Jean-Cap-Ferrat",
            "description": "30–45 min. Depuis la sortie de la promenade, comptez 5–10 min à pied via le front de mer. Quais publics en accès libre."
          }
        ],
        "advice": "Par mer agitée, restez sur les portions publiques ouvertes. Revenez à pied ou par le bus 15 selon les horaires. Aucun billet requis pour cette promenade.",
        "sources": [
          {
            "label": "Baie des Fourmis",
            "href": "https://www.explorenicecotedazur.com/structure/plage-de-la-baie-des-fourmis/"
          },
          {
            "label": "Promenade Maurice Rouvier",
            "href": "https://www.explorenicecotedazur.com/itineraire/promenade-maurice-rouvier/"
          },
          {
            "label": "Accès et bus 15",
            "href": "https://www.saintjeancapferrat-tourisme.fr/preparer-votre-sejour-2/venir-a-saint-jean-cap-ferrat/"
          }
        ]
      },
      {
        "id": "family",
        "title": "Monaco-Ville en famille",
        "plan": "3–4 h sur le Rocher. Depuis Monaco–Monte-Carlo, prévoyez 25–40 min avec la marche, la correspondance et l’attente du bus local via Place d’Armes si nécessaire.",
        "stops": [
          {
            "name": "Place du Palais",
            "description": "20–30 min le matin. Depuis l’arrêt Monaco-Ville, comptez 5–10 min à pied. Place et panorama gratuits. La visite de l’intérieur du Palais est distincte et dépend de son calendrier."
          },
          {
            "name": "Jardins Saint-Martin",
            "description": "25–40 min. À 5–10 min de marche de la place, vers la cathédrale. Jardin public gratuit selon l’ouverture. Certains chemins sont en pente."
          },
          {
            "name": "Musée océanographique",
            "description": "90–120 min, à 5–10 min des jardins en revenant vers l’avenue Saint-Martin. Entrée payante. Vérifiez les jours exceptionnels de fermeture, dont Noël et le week-end du Grand Prix de F1."
          }
        ],
        "advice": "Le musée publie sa billetterie et ses horaires. Le billet peut se prendre en ligne avant la visite. La place et les jardins restent une sortie gratuite suivant leurs accès. Avec une poussette, privilégiez les rues principales et le bus du Rocher.",
        "sources": [
          {
            "label": "Palais princier",
            "href": "https://www.palais.mc/"
          },
          {
            "label": "Jardins Saint-Martin et Monaco-Ville",
            "href": "https://www.monacopratique.com/fr/annuaire/fiche/jardin-saint-martin/"
          },
          {
            "label": "Musée océanographique : horaires et billets",
            "href": "https://musee.oceano.org/infos-pratiques/"
          },
          {
            "label": "Bus de Monaco",
            "href": "https://www.cam.mc/"
          }
        ]
      },
      {
        "id": "hills",
        "title": "Grande Corniche et village de La Turbie",
        "plan": "Demi-journée de 4–5 h depuis Èze Village, voiture ou taxi conseillé pour l’enchaînement. Pour associer randonnée douce sur le plateau et patrimoine d’un village de l’arrière-pays.",
        "stops": [
          {
            "name": "Plateau de la Justice",
            "description": "45–75 min en matinée sur les chemins ouverts. Comptez 15–25 min de route depuis Èze Village par le col d’Èze, ou consultez le terminus du 83 pour une visite du plateau seul. Accès libre selon les consignes du parc."
          },
          {
            "name": "Trophée d’Auguste",
            "description": "45–60 min. Comptez 15–25 min de route vers La Turbie, puis 5–10 min à pied depuis le centre. Visite du site payante, vérifiez les horaires saisonniers."
          },
          {
            "name": "Église Saint-Michel",
            "description": "10–20 min, à 3–8 min à pied du Trophée par le vieux village. Place et extérieur accessibles librement, intérieur selon l’ouverture et les offices."
          }
        ],
        "advice": "Vérifiez l’accès au massif avant le départ. Si le plateau ferme, consacrez la demi-journée au cœur de La Turbie. Consultez la billetterie officielle du monument si vous souhaitez entrer. Les rues du village restent une option gratuite.",
        "sources": [
          {
            "label": "Plateau de la Justice",
            "href": "https://www.explorenicecotedazur.com/itineraire/sentier-plateau-de-la-justice/"
          },
          {
            "label": "Accès au parc départemental",
            "href": "https://randoxygene.departement06.fr/parc-de-la-grande-corniche"
          },
          {
            "label": "Trophée d’Auguste",
            "href": "https://www.trophee-auguste.fr/"
          },
          {
            "label": "Parcours de La Turbie",
            "href": "https://www.menton-riviera-merveilles.fr/offres/balade-a-la-turbie-de-lantiquite-a-la-belle-epoque-la-turbie-fr-5333221/"
          }
        ]
      }
    ],
    "tips": [
      "Visitez au printemps ou en automne pour chercher des températures plus douces. En été, partez tôt pour la montée. Après une pluie, choisissez le village en bus ou une sortie en intérieur.",
      "Vérifiez la veille et le matin les horaires du bus 83, du TER et les heures de dernière entrée. Pour le musée à Monaco ou le Trophée, consultez le calendrier avant de fixer la journée. Les rues et promenades publiques sont gratuites.",
      "Gardez pièce d’identité ou passeport selon votre situation, vérifiez vos formalités pour la France et Monaco et enregistrez hors ligne billets, itinéraire et assurance.",
      "Euros en France et à Monaco. Gardez une carte et quelques euros pour les petits achats. Prises européennes de types C/E en France. Téléchargez le trajet et vérifiez la couverture à Monaco auprès de votre opérateur.",
      "Chaussures à semelle adhérente, eau et protection solaire pour le sentier. Restez sur les chemins autorisés et respectez les arrêtés. En urgence, composez le 112. Gardez vos objets de valeur près de vous dans les transports et une tenue respectueuse lors des visites d’églises. Le pourboire reste facultatif."
    ],
    "resources": [
      {
        "label": "Horaires du bus 83",
        "href": "https://autourdemoi.lignesdazur.com/fr/schedules/line/83"
      },
      {
        "label": "Horaires du TER à Èze",
        "href": "https://www.ter.sncf.com/sud-provence-alpes-cote-d-azur/se-deplacer/gares/eze-87756387"
      },
      {
        "label": "Venir à Èze",
        "href": "https://www.explorenicecotedazur.com/explorer/villes-villages/littoral/eze/comment-venir/"
      },
      {
        "label": "Numéros d’urgence",
        "href": "https://www.service-public.gouv.fr/particuliers/vosdroits/F33954"
      }
    ],
    "faq": [
      {
        "question": "Peut-on faire le Chemin de Nietzsche sans voiture ?",
        "answer": "Oui. Prenez le TER jusqu’à Èze-sur-Mer et montez au village à pied, puis vérifiez avant de partir le bus de retour. Le 83 relie le village et la gare quand il circule."
      },
      {
        "question": "Peut-on descendre avec une poussette ?",
        "answer": "Les marches et rochers rendent le chemin inadapté à la poussette dans les deux sens. Pour passer de la plage au village, prenez le bus 83 selon l’horaire."
      },
      {
        "question": "Quel est le meilleur choix avec deux heures ?",
        "answer": "Explorez les ruelles d’Èze Village ou suivez une partie du littoral depuis Beaulieu. Pour combiner la montée et le jardin, prévoyez une demi-journée."
      },
      {
        "question": "Que faire si le sentier ferme ou s’il a plu ?",
        "answer": "Respectez les barrières et changez d’itinéraire. Le village reste accessible par transport selon les conditions, et le Musée océanographique offre une possibilité de visite intérieure lorsqu’il est ouvert."
      }
    ]
  },
  "en": {
    "h1": "Nietzsche Path and Èze map — five routes from the coast to the hills",
    "title": "Nietzsche Path and Èze Map | Five Routes",
    "desc": "Choose your route around Èze: the Nietzsche Path, village heritage, coastal walks, Monaco with children or the hills. Plan your transport.",
    "heading": "Five routes around Èze",
    "tipsHeading": "Plan your visit",
    "faqHeading": "Questions about the routes",
    "mapName": "Nietzsche Path map and five routes around Èze",
    "intro": "Start by locating the three levels of Èze: the station and beach on the coast, the hilltop village and the Grande Corniche above. Choose half a day of village heritage, the Nietzsche Path climb, a coastal walk, a family visit to Monaco or a trip into the hills. Plan how you will get back before you leave the station or village.",
    "routes": [
      {
        "id": "heritage",
        "title": "Heritage in Èze Village",
        "plan": "2–3 hours on foot from the Èze Village bus stop. See the local perfume-making trade and village heritage without taking on the hike.",
        "stops": [
          {
            "name": "Fragonard laboratory factory",
            "description": "30–45 minutes in the morning. Allow 5–10 minutes on foot from the village stop. Guided factory tours are free. Check times and languages with the factory."
          },
          {
            "name": "Church of Notre-Dame-de-l’Assomption",
            "description": "10–20 minutes, a 5–10 minute uphill walk from the factory. See the outside or enter if visitors are welcome. Entry is free when open outside services."
          },
          {
            "name": "Medieval village lanes",
            "description": "40–60 minutes, a few minutes from the church. Go early for quieter public lanes and cobbled steps. Free to explore."
          }
        ],
        "advice": "Check your bus back before setting out. The village lanes and factory visit can be arranged independently. For the free factory tour, you may need to wait for the next departure.",
        "sources": [
          {
            "label": "Fragonard free tours",
            "href": "https://usines-parfum.fragonard.com/en/free-tour/"
          },
          {
            "label": "Èze church (French)",
            "href": "https://www.explorenicecotedazur.com/culture/eglise-notre-dame-de-lassomption/"
          }
        ]
      },
      {
        "id": "ecology",
        "title": "Nature from the beach to the hilltop garden",
        "plan": "About 3–4 hours from the station to the village including breaks and waiting for the bus. Best for walkers comfortable with steep, uneven terrain.",
        "stops": [
          {
            "name": "Èze Bay beach",
            "description": "15–25 minutes early in the morning. The pebble beach is a 5–10 minute walk from the station. The public section is free."
          },
          {
            "name": "Nietzsche Path",
            "description": "Allow 5–15 minutes to reach the lower trailhead from the beach via the station and Basse Corniche. Allow 1–1½ hours uphill before longer stops. Official figures indicate about 2.1 km with 350–400 m of ascent. The free trail has steps, uneven stones and exposed stretches.",
            "link": {
              "label": "Nietzsche Path hiking guide",
              "href": "/en"
            }
          },
          {
            "name": "Exotic Garden of Èze",
            "description": "45–60 minutes. Allow 10–15 minutes uphill through the lanes from the top of the trail. Paid entry. Check seasonal hours and final admission with the garden."
          }
        ],
        "advice": "In summer, start early. If rocks are wet or footing is a concern, take bus 83 between the station and village when it is running. Observe closures and stay on the marked path. The garden is optional, with tickets from the garden operator.",
        "sources": [
          {
            "label": "Official trail notes (French)",
            "href": "https://cotedazurfrance.fr/offres/chemin-de-nietzsche-eze-fr-3271414/"
          },
          {
            "label": "Èze Bay beach",
            "href": "https://www.explorenicecotedazur.com/en/structure/eze-seaside-beach/"
          },
          {
            "label": "Exotic Garden details and tickets",
            "href": "https://provence-alpes-cotedazur.com/en/offres/exotic-garden-of-eze-entrance-eze-en-5262339/"
          }
        ]
      },
      {
        "id": "coast",
        "title": "The coast from Beaulieu to Saint-Jean-Cap-Ferrat",
        "plan": "2–3 hours from Beaulieu-sur-Mer station to Saint-Jean-Cap-Ferrat harbour, including a break and time for the return bus. A waterside walk with gentler terrain than the Èze climb.",
        "stops": [
          {
            "name": "Baie des Fourmis beach",
            "description": "20–35 minutes, a 10–15 minute walk from Beaulieu station. Free public pebble beach. Follow posted conditions for swimming."
          },
          {
            "name": "Maurice Rouvier promenade",
            "description": "Allow 25–40 minutes with stops along this free walk of about 1.3 km. The Beaulieu end is 0–5 minutes from the bay. Go in the morning or late afternoon."
          },
          {
            "name": "Saint-Jean-Cap-Ferrat harbour",
            "description": "30–45 minutes. Allow a 5–10 minute walk from the end of the promenade along the waterfront. Public quays are free to visit."
          }
        ],
        "advice": "In rough seas, use open public sections only. Walk back or take bus 15 when scheduled. The walk requires no booking.",
        "sources": [
          {
            "label": "Baie des Fourmis beach (French)",
            "href": "https://www.explorenicecotedazur.com/structure/plage-de-la-baie-des-fourmis/"
          },
          {
            "label": "Maurice Rouvier coastal walk (French)",
            "href": "https://www.explorenicecotedazur.com/itineraire/promenade-maurice-rouvier/"
          },
          {
            "label": "Directions and bus 15 (French)",
            "href": "https://www.saintjeancapferrat-tourisme.fr/preparer-votre-sejour-2/venir-a-saint-jean-cap-ferrat/"
          }
        ]
      },
      {
        "id": "family",
        "title": "Monaco-Ville with children",
        "plan": "3–4 hours on the Rock. From Monaco–Monte-Carlo station, allow 25–40 minutes for walking, a connection and waiting for the local bus via Place d’Armes if needed.",
        "stops": [
          {
            "name": "Palace Square",
            "description": "20–30 minutes in the morning. Allow 5–10 minutes on foot from the Monaco-Ville stop. The square and views are free. A tour inside the palace depends on its own opening calendar."
          },
          {
            "name": "Saint-Martin Gardens",
            "description": "25–40 minutes, a 5–10 minute walk from the square towards the cathedral. The public garden is free during opening hours. Some paths slope."
          },
          {
            "name": "Oceanographic Museum",
            "description": "90–120 minutes, a 5–10 minute walk from the gardens via Avenue Saint-Martin. Paid admission. Check exceptions including Christmas Day and the Formula 1 Grand Prix weekend."
          }
        ],
        "advice": "Check the museum’s official tickets and hours. You can buy a ticket online before visiting. The square and gardens are free when accessible. With a pushchair, stick to the main streets and use the bus up to the Rock.",
        "sources": [
          {
            "label": "Prince’s Palace",
            "href": "https://www.palais.mc/"
          },
          {
            "label": "Saint-Martin Gardens and Monaco-Ville",
            "href": "https://www.montecarlosbm.com/en/guide-monaco/what-to-see"
          },
          {
            "label": "Oceanographic Museum hours and tickets",
            "href": "https://musee.oceano.org/en/practical-info/"
          },
          {
            "label": "Monaco bus operator",
            "href": "https://www.cam.mc/"
          }
        ]
      },
      {
        "id": "hills",
        "title": "Grande Corniche and La Turbie",
        "plan": "4–5 hours from Èze Village. A car or taxi makes the full route practical. Combine open plateau paths with a hill village and Roman heritage.",
        "stops": [
          {
            "name": "Plateau de la Justice",
            "description": "45–75 minutes in the morning on open trails. Allow a 15–25 minute drive via Col d’Èze from the village, or check the bus 83 terminus for a plateau-only trip. Free access subject to park restrictions."
          },
          {
            "name": "Trophy of Augustus",
            "description": "45–60 minutes. Allow a 15–25 minute drive to La Turbie, plus 5–10 minutes on foot from the centre. Paid entry to the monument site. Check seasonal hours."
          },
          {
            "name": "Saint-Michel Church",
            "description": "10–20 minutes, a 3–8 minute walk from the Trophy through the old village. The square and exterior are free. Interior access follows opening hours and services."
          }
        ],
        "advice": "Check access restrictions for the park before leaving. If the plateau is closed, spend the half-day in La Turbie. Check official monument tickets if you want to enter. The village streets are free to explore.",
        "sources": [
          {
            "label": "Plateau de la Justice trails (French)",
            "href": "https://www.explorenicecotedazur.com/itineraire/sentier-plateau-de-la-justice/"
          },
          {
            "label": "Departmental park access (French)",
            "href": "https://randoxygene.departement06.fr/parc-de-la-grande-corniche"
          },
          {
            "label": "Trophy of Augustus (French)",
            "href": "https://www.trophee-auguste.fr/"
          },
          {
            "label": "La Turbie village walk (French)",
            "href": "https://www.menton-riviera-merveilles.fr/offres/balade-a-la-turbie-de-lantiquite-a-la-belle-epoque-la-turbie-fr-5333221/"
          }
        ]
      }
    ],
    "tips": [
      "Spring and autumn generally offer milder temperatures. In summer, climb early. After rain, take the bus to the village or choose an indoor visit.",
      "Check bus 83, TER trains and last admission times the evening before and on the day. Check the museum or Trophy calendar before fixing your itinerary. Public streets and promenades are free.",
      "Carry the ID or passport appropriate to your circumstances, check entry requirements for France and Monaco, and keep tickets, itinerary and insurance details offline.",
      "France and Monaco both use euros. Carry a card and a little cash for small purchases. France uses European type C/E plugs. Download your route and check Monaco coverage with your mobile carrier.",
      "Wear shoes with good grip and bring water and sun protection for the hike. Follow access restrictions and stay on authorised paths. Call 112 in an emergency. Keep valuables close on transport and dress respectfully in churches. Tipping is optional."
    ],
    "resources": [
      {
        "label": "Bus 83 timetable",
        "href": "https://autourdemoi.lignesdazur.com/fr/schedules/line/83"
      },
      {
        "label": "TER rail timetable at Èze",
        "href": "https://www.ter.sncf.com/sud-provence-alpes-cote-d-azur/se-deplacer/gares/eze-87756387"
      },
      {
        "label": "Getting to Èze",
        "href": "https://www.explorenicecotedazur.com/en/explore/towns-villages/coastal-area/eze/get-to-eze/"
      },
      {
        "label": "Emergency numbers (French)",
        "href": "https://www.service-public.gouv.fr/particuliers/vosdroits/F33954"
      }
    ],
    "faq": [
      {
        "question": "Can you walk the Nietzsche Path without a car?",
        "answer": "Yes. Take a TER train to Èze-sur-Mer and walk up to the village. Check your bus back before leaving. Bus 83 connects the village and station when running."
      },
      {
        "question": "Can I take a pushchair downhill?",
        "answer": "Steps and uneven rocks make the path unsuitable for pushchairs in either direction. Use bus 83 between the village and coast when scheduled."
      },
      {
        "question": "What can I do in two hours?",
        "answer": "Explore the lanes of Èze Village or walk part of the coast from Beaulieu. Allow half a day to combine the uphill hike and the garden."
      },
      {
        "question": "What if the trail closes or it has been raining?",
        "answer": "Respect barriers and switch routes. The village can be reached by transport where conditions permit, and the Oceanographic Museum offers an indoor alternative when open."
      }
    ]
  }
} as const;
