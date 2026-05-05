import type { Monument } from '../types'

export const monuments: Monument[] = [
  {
    id: 'kasbah-kef',
    governorateId: 'kef',
    name: { fr: 'Kasbah du Kef', en: 'Kasbah of Kef' },
    shortDescription: {
      fr: 'Forteresse historique dominant la ville du Kef.',
      en: 'Historic fortress overlooking the city of Kef.',
    },
    description: {
      fr: 'La Kasbah du Kef est un site patrimonial marquant. Cette fiche présente le monument avec une description courte et une image.',
      en: 'The Kasbah of Kef is a notable heritage site. This page presents the monument with a short description and an image.',
    },
    imageSrc: '/monuments/kasbah-kef.png',
    tags: ['forteresse', 'patrimoine'],
  },
  {
    id: 'el-feija',
    governorateId: 'jendouba',
    name: { fr: 'Parc national d’El Feija', en: 'El Feija National Park' },
    shortDescription: {
      fr: 'Forêts, biodiversité et randonnées dans le Nord-Ouest.',
      en: 'Forests, biodiversity, and hiking in the North-West.',
    },
    description: {
      fr: 'Le parc national d’El Feija est un espace naturel reconnu pour ses paysages forestiers. Cette fiche met l’accent sur une découverte rapide avec un visuel et quelques informations en FR/EN.',
      en: 'El Feija National Park is a natural area known for its forest landscapes. This entry focuses on quick discovery with a visual and short FR/EN text.',
    },
    imageSrc: '/monuments/el-feija.jpg',
    tags: ['nature', 'parc'],
  },
  {
    id: 'dougga',
    governorateId: 'beja',
    name: { fr: 'Site archéologique de Dougga', en: 'Dougga Archaeological Site' },
    shortDescription: {
      fr: 'Cité antique parmi les mieux conservées d’Afrique du Nord.',
      en: 'One of North Africa’s best-preserved ancient cities.',
    },
    description: {
      fr: 'Dougga (Thugga) est un site archéologique majeur, apprécié pour ses monuments romains et son cadre naturel. Cette fiche sert à présenter un visuel, un résumé et une lecture rapide en FR/EN.',
      en: 'Dougga (Thugga) is a major archaeological site, known for its Roman monuments and scenic setting. This entry provides a visual-first detail page with a short FR/EN description.',
    },
    imageSrc: '/monuments/dougga.jpg',
    tags: ['antique', 'archéologie', 'unesco'],
  },
  {
    id: 'ichkeul',
    governorateId: 'bizerte',
    name: { fr: 'Parc national de l’Ichkeul', en: 'Ichkeul National Park' },
    shortDescription: {
      fr: 'Lac et montagne, réserve naturelle remarquable.',
      en: 'Lake and mountain, a remarkable natural reserve.',
    },
    description: {
      fr: 'Le parc national de l’Ichkeul est connu pour sa biodiversité et ses paysages. Cette fiche met en avant une exploration simple avec un visuel et quelques mots-clés.',
      en: 'Ichkeul National Park is known for its biodiversity and landscapes. This page emphasizes simple exploration with an image and key tags.',
    },
    imageSrc: '/monuments/ichkeul.jpg',
    tags: ['nature', 'parc', 'unesco'],
  },
  {
    id: 'carthage',
    governorateId: 'tunis',
    name: { fr: 'Site archéologique de Carthage', en: 'Carthage Archaeological Site' },
    shortDescription: {
      fr: 'Vestiges antiques emblématiques face à la mer.',
      en: 'Iconic ancient ruins overlooking the sea.',
    },
    description: {
      fr: 'Carthage est un lieu majeur de l’histoire méditerranéenne. Dans un MVP, cette fiche sert surtout à présenter des images et une description claire.',
      en: 'Carthage is a major site in Mediterranean history. In this MVP, the page focuses on visuals and a clear description.',
    },
    imageSrc: '/monuments/carthage.jpg',
    tags: ['antique', 'unesco'],
  },
  {
    id: 'sidi-bou-said',
    governorateId: 'tunis',
    name: { fr: 'Village de Sidi Bou Saïd', en: 'Village of Sidi Bou Saïd' },
    shortDescription: {
      fr: 'Village emblématique aux façades blanches et bleues.',
      en: 'Iconic village with white-and-blue facades.',
    },
    description: {
      fr: 'Sidi Bou Saïd est célèbre pour son architecture, ses panoramas et ses ruelles. Cette fiche illustre une page de détail simple et visuelle.',
      en: 'Sidi Bou Saïd is famous for its architecture, views, and narrow streets. This entry demonstrates a simple, visual detail page.',
    },
    imageSrc: '/monuments/sidi-bou-said.jpg',
    tags: ['village', 'architecture', 'panorama'],
  },
  {
    id: 'bardo',
    governorateId: 'tunis',
    name: { fr: 'Musée national du Bardo', en: 'Bardo National Museum' },
    shortDescription: {
      fr: 'Collections et mosaïques célèbres.',
      en: 'Famous collections and mosaics.',
    },
    description: {
      fr: 'Le Bardo est reconnu pour ses mosaïques romaines. Cette fiche illustre une présentation hiérarchisée : visuel, titre, puis texte.',
      en: 'Bardo is known for Roman mosaics. This page showcases a clean hierarchy: visual, title, then text.',
    },
    imageSrc: '/monuments/bardo.jpg',
    tags: ['musée', 'mosaïque'],
  },
  {
    id: 'medina-sousse',
    governorateId: 'sousse',
    name: { fr: 'Médina de Sousse', en: 'Medina of Sousse' },
    shortDescription: {
      fr: 'Centre historique, ruelles et remparts.',
      en: 'Historic center, alleys, and walls.',
    },
    description: {
      fr: 'La médina de Sousse est un ensemble patrimonial majeur. Cette fiche met l’accent sur une navigation rapide et une présentation claire (visuel + description).',
      en: 'The Medina of Sousse is a major heritage ensemble. This entry focuses on fast navigation and a clear layout (visual + description).',
    },
    imageSrc: '/monuments/medina-sousse.jpg',
    tags: ['médina', 'patrimoine', 'unesco'],
  },
  {
    id: 'ribat-sousse',
    governorateId: 'sousse',
    name: { fr: 'Ribat de Sousse', en: 'Ribat of Sousse' },
    shortDescription: {
      fr: 'Forteresse et patrimoine islamique.',
      en: 'Fortress and Islamic heritage.',
    },
    description: {
      fr: 'Le Ribat fait partie des repères historiques de Sousse. Le MVP met l’accent sur la découverte rapide et la navigation simple.',
      en: 'The Ribat is one of Sousse’s historical landmarks. The MVP emphasizes fast discovery and simple navigation.',
    },
    imageSrc: '/monuments/ribat-sousse.jpg',
    tags: ['médina', 'islamique'],
  },
  {
    id: 'grand-mosquee-kairouan',
    governorateId: 'kairouan',
    name: { fr: 'Grande Mosquée de Kairouan', en: 'Great Mosque of Kairouan' },
    shortDescription: {
      fr: 'Monument majeur de l’architecture islamique.',
      en: 'A major monument of Islamic architecture.',
    },
    description: {
      fr: 'Kairouan est une destination culturelle incontournable. Cette fiche est un exemple de contenu multilingue.',
      en: 'Kairouan is a key cultural destination. This page is an example of multilingual content.',
    },
    imageSrc: '/monuments/grand-mosquee-kairouan.jpg',
    tags: ['architecture', 'islamique'],
  },
  {
    id: 'sbeitla',
    governorateId: 'kasserine',
    name: { fr: 'Site archéologique de Sbeïtla', en: 'Archaeological Site of Sbeitla' },
    shortDescription: {
      fr: 'Vestiges romains et temples dans un vaste site ouvert.',
      en: 'Roman ruins and temples in a large open site.',
    },
    description: {
      fr: 'Sbeïtla (Sufetula) est un site archéologique réputé pour ses monuments romains. Cette fiche est conçue pour une lecture rapide et un support visuel.',
      en: 'Sbeitla (Sufetula) is an archaeological site known for its Roman monuments. This page is designed for quick reading and strong visuals.',
    },
    imageSrc: '/monuments/sbeitla.jpg',
    tags: ['antique', 'archéologie', 'romain'],
  },
  {
    id: 'amphitheatre-el-jem',
    governorateId: 'mahdia',
    name: { fr: 'Amphithéâtre d’El Jem', en: 'El Jem Amphitheatre' },
    shortDescription: {
      fr: 'Amphithéâtre romain impressionnant.',
      en: 'A spectacular Roman amphitheatre.',
    },
    description: {
      fr: 'Un site très photogénique — parfait pour un design centré sur le visuel.',
      en: 'A highly photogenic site — perfect for a visual-first design.',
    },
    imageSrc: '/monuments/amphitheatre-el-jem.jpg',
    tags: ['romain', 'unesco'],
  },
  {
    id: 'medina-sfax',
    governorateId: 'sfax',
    name: { fr: 'Médina de Sfax', en: 'Medina of Sfax' },
    shortDescription: {
      fr: 'Vieille ville, remparts et artisanat.',
      en: 'Old city, walls, and crafts.',
    },
    description: {
      fr: 'Exemple de destination pour des sorties week-end et une exploration par gouvernorat.',
      en: 'Example destination for weekend trips and governorate-based exploration.',
    },
    imageSrc: '/monuments/medina-sfax.jpg',
    tags: ['médina'],
  },
  {
    id: 'kerkouane',
    governorateId: 'nabeul',
    name: { fr: 'Kerkouane et sa nécropole', en: 'Punic Town of Kerkuane and its Necropolis' },
    shortDescription: {
      fr: 'Ville punique préservée sur la côte du Cap Bon.',
      en: 'A well-preserved Punic town on the Cap Bon coast.',
    },
    description: {
      fr: 'Kerkouane est un site archéologique punique remarquable. Cette fiche permet de présenter un monument « réel » pour Nabeul avec un visuel et une description FR/EN.',
      en: 'Kerkuane is a remarkable Punic archaeological site. This entry provides a real monument for Nabeul with a visual and an FR/EN description.',
    },
    imageSrc: '/monuments/kerkouane.jpg',
    tags: ['punique', 'archéologie', 'unesco'],
  },
  {
    id: 'gabes-oasis',
    governorateId: 'gabes',
    name: { fr: 'Oasis de Gabès', en: 'Gabès Oasis' },
    shortDescription: {
      fr: 'Oasis côtière unique et paysage de palmeraies.',
      en: 'A unique coastal oasis and palm groves landscape.',
    },
    description: {
      fr: 'L’oasis de Gabès est un repère naturel important. Cette fiche met l’accent sur le visuel et une description courte, idéale pour un MVP.',
      en: 'The Gabès Oasis is an important natural landmark. This entry focuses on visuals and a short description, ideal for an MVP.',
    },
    imageSrc: '/monuments/gabes-oasis.jpg',
    tags: ['oasis', 'nature'],
  },
  {
    id: 'ksar-ouled-soltane',
    governorateId: 'tataouine',
    name: { fr: 'Ksar Ouled Soltane', en: 'Ksar Ouled Soltane' },
    shortDescription: {
      fr: 'Ancien grenier fortifié (ksar) au cœur du Sud tunisien.',
      en: 'Historic fortified granary (ksar) in southern Tunisia.',
    },
    description: {
      fr: 'Le Ksar Ouled Soltane est un ensemble de ghorfas (cellules de stockage) organisé sur plusieurs niveaux. Cette fiche met en avant un visuel et une description courte en FR/EN.',
      en: 'Ksar Ouled Soltane is a multi-level complex of ghorfas (storage cells). This entry focuses on a strong visual and a short FR/EN description.',
    },
    imageSrc: '/monuments/ksar-ouled-soltane.jpg',
    tags: ['architecture', 'ksar', 'patrimoine'],
  },
  {
    id: 'ribat-monastir',
    governorateId: 'monastir',
    name: { fr: 'Ribat de Monastir', en: 'Ribat of Monastir' },
    shortDescription: {
      fr: 'Forteresse emblématique sur le littoral de Monastir.',
      en: 'Iconic coastal fortress in Monastir.',
    },
    description: {
      fr: 'Le Ribat de Monastir est l’un des monuments les plus connus de la ville. Cette fiche propose une présentation simple : image, titre, puis texte en FR/EN.',
      en: 'The Ribat of Monastir is one of the city’s best-known landmarks. This page keeps it simple: image, title, then FR/EN description.',
    },
    imageSrc: '/monuments/ribat-monastir.jpg',
    tags: ['forteresse', 'patrimoine', 'islamique'],
  },
  {
    id: 'musee-dar-cherait',
    governorateId: 'tozeur',
    name: { fr: 'Musée Dar Cheraït', en: 'Dar Cheraït Museum' },
    shortDescription: {
      fr: 'Musée privé mettant en valeur l’art et le patrimoine tunisien.',
      en: 'A private museum highlighting Tunisian art and heritage.',
    },
    description: {
      fr: 'Le musée Dar Cheraït (Tozeur) présente des collections et des reconstitutions liées à la culture tunisienne. Cette fiche est pensée pour une découverte rapide et visuelle.',
      en: 'Dar Cheraït Museum (Tozeur) features collections and reconstructions related to Tunisian culture. This entry is designed for quick, visual discovery.',
    },
    imageSrc: '/monuments/musee-dar-cherait.jpg',
    tags: ['musée', 'culture', 'patrimoine'],
  },
  {
    id: 'ksar-ghilane',
    governorateId: 'kebili',
    name: { fr: 'Ksar Ghilane', en: 'Ksar Ghilane' },
    shortDescription: {
      fr: 'Oasis saharienne connue pour ses paysages désertiques.',
      en: 'Saharan oasis known for its desert landscapes.',
    },
    description: {
      fr: 'Ksar Ghilane est une oasis du Sud, souvent associée aux dunes et aux sources. Cette fiche met l’accent sur une présentation claire avec une image et un résumé FR/EN.',
      en: 'Ksar Ghilane is a southern oasis often associated with dunes and springs. This entry focuses on a clean layout with an image and short FR/EN text.',
    },
    imageSrc: '/monuments/ksar-ghilane.jpg',
    tags: ['oasis', 'désert', 'nature'],
  },
  {
    id: 'pont-barrage-el-battan',
    governorateId: 'manouba',
    name: { fr: 'Pont barrage El Battan', en: 'El Battan Barrage Bridge' },
    shortDescription: {
      fr: 'Ouvrage hydraulique et point de vue près de la Manouba.',
      en: 'Hydraulic structure and viewpoint near Manouba.',
    },
    description: {
      fr: 'Le pont barrage d’El Battan est un ouvrage lié à la gestion des eaux, apprécié aussi pour ses paysages. Cette fiche propose une présentation rapide et un visuel.',
      en: 'El Battan barrage bridge is a water-management structure, also appreciated for its surroundings. This entry provides a quick overview and a visual.',
    },
    imageSrc: '/monuments/pont-barrage-el-battan.jpg',
    tags: ['ouvrage', 'nature', 'paysage'],
  },
]
