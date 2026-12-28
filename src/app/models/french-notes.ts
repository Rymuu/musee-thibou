// Les textes de la fenêtre de détail. L'API n'a que des jeux de mots anglais, intraduisibles :
// ces phrases sont écrites pour ce site, dans l'esprit du jeu.

import { Exhibit, Wing } from './museum';

/** La clé est le nom anglais de la pièce. Pour un fossile : son squelette, ou son nom français. */
const NOTES: Record<Wing, Record<string, string>> = {
  fish: {
    Anchovy: 'Un anchois ! Pas touche à ma pizza !',
    Angelfish: 'Un poisson-ange ! Il a pourtant l’air d’un petit démon.',
    Arapaima: 'Un arapaïma ! Quelle arapai-merveille !',
    Arowana: 'Un arowana ! Il brille, et moi aussi !',
    'Barred knifejaw': 'Un scarus ! Quelles dents ! Il n’a pas besoin de couteau.',
    Barreleye: 'Un macropinna ! On lit dans ses pensées !',
    Betta: 'Un combattant ! J’ai gagné par K.-O.',
    Bitterling: 'Une bouvière ! Petite, mais pas amère du tout.',
    'Black bass': 'Un bar ! La première tournée est pour moi !',
    Blowfish: 'Un poisson-ballon ! Ne le gonflez pas davantage…',
    'Blue marlin': 'Un marlin bleu ! Il va droit au but !',
    Bluegill: 'Un crapet ! Drôle de nom, mais joli poisson.',
    'Butterfly fish': 'Un poisson-papillon ! Et avant, c’était un poisson-chenille ?',
    Carp: 'Une carpe ! J’en reste muet !',
    Catfish: 'Un silure ! Quelles belles moustaches !',
    Char: 'Un omble ! Sans l’ombre d’un doute !',
    'Cherry salmon': 'Un saumon masou ! La cerise sur le gâteau !',
    'Clown fish': 'Un poisson-clown ! Il n’a pas trouvé ça drôle.',
    Coelacanth: 'Un cœlacanthe ! Il a quelques millions d’années de retard !',
    Crawfish: 'Une écrevisse ! J’ai pincé la pinceuse !',
    'Crucian carp': 'Un carassin ! C’est carassez impressionnant !',
    Dab: 'Une limande ! Elle est restée très terre à terre.',
    Dace: 'Une vandoise ! Il n’y a pas de quoi pavoiser, mais presque.',
    Dorado: 'Un dorado ! J’ai trouvé la cité d’or !',
    'Football fish': 'Un poisson lanterne ! Mes recherches sont enfin éclairées !',
    'Freshwater goby': 'Un gobie d’eau douce ! Et il a tout gobé !',
    Frog: 'Une grenouille ! Pourvu que ce ne soit pas ma voisine…',
    Gar: 'Un gar ! Gare à ses dents !',
    'Giant snakehead': 'Un tête-de-serpent ! Un poisson qui ne manque pas de sang-froid.',
    'Giant trevally': 'Une carangue grosse tête ! Elle va l’avoir encore plus, maintenant.',
    'Golden trout': 'Une truite dorée ! Le silence est d’or, mais hourra quand même !',
    Goldfish: 'Un poisson rouge ! Il a déjà oublié comment je l’ai attrapé.',
    'Great white shark': 'Un grand requin blanc ! Il me faut un plus gros bateau !',
    Guppy: 'Un guppy ! Petit, mais quel style !',
    'Hammerhead shark': 'Un requin marteau ! J’ai tapé en plein dans le mille !',
    'Horse mackerel': 'Un chinchard ! Encore lui ?',
    Killifish: 'Un fondule barré ! Je fonds, il est trop mignon !',
    'King salmon': 'Un saumon roi ! Vive le roi !',
    Koi: 'Une carpe koï ! Koï de neuf ?',
    Loach: 'Une loche d’étang ! Elle glisse entre les doigts !',
    'Mahi-mahi': 'Une coryphène ! Elle en voit de toutes les couleurs !',
    'Mitten crab': 'Un crabe chinois ! Il porte des moufles, il est prêt pour l’hiver !',
    'Moray eel': 'Une murène ! On va mener une petite vie de château… à marée basse.',
    Napoleonfish: 'Un napoléon ! C’est son Waterloo !',
    'Neon tetra': 'Un néon bleu ! Plus besoin d’allumer la lumière !',
    'Nibble fish': 'Un poisson docteur ! Docteur, j’ai les pieds qui chatouillent !',
    Oarfish: 'Un poisson-ruban ! Je l’emballe, c’est pour offrir !',
    'Ocean sunfish': 'Une lune de mer ! Je suis sur un petit nuage !',
    'Olive flounder': 'Un cardeau ! Un beau cadeau, à une lettre près !',
    'Pale chub': 'Un chevaine ! C’est ma veine !',
    Pike: 'Un brochet ! Me voilà accroché !',
    Piranha: 'Un piranha ! Comptons mes doigts… Ouf, ils sont tous là !',
    'Pond smelt': 'Un éperlan ! Une vraie perle, cet éperlan !',
    'Pop-eyed goldfish': 'Un cyprin doré ! Il me fait les gros yeux !',
    'Puffer fish': 'Un poisson-porc-épic ! Qui s’y frotte s’y pique !',
    Rainbowfish: 'Un poisson arc-en-ciel ! Et le trésor, il est où ?',
    'Ranchu goldfish': 'Un ranchu ! Quelles jolies joues rondes !',
    Ray: 'Une raie ! Bien coiffée, avec ça !',
    'Red snapper': 'Un vivaneau ! Bien vivant, bien nouveau !',
    'Ribbon eel': 'Une murène ruban bleue ! Qui veut un joli nœud ?',
    'Saddled bichir': 'Un bichir ! Une vraie bête de la préhistoire !',
    Salmon: 'Un saumon ! Lui aussi rentrait à la maison…',
    'Saw shark': 'Un requin scie ! Voilà qui m’en bouche un coin… bien coupé !',
    'Sea bass': 'Un bar commun ! Commun, commun… vous trouvez ?',
    'Sea butterfly': 'Une clione ! Un ange est passé.',
    'Sea horse': 'Un hippocampe ! Au galop !',
    'Snapping turtle': 'Une tortue serpentine ! Attention, elle ne lâche jamais l’affaire !',
    'Soft-shelled turtle': 'Une tortue trionyx ! Dure à attraper, molle à toucher !',
    Squid: 'Un calmar ! Restons calmes !',
    Stringfish: 'Un dai yu ! Un géant des rivières, rien que pour moi !',
    Sturgeon: 'Un esturgeon ! Préparez les petites tartines !',
    Suckerfish: 'Un rémora rayé ! J’ai cru que c’était un requin, je me suis fait avoir…',
    Surgeonfish: 'Un poisson chirurgien ! L’opération est un succès !',
    Sweetfish: 'Un ayu ! Il sent bon le melon !',
    Tadpole: 'Un têtard ! Il deviendra grand… et vert !',
    Tilapia: 'Un tilapia ! Ça alors, tu étais là, tilapia ?',
    Tuna: 'Un thon ! Ne montons pas le ton, il est énorme !',
    'Whale shark': 'Un requin-baleine ! Requin ou baleine ? Il faudrait savoir !',
    'Yellow perch': 'Une perche jaune ! On me l’avait tendue !',
    'Zebra turkeyfish': 'Un poisson-scorpion ! Beau, mais ne le touchez pas !',
  },
  bug: {
    'agrias butterfly': 'Un agrias ! Quelle élégance, ces ailes !',
    ant: 'Une fourmi ! Elle avait sûrement du travail…',
    'Atlas moth': 'Un attacus Atlas ! Avec lui, impossible de se perdre !',
    bagworm: 'Une psyché ! Elle a passé la journée au lit, dans son sac !',
    'banded dragonfly': 'Un cordulégastre ! Le plus dur, c’est de le prononcer !',
    'bell cricket': 'Un grillon du Midi ! Il chante avec l’accent !',
    'blue weevil beetle': 'Un charançon bleu ! Un petit bijou à six pattes !',
    'brown cicada': 'Une cigale cercope ! Elle a chanté tout l’été… jusqu’à aujourd’hui.',
    centipede: 'Un mille-pattes ! J’en ai compté dix, puis j’ai abandonné.',
    'cicada shell': 'Une mue de cigale ! La locataire est partie sans laisser d’adresse.',
    'citrus long-horned beetle': 'Un capricorne des agrumes ! Et moi, je suis de quel signe ?',
    'common bluebottle': 'Un graphium sarpedon ! Quel nom pour une si petite bête !',
    'common butterfly': 'Une piéride de la rave ! Je l’ai cueillie au vol !',
    cricket: 'Un grillon des prés ! Cri-cri, c’est fini !',
    'cyclommatus stag': 'Un lucane cyclommatus ! Sa ramure est plus grande que lui !',
    damselfly: 'Une demoiselle ! Enchanté, mademoiselle !',
    'darner dragonfly': 'Un anax napolitain ! Mamma mia !',
    'diving beetle': 'Un dytique ! Il nage mieux que moi !',
    'drone beetle': 'Un pseudotorynorrhina ! Répétez-le trois fois très vite…',
    'dung beetle': 'Un bousier ! Il roulait sa boule tranquillement…',
    'earth-boring dung beetle': 'Un geotrupidae ! Un bousier, mais en costume de soirée.',
    'emperor butterfly': 'Un morpho bleu ! Un morceau de ciel dans mon filet !',
    'evening cicada': 'Une cigale higurashi ! Le soir tombe, et elle aussi !',
    firefly: 'Une luciole ! Une idée lumineuse, ce filet !',
    flea: 'Une puce ! Elle m’avait mis la puce à l’oreille…',
    fly: 'Une mouche ! J’ai fait mouche !',
    'giant cicada': 'Une cigale géante ! Montez le son !',
    'giant stag': 'Un lucane cerf-volant ! Et sans ficelle !',
    'giant water bug': 'Une punaise d’eau géante ! Une punaise qui ne tient aucune affiche.',
    'giraffe stag': 'Un lucane girafe ! Il me regarde de haut !',
    'golden stag': 'Un lucane lamprima ! Tout ce qui brille est à moi !',
    'goliath beetle': 'Un scarabée Goliath ! Appelez-moi David !',
    grasshopper: 'Une sauterelle ! Il a fallu sauter plus haut qu’elle !',
    'great purple emperor': 'Un sasakia charonda ! Un empereur en robe violette !',
    'hermit crab': 'Un bernard-l’ermite ! Pardon de déranger, Bernard !',
    honeybee: 'Une abeille naine ! Une victoire au goût de miel !',
    'horned atlas': 'Un scarabée Atlas ! Il porte le monde… et trois cornes !',
    'horned dynastid': 'Un scarabée kabuto ! Casque compris !',
    'horned elephant': 'Un scarabée éléphant ! Il n’oubliera jamais ce moment.',
    'horned hercules': 'Un scarabée Hercule ! Voilà mon treizième travail accompli !',
    'jewel beetle': 'Un bupreste ! Un bijou qui vole !',
    ladybug: 'Une coccinelle ! Demain, il fera beau !',
    'long locust': 'Un acrida cinerea ! Long comme un jour sans pain !',
    'Madagascan sunset moth': 'Un chrysiridia rhipheus ! Un coucher de soleil dans mon filet !',
    'man-faced stink bug': 'Un catacanthus ! Il me rappelle quelqu’un…',
    mantis: 'Une mante religieuse ! Mes prières ont été entendues !',
    'migratory locust': 'Un criquet pèlerin ! Son voyage s’arrête ici.',
    'miyama stag': 'Un lucane miyama ! Pincez-moi, je rêve ! Enfin… non, merci.',
    'mole cricket': 'Une taupe-grillon ! Taupe ou grillon ? J’ai creusé la question !',
    'monarch butterfly': 'Un monarque ! Sa Majesté est dans mon filet !',
    mosquito: 'Un moustique ! Et il ne m’a même pas piqué !',
    moth: 'Un papillon de nuit ! Il a suivi la lumière, moi aussi.',
    'orchid mantis': 'Une mante orchidée ! J’ai failli la mettre dans un vase !',
    'paper kite butterfly': 'Un grand planeur ! Atterrissage réussi !',
    'peacock butterfly': 'Un papilio bianor ! Fier comme un paon !',
    'pill bug': 'Un cloporte ! Il s’est roulé en boule. Moi aussi, parfois.',
    pondskater: 'Un patineur ! Note artistique : dix sur dix !',
    "Queen Alexandra's birdwing": 'Un troides alexandrae ! Le plus grand papillon du monde !',
    'rainbow stag': 'Un lucane copris irisé ! Il en jette de toutes les couleurs !',
    "Rajah Brooke's birdwing": 'Un troides brookiana ! Un rajah en visite !',
    'red dragonfly': 'Un sympetrum ! Rouge de colère, ou de timidité ?',
    'rice grasshopper': 'Un criquet ! Riz sans criquet, criquet sans riz !',
    'robust cicada': 'Une cigale hyalessa ! Elle a du coffre !',
    'rosalia batesi beetle': 'Une rosalia batesi ! Bonjour, Rosalia !',
    'saw stag': 'Un lucane inclinatus ! Je m’incline !',
    'scarab beetle': 'Un scarabée ! Digne d’un pharaon !',
    scorpion: 'Un scorpion ! Même pas peur ! Bon… un peu.',
    snail: 'Un escargot ! La course-poursuite fut… longue.',
    spider: 'Une araignée ! Cette fois, c’est moi qui ai tissé le piège !',
    stinkbug: 'Une punaise ! Ouvrez les fenêtres !',
    tarantula: 'Une tarentule ! J’en tremble encore de toutes mes pattes !',
    'tiger beetle': 'Une cicindèle ! Rapide, mais pas assez !',
    'tiger butterfly': 'Un machaon ! Mâche à quoi ? Machaon !',
    'violin beetle': 'Un mormolyce ! On dirait un petit violon !',
    'walker cicada': 'Une cigale cicadelle ! Une cigale de poche !',
    'walking leaf': 'Une phyllie ! J’ai failli la ratisser avec les feuilles !',
    'walking stick': 'Un phasme ! J’ai cru ramasser une branche !',
    wasp: 'Une guêpe ! Pas folle, la guêpe… mais attrapée !',
    'wharf roach': 'Une ligie ! Rapide comme la marée !',
    'yellow butterfly': 'Un citrin ! Pressé, ce citrin !',
  },
  sea: {
    abalone: 'Un ormeau ! Dehors, un caillou ; dedans, un arc-en-ciel !',
    'acorn barnacle': 'Une balane ! Elle tenait vraiment à son rocher !',
    'chambered nautilus': 'Un nautile ! Vingt mille lieues sous les mers, et me voilà !',
    'Dungeness crab': 'Un crabe de Dungeness ! Il marche de travers, mais droit vers moi !',
    'firefly squid': 'Un calmar luciole ! La lumière au bout de la plongée !',
    flatworm: 'Un ver plat ! Plat, mais pas ennuyeux !',
    'gazami crab': 'Un crabe gazami ! Quelle prise de pinces !',
    'giant isopod': 'Un bathynome géant ! Un cloporte des abysses, au secours !',
    'gigas giant clam': 'Un bénitier colossal ! Il me faudra un plus gros sac !',
    'horseshoe crab': 'Une limule ! Elle était là avant les dinosaures. Quelle patience !',
    lobster: 'Un homard ! M’enfin… quel homard !',
    'mantis shrimp': 'Une crevette-mante ! Quel crochet du droit !',
    'moon jellyfish': 'Une méduse lune ! Je suis médusé !',
    mussel: 'Une moule ! Où sont les frites ?',
    octopus: 'Un poulpe ! Il m’a serré la main huit fois !',
    oyster: 'Une huître ! Elle s’est refermée quand je lui ai parlé…',
    'pearl oyster': 'Une huître perlière ! La perle des huîtres !',
    'red king crab': 'Un crabe royal ! Votre Altesse…',
    scallop: 'Un pétoncle ! Il applaudit avec sa coquille !',
    'sea anemone': 'Une anémone de mer ! Un bouquet qui chatouille !',
    'sea cucumber': 'Un concombre de mer ! À ne pas mettre en salade !',
    'sea grapes': 'Des algues raisin de mer ! Les vendanges sont faites !',
    'sea pig': 'Un cochon de mer ! Aucune tirelire ne lui ressemble !',
    'sea pineapple': 'Un halocynthia roretzi ! Un ananas qui a pris la mer !',
    'sea slug': 'Une limace de mer ! La plus chic des limaces !',
    'sea star': 'Une étoile de mer ! Je fais un vœu !',
    'sea urchin': 'Un oursin ! Aïe ! Un petit ours très piquant !',
    seaweed: 'Du wakame ! La soupe est prête !',
    'slate pencil urchin': 'Un oursin crayon ! Dessine-moi un mouton !',
    'snow crab': 'Un crabe des neiges ! L’accueil a été glacial.',
    'spider crab': 'Un crabe-araignée géant ! Que des jambes !',
    'spiny lobster': 'Une langouste ! Tenue de gala et longues antennes !',
    'spotted garden eel': 'Une anguille de jardin ! Je l’ai cueillie avant qu’elle ne rentre !',
    'sweet shrimp': 'Une crevette nordique ! Venue du froid, et tout en douceur !',
    'tiger prawn': 'Une crevette tigrée ! Elle rugit en silence.',
    'turban shell': 'Un turbo ! J’ai mis le turbo pour l’attraper !',
    'umbrella octopus': 'Une pieuvre parapluie ! Pratique, je suis déjà trempé !',
    'vampire squid': 'Un vampire des abysses ! Vite, de l’ail !',
    "Venus' flower basket": 'Une corbeille de Vénus ! Une dentelle de verre au fond de l’eau !',
    whelk: 'Un bulot ! Métro, bulot, dodo !',
  },
  fossil: {
    Acanthostéga:
      'L’un des premiers animaux à quatre pattes. Il avait huit doigts à chaque main : de quoi jouer du piano, ouh ouh !',
    Ambre:
      'De la résine d’arbre durcie par le temps. Elle garde parfois un insecte prisonnier… Brrr, ne regardons pas de trop près.',
    Ammonite: 'Une cousine lointaine du poulpe, bien à l’abri dans sa coquille en spirale.',
    Anomalocaris:
      'Un grand chasseur des mers, il y a plus de 500 millions d’années. Son nom veut dire « étrange crevette ».',
    Archéoptéryx:
      'Des plumes, des dents et des griffes ! Entre le dinosaure et l’oiseau. Un ancêtre de la famille, en quelque sorte.',
    Australopithèque: 'Un lointain parent des humains, qui marchait déjà sur deux jambes.',
    Coprolithe:
      'Hum… Une crotte fossilisée. Très instructive : elle nous dit ce que mangeait son propriétaire.',
    'Empreinte de dinosaure':
      'Un simple pas dans la boue, conservé pendant des millions d’années. N’est-ce pas émouvant ?',
    Dunkléostéus:
      'Un poisson cuirassé à la mâchoire terrible. Il n’avait pas de dents, mais des lames d’os !',
    Eusthénoptéron:
      'Un poisson dont les nageoires cachaient déjà des os semblables à ceux de nos bras.',
    Juramaia: 'Un tout petit mammifère du Jurassique, pas plus grand qu’une musaraigne.',
    Myllokunmingia:
      'L’un des plus anciens cousins connus des poissons. À peine trois centimètres de long !',
    'Mandibule d’hélicoprion':
      'Des dents enroulées comme une scie circulaire. Les savants ont longtemps cherché où elle se plaçait !',
    Trilobite:
      'Il a peuplé les mers pendant près de 300 millions d’années. Certains savaient se rouler en boule.',
    Ankylosaure:
      'Une armure sur le dos et une massue au bout de la queue. Mieux valait frapper avant d’entrer.',
    Archélon: 'La plus grande tortue marine connue : plus de quatre mètres de long !',
    Brachiosaure:
      'Avec son très long cou, il broutait la cime des arbres sans se mettre sur la pointe des pieds.',
    Déinonychus:
      'Son nom signifie « terrible griffe ». Il en portait une, recourbée, à chaque pied.',
    Dimétrodon:
      'Malgré son allure, ce n’est pas un dinosaure ! Il est plus proche de nous, les… enfin, de vous, les mammifères.',
    Diplodocus: 'Près de vingt-cinq mètres du museau à la queue. Il m’a fallu pousser les murs.',
    Iguanodon:
      'Un pouce en forme de pointe. Quand on l’a découvert, on a cru que c’était une corne !',
    Mammouth:
      'Un manteau de laine et de longues défenses courbes, pour affronter les grands froids.',
    Mégacéros: 'Un cerf immense, dont les bois pouvaient dépasser trois mètres d’envergure.',
    Brontothérium: 'Il ressemble à un rhinocéros, mais il est plus proche du cheval.',
    Ophtalmosaure:
      'Des yeux gigantesques, pour chasser dans l’eau sombre. En tant que hibou, je compatis.',
    Pachycéphalosaure:
      'Un crâne en forme de dôme, épais de plus de vingt centimètres. Une vraie tête dure !',
    Parasaurolophus:
      'Sa longue crête creuse servait sans doute de trompette. Quel concert ce devait être !',
    Plésiosaure: 'Un long cou et quatre nageoires. Ce reptile marin n’était pas un dinosaure.',
    Ptéranodon:
      'Plus de six mètres d’envergure, et pas une seule dent. Un reptile volant, pas un oiseau, notez-le bien !',
    Quetzalcoatlus:
      'L’un des plus grands animaux volants de tous les temps : environ dix mètres d’envergure.',
    Smilodon:
      'Le fameux « tigre à dents de sabre », qui n’était pas un tigre. Des canines de près de vingt centimètres !',
    Spinosaure:
      'Une voile sur le dos et le goût du poisson. Il passait beaucoup de temps au bord de l’eau.',
    Stégosaure: 'De grandes plaques sur le dos… et un cerveau à peine plus gros qu’une prune.',
    Tricératops: 'Trois cornes et une grande collerette. Il savait se faire respecter.',
    Tyrannosaure: 'Le plus célèbre de tous ! Une mâchoire redoutable, et de tout petits bras.',
  },
  art: {
    'Academic painting':
      'Léonard de Vinci y étudie les proportions idéales du corps humain, d’après l’architecte romain Vitruve.',
    'Amazing painting':
      'On la croyait nocturne ! En la nettoyant de son vernis noirci, on a découvert une scène de jour.',
    'Ancient statue':
      'Une figurine d’argile du Japon ancien. Ses grands yeux font penser à des lunettes de neige.',
    'Basic painting':
      'Gainsborough a peint ce jeune garçon dans un somptueux costume de satin bleu.',
    'Beautiful statue':
      'Retrouvée sur l’île de Milos en 1820. Personne ne sait ce que faisaient ses bras.',
    'Calm painting':
      'Peinte entièrement par petites touches de couleur : c’est l’œil qui les mélange. On parle de pointillisme.',
    'Common painting':
      'Trois femmes ramassent les épis oubliés après la moisson. Millet leur donne toute leur dignité.',
    'Detailed painting':
      'Jakuchū aimait observer la nature de très près : chaque plume et chaque pétale a son importance.',
    'Dynamic painting':
      'Une vague immense, trois barques… et, tout petit au fond, le mont Fuji. L’avez-vous vu ?',
    'Familiar statue':
      'Il pense, le menton sur la main. Il devait à l’origine représenter le poète Dante.',
    'Famous painting':
      'Le portrait le plus célèbre du monde. Sourit-elle, ou non ? La question reste ouverte.',
    'Flowery painting':
      'Van Gogh a peint plusieurs bouquets de tournesols, notamment pour décorer la chambre de son ami Gauguin.',
    'Gallant statue':
      'Plus de cinq mètres de marbre, sculptés par Michel-Ange avant ses trente ans.',
    'Glowing painting':
      'Un vieux navire de guerre est remorqué vers la casse, au soleil couchant. Quelle mélancolie…',
    'Graceful painting':
      'Une élégante se retourne, comme si on venait de l’appeler. Son kimono suit la mode de l’époque.',
    'Great statue':
      'Kamehameha fut le premier à réunir toutes les îles d’Hawaï en un seul royaume.',
    'Informative statue':
      'Le même texte en trois écritures. Grâce à elle, Champollion a déchiffré les hiéroglyphes !',
    'Jolly painting':
      'Un visage fait de fruits et de légumes. Regardez bien : le nez est une courgette… ou un concombre ?',
    'Moody painting':
      'Un paysan sème à grands pas dans la lumière du soir. Van Gogh admirait beaucoup cette œuvre.',
    'Motherly statue':
      'La louve qui, selon la légende, a nourri Romulus et Rémus, les fondateurs de Rome.',
    'Moving painting':
      'Vénus arrive sur le rivage, debout dans une coquille, poussée par les vents.',
    'Mysterious painting':
      'Une barque s’approche d’une île silencieuse. Böcklin en a peint cinq versions.',
    'Mystic statue':
      'La reine d’Égypte Néfertiti, sculptée il y a plus de 3 300 ans. Quel port de tête !',
    'Nice painting':
      'Un jeune musicien de l’armée, sur un fond presque vide. À l’époque, c’était très audacieux !',
    'Perfect painting':
      'Cézanne passait des heures à disposer ses fruits. Une simple nappe devient tout un paysage.',
    'Proper painting':
      'Une serveuse au regard rêveur, devant un grand miroir. Son reflet n’est pas tout à fait à sa place…',
    'Quaint painting':
      'Une servante verse du lait, et le temps s’arrête. La lumière de Vermeer fait tout.',
    'Robust statue':
      'Un athlète, juste avant de lancer le disque. L’original grec, en bronze, a disparu : voici une copie romaine.',
    'Rock-head statue':
      'Les Olmèques taillaient ces têtes géantes dans la roche volcanique. Certaines pèsent plus de vingt tonnes.',
    'Scary painting': 'Un acteur de kabuki dans un rôle de méchant. Quelle grimace ! Brrr…',
    'Scenic painting':
      'Des chasseurs rentrent au village, fatigués, pendant que d’autres patinent sur la glace.',
    'Serene painting':
      'Une jeune femme de la cour de Milan, peinte par Léonard de Vinci avec son hermine dans les bras.',
    'Sinking painting':
      'L’héroïne de Shakespeare flotte parmi les fleurs. Le modèle a posé des heures dans une baignoire !',
    'Solemn painting':
      'Une infante, ses demoiselles, un chien… et le peintre lui-même, qui nous regarde.',
    'Tremendous statue':
      'Un immense chaudron rituel de la Chine ancienne, en bronze : plus de 800 kilos !',
    'Twinkling painting':
      'La vue depuis la fenêtre de Van Gogh, à Saint-Rémy-de-Provence, un peu avant l’aube. Mon heure préférée.',
    'Valiant statue':
      'La déesse de la Victoire se pose à l’avant d’un navire. Des ailes magnifiques, je suis connaisseur.',
    'Warm painting':
      'Il en existe deux versions, vêtue et nue. Goya n’a jamais dit qui était le modèle.',
    'Warrior statue':
      'Des milliers de soldats d’argile gardent le tombeau du premier empereur de Chine. Chaque visage est différent.',
    'wild painting left half':
      'Raijin, le dieu du tonnerre, avec ses tambours. L’autre moitié du paravent montre le dieu du vent.',
    'wild painting right half':
      'Fūjin, le dieu du vent, avec son grand sac d’air. L’autre moitié montre le dieu du tonnerre.',
    'Wistful painting':
      'On ne sait pas qui elle est. Elle se retourne, et sa perle attrape toute la lumière.',
    'Worthy painting':
      'La Liberté guide le peuple parisien sur les barricades, pendant la révolution de juillet 1830.',
  },
};

/** Ce qu'on s'écrie en attrapant la bestiole, ou ce que Thibou raconte de la pièce. */
export function noteOf(exhibit: Exhibit): string {
  const notes = NOTES[exhibit.wing];
  if (exhibit.wing === 'fossil') {
    return notes[exhibit.group ?? exhibit.name] ?? '';
  }
  // L'identifiant contient le nom anglais exact : "bug:ant".
  const note = notes[exhibit.id.slice(exhibit.wing.length + 1)];
  return note ?? (exhibit.wing === 'art' ? exhibit.description : exhibit.catchphrase);
}
