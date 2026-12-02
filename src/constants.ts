export const PODCAST_EPISODES = [
  {
    id: 'ep-01',
    title: 'O Retorno do Rei: Victor von Doom e RDJ',
    duration: '45:20',
    date: '05 Mai 2026',
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSpPgWHWVHvss0490DI5tMdg70k6eujUs4anxPXT9OPNg&s=10',
    description: 'Análise profunda sobre como a variante de Tony Stark se torna o maior vilão do Multiverso.',
    tags: ['Teoria', 'RDJ', 'Doom'],
  },
  {
    id: 'ep-02',
    title: 'Vazamentos da Linha Sagrada: Spoilers de Set',
    duration: '32:15',
    date: '02 Mai 2026',
    image: 'https://disneyplusbrasil.com.br/wp-content/uploads/2025/08/Linha-do-Tempo-Sagrada-MCU.jpg',
    description: 'Discutimos as fotos vazadas das gravações em Londres e o que elas revelam sobre o Conselho dos Kangs.',
    tags: ['Spoilers', 'Vazamentos', 'Bastidores'],
  },
  {
    id: 'ep-03',
    title: 'Guerra Multiversal: O que esperar de Battleworld',
    duration: '58:00',
    date: '28 Abr 2026',
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTR6TYe_9dN7nWN1f0WT8cKCSbmdH8fIaHNk0FgDEGgVA&s=10',
    description: 'Tudo o que sabemos sobre a reconstrução da Terra-616 após a incursão final.',
    tags: ['Battleworld', 'MCU', 'Multiverso'],
  }
];

export const MAJOR_SPOILERS = [
  {
    id: 'sp-01',
    category: 'Casting',
    title: 'Presença Confirmada do Quarteto Fantástico',
    content: 'O elenco completo do Quarteto Fantástico terá um papel crucial no primeiro ato, tentando impedir a primeira incursão de Doom.',
    dangerLevel: 'High'
  },
  {
    id: 'sp-02',
    category: 'Trama',
    title: 'O Destino de Dr. Estranho',
    content: 'Vazamentos indicam que Stephen Strange será o primeiro a descobrir a verdadeira identidade de Doom, resultando em um confronto épico no Santuário.',
    dangerLevel: 'Critical'
  }
];

export interface Hero {
  id: string;
  name: string;
  actor?: string;
  color: string;
  secondaryColor: string;
  image: string;
  description: string;
  skills: string[];
  strengthLevel: number; // 1-100
  battleHistory: string;
  epicBattle: string;
  team: string;
}

export interface Banner {
  id: string;
  type: 'image' | 'video';
  videoId?: string;
  image: string;
  title: string;
  subtitle: string;
  description: string;
  spoilers: string;
}

export const BANNERS: Banner[] = [
  {
    id: 'doomsday',
    type: 'video',
    videoId: '3g6WChxY14I',
    image: 'https://images.tnt.com.br/wp-content/uploads/2024/07/avengers-doomsday.jpg',
    title: 'AVENGERS: DOOMSDAY',
    subtitle: 'The return of the King. Robert Downey Jr. is Doctor Doom.',
    description: 'A new era begins for the MCU as the multiverse faces its greatest threat yet. Victor von Doom emerges from the shadows of Latveria to reclaim reality.',
    spoilers: 'The teaser reveals Doom wearing a modified Iron Man mask, suggesting a variant connection. Strange is seen trapped in a mirror dimension while the Avengers assemble a new team.'
  },
  {
    id: 'spiderman4',
    type: 'video',
    videoId: '3k9vXZ1A2O0',
    image: 'https://picsum.photos/seed/spidey4/1920/1080',
    title: 'SPIDER-MAN 4',
    subtitle: 'No Way Home was just the beginning.',
    description: 'Peter Parker struggles with his new life of anonymity while a new street-level threat rises in New York City.',
    spoilers: 'Daredevil makes a significant appearance. The trailer hints at the introduction of Black Cat and Peter working as a freelance photographer again.'
  },
  {
    id: 'secret-wars',
    type: 'video',
    videoId: '6f2CYGR4khs',
    image: 'https://picsum.photos/seed/secretwars/1920/1080',
    title: 'AVENGERS: SECRET WARS',
    subtitle: 'Everything lives. Everything dies.',
    description: 'The culmination of the Multiverse Saga. Battleworld is formed, and heroes from every universe must fight for survival.',
    spoilers: 'Multiple variants of Wolverine and Spider-Man are seen. The Beyonder is hinted to be a variant of a well-known hero.'
  },
  {
    id: 'fantastic-four',
    type: 'video',
    videoId: 'GMtQhGC38yI',
    image: 'https://picsum.photos/seed/ff4/1920/1080',
    title: 'THE FANTASTIC FOUR',
    subtitle: 'First Steps into the MCU.',
    description: 'Marvel\'s First Family arrives in a retro-futuristic 1960s setting, facing off against Galactus.',
    spoilers: 'The Silver Surfer is confirmed to be Shalla-Bal. The team is shown traveling through a portal that leads directly to the modern-day MCU.'
  },
  {
    id: 'iron-man-res',
    type: 'video',
    videoId: 'ZAy7K91ZRgY',
    image: 'https://picsum.photos/seed/ironmanres/1920/1080',
    title: 'IRON MAN: RESURRECTION',
    subtitle: 'I am... inevitable.',
    description: 'Rumors of Tony Stark\'s return through multiversal glitches send shockwaves through the Avengers.',
    spoilers: 'This isn\'t the Tony we know. It\'s a variant who took a different path after the Battle of New York.'
  },
  {
    id: 'marvel-shorts',
    type: 'video',
    videoId: 'BPlqG_5HaRs',
    image: 'https://picsum.photos/seed/shorts/1920/1080',
    title: 'MARVEL SHORTS',
    subtitle: 'Multiverse Glitches.',
    description: 'Quick glimpses into the anomalies happening across the sacred timeline.',
    spoilers: 'Small cameos from X-Men characters are hidden in the background of several scenes.'
  },
  {
    id: 'kang-dynasty',
    type: 'video',
    videoId: 'V-G54qlNZMk',
    image: 'https://picsum.photos/seed/kang/1920/1080',
    title: 'AVENGERS: KANG DYNASTY',
    subtitle: 'The Conqueror\'s Legacy.',
    description: 'The Council of Kangs prepares their final assault on the multiverse.',
    spoilers: 'The trailer shows the destruction of several key universes, including the 838 universe.'
  },
  {
    id: 'doom-rise',
    type: 'video',
    videoId: 'gHpElXQ_roc',
    image: 'https://picsum.photos/seed/doomrise/1920/1080',
    title: 'DOCTOR DOOM: RISE',
    subtitle: 'All Hail Doom.',
    description: 'A deep dive into the origin of the MCU\'s Victor von Doom.',
    spoilers: 'Doom is shown mastering both science and magic, surpassing even the Sorcerer Supreme in raw power.'
  }
];

export const HEROES: Hero[] = [
  // --- Novos Vingadores ---
  {
    id: 'sam-wilson',
    name: 'Sam Wilson (Capitão América)',
    actor: 'Anthony Mackie',
    color: '#1e40af',
    secondaryColor: '#991b1b',
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRpHag3OKDoEgaqaMqgbDIZf4PYD4bujUsZm4NT9qTfaA&s=10',
    description: 'The new Captain America leading the Avengers into a new era.',
    skills: ['Vibranium Shield', 'Flight', 'Tactical Genius', 'Aerial Combat'],
    strengthLevel: 85,
    battleHistory: 'Fought alongside Steve Rogers, defeated the Flag Smashers, and assumed the mantle of Captain America.',
    epicBattle: 'The battle against the Flag Smashers in NYC.',
    team: 'Novos Vingadores'
  },
  {
    id: 'thor',
    name: 'Thor',
    actor: 'Chris Hemsworth',
    color: '#3b82f6',
    secondaryColor: '#ef4444',
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTRjFiPci7o_PTYo2z3NRWCJh8bweSo80Jt0k4GVf2ROQ&s=10',
    description: 'The God of Thunder and protector of the Nine Realms.',
    skills: ['Lightning Manipulation', 'Flight', 'Stormbreaker', 'God-like Strength'],
    strengthLevel: 98,
    battleHistory: 'Defeated Hela, faced Thanos, and traveled the galaxy with the Guardians.',
    epicBattle: 'The arrival in Wakanda during Infinity War.',
    team: 'Novos Vingadores'
  },
  {
    id: 'loki',
    name: 'Loki',
    actor: 'Tom Hiddleston',
    color: '#15803d',
    secondaryColor: '#facc15',
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTcwkFUiKtlfvW6gzJh3u9w65FtnfKy8u5hbUSrCvDTPQ&s=10',
    description: 'The God of Stories and guardian of the multiverse timeline.',
    skills: ['Illusion Projection', 'Magic', 'Temporal Manipulation', 'Shapeshifting'],
    strengthLevel: 90,
    battleHistory: 'From villain to hero, Loki now sits at the center of time.',
    epicBattle: 'Holding the timelines together at the end of time.',
    team: 'Novos Vingadores'
  },
  {
    id: 'shang-chi',
    name: 'Shang-Chi',
    actor: 'Simu Liu',
    color: '#991b1b',
    secondaryColor: '#facc15',
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTxSUn4T39tD-K315EAHgyabDjLqSm-Z6tJE6lPH774YQ&s=10',
    description: 'Master of Kung Fu and wielder of the legendary Ten Rings.',
    skills: ['Master Martial Artist', 'Ten Rings Manipulation', 'Chi Control', 'Acrobatics'],
    strengthLevel: 88,
    battleHistory: 'Defeated his father Wenwu and the Dweller-in-Darkness.',
    epicBattle: 'The final battle in Ta Lo.',
    team: 'Novos Vingadores'
  },
  {
    id: 'ant-man',
    name: 'Homem-Formiga',
    actor: 'Paul Rudd',
    color: '#ef4444',
    secondaryColor: '#1a1a1a',
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTZ9m8B5of_bLcocHWcbl3JBkm3sx2_QRKAJinkiLwNZQ&s=10',
    description: 'The size-shifting hero who explored the Quantum Realm.',
    skills: ['Size Manipulation', 'Insect Communication', 'Quantum Tech', 'Hand-to-Hand Combat'],
    strengthLevel: 82,
    battleHistory: 'Fought in Civil War, helped solve time travel, and faced Kang in the Quantum Realm.',
    epicBattle: 'The battle against Kang the Conqueror.',
    team: 'Novos Vingadores'
  },
  {
    id: 'falcon-joaquin',
    name: 'Falcon',
    actor: 'Joaquín Torres',
    color: '#15803d',
    secondaryColor: '#1a1a1a',
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSi0RxNlmSgQ9VyDmKWqcACIWegAoTnsofrHlR9WAimzA&s=10',
    description: 'The new Falcon, taking to the skies with Sam Wilson\'s original wings.',
    skills: ['Aerial Combat', 'Tech Integration', 'Reconnaissance', 'Agility'],
    strengthLevel: 75,
    battleHistory: 'Assisted Sam Wilson during the Flag Smasher crisis.',
    epicBattle: 'The final mission against the Flag Smashers.',
    team: 'Novos Vingadores'
  },
  {
    id: 'winter-soldier',
    name: 'Bucky Barnes',
    actor: 'Sebastian Stan',
    color: '#4b5563',
    secondaryColor: '#1a1a1a',
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSr1eD96fgMnGBzzFVByxHN0uqAJ48kC3hlQDkotSSGpA&s=10',
    description: 'The White Wolf, a super-soldier seeking redemption.',
    skills: ['Vibranium Arm', 'Super Strength', 'Expert Marksman', 'Master Combatant'],
    strengthLevel: 88,
    battleHistory: 'Fought in WWII, survived Hydra brainwashing, and helped save the world.',
    epicBattle: 'The battle against the Outriders in Wakanda.',
    team: 'Novos Vingadores'
  },

  // --- O Quarteto Fantástico ---
  {
    id: 'mr-fantastic',
    name: 'Reed Richards',
    actor: 'Pedro Pascal',
    color: '#1e40af',
    secondaryColor: '#ffffff',
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRphlS4jJx9lgfTKV4S8WOrG_deDc7Qb_JkzYfB_BSbPg&s=10',
    description: 'The smartest man alive and leader of the Fantastic Four.',
    skills: ['Elasticity', 'Genius Intellect', 'Scientific Mastery', 'Tactical Leadership'],
    strengthLevel: 85,
    battleHistory: 'Led the team against Galactus and Doctor Doom in their universe.',
    epicBattle: 'The first encounter with Galactus.',
    team: 'Quarteto Fantástico'
  },
  {
    id: 'invisible-woman',
    name: 'Sue Storm',
    actor: 'Vanessa Kirby',
    color: '#3b82f6',
    secondaryColor: '#ffffff',
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcROIpJynVlVIDG3dGaIgl2NW38BiltR9VZBblSa3ypHRw&s=10',
    description: 'The powerful heart of the Fantastic Four.',
    skills: ['Invisibility', 'Force Field Generation', 'Telekinesis', 'Strategic Thinking'],
    strengthLevel: 92,
    battleHistory: 'Protected the team and the world from cosmic threats.',
    epicBattle: 'Holding back the power of a collapsing star.',
    team: 'Quarteto Fantástico'
  },
  {
    id: 'human-torch',
    name: 'Johnny Storm',
    actor: 'Joseph Quinn',
    color: '#ea580c',
    secondaryColor: '#facc15',
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRIHFL77ZzWnf6xZb7GG_5GWT_nbqwCKaEUOQJtpmCakg&s=10',
    description: 'The hot-headed pilot with the power of fire.',
    skills: ['Pyrokinesis', 'Flight', 'Supernova Blast', 'Expert Pilot'],
    strengthLevel: 88,
    battleHistory: 'Fought alongside his family to save the 1960s from destruction.',
    epicBattle: 'Going Supernova to stop a cosmic invader.',
    team: 'Quarteto Fantástico'
  },
  {
    id: 'the-thing',
    name: 'Ben Grimm',
    actor: 'Ebon Moss-Bachrach',
    color: '#92400e',
    secondaryColor: '#1e3a8a',
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTcSMN4R1LSVMrIayHO-OVNIhaoMa61e_eyZn234ajn6g&s=10',
    description: 'The ever-loving blue-eyed Thing.',
    skills: ['Superhuman Strength', 'Invulnerability', 'Street Fighting', 'Indomitable Will'],
    strengthLevel: 95,
    battleHistory: 'The muscle of the Fantastic Four, never backing down from a fight.',
    epicBattle: 'The slugfest against a cosmic herald.',
    team: 'Quarteto Fantástico'
  },

  // --- X-Men ---
  {
    id: 'professor-x',
    name: 'Professor X',
    actor: 'Patrick Stewart',
    color: '#1e3a8a',
    secondaryColor: '#facc15',
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR7Adjct0x0_Lu6BGrBEHZ-hks-a29INI6hGJZJVOUDDw&s=10',
    description: 'The world\'s most powerful telepath and founder of the X-Men.',
    skills: ['Telepathy', 'Mind Control', 'Astral Projection', 'Genius Intellect'],
    strengthLevel: 94,
    battleHistory: 'Led the X-Men for decades and faced the Illuminati in another universe.',
    epicBattle: 'The mental duel with the Shadow King.',
    team: 'X-Men'
  },
  {
    id: 'magneto',
    name: 'Magneto',
    actor: 'Ian McKellen',
    color: '#7f1d1d',
    secondaryColor: '#4c1d95',
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRilahrQ83y4Mtb3z7euY9ltlKLueUe9_Y8aklupqhzDg&s=10',
    description: 'The Master of Magnetism and champion of mutantkind.',
    skills: ['Magnetokinesis', 'Magnetic Flight', 'Metallic Manipulation', 'Strategic Genius'],
    strengthLevel: 96,
    battleHistory: 'Fought for mutant rights through any means necessary.',
    epicBattle: 'Lifting the Golden Gate Bridge.',
    team: 'X-Men'
  },
  {
    id: 'cyclops',
    name: 'Ciclope',
    actor: 'James Marsden',
    color: '#1e3a8a',
    secondaryColor: '#facc15',
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRJOi4Lvfxoq_Wcx4w6UZrAR7oG9se_fVKeCcidY95KYw&s=10',
    description: 'The tactical leader of the X-Men with devastating optic blasts.',
    skills: ['Optic Blasts', 'Tactical Genius', 'Spatial Awareness', 'Leadership'],
    strengthLevel: 85,
    battleHistory: 'Led the team against Magneto and the Sentinels.',
    epicBattle: 'The battle on Liberty Island.',
    team: 'X-Men'
  },
  {
    id: 'beast',
    name: 'Fera',
    actor: 'Kelsey Grammer',
    color: '#1e40af',
    secondaryColor: '#ffffff',
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRzXZBGg90Ous8e0I68r_ApWn1QY0Gq7ZVHco_tXLvyyw&s=10',
    description: 'The brilliant blue-furred scientist and mutant diplomat.',
    skills: ['Superhuman Agility', 'Genius Intellect', 'Enhanced Strength', 'Prehensile Feet'],
    strengthLevel: 84,
    battleHistory: 'Served as a member of the X-Men and a representative for mutant affairs.',
    epicBattle: 'The final stand at Alcatraz.',
    team: 'X-Men'
  },
  {
    id: 'mystique',
    name: 'Mística',
    actor: 'Rebecca Romijn',
    color: '#1e3a8a',
    secondaryColor: '#ffffff',
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ25e1nulJQ3KtEaXpqlD5rr1Oc7gpUGGsTtwCojngj1Q&s=10',
    description: 'The shapeshifting mutant and master of infiltration.',
    skills: ['Shapeshifting', 'Master Martial Artist', 'Agility', 'Espionage'],
    strengthLevel: 78,
    battleHistory: 'Infiltrated the highest levels of government for the mutant cause.',
    epicBattle: 'The infiltration of the mutant cure facility.',
    team: 'X-Men'
  },
  {
    id: 'nightcrawler',
    name: 'Noturno',
    actor: 'Alan Cumming',
    color: '#1e3a8a',
    secondaryColor: '#4c1d95',
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ6Oq4-KkKhBPjP5jxEPuA2zxoRr9aC_ICBegNPdNHU4Q&s=10',
    description: 'The teleporting mutant with a heart of gold.',
    skills: ['Teleportation', 'Prehensile Tail', 'Agility', 'Wall-Crawling'],
    strengthLevel: 80,
    battleHistory: 'Infiltrated the White House and joined the X-Men to save his kind.',
    epicBattle: 'The White House infiltration sequence.',
    team: 'X-Men'
  },
  {
    id: 'gambit',
    name: 'Gambit',
    actor: 'Channing Tatum',
    color: '#4c1d95',
    secondaryColor: '#ea580c',
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSmM3638MLGGPN4ewWNURkle5zF7-asmxtUJBZ28_KUrA&s=10',
    description: 'The Ragin\' Cajun with the power to charge objects with kinetic energy.',
    skills: ['Kinetic Charging', 'Master Staff Fighter', 'Card Throwing', 'Agility'],
    strengthLevel: 86,
    battleHistory: 'Survived the Void and fought alongside Deadpool and Wolverine.',
    epicBattle: 'The battle against Cassandra Nova\'s army.',
    team: 'X-Men'
  },

  // --- Thunderbolts e Outros Aliados ---
  {
    id: 'yelena-belova',
    name: 'Yelena Belova',
    actor: 'Florence Pugh',
    color: '#4b5563',
    secondaryColor: '#15803d',
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT2Qc6_CC6pvTY6kMauPCGEQnNGrYeccPWomrVo4j8jHQ&s=10',
    description: 'The new Black Widow and a key member of the Thunderbolts.',
    skills: ['Master Assassin', 'Martial Arts', 'Widow\'s Bite', 'Sarcasm'],
    strengthLevel: 75,
    battleHistory: 'Helped take down the Red Room and confronted Clint Barton.',
    epicBattle: 'The battle at Rockefeller Center.',
    team: 'Thunderbolts e Aliados'
  },
  {
    id: 'red-guardian',
    name: 'Guardião Vermelho',
    actor: 'David Harbour',
    color: '#991b1b',
    secondaryColor: '#ffffff',
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQTIYAoy47j6nnjwPPaWePeU9YML174TYlkrMhrd_bTcw&s=10',
    description: 'Russia\'s super-soldier and father figure to the Widows.',
    skills: ['Super Strength', 'Durability', 'Combat Experience', 'Storytelling'],
    strengthLevel: 86,
    battleHistory: 'Fought during the Cold War and escaped a Russian gulag.',
    epicBattle: 'The escape from the Russian prison.',
    team: 'Thunderbolts e Aliados'
  },
  {
    id: 'us-agent',
    name: 'Agente Americano',
    actor: 'Wyatt Russell',
    color: '#1e3a8a',
    secondaryColor: '#991b1b',
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRyahJs-7WnwDwRNBSHsTpUnUBN_p8fn1V6EmarJkNyyA&s=10',
    description: 'John Walker, a soldier trying to live up to a legacy.',
    skills: ['Super Soldier Strength', 'Shield Combat', 'Tactical Training', 'Aggression'],
    strengthLevel: 87,
    battleHistory: 'Briefly served as Captain America before joining the Thunderbolts.',
    epicBattle: 'The fight against the Flag Smashers in the warehouse.',
    team: 'Thunderbolts e Aliados'
  },
  {
    id: 'sentry',
    name: 'Sentinela',
    actor: 'Lewis Pullman',
    color: '#facc15',
    secondaryColor: '#1e3a8a',
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTy6MNomis5VAdx1p6jOctpu8-6zrVwvqHPJ9YDXYvZ8A&s=10',
    description: 'The Golden Guardian with the power of a million exploding suns.',
    skills: ['Molecular Manipulation', 'Flight', 'Invulnerability', 'Energy Projection'],
    strengthLevel: 100,
    battleHistory: 'A new and mysterious power emerging in the MCU.',
    epicBattle: 'The first display of his true power.',
    team: 'Thunderbolts e Aliados'
  },
  {
    id: 'shuri',
    name: 'Pantera Negra',
    actor: 'Letitia Wright',
    color: '#1a1a1a',
    secondaryColor: '#4c1d95',
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTJZpcfTONXQEVesj4xk3DwhDvRgKF7kZNGKkWcuNwAdQ&s=10',
    description: 'The Queen of Wakanda and the new Black Panther.',
    skills: ['Vibranium Suit', 'Genius Intellect', 'Kinetic Energy Pulse', 'Martial Arts'],
    strengthLevel: 88,
    battleHistory: 'Defended Wakanda from Namor and the Talokanil.',
    epicBattle: 'The final duel with Namor.',
    team: 'Thunderbolts e Aliados'
  },
  {
    id: 'namor',
    name: 'Namor',
    actor: 'Tenoch Huerta',
    color: '#15803d',
    secondaryColor: '#facc15',
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQLRystM5x15HB6GomUrahgE53tgSIu8uV2FS3_cqTk6A&s=10',
    description: 'The Sub-Mariner and King of Talokan.',
    skills: ['Aquatic Adaptation', 'Flight (Ankle Wings)', 'Super Strength', 'Longevity'],
    strengthLevel: 96,
    battleHistory: 'Protected his underwater kingdom for centuries.',
    epicBattle: 'The invasion of Wakanda.',
    team: 'Thunderbolts e Aliados'
  },
  {
    id: 'scarlet-witch',
    name: 'Wanda Maximoff',
    actor: 'Elizabeth Olsen',
    color: '#991b1b',
    secondaryColor: '#4c1d95',
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ0TV-jpSYg77G-CEh6ZXNDFudrLzn3GJm-J3kMunhakw&s=10',
    description: 'The Scarlet Witch, wielder of Chaos Magic.',
    skills: ['Chaos Magic', 'Reality Warping', 'Telekinesis', 'Mind Control'],
    strengthLevel: 99,
    battleHistory: 'Fought Thanos, created Westview, and searched the multiverse.',
    epicBattle: 'The siege of Kamar-Taj.',
    team: 'Thunderbolts e Aliados'
  },
  {
    id: 'doctor-strange',
    name: 'Doutor Estranho',
    actor: 'Benedict Cumberbatch',
    color: '#7f1d1d',
    secondaryColor: '#1e3a8a',
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSPXuuRxWGbjRP-1dcM8EOoWjatsHWLqbtxc2Rowy3sxQ&s=10',
    description: 'The Master of the Mystic Arts.',
    skills: ['Eldritch Magic', 'Astral Projection', 'Dimensional Travel', 'Spellcasting'],
    strengthLevel: 96,
    battleHistory: 'Protected the Sanctum Sanctorum and fought across the multiverse.',
    epicBattle: 'The magical duel with Thanos on Titan.',
    team: 'Thunderbolts e Aliados'
  },
  {
    id: 'spider-man-tom',
    name: 'Homem-Aranha',
    actor: 'Tom Holland',
    color: '#ef4444',
    secondaryColor: '#1d4ed8',
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTZmNNe70dGmK9HbEWpIyTMbsFMVGxzQHVtEVH74HIzLQ&s=10',
    description: 'The friendly neighborhood hero, now forgotten by the world.',
    skills: ['Web-Shooters', 'Spider-Sense', 'Enhanced Agility', 'Wall-Crawling'],
    strengthLevel: 82,
    battleHistory: 'Fought alongside the Avengers and cured multiversal villains.',
    epicBattle: 'The Statue of Liberty fight.',
    team: 'Thunderbolts e Aliados'
  },
  {
    id: 'dr-doom',
    name: 'Doctor Doom',
    actor: 'Robert Downey Jr.',
    color: '#005a2b',
    secondaryColor: '#1a1a1a',
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTi41Oto-ADJSip86zK_sp2LOmTjXlI_Bo0htrZcxVsVA&s=10',
    description: 'The supreme ruler of Latveria and the new threat to the multiverse.',
    skills: ['Genius Intellect', 'Sorcery', 'Technopathy', 'Power Absorption'],
    strengthLevel: 95,
    battleHistory: 'Conquered Latveria and prepared for the multiversal collapse.',
    epicBattle: 'The Battle of Battleworld.',
    team: 'Antagonista'
  }
];

