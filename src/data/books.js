export const CATEGORIES = [
  { id: 'all', name: 'All Categories', icon: '📚' },
  { id: 'crime-thriller', name: 'Crime & Thriller', icon: '🕵️' },
  { id: 'motivation-selfhelp', name: 'Motivation & Growth', icon: '⚡' },
  { id: 'fiction', name: 'Literary Fiction', icon: '🖋️' },
  { id: 'sci-fi', name: 'Sci-Fi & Fantasy', icon: '🚀' },
  { id: 'philosophy', name: 'Philosophy & Mind', icon: '🏛️' },
  { id: 'technology', name: 'Technology & Code', icon: '💻' },
  { id: 'history', name: 'History & Biography', icon: '📜' },
  { id: 'art-design', name: 'Art & Architecture', icon: '🎨' },
];

export const BOOKS = [
  // =================== CRIME & THRILLER BOOKS (1-10) ===================
  {
    id: 'crime-1',
    title: 'The Silent Patient',
    author: 'Alex Michaelides',
    category: 'crime-thriller',
    price: 17.99,
    originalPrice: 24.99,
    rating: 4.8,
    reviewsCount: 920,
    stock: 15,
    featured: true,
    bestseller: true,
    newArrival: false,
    coverUrl: 'https://covers.openlibrary.org/b/isbn/9781250301697-L.jpg?default=false',
    coverImage: 'https://covers.openlibrary.org/b/isbn/9781250301697-L.jpg?default=false',
    description: 'Alicia Berenson shot her husband five times in the head, and then never spoke another word.',
    detailedDescription: 'Alicia Berenson’s life is seemingly perfect. A famous painter married to an in-demand fashion photographer, she lives in a grand house overlooking a park in one of London’s most desirable areas. One evening her husband Gabriel returns home late from a fashion shoot, and Alicia shoots him five times in the face, and then never speaks another word.',
    pages: 336,
    publisher: 'Celadon Books',
    publishedYear: 2019,
    isbn: '9781250301697',
    language: 'English',
    badge: 'Bestseller',
    samplePages: [
      {
        pageNumber: 1,
        chapter: 'Prologue: Alicia Berenson’s Diary',
        content: `July 14.\n\nI don’t know why I’m writing this. That’s not true. Maybe I do know, and I just don’t want to admit it to myself. I don’t even know what to call this thing—a diary, a journal, a confession? Gabriel thinks it might help me unwind. He bought this small clothbound notebook at an art shop in Soho. "Just write whatever comes into your head," he whispered this morning before kissing my temple.\n\nEverything in our home feels bright today. The sunlight pours across the wooden floorboards of the studio. Outside, Hampstead Heath stretches away into quiet green hills. Yet deep underneath, I feel an inexplicable cold. A shadow that won’t lift no matter how high the sun climbs.`
      },
      {
        pageNumber: 2,
        chapter: 'Chapter 1: The Psychotherapist',
        content: `Alicia was thirty-three years old when she killed her husband. They had been married for seven years. They were both artists—she was a painter and Gabriel was a well-known fashion photographer.\n\nGabriel arrived home late from a shoot on a scorching August evening. Twenty minutes later, neighbours reported hearing a succession of sharp gunshots. When the police arrived, Alicia was standing in the kitchen doorway. Gabriel was tied to a chair, his face ruined by lead. Alicia stood utterly motionless, the gun lying on the marble island beside a bottle of red wine. Since that horrific evening, Alicia has refused to utter a single syllable.`
      },
      {
        pageNumber: 3,
        chapter: 'Chapter 2: The Grove Facility',
        content: `I applied for the post at the Grove secure psychiatric clinic for one simple reason: I wanted to treat Alicia Berenson. Not for fame, and certainly not for money. I believed with all my heart that beneath that six-year silence was a woman desperate to speak to someone who could truly listen without judgement.\n\nWhen Dr. Diomedes led me through the double security doors into the high-dependency wing, the air felt thick with medicinal hum. In the central courtyard, sitting on a solitary bench beneath a sycamore tree, was Alicia.`
      }
    ],
    reviews: [
      { id: 1, user: 'Sarah Vance', rating: 5, date: '2024-02-10', comment: 'The psychological twist at the end knocked the wind out of me!' }
    ]
  },
  {
    id: 'crime-2',
    title: 'And Then There Were None',
    author: 'Agatha Christie',
    category: 'crime-thriller',
    price: 14.50,
    originalPrice: 18.00,
    rating: 4.9,
    reviewsCount: 1450,
    stock: 20,
    featured: true,
    bestseller: true,
    newArrival: false,
    coverUrl: 'https://covers.openlibrary.org/b/isbn/9780062073488-L.jpg?default=false',
    coverImage: 'https://covers.openlibrary.org/b/isbn/9780062073488-L.jpg?default=false',
    description: 'Ten strangers are lured to an isolated island mansion off the Devon coast, where a nursery rhyme begins.',
    detailedDescription: 'First, there were ten—a curious assortment of strangers summoned as weekend guests to a private island off the coast of Devon. Their host, an eccentric millionaire unknown to all of them, is nowhere to be found. All that the guests have in common is a wicked secret that none is willing to reveal.',
    pages: 272,
    publisher: 'William Morrow Paperbacks',
    publishedYear: 1939,
    isbn: '9780062073488',
    language: 'English',
    badge: 'Mystery Masterpiece',
    samplePages: [
      {
        pageNumber: 1,
        chapter: 'Chapter 1: The Journey to Soldier Island',
        content: `In the corner of a first-class smoking carriage, Mr. Justice Wargrave, lately retired from the bench, puffed at a cigar and ran an interested eye through the political news in The Times.\n\nHe laid the paper down and looked out of the window. They were speeding through Somerset. He glanced at his pocket watch. Another two hours to Oakbridge. His mind drifted back to the letter he had received from Constance Culmington. It was years since he had seen her. "Do come to Soldier Island," she had scribbled in her hurried, untidy hand. "Such a charming place, so unspoiled!"`
      },
      {
        pageNumber: 2,
        chapter: 'Chapter 2: The Ten Little Soldiers',
        content: `In the centre of the dining table stood a round glass stand. On it were ten little porcelain figures representing soldiers.\n\nOver the mantelpiece in each guest bedroom, framed in heavy oak, hung a quaint nursery rhyme:\n\n"Ten little soldier boys went out to dine;\nOne choked his little self and then there were nine.\nNine little soldier boys sat up very late;\nOne overslept himself and then there were eight..."\n\nVera Claythorne read the lines with a small shiver. Outside, the Devon sea began to churn in the twilight.`
      }
    ],
    reviews: [
      { id: 1, user: 'Arthur Conan', rating: 5, date: '2024-01-20', comment: 'The pinnacle of whodunit puzzle architecture.' }
    ]
  },
  {
    id: 'crime-3',
    title: 'The Girl with the Dragon Tattoo',
    author: 'Stieg Larsson',
    category: 'crime-thriller',
    price: 16.99,
    originalPrice: 22.00,
    rating: 4.7,
    reviewsCount: 1100,
    stock: 12,
    featured: false,
    bestseller: true,
    newArrival: false,
    coverUrl: 'https://covers.openlibrary.org/b/isbn/9780307949486-L.jpg?default=false',
    coverImage: 'https://covers.openlibrary.org/b/isbn/9780307949486-L.jpg?default=false',
    description: 'A forty-year-old disappearance, industrial secrets, and hacker prodigy Lisbeth Salander.',
    detailedDescription: 'Harriet Vanger, a scion of one of Sweden’s wealthiest families, disappeared forty years ago. Her aged uncle Henrik hires disgraced financial journalist Mikael Blomkvist and genius hacker Lisbeth Salander to uncover the truth.',
    pages: 480,
    publisher: 'Vintage Crime',
    publishedYear: 2005,
    isbn: '9780307949486',
    language: 'English',
    badge: 'Nordic Noir',
    samplePages: [
      {
        pageNumber: 1,
        chapter: 'Prologue: The Framed Flower',
        content: `The framed flower arrived every year on the first of November. It was always an unusual species, pressed between two panes of glass in a simple wooden frame.\n\nHenrik Vanger held the package with trembling hands. For forty-four years, this cruel, mocking reminder had surfaced without a sender address, postmarked from different corners of the globe. Harriet was sixteen when she vanished without a trace from the island of Hedeby. Whoever took her wanted Henrik to remember every single autumn.`
      },
      {
        pageNumber: 2,
        chapter: 'Chapter 1: Mikael Blomkvist in the Courtroom',
        content: `The courtroom of the Stockholm District Court was packed to the gills. The verdict was delivered in an emotionless drone by the chief judge: guilty of defamation against industrial magnate Hans-Erik Wennerström. Mikael Blomkvist looked down at his legal notepad, feeling the bitter sting of professional ruin. His magazine, Millennium, was hanging by a financial thread.`
      }
    ],
    reviews: [
      { id: 1, user: 'Karin Larsson', rating: 5, date: '2024-02-14', comment: 'Lisbeth Salander is an unforgettable, fierce heroine.' }
    ]
  },
  {
    id: 'crime-4',
    title: 'Gone Girl',
    author: 'Gillian Flynn',
    category: 'crime-thriller',
    price: 15.99,
    originalPrice: 20.00,
    rating: 4.6,
    reviewsCount: 880,
    stock: 9,
    featured: false,
    bestseller: true,
    newArrival: false,
    coverUrl: 'https://covers.openlibrary.org/b/isbn/9780307588371-L.jpg?default=false',
    coverImage: 'https://covers.openlibrary.org/b/isbn/9780307588371-L.jpg?default=false',
    description: 'On their fifth wedding anniversary, Nick Dunne’s beautiful wife Amy suddenly vanishes.',
    detailedDescription: 'On a warm summer morning in North Carthage, Missouri, it is Nick and Amy Dunne’s fifth wedding anniversary. Presents are being wrapped and reservations made when Nick’s clever and beautiful wife disappears from their rented McMansion on the Mississippi River.',
    pages: 432,
    publisher: 'Crown Publishing',
    publishedYear: 2012,
    isbn: '9780307588371',
    language: 'English',
    badge: 'Popular',
    samplePages: [
      {
        pageNumber: 1,
        chapter: 'Nick Dunne: The Day of the Anniversary',
        content: `When I think of my wife, I always think of her head. The shape of it. The first time I saw her, it was the back of the head I saw, and there was something lovely about it, the sleek golden hair gathered into a loose twist.\n\nI imagine opening her skull, unspooling her brain and sifting through it, trying to catch and pin down her thoughts: What are you thinking, Amy? The question I’ve asked most often during our marriage, if not out loud, if not to the person who could answer. What are you feeling? What have we done to each other?`
      },
      {
        pageNumber: 2,
        chapter: 'Amy Elliott Dunne: Diary Entry (Six Years Earlier)',
        content: `January 8, 2005.\n\nI’ve met a boy. A boy from Missouri. He wears rumpled corduroy jackets and has an easy, crooked grin that makes you forgive him before he’s even done anything wrong. In Brooklyn at a party full of sour intellectuals, he offered me an olive and asked if I believed in ghosts.`
      }
    ],
    reviews: []
  },
  {
    id: 'crime-5',
    title: 'In Cold Blood',
    author: 'Truman Capote',
    category: 'crime-thriller',
    price: 18.50,
    originalPrice: 23.00,
    rating: 4.8,
    reviewsCount: 740,
    stock: 11,
    featured: true,
    bestseller: false,
    newArrival: false,
    coverUrl: 'https://covers.openlibrary.org/b/isbn/9780679745587-L.jpg?default=false',
    coverImage: 'https://covers.openlibrary.org/b/isbn/9780679745587-L.jpg?default=false',
    description: 'The monumental true-crime masterpiece reconstructing the 1959 Clutter family murders in Holcomb, Kansas.',
    detailedDescription: 'On November 15, 1959, in the small town of Holcomb, Kansas, four members of the Clutter family were savagely murdered by blasts from a shotgun held a few inches from their faces. There was no apparent motive for the crime, and there were almost no clues.',
    pages: 343,
    publisher: 'Modern Library',
    publishedYear: 1966,
    isbn: '9780679745587',
    language: 'English',
    badge: 'True Crime Pioneer',
    samplePages: [
      {
        pageNumber: 1,
        chapter: 'The Last to See Them Alive',
        content: `The village of Holcomb stands on the high wheat plains of western Kansas, a lonesome area that other Kansans call "out there." Far over the horizon, the skies are limpid blue and the air holds a clean, prairie dryness.\n\nUntil one morning in mid-November of 1959, few Americans—in fact, few Kansans—had ever heard of Holcomb. It had no public park, no police department, only a school, a post office, and a cluster of weathered white houses bordering the railroad.`
      },
      {
        pageNumber: 2,
        chapter: 'The Clutter Homestead',
        content: `Herbert William Clutter was forty-eight years old, in first-rate physical condition, and widely respected throughout Finney County. He was known for his equitable treatment of farm hands, his teetotaling habits, and his immaculate fields of golden wheat. That evening, four shotgun shells were purchased in a nearby town for forty cents.`
      }
    ],
    reviews: []
  },
  {
    id: 'crime-6',
    title: 'The Hound of the Baskervilles',
    author: 'Sir Arthur Conan Doyle',
    category: 'crime-thriller',
    price: 12.99,
    originalPrice: 16.00,
    rating: 4.8,
    reviewsCount: 650,
    stock: 18,
    featured: false,
    bestseller: false,
    newArrival: false,
    coverUrl: 'https://covers.openlibrary.org/b/isbn/9780141439730-L.jpg?default=false',
    coverImage: 'https://covers.openlibrary.org/b/isbn/9780141439730-L.jpg?default=false',
    description: 'Sherlock Holmes and Dr. Watson investigate the curse of a spectral hound on the desolate Devonshire moors.',
    detailedDescription: 'The curse of the Baskerville family dates back to the English Civil War, when Sir Hugo Baskerville was slain by a hellish beast upon Dartmoor. When Sir Charles Baskerville is found dead with footprints of a gigantic hound nearby, Holmes enters the fog.',
    pages: 256,
    publisher: 'Penguin Classics',
    publishedYear: 1902,
    isbn: '9780141439730',
    language: 'English',
    badge: 'Sherlock Classic',
    samplePages: [
      {
        pageNumber: 1,
        chapter: 'Chapter 1: Mr. Sherlock Holmes',
        content: `Mr. Sherlock Holmes, who was usually very late in the mornings, save upon those not infrequent occasions when he was up all night, was seated at the breakfast table. I stood upon the hearth-rug and picked up the stick which our visitor had left behind him the night before.\n\n"Well, Watson, what do you make of it?" Holmes asked, his keen grey eyes fixed upon the ceiling.`
      },
      {
        pageNumber: 2,
        chapter: 'Chapter 2: The Curse of the Moor',
        content: `"A hound it was, Watson, but no hound that mortal eyes had ever seen. Fire burst from its open mouth, its eyes glowed with a smouldering glare, its muzzle and hackles were outlined in flickering flame. Never in the delirious dream of a disordered brain could anything more savage, more horrifying, more hellish be conceived."`
      }
    ],
    reviews: []
  },
  {
    id: 'crime-7',
    title: 'The Big Sleep',
    author: 'Raymond Chandler',
    category: 'crime-thriller',
    price: 15.00,
    originalPrice: 19.00,
    rating: 4.6,
    reviewsCount: 390,
    stock: 10,
    featured: false,
    bestseller: false,
    newArrival: true,
    coverUrl: 'https://covers.openlibrary.org/b/isbn/9780394758282-L.jpg?default=false',
    coverImage: 'https://covers.openlibrary.org/b/isbn/9780394758282-L.jpg?default=false',
    description: 'Private eye Philip Marlowe enters a tangled web of blackmail, murder, and high-society vice in 1930s LA.',
    detailedDescription: 'A dying millionaire hires private detective Philip Marlowe to handle the blackmailer of his wild daughter Carmen. Marlowe finds himself entangled in kidnapping, pornography, and murder in the rain-soaked underworld of Los Angeles.',
    pages: 231,
    publisher: 'Vintage Crime',
    publishedYear: 1939,
    isbn: '9780394758282',
    language: 'English',
    badge: 'Noir Landmark',
    samplePages: [
      {
        pageNumber: 1,
        chapter: 'Chapter 1: The Sternwood Greenhouse',
        content: `It was about eleven o’clock in the morning, mid October, with the sun not shining and a look of hard wet rain in the clearness of the foothills. I was wearing my powder-blue suit, with dark blue shirt, tie and display handkerchief, black brogues, black wool socks with dark blue clocks on them. I was neat, clean, shaved and sober, and I didn’t care who knew it. I was everything the well-dressed private detective ought to be. I was calling on four million dollars.`
      },
      {
        pageNumber: 2,
        chapter: 'Chapter 2: General Sternwood',
        content: `The orchids smelled like boiling cabbage. In the middle of the greenhouse, wrapped in blankets like a mummy, sat General Sternwood. His white eyes looked at me without blinking. "I like to see people drink, Marlowe," the old man wheezed. "It reminds me of having blood in my veins."`
      }
    ],
    reviews: []
  },
  {
    id: 'crime-8',
    title: 'Shutter Island',
    author: 'Dennis Lehane',
    category: 'crime-thriller',
    price: 16.50,
    originalPrice: 21.00,
    rating: 4.7,
    reviewsCount: 520,
    stock: 13,
    featured: false,
    bestseller: false,
    newArrival: false,
    coverUrl: 'https://covers.openlibrary.org/b/isbn/9780062068415-L.jpg?default=false',
    coverImage: 'https://covers.openlibrary.org/b/isbn/9780062068415-L.jpg?default=false',
    description: 'US Marshal Teddy Daniels arrives at Ashecliffe Hospital for the Criminally Insane during a hurricane.',
    detailedDescription: 'The year is 1954. U.S. Marshal Teddy Daniels and his new partner Chuck Aule arrive at Ashecliffe Hospital for the Criminally Insane on Shutter Island. A patient has escaped from a locked room, and a massive hurricane cuts the island off from the mainland.',
    pages: 384,
    publisher: 'HarperTorch',
    publishedYear: 2003,
    isbn: '9780062068415',
    language: 'English',
    badge: 'Psych Thriller',
    samplePages: [
      {
        pageNumber: 1,
        chapter: 'Prologue: The Ferry',
        content: `The ferry emerged from the fog like a phantom ship cutting through leaden swells. Teddy leaned against the railing, his stomach heaving with seasickness. In the distance rose the sheer granite walls of Shutter Island, crowned by the medieval fortress of Ashecliffe Hospital.`
      },
      {
        pageNumber: 2,
        chapter: 'Chapter 1: The Missing Patient',
        content: `"Rachel Solando walked straight out of a locked cell with barred windows," Dr. Cawley said, passing a pair of white tea cups. "She had no shoes, no jacket, and no keys. It is as though she melted through the granite walls." Outside, the first drops of the gale struck the glass.`
      }
    ],
    reviews: []
  },
  {
    id: 'crime-9',
    title: 'The Girl on the Train',
    author: 'Paula Hawkins',
    category: 'crime-thriller',
    price: 15.25,
    originalPrice: 19.99,
    rating: 4.5,
    reviewsCount: 680,
    stock: 14,
    featured: false,
    bestseller: false,
    newArrival: false,
    coverUrl: 'https://covers.openlibrary.org/b/isbn/9781594634024-L.jpg?default=false',
    coverImage: 'https://covers.openlibrary.org/b/isbn/9781594634024-L.jpg?default=false',
    description: 'Rachel takes the same commuter train every morning. Then she witnesses something shocking.',
    detailedDescription: 'Rachel catches the same commuter train every morning. She knows it will wait at the same signal each time, looking down at a row of trackside homes. She’s even started to feel she knows the people who live in one of them. Then she sees something shocking.',
    pages: 336,
    publisher: 'Riverhead Books',
    publishedYear: 2015,
    isbn: '9781594634024',
    language: 'English',
    badge: '',
    samplePages: [
      {
        pageNumber: 1,
        chapter: 'Rachel: July 5, 2013',
        content: `She’s buried beneath a silver birch tree, down toward the old train tracks, her grave marked with a cairn. Not more than a little pile of stones, really. I didn’t want to draw attention to her, but I couldn’t leave her with no marker at all.`
      },
      {
        pageNumber: 2,
        chapter: 'The 8:04 Commuter Train',
        content: `The train comes to a halt right by the signal. I look into the backyard of number 15. I call them Jess and Jason. In my imagination they are blissful, golden people who laugh at breakfast. But today, someone else is standing on their terrace.`
      }
    ],
    reviews: []
  },
  {
    id: 'crime-10',
    title: 'Red Dragon',
    author: 'Thomas Harris',
    category: 'crime-thriller',
    price: 17.50,
    originalPrice: 22.00,
    rating: 4.8,
    reviewsCount: 590,
    stock: 8,
    featured: false,
    bestseller: false,
    newArrival: true,
    coverUrl: 'https://covers.openlibrary.org/b/isbn/9780425228227-L.jpg?default=false',
    coverImage: 'https://covers.openlibrary.org/b/isbn/9780425228227-L.jpg?default=false',
    description: 'FBI profiler Will Graham comes out of retirement to catch the Tooth Fairy with Hannibal Lecter’s help.',
    detailedDescription: 'A serial killer known as the Tooth Fairy is butchering entire families during full moons. FBI agent Will Graham, who caught the cannibalistic Dr. Hannibal Lecter at terrible personal cost, must enter Lecter’s prison cell once more.',
    pages: 464,
    publisher: 'Berkley',
    publishedYear: 1981,
    isbn: '9780425228227',
    language: 'English',
    badge: 'Classic Thriller',
    samplePages: [
      {
        pageNumber: 1,
        chapter: 'Chapter 1: The Beach at Marathon',
        content: `Jack Crawford came down the beach in the late afternoon. Will Graham was repairing an outboard motor under the palm trees. He wiped the grease from his palms, seeing Crawford’s silhouette against the surf, and knew his peace was finished.`
      },
      {
        pageNumber: 2,
        chapter: 'Chapter 2: Baltimore State Hospital',
        content: `Dr. Lecter sat at his small table, drawing the Piazza della Signoria from memory on butcher paper. His red eyes glinted in the dim light of the corridor. "Will," he said softly, "how pleasant of you to visit. Do you smell of boat oil or dread?"`
      }
    ],
    reviews: []
  },

  // =================== MOTIVATION & GROWTH BOOKS (11-20) ===================
  {
    id: 'mot-1',
    title: 'Atomic Habits',
    author: 'James Clear',
    category: 'motivation-selfhelp',
    price: 19.99,
    originalPrice: 27.00,
    rating: 4.9,
    reviewsCount: 2100,
    stock: 25,
    featured: true,
    bestseller: true,
    newArrival: false,
    coverUrl: 'https://covers.openlibrary.org/b/isbn/9780735211292-L.jpg?default=false',
    coverImage: 'https://covers.openlibrary.org/b/isbn/9780735211292-L.jpg?default=false',
    description: 'An easy and proven way to build good habits and break bad ones with compounding 1% gains.',
    detailedDescription: 'No matter your goals, Atomic Habits offers a proven framework for improving every day. James Clear, one of the world’s leading experts on habit formation, reveals practical strategies that will teach you exactly how to form good habits, break bad ones, and master the tiny behaviors that lead to remarkable results.',
    pages: 320,
    publisher: 'Avery',
    publishedYear: 2018,
    isbn: '9780735211292',
    language: 'English',
    badge: '#1 Global Bestseller',
    samplePages: [
      {
        pageNumber: 1,
        chapter: 'Fundamentals: Why Tiny Changes Make a Big Difference',
        content: `The fate of British Cycling changed one day in 2003. The organization had endured nearly one hundred years of mediocrity. In fact, a top European manufacturer refused to sell bikes to the team because they were afraid it would hurt sales if other professionals saw the British using their gear.\n\nThen they hired Dave Brailsford. What made Brailsford different was his relentless commitment to a strategy he called "the aggregation of marginal gains." The whole principle came from the idea that if you broke down everything you could think of that goes into riding a bike, and then improved it by just 1 percent, you would get a significant increase when you put them all together.`
      },
      {
        pageNumber: 2,
        chapter: 'The Compounding Power of 1%',
        content: `It is so easy to overestimate the importance of one defining moment and underestimate the value of making small improvements on a daily basis. Too often, we convince ourselves that massive success requires massive action.\n\nMeanwhile, improving by 1 percent isn't particularly notable—sometimes it isn't even noticeable—but it can be far more meaningful, especially in the long run. The math is simple: if you can get 1 percent better each day for one year, you’ll end up thirty-seven times better by the time you’re done.`
      },
      {
        pageNumber: 3,
        chapter: 'The Four Laws of Behavior Change',
        content: `To build a habit that sticks:\n\n1. The 1st Law (Cue): Make it obvious.\n2. The 2nd Law (Craving): Make it attractive.\n3. The 3rd Law (Response): Make it easy.\n4. The 4th Law (Reward): Make it satisfying.\n\nInversion: to break a bad habit, make it invisible, unattractive, difficult, and unsatisfying.`
      }
    ],
    reviews: [
      { id: 1, user: 'Marcus Thorne', rating: 5, date: '2024-03-01', comment: 'Life-changing clarity. My daily routine was completely rebuilt.' }
    ]
  },
  {
    id: 'mot-2',
    title: 'Deep Work: Rules for Focused Success',
    author: 'Cal Newport',
    category: 'motivation-selfhelp',
    price: 18.50,
    originalPrice: 24.00,
    rating: 4.8,
    reviewsCount: 880,
    stock: 16,
    featured: true,
    bestseller: true,
    newArrival: false,
    coverUrl: 'https://covers.openlibrary.org/b/isbn/9781455586691-L.jpg?default=false',
    coverImage: 'https://covers.openlibrary.org/b/isbn/9781455586691-L.jpg?default=false',
    description: 'Master the superpower of distraction-free concentration to produce elite cognitive value.',
    detailedDescription: 'Deep work is the ability to focus without distraction on a cognitively demanding task. It’s a skill that allows you to quickly master complicated information and produce better results in less time. Deep work will make you better at what you do and provide the sense of true fulfillment that comes from craftsmanship.',
    pages: 304,
    publisher: 'Grand Central Publishing',
    publishedYear: 2016,
    isbn: '9781455586691',
    language: 'English',
    badge: 'Essential Productivity',
    samplePages: [
      {
        pageNumber: 1,
        chapter: 'Introduction: The Deep Work Hypothesis',
        content: `Deep Work: Professional activities performed in a state of distraction-free concentration that push your cognitive capabilities to their limit. These efforts create new value, improve your skill, and are hard to replicate.\n\nShallow Work: Noncognitively demanding, logistical-style tasks, often performed while distracted. These efforts tend not to create much new value in the world and are easy to replicate.`
      },
      {
        pageNumber: 2,
        chapter: 'The Law of Productivity',
        content: `High-Quality Work Produced = (Time Spent) x (Intensity of Focus).\n\nIf you work with fragments of your attention constantly interrupted by notifications, emails, and chat messages, your intensity score plummets. Two hours of undivided deep focus routinely outperforms eight hours of fragmented shallow busyness.`
      }
    ],
    reviews: []
  },
  {
    id: 'mot-3',
    title: "Can't Hurt Me: Master Your Mind",
    author: 'David Goggins',
    category: 'motivation-selfhelp',
    price: 19.50,
    originalPrice: 25.00,
    rating: 4.9,
    reviewsCount: 1600,
    stock: 22,
    featured: false,
    bestseller: true,
    newArrival: false,
    coverUrl: 'https://covers.openlibrary.org/b/isbn/9781544512280-L.jpg?default=false',
    coverImage: 'https://covers.openlibrary.org/b/isbn/9781544512280-L.jpg?default=false',
    description: 'From poverty and obesity to Navy SEAL and ultramarathon champion: the 40% rule of mental toughness.',
    detailedDescription: 'For David Goggins, childhood was a nightmare—poverty, prejudice, and physical abuse colored his days and haunted his nights. But through self-discipline, mental toughness, and hard work, Goggins transformed himself from a depressed, overweight young man into a U.S. Armed Forces icon and one of the world’s top endurance athletes.',
    pages: 364,
    publisher: 'Lioncrest Publishing',
    publishedYear: 2018,
    isbn: '9781544512280',
    language: 'English',
    badge: 'Grit & Willpower',
    samplePages: [
      {
        pageNumber: 1,
        chapter: 'Chapter 1: I Should Have Been a Statistic',
        content: `You are in danger of living a life so comfortable and soft, that you will die without ever realizing your true potential.\n\nI was born into poverty, beaten until my skin tore, and by the age of twenty-four I weighed nearly three hundred pounds, working as an overnight exterminator spraying cockroaches in Steakhouse restaurants for a thousand dollars a month. That was my life until the morning I saw a Navy SEAL recruitment special on television.`
      },
      {
        pageNumber: 2,
        chapter: 'The 40% Rule',
        content: `When your mind is telling you that you are done, that you are completely exhausted and can’t take another step, you are actually only at 40 percent of your capacity. That is the governor in your brain kicking in to protect you from pain. If you learn to silence that inner voice, the remaining 60 percent becomes available.`
      }
    ],
    reviews: []
  },
  {
    id: 'mot-4',
    title: 'The Psychology of Money',
    author: 'Morgan Housel',
    category: 'motivation-selfhelp',
    price: 17.00,
    originalPrice: 22.00,
    rating: 4.9,
    reviewsCount: 1250,
    stock: 18,
    featured: true,
    bestseller: true,
    newArrival: false,
    coverUrl: 'https://covers.openlibrary.org/b/isbn/9780857197689-L.jpg?default=false',
    coverImage: 'https://covers.openlibrary.org/b/isbn/9780857197689-L.jpg?default=false',
    description: 'Timeless lessons on wealth, greed, and happiness—doing well with money isn’t about what you know, it’s about behavior.',
    detailedDescription: 'Doing well with money isn’t necessarily about what you know. It’s about how you behave. And behavior is hard to teach, even to really smart people. Money—investing, personal finance, and business decisions—is typically taught as a math-based field, where data and formulas tell us exactly what to do. But in the real world, people make financial decisions at the dinner table.',
    pages: 256,
    publisher: 'Harriman House',
    publishedYear: 2020,
    isbn: '9780857197689',
    language: 'English',
    badge: 'Financial Wisdom',
    samplePages: [
      {
        pageNumber: 1,
        chapter: 'Introduction: The Greatest Show on Earth',
        content: `Ronald James Read was an American philanthropist, investor, janitor, and gas station attendant. He fixed cars at a service station for 25 years and swept floors at JCPenney for 17 years. When he died in 2014 at age 92, the humble rural Vermont man made international headlines: he left $6 million to his local library and hospital.\n\nHow did a janitor accumulate $8 million? He saved what little he could and invested it in blue-chip stocks, then waited for decades while compound interest did the heavy lifting.`
      },
      {
        pageNumber: 2,
        chapter: 'Freedom: Controlling Your Time',
        content: `The highest form of wealth is the ability to wake up every morning and say, "I can do whatever I want today."\n\nMore than your salary, more than the size of your house, more than the prestige of your job, control over doing what you want, when you want to, with the people you want to, is the broadest lifestyle variable that makes people happy.`
      }
    ],
    reviews: []
  },
  {
    id: 'mot-5',
    title: 'Mindset: The New Psychology of Success',
    author: 'Carol S. Dweck',
    category: 'motivation-selfhelp',
    price: 16.00,
    originalPrice: 20.00,
    rating: 4.7,
    reviewsCount: 710,
    stock: 14,
    featured: false,
    bestseller: false,
    newArrival: false,
    coverUrl: 'https://covers.openlibrary.org/b/isbn/9780345472328-L.jpg?default=false',
    coverImage: 'https://covers.openlibrary.org/b/isbn/9780345472328-L.jpg?default=false',
    description: 'How our conscious and unconscious beliefs about ability shape our relationships, business, and fulfillment.',
    detailedDescription: 'World-renowned Stanford University psychologist Carol S. Dweck, Ph.D., discovered a simple but groundbreaking idea: the power of mindset. In this brilliant book, she shows how success in school, work, sports, the arts, and almost every area of human endeavor can be dramatically influenced by whether we cultivate a fixed or growth mindset.',
    pages: 320,
    publisher: 'Ballantine Books',
    publishedYear: 2006,
    isbn: '9780345472328',
    language: 'English',
    badge: 'Growth Mindset',
    samplePages: [
      {
        pageNumber: 1,
        chapter: 'Chapter 1: The Mindsets',
        content: `For thirty years, my research has shown that the view you adopt for yourself profoundly affects the way you lead your life.\n\nBelieving that your qualities are carved in stone—the fixed mindset—creates an urgency to prove yourself over and over. If you have only a certain amount of intelligence, a certain personality, and a certain moral character—well, then you’d better prove that you have a healthy dose of them.`
      },
      {
        pageNumber: 2,
        chapter: 'The Growth Mindset',
        content: `There’s another mindset in which these traits are not simply a hand you’re dealt and have to live with. In this mindset, the hand you’re dealt is just the starting point for development. This growth mindset is based on the belief that your basic qualities are things you can cultivate through your efforts, your strategies, and help from others.`
      }
    ],
    reviews: []
  },
  {
    id: 'mot-6',
    title: 'Thinking in Bets: Making Smarter Decisions',
    author: 'Annie Duke',
    category: 'motivation-selfhelp',
    price: 18.00,
    originalPrice: 23.00,
    rating: 4.6,
    reviewsCount: 430,
    stock: 11,
    featured: false,
    bestseller: false,
    newArrival: true,
    coverUrl: 'https://covers.openlibrary.org/b/isbn/9780735216358-L.jpg?default=false',
    coverImage: 'https://covers.openlibrary.org/b/isbn/9780735216358-L.jpg?default=false',
    description: 'Former World Series of Poker champion shares mental models to navigate uncertainty, luck, and probability.',
    detailedDescription: 'In Super Bowl XLIX, Pete Carroll called a pass play on second-and-goal from the one-yard line. The pass was intercepted, and the Seahawks lost. Pundits called it the worst play call in NFL history. But was it? Annie Duke explains how separating decision quality from outcome quality is the master skill of strategic thinking.',
    pages: 288,
    publisher: 'Portfolio',
    publishedYear: 2018,
    isbn: '9780735216358',
    language: 'English',
    badge: 'Decision Science',
    samplePages: [
      {
        pageNumber: 1,
        chapter: 'Chapter 1: Life is Poker, Not Chess',
        content: `Chess contains no hidden information and very little luck. If you lose at chess, it is almost always because your opponent made better moves. Poker, by contrast, is a game of incomplete information and uncertainty. You can make the mathematically best decision possible and still lose your stack on the river card.`
      },
      {
        pageNumber: 2,
        chapter: 'Resulting: The Cognitive Trap',
        content: `"Resulting" is our tendency to equate the quality of a decision directly with the quality of its outcome. Did you drive home drunk without crashing? That doesn’t mean driving drunk was a good decision. A high-quality decision can produce a bad outcome due to variance, and a terrible decision can occasionally yield a lucky victory.`
      }
    ],
    reviews: []
  },
  {
    id: 'mot-7',
    title: 'Essentialism: The Disciplined Pursuit of Less',
    author: 'Greg McKeown',
    category: 'motivation-selfhelp',
    price: 17.50,
    originalPrice: 22.50,
    rating: 4.8,
    reviewsCount: 640,
    stock: 15,
    featured: false,
    bestseller: false,
    newArrival: false,
    coverUrl: 'https://covers.openlibrary.org/b/isbn/9780804137386-L.jpg?default=false',
    coverImage: 'https://covers.openlibrary.org/b/isbn/9780804137386-L.jpg?default=false',
    description: 'Not about getting more things done—it’s about getting only the right things done.',
    detailedDescription: 'Have you ever found yourself stretched too thin? Do you simultaneously feel overworked and underutilized? Are you often busy but not productive? The Way of the Essentialist isn’t about getting more done in less time. It’s about getting only the right things done.',
    pages: 272,
    publisher: 'Crown Business',
    publishedYear: 2014,
    isbn: '9780804137386',
    language: 'English',
    badge: 'Popular',
    samplePages: [
      {
        pageNumber: 1,
        chapter: 'Chapter 1: The Essentialist Paradox',
        content: `If you don’t prioritize your life, someone else will.\n\nThe word "priority" came into the English language in the 1400s. It was singular. It meant the prior or first thing. It stayed singular for the next five hundred years. Only in the 1900s did we pluralize the term and start talking about "priorities." Illogically, we reasoned that by changing the word we could bend reality.`
      },
      {
        pageNumber: 2,
        chapter: 'The Power of the Graceful "No"',
        content: `An Essentialist recognizes that saying yes to any nonessential commitment is implicitly saying no to their highest contribution. A clear, compassionate refusal protects what truly matters.`
      }
    ],
    reviews: []
  },
  {
    id: 'mot-8',
    title: 'Grit: The Power of Passion and Perseverance',
    author: 'Angela Duckworth',
    category: 'motivation-selfhelp',
    price: 16.50,
    originalPrice: 21.00,
    rating: 4.7,
    reviewsCount: 580,
    stock: 12,
    featured: false,
    bestseller: false,
    newArrival: false,
    coverUrl: 'https://covers.openlibrary.org/b/isbn/9781501111105-L.jpg?default=false',
    coverImage: 'https://covers.openlibrary.org/b/isbn/9781501111105-L.jpg?default=false',
    description: 'Pioneering psychologist shows that secret to outstanding achievement is not talent, but grit.',
    detailedDescription: 'Drawing on her own powerful story as the daughter of a scientist who frequently noted her lack of “genius,” Angela Duckworth describes her eye-opening stints in teaching, business consulting, and neuroscience that led to her hypothesis about what really drives success: not genius, but a unique combination of passion and long-term perseverance.',
    pages: 368,
    publisher: 'Scribner',
    publishedYear: 2016,
    isbn: '9781501111105',
    language: 'English',
    badge: '',
    samplePages: [
      {
        pageNumber: 1,
        chapter: 'Chapter 1: Showing Up',
        content: `By the time you reach West Point, you’ve survived an arduous admissions process. Yet every year, during the grueling first summer training known as "Beast Barracks," dozens of talented cadets drop out. The single metric that predicted who stayed wasn’t SAT scores or athletic ability—it was Grit.`
      },
      {
        pageNumber: 2,
        chapter: 'The Two Equations of Achievement',
        content: `Talent x Effort = Skill.\nSkill x Effort = Achievement.\n\nNotice that effort counts twice. Talent determines how rapidly your skills improve when you invest effort. But achievement is what happens when you take your acquired skills and apply continuous effort.`
      }
    ],
    reviews: []
  },
  {
    id: 'mot-9',
    title: 'The Obstacle Is the Way',
    author: 'Ryan Holiday',
    category: 'motivation-selfhelp',
    price: 15.50,
    originalPrice: 19.99,
    rating: 4.8,
    reviewsCount: 790,
    stock: 20,
    featured: true,
    bestseller: true,
    newArrival: false,
    coverUrl: 'https://covers.openlibrary.org/b/isbn/9781591846352-L.jpg?default=false',
    coverImage: 'https://covers.openlibrary.org/b/isbn/9781591846352-L.jpg?default=false',
    description: 'The timeless art of turning trials into triumph, drawing from ancient Stoic resilience.',
    detailedDescription: 'The impediment to action advances action. What stands in the way becomes the way. Marcus Aurelius immortalized this maxim nineteen centuries ago. Ryan Holiday demonstrates how legendary leaders—from Marcus Aurelius to Steve Jobs—applied Stoicism to overcome seemingly impossible adversity.',
    pages: 224,
    publisher: 'Portfolio',
    publishedYear: 2014,
    isbn: '9781591846352',
    language: 'English',
    badge: 'Stoic Classic',
    samplePages: [
      {
        pageNumber: 1,
        chapter: 'Introduction: The Stoic Blueprint',
        content: `In the year 170 AD, in a tent on the front lines of the Marcomannic Wars, the Roman emperor Marcus Aurelius sat alone by lamplight. He wrote to himself:\n\n"The mind adapts and converts to its own purposes the obstacle to our acting. The impediment to action advances action. What stands in the way becomes the way."`
      },
      {
        pageNumber: 2,
        chapter: 'Discipline of Perception',
        content: `Nothing either good or bad exists without our judgment of it. There is the event itself, and there is the story we tell ourselves about what it means. When you master your perception, obstacles lose their power to intimidate you.`
      }
    ],
    reviews: []
  },
  {
    id: 'mot-10',
    title: 'Make Your Bed: Little Things That Change Your Life',
    author: 'Admiral William H. McRaven',
    category: 'motivation-selfhelp',
    price: 13.99,
    originalPrice: 17.00,
    rating: 4.8,
    reviewsCount: 820,
    stock: 19,
    featured: false,
    bestseller: false,
    newArrival: false,
    coverUrl: 'https://covers.openlibrary.org/b/isbn/9781455570249-L.jpg?default=false',
    coverImage: 'https://covers.openlibrary.org/b/isbn/9781455570249-L.jpg?default=false',
    description: '10 principles learned from Navy SEAL training that will help you change yourself and the world.',
    detailedDescription: 'On May 17, 2014, Admiral William H. McRaven addressed the graduating class of the University of Texas at Austin. Taking inspiration from the university’s slogan, “What starts here changes the world,” he shared the ten principles he learned during Navy Seal training.',
    pages: 144,
    publisher: 'Grand Central Publishing',
    publishedYear: 2017,
    isbn: '9781455570249',
    language: 'English',
    badge: 'Inspirational',
    samplePages: [
      {
        pageNumber: 1,
        chapter: 'Rule 1: Start Your Day with a Task Completed',
        content: `If you make your bed every morning, you will have accomplished the first task of the day. It will give you a small sense of pride, and it will encourage you to do another task, and another, and another. By the end of the day, that one task completed will have turned into many tasks completed.`
      },
      {
        pageNumber: 2,
        chapter: 'Rule 2: You Cannot Paddle the Boat Alone',
        content: `Find someone to help you paddle. No one gets through SEAL training, or life, by themselves. You need crewmates who will dig their oars deep when the seas turn rough.`
      }
    ],
    reviews: []
  },

  // =================== LITERARY FICTION (21-26) ===================
  {
    id: 'fic-1',
    title: 'The Shadow of the Wind',
    author: 'Carlos Ruiz Zafón',
    category: 'fiction',
    price: 18.99,
    originalPrice: 24.99,
    rating: 4.8,
    reviewsCount: 342,
    stock: 14,
    featured: true,
    bestseller: true,
    newArrival: false,
    coverUrl: 'https://covers.openlibrary.org/b/isbn/9780143034902-L.jpg?default=false',
    coverImage: 'https://covers.openlibrary.org/b/isbn/9780143034902-L.jpg?default=false',
    description: 'A mesmerizing gothic mystery set in post-war Barcelona about the Cemetery of Forgotten Books.',
    detailedDescription: 'Barcelona, 1945: A city slowly heals from its war wounds. Daniel, an antiquarian book dealer’s son who mourns the loss of his mother, finds solace in a mysterious book entitled The Shadow of the Wind, by one Julián Carax.',
    pages: 487,
    publisher: 'Penguin Classics',
    publishedYear: 2001,
    isbn: '9780143034902',
    language: 'English',
    badge: 'Bestseller',
    samplePages: [
      {
        pageNumber: 1,
        chapter: 'The Cemetery of Forgotten Books',
        content: `I still remember the day my father took me to the Cemetery of Forgotten Books for the first time. The spiral of mist drifted along the cobblestones of the Calle del Arco del Teatro.\n\n"Daniel, what you are about to see today you must not tell anyone," my father whispered as he unlocked the heavy carved wooden door.`
      },
      {
        pageNumber: 2,
        chapter: 'The Choice',
        content: `"According to tradition, the first time someone visits this sanctuary, he must choose one book, whichever he likes, and adopt it, making sure that it will never disappear, so long as he is alive." I walked among the endless towers of leather and parchment until my fingers brushed a crimson spine.`
      }
    ],
    reviews: []
  },
  {
    id: 'fic-2',
    title: 'The Midnight Library',
    author: 'Matt Haig',
    category: 'fiction',
    price: 15.99,
    originalPrice: 20.00,
    rating: 4.7,
    reviewsCount: 680,
    stock: 19,
    featured: true,
    bestseller: true,
    newArrival: false,
    coverUrl: 'https://covers.openlibrary.org/b/isbn/9780525559474-L.jpg?default=false',
    coverImage: 'https://covers.openlibrary.org/b/isbn/9780525559474-L.jpg?default=false',
    description: 'Between life and death there is a magical library where every book offers a chance to try another life.',
    detailedDescription: 'Somewhere out beyond the edge of the universe there is a library that contains an infinite number of books, each one the story of another reality. Nora Seed finds herself faced with the possibility of changing her life for a new one.',
    pages: 304,
    publisher: 'Viking',
    publishedYear: 2020,
    isbn: '9780525559474',
    language: 'English',
    badge: 'Popular',
    samplePages: [
      {
        pageNumber: 1,
        chapter: 'Nineteen Years Before She Decided to Die',
        content: `Nineteen years before she decided to die, Nora Seed sat in the warmth of the small school library at Hazeldene School in the town of Bedford. She stared at a chess board. Mrs. Elm, the librarian with salt-and-pepper hair, moved a pawn forward.`
      },
      {
        pageNumber: 2,
        chapter: 'The Midnight Shelves',
        content: `The library went on forever. High green shelves arched into a twilight ceiling. Every spine was a shade of olive, emerald, and forest. "Between life and death, Nora, lies this place," Mrs. Elm explained with a kind smile. "Every book is a life you could have lived."`
      }
    ],
    reviews: []
  },
  {
    id: 'fic-3',
    title: 'A Gentleman in Moscow',
    author: 'Amor Towles',
    category: 'fiction',
    price: 17.50,
    originalPrice: 22.00,
    rating: 4.8,
    reviewsCount: 460,
    stock: 14,
    featured: false,
    bestseller: true,
    newArrival: false,
    coverUrl: 'https://covers.openlibrary.org/b/isbn/9780670026197-L.jpg?default=false',
    coverImage: 'https://covers.openlibrary.org/b/isbn/9780670026197-L.jpg?default=false',
    description: 'A charming Russian aristocrat sentenced to spend his life inside the luxurious Hotel Metropol.',
    detailedDescription: 'In 1922, Count Alexander Rostov is deemed an unrepentant aristocrat by a Bolshevik tribunal, and is sentenced to house arrest in the Metropol, a grand hotel across the street from the Kremlin.',
    pages: 480,
    publisher: 'Viking',
    publishedYear: 2016,
    isbn: '9780670026197',
    language: 'English',
    badge: 'Bestseller',
    samplePages: [
      {
        pageNumber: 1,
        chapter: '1922: The Tribunal',
        content: `At half past six on the twenty-first of June 1922, when Count Alexander Ilyich Rostov was escorted through the Kremlin gates onto Red Square, the air was cool and filled with the scent of lilacs.`
      },
      {
        pageNumber: 2,
        chapter: 'The Grand Hotel Metropol',
        content: `If a man is not master of his circumstances, he must at least master himself. The Count surveyed his new attic quarters with supreme nonchalance, hung his grandfather’s portrait, and asked the bellboy for a pot of freshly brewed Ceylon tea.`
      }
    ],
    reviews: []
  },
  {
    id: 'fic-4',
    title: 'Klara and the Sun',
    author: 'Kazuo Ishiguro',
    category: 'fiction',
    price: 16.99,
    originalPrice: 22.00,
    rating: 4.6,
    reviewsCount: 195,
    stock: 11,
    featured: false,
    bestseller: false,
    newArrival: true,
    coverUrl: 'https://covers.openlibrary.org/b/isbn/9780593318171-L.jpg?default=false',
    coverImage: 'https://covers.openlibrary.org/b/isbn/9780593318171-L.jpg?default=false',
    description: 'A luminous, tender tale of love and artificial companionship through the eyes of an Artificial Friend.',
    detailedDescription: 'Here is the story of Klara, an Artificial Friend with outstanding observational qualities, who, from her place in the store, watches carefully the behavior of those who come in to browse.',
    pages: 320,
    publisher: 'Knopf',
    publishedYear: 2021,
    isbn: '9780593318171',
    language: 'English',
    badge: 'New',
    samplePages: [
      {
        pageNumber: 1,
        chapter: 'Part One: The Store Window',
        content: `When we were new, Rosa and I sat in the alcove mid-way into the store. From there, we could see the street outside, and the Sun nourishing the buildings with his golden light.`
      },
      {
        pageNumber: 2,
        chapter: 'Meeting Josie',
        content: `Josie was pale and walked with a slight hitch in her hip. She stopped right outside our glass, her eyes wide, and pressed her hand against the pane. "Hello," she said quietly. That was the day I made my silent promise.`
      }
    ],
    reviews: []
  },
  {
    id: 'fic-5',
    title: 'All the Light We Cannot See',
    author: 'Anthony Doerr',
    category: 'fiction',
    price: 18.25,
    originalPrice: 23.00,
    rating: 4.9,
    reviewsCount: 890,
    stock: 17,
    featured: false,
    bestseller: true,
    newArrival: false,
    coverUrl: 'https://covers.openlibrary.org/b/isbn/9781476746586-L.jpg?default=false',
    coverImage: 'https://covers.openlibrary.org/b/isbn/9781476746586-L.jpg?default=false',
    description: 'A blind French girl and a German orphan boy whose paths collide in occupied Saint-Malo.',
    detailedDescription: 'Marie-Laure lives in Paris near the Museum of Natural History, where her father works. When she is twelve, the Nazis occupy Paris and father and daughter flee to the walled citadel of Saint-Malo.',
    pages: 544,
    publisher: 'Scribner',
    publishedYear: 2014,
    isbn: '9781476746586',
    language: 'English',
    badge: 'Pulitzer Winner',
    samplePages: [
      {
        pageNumber: 1,
        chapter: 'Zero: August 1944',
        content: `At dusk they pour from the sky. They blow across the ramparts, turn sideways along streets, flutter into the alleys. Leaflets in French, English, and German: "Urgent message to the inhabitants of Saint-Malo. Evacuate immediately into open country."`
      },
      {
        pageNumber: 2,
        chapter: 'The Model of the City',
        content: `Marie-Laure runs her fingertips over the tiny wooden chimneys and miniature stone walls. Her father carved the entire neighborhood in miniature so she could navigate Saint-Malo without eyes.`
      }
    ],
    reviews: []
  },
  {
    id: 'fic-6',
    title: 'One Hundred Years of Solitude',
    author: 'Gabriel García Márquez',
    category: 'fiction',
    price: 17.00,
    originalPrice: 21.50,
    rating: 4.8,
    reviewsCount: 950,
    stock: 12,
    featured: false,
    bestseller: false,
    newArrival: false,
    coverUrl: 'https://covers.openlibrary.org/b/isbn/9780060883287-L.jpg?default=false',
    coverImage: 'https://covers.openlibrary.org/b/isbn/9780060883287-L.jpg?default=false',
    description: 'The monumental saga of the Buendía family and the mythical Colombian village of Macondo.',
    detailedDescription: 'One of the twentieth century’s most enduring works, One Hundred Years of Solitude tells the story of the rise and fall, birth and death of the mythical town of Macondo through the history of the Buendía family.',
    pages: 417,
    publisher: 'Harper & Row',
    publishedYear: 1967,
    isbn: '9780060883287',
    language: 'English',
    badge: 'Masterpiece',
    samplePages: [
      {
        pageNumber: 1,
        chapter: 'Chapter 1: The Firing Squad',
        content: `Many years later, as he faced the firing squad, Colonel Aureliano Buendía was to remember that distant afternoon when his father took him to discover ice. At that time Macondo was a village of twenty adobe houses, built on the bank of a river of clear water that ran along a bed of polished stones, which were white and enormous, like prehistoric eggs.`
      },
      {
        pageNumber: 2,
        chapter: 'The Gypsies of Melquíades',
        content: `Every year during the month of March a family of ragged gypsies would set up their tents near the village, and with a great uproar of pipes and kettledrums they would display new inventions. First they brought the magnet.`
      }
    ],
    reviews: []
  },

  // =================== SCI-FI & FANTASY (27-32) ===================
  {
    id: 'sci-1',
    title: 'Dune: Deluxe Collector Edition',
    author: 'Frank Herbert',
    category: 'sci-fi',
    price: 29.99,
    originalPrice: 38.00,
    rating: 4.9,
    reviewsCount: 840,
    stock: 12,
    featured: true,
    bestseller: true,
    newArrival: false,
    coverUrl: 'https://covers.openlibrary.org/b/isbn/9780441013593-L.jpg?default=false',
    coverImage: 'https://covers.openlibrary.org/b/isbn/9780441013593-L.jpg?default=false',
    description: 'Set on the desert planet Arrakis, Dune is the epic tale of Paul Atreides and the spice melange.',
    detailedDescription: 'Frank Herbert’s masterpiece—a triumph of the imagination and one of the bestselling science fiction novels of all time. Set on the desert planet Arrakis, Dune is the story of the boy Paul Atreides.',
    pages: 688,
    publisher: 'Ace Books',
    publishedYear: 1965,
    isbn: '9780441013593',
    language: 'English',
    badge: 'Featured',
    samplePages: [
      {
        pageNumber: 1,
        chapter: 'Book One: Dune',
        content: `A beginning is the time for taking the most delicate care that the balances are correct. This every sister of the Bene Gesserit knows. To begin your study of the life of Muad’Dib, then, take care that you first place him in his time: born in the 57th year of the Padishah Emperor, Shaddam IV.`
      },
      {
        pageNumber: 2,
        chapter: 'The Gom Jabbar',
        content: `"What’s in the box?"\n"Pain," she said.\nPaul placed his right hand into the shadow. The old woman held the poisoned needle an inch from his jugular. "A human can hold his hand in the trap and endure pain to preserve his life. An animal gnaws off its own limb. Now, let us see what you are."`
      }
    ],
    reviews: []
  },
  {
    id: 'sci-2',
    title: 'Project Hail Mary',
    author: 'Andy Weir',
    category: 'sci-fi',
    price: 22.50,
    originalPrice: 27.99,
    rating: 4.9,
    reviewsCount: 910,
    stock: 16,
    featured: true,
    bestseller: true,
    newArrival: false,
    coverUrl: 'https://covers.openlibrary.org/b/isbn/9780593135204-L.jpg?default=false',
    coverImage: 'https://covers.openlibrary.org/b/isbn/9780593135204-L.jpg?default=false',
    description: 'A lone astronaut must solve an extinction-level cosmic scientific puzzle to save Earth.',
    detailedDescription: 'Ryland Grace is the sole survivor on a desperate, last-chance mission—and if he fails, humanity and the earth itself are doomed. Except right now, he doesn’t know that. He can’t even remember his own name.',
    pages: 496,
    publisher: 'Ballantine Books',
    publishedYear: 2021,
    isbn: '9780593135204',
    language: 'English',
    badge: 'Bestseller',
    samplePages: [
      {
        pageNumber: 1,
        chapter: 'Chapter 1: Two Plus Two',
        content: `"What’s two plus two?"\nSomething about the question bugs me. I don’t know why. I don’t even know who is asking it. I try to open my eyes, but my eyelids feel like lead.`
      },
      {
        pageNumber: 2,
        chapter: 'Memory Awakening',
        content: `The computer voice rings out again in the sterile white cylinder: "Please state your name."\nMy name. Right. I have one of those. I look down at my hands. Three fingers on each side of the medical monitor are taped. And beside me are two dead crewmates.`
      }
    ],
    reviews: []
  },
  {
    id: 'sci-3',
    title: 'Neuromancer',
    author: 'William Gibson',
    category: 'sci-fi',
    price: 14.99,
    originalPrice: 18.00,
    rating: 4.6,
    reviewsCount: 310,
    stock: 15,
    featured: false,
    bestseller: false,
    newArrival: false,
    coverUrl: 'https://covers.openlibrary.org/b/isbn/9780441569595-L.jpg?default=false',
    coverImage: 'https://covers.openlibrary.org/b/isbn/9780441569595-L.jpg?default=false',
    description: 'The Hugo, Nebula, and Philip K. Dick Award-winning cyberpunk novel that predicted cyberspace.',
    detailedDescription: 'The sky above the port was the color of television, tuned to a dead channel. Case had been the sharpest data-thief in the business, until he stole from the wrong people.',
    pages: 288,
    publisher: 'Ace',
    publishedYear: 1984,
    isbn: '9780441569595',
    language: 'English',
    badge: 'Sci-Fi Classic',
    samplePages: [
      {
        pageNumber: 1,
        chapter: 'Chiba City Blues',
        content: `The sky above the port was the color of television, tuned to a dead channel.\n\n"It’s not like I’m using," Case heard someone say, as he shouldered his way through the crowd around the door of the Chatsubo. "It’s like my body’s developed this massive drug deficiency."`
      },
      {
        pageNumber: 2,
        chapter: 'The Matrix Defined',
        content: `Cyberspace. A consensual hallucination experienced daily by billions of legitimate operators, in every nation... A graphic representation of data abstracted from banks of every computer in the human system. Unthinkable complexity. Lines of light ranged in the nonspace of the mind.`
      }
    ],
    reviews: []
  },
  {
    id: 'sci-4',
    title: 'Hyperion',
    author: 'Dan Simmons',
    category: 'sci-fi',
    price: 18.00,
    originalPrice: 23.00,
    rating: 4.8,
    reviewsCount: 395,
    stock: 10,
    featured: false,
    bestseller: false,
    newArrival: false,
    coverUrl: 'https://covers.openlibrary.org/b/isbn/9780553283686-L.jpg?default=false',
    coverImage: 'https://covers.openlibrary.org/b/isbn/9780553283686-L.jpg?default=false',
    description: 'On the eve of armageddon, seven pilgrims set out for the Time Tombs on Hyperion.',
    detailedDescription: 'On the world called Hyperion, beyond the reach of galactic law, waits a creature called the Shrike. There are those who worship it. There are those who fear it.',
    pages: 482,
    publisher: 'Spectra',
    publishedYear: 1989,
    isbn: '9780553283686',
    language: 'English',
    badge: 'Hugo Winner',
    samplePages: [
      {
        pageNumber: 1,
        chapter: 'Prologue: The Hegemony Consul',
        content: `The Hegemony Consul sat on the balcony of his ebony spaceship and played Rachmaninoff’s Prelude in C-sharp Minor on an ancient Steinway while great, green, saurian things surged in the bracken swamps below.`
      },
      {
        pageNumber: 2,
        chapter: 'The Valley of the Time Tombs',
        content: `The Shrike was not of flesh. It was three meters of quicksilver, chrome, and thorns. It moved backward against the tides of entropy, and where it stepped, time bleed into the sand.`
      }
    ],
    reviews: []
  },
  {
    id: 'sci-5',
    title: 'The Three-Body Problem',
    author: 'Cixin Liu',
    category: 'sci-fi',
    price: 17.50,
    originalPrice: 22.00,
    rating: 4.7,
    reviewsCount: 780,
    stock: 13,
    featured: false,
    bestseller: true,
    newArrival: false,
    coverUrl: 'https://covers.openlibrary.org/b/isbn/9780765382030-L.jpg?default=false',
    coverImage: 'https://covers.openlibrary.org/b/isbn/9780765382030-L.jpg?default=false',
    description: 'Set against China’s Cultural Revolution, a secret military project sends signals into deep space.',
    detailedDescription: 'Set against the backdrop of China’s Cultural Revolution, a secret military project sends signals into space to establish contact with aliens. An alien civilization on the brink of destruction captures the signal and plans to invade Earth.',
    pages: 400,
    publisher: 'Tor Books',
    publishedYear: 2014,
    isbn: '9780765382030',
    language: 'English',
    badge: 'Hugo Award Winner',
    samplePages: [
      {
        pageNumber: 1,
        chapter: 'Part I: Red Coast Base',
        content: `China, 1967. The Red Guard rallies tore through Beijing. Ye Wenjie stood before the platform watching her father, a professor of theoretical physics, beaten for teaching relativity.`
      },
      {
        pageNumber: 2,
        chapter: 'The Universe Flickers',
        content: `Wang Miao stared at the cosmic microwave background radiation receiver. The numbers weren’t random noise. They were blinking on and off in synchronized pulses. The universe was flickering like a dying neon sign.`
      }
    ],
    reviews: []
  },
  {
    id: 'sci-6',
    title: 'Fahrenheit 451',
    author: 'Ray Bradbury',
    category: 'sci-fi',
    price: 14.00,
    originalPrice: 18.00,
    rating: 4.7,
    reviewsCount: 620,
    stock: 21,
    featured: false,
    bestseller: false,
    newArrival: false,
    coverUrl: 'https://covers.openlibrary.org/b/isbn/9781451673319-L.jpg?default=false',
    coverImage: 'https://covers.openlibrary.org/b/isbn/9781451673319-L.jpg?default=false',
    description: 'Guy Montag is a fireman whose job is to burn books, until he meets a girl who dares to think.',
    detailedDescription: 'Guy Montag is a fireman. In his world, where television rules and literature is on the brink of extinction, firemen start fires rather than put them out. His job is to destroy the most illegal of commodities: books.',
    pages: 256,
    publisher: 'Simon & Schuster',
    publishedYear: 1953,
    isbn: '9781451673319',
    language: 'English',
    badge: 'Dystopian Landmark',
    samplePages: [
      {
        pageNumber: 1,
        chapter: 'The Hearth and the Salamander',
        content: `It was a pleasure to burn.\n\nIt was a special pleasure to see things eaten, to see things blackened and changed. With the brass nozzle in his fists, with this great python spitting its venomous kerosene upon the world, the blood pounded in his head.`
      },
      {
        pageNumber: 2,
        chapter: 'Clarisse McClellan',
        content: `"Do you ever read any of the books you burn?" she asked.\nHe laughed. "That’s against the law!"\n"Oh. Of course." She walked beside him under the autumn moonlight. "Did you know that once upon a time, firemen put fires out instead of starting them?"`
      }
    ],
    reviews: []
  },

  // =================== PHILOSOPHY & MIND (33-38) ===================
  {
    id: 'phil-1',
    title: 'Meditations: Annotated Edition',
    author: 'Marcus Aurelius',
    category: 'philosophy',
    price: 15.50,
    originalPrice: 19.99,
    rating: 4.7,
    reviewsCount: 289,
    stock: 22,
    featured: false,
    bestseller: true,
    newArrival: false,
    coverUrl: 'https://covers.openlibrary.org/b/isbn/9780812968255-L.jpg?default=false',
    coverImage: 'https://covers.openlibrary.org/b/isbn/9780812968255-L.jpg?default=false',
    description: 'Timeless Stoic reflections on wisdom, duty, serenity, and mental resilience by Rome’s philosopher emperor.',
    detailedDescription: 'Written in Greek by the only Roman emperor who was also a philosopher, without any intention of publication, the Meditations of Marcus Aurelius offer a remarkable series of challenging spiritual reflections.',
    pages: 304,
    publisher: 'Modern Library',
    publishedYear: 2002,
    isbn: '9780812968255',
    language: 'English',
    badge: 'Sale',
    samplePages: [
      {
        pageNumber: 1,
        chapter: 'Book Two: On the River Gran',
        content: `When you wake up in the morning, tell yourself: The people I deal with today will be meddling, ungrateful, arrogant, dishonest, jealous, and surly. They are like this because they cannot distinguish good from evil.`
      },
      {
        pageNumber: 2,
        chapter: 'Inner Citadel',
        content: `People look for retreats for themselves, in the country, by the coast, or in the hills. There is nowhere that a person can find a more peaceful and trouble-free retreat than in his own mind.`
      }
    ],
    reviews: []
  },
  {
    id: 'phil-2',
    title: 'Man’s Search for Meaning',
    author: 'Viktor E. Frankl',
    category: 'philosophy',
    price: 14.50,
    originalPrice: 18.00,
    rating: 4.9,
    reviewsCount: 750,
    stock: 25,
    featured: true,
    bestseller: true,
    newArrival: false,
    coverUrl: 'https://covers.openlibrary.org/b/isbn/9780807014295-L.jpg?default=false',
    coverImage: 'https://covers.openlibrary.org/b/isbn/9780807014295-L.jpg?default=false',
    description: 'Psychiatrist Viktor Frankl’s immortal memoir of surviving Auschwitz and discovering logotherapy.',
    detailedDescription: 'Psychiatrist Viktor Frankl’s memoir has riveted generations of readers with its descriptions of life in Nazi death camps and its lessons for spiritual survival.',
    pages: 184,
    publisher: 'Beacon Press',
    publishedYear: 2006,
    isbn: '9780807014295',
    language: 'English',
    badge: 'Essential',
    samplePages: [
      {
        pageNumber: 1,
        chapter: 'Part One: Experiences in a Concentration Camp',
        content: `We who lived in concentration camps can remember the men who walked through the huts comforting others, giving away their last piece of bread. They may have been few in number, but they offer sufficient proof that everything can be taken from a man but one thing: the last of the human freedoms—to choose one’s attitude in any given set of circumstances.`
      },
      {
        pageNumber: 2,
        chapter: 'The Will to Meaning',
        content: `Those who have a 'why' to live, can bear with almost any 'how'. When we are no longer able to change a situation, we are challenged to change ourselves.`
      }
    ],
    reviews: []
  },
  {
    id: 'phil-3',
    title: 'Thinking, Fast and Slow',
    author: 'Daniel Kahneman',
    category: 'philosophy',
    price: 20.00,
    originalPrice: 26.00,
    rating: 4.7,
    reviewsCount: 540,
    stock: 20,
    featured: false,
    bestseller: true,
    newArrival: false,
    coverUrl: 'https://covers.openlibrary.org/b/isbn/9780374533557-L.jpg?default=false',
    coverImage: 'https://covers.openlibrary.org/b/isbn/9780374533557-L.jpg?default=false',
    description: 'Nobel laureate explains the two cognitive systems that drive the way we think and choose.',
    detailedDescription: 'Daniel Kahneman, the renowned psychologist and winner of the Nobel Prize in Economics, takes us on a groundbreaking tour of the mind and explains the two systems that drive the way we think.',
    pages: 512,
    publisher: 'Farrar, Straus and Giroux',
    publishedYear: 2011,
    isbn: '9780374533557',
    language: 'English',
    badge: 'Popular',
    samplePages: [
      {
        pageNumber: 1,
        chapter: 'Two Systems',
        content: `System 1 operates automatically and quickly, with little or no effort and no sense of voluntary control. System 2 allocates attention to the effortful mental operations that demand it, including complex computations.`
      },
      {
        pageNumber: 2,
        chapter: 'Heuristics and Biases',
        content: `A bat and ball cost $1.10. The bat costs one dollar more than the ball. How much does the ball cost? For most people, System 1 shouts 10 cents. But a moment of System 2 calculation reveals the ball costs 5 cents.`
      }
    ],
    reviews: []
  },
  {
    id: 'phil-4',
    title: 'Beyond Good and Evil',
    author: 'Friedrich Nietzsche',
    category: 'philosophy',
    price: 13.99,
    originalPrice: 17.50,
    rating: 4.4,
    reviewsCount: 160,
    stock: 8,
    featured: false,
    bestseller: false,
    newArrival: false,
    coverUrl: 'https://covers.openlibrary.org/b/isbn/9780140449235-L.jpg?default=false',
    coverImage: 'https://covers.openlibrary.org/b/isbn/9780140449235-L.jpg?default=false',
    description: 'A dramatic critique of traditional Western morality, dogma, truth, and philosophical prejudice.',
    detailedDescription: 'In Beyond Good and Evil, Nietzsche accused past philosophers of lacking critical sense and blindly accepting dogmatic premises in their consideration of morality.',
    pages: 240,
    publisher: 'Penguin Classics',
    publishedYear: 1886,
    isbn: '9780140449235',
    language: 'English',
    badge: '',
    samplePages: [
      {
        pageNumber: 1,
        chapter: 'On the Prejudices of Philosophers',
        content: `The will to truth, which is to tempt us to many a hazardous enterprise, that celebrated truthfulness of which all philosophers have hitherto spoken with respect: what questions has this will to truth not laid before us!`
      },
      {
        pageNumber: 2,
        chapter: 'Aphorisms',
        content: `He who fights with monsters might take care lest he thereby become a monster. And if you gaze long into an abyss, the abyss also gazes into you.`
      }
    ],
    reviews: []
  },
  {
    id: 'phil-5',
    title: 'Letters from a Stoic',
    author: 'Lucius Annaeus Seneca',
    category: 'philosophy',
    price: 14.99,
    originalPrice: 18.50,
    rating: 4.8,
    reviewsCount: 420,
    stock: 16,
    featured: false,
    bestseller: false,
    newArrival: true,
    coverUrl: 'https://covers.openlibrary.org/b/isbn/9780140442106-L.jpg?default=false',
    coverImage: 'https://covers.openlibrary.org/b/isbn/9780140442106-L.jpg?default=false',
    description: 'Seneca’s warm, wise epistles to Lucilius on the shortness of life, friendship, and calm.',
    detailedDescription: 'For several years of his life, the Roman statesman and philosopher Seneca was the adviser to Emperor Nero. In his celebrated Epistulae Morales, he gives counsel on confronting grief, wealth, poverty, and mortality.',
    pages: 256,
    publisher: 'Penguin Classics',
    publishedYear: 1969,
    isbn: '9780140442106',
    language: 'English',
    badge: 'Stoic Wisdom',
    samplePages: [
      {
        pageNumber: 1,
        chapter: 'Letter I: On Saving Time',
        content: `Greetings from Seneca to his friend Lucilius. Continue to act thus, my dear Lucilius—set yourself free for your own sake; gather and save your time, which till lately has been forced from you, or filched away, or has merely slipped through your hands.`
      },
      {
        pageNumber: 2,
        chapter: 'On the Shortness of Life',
        content: `It is not that we have a short time to live, but that we waste a lot of it. Life is long enough, and a sufficiently generous estimate has been given to us for the highest achievements if it were all well invested.`
      }
    ],
    reviews: []
  },
  {
    id: 'phil-6',
    title: 'The Republic',
    author: 'Plato',
    category: 'philosophy',
    price: 15.00,
    originalPrice: 19.00,
    rating: 4.6,
    reviewsCount: 310,
    stock: 12,
    featured: false,
    bestseller: false,
    newArrival: false,
    coverUrl: 'https://covers.openlibrary.org/b/isbn/9780140455113-L.jpg?default=false',
    coverImage: 'https://covers.openlibrary.org/b/isbn/9780140455113-L.jpg?default=false',
    description: 'Socrates interrogates justice, the ideal city-state, the Philosopher King, and the Allegory of the Cave.',
    detailedDescription: 'Plato’s masterwork on justice, political philosophy, metaphysics, and moral virtue. Through dialogues featuring Socrates, it examines what makes a just human being and a just society.',
    pages: 416,
    publisher: 'Penguin Classics',
    publishedYear: 2007,
    isbn: '9780140455113',
    language: 'English',
    badge: 'Foundational',
    samplePages: [
      {
        pageNumber: 1,
        chapter: 'Book VII: The Allegory of the Cave',
        content: `And now, I said, let me show in a figure how far our nature is enlightened or unenlightened: Behold! human beings living in an underground cave, which has a mouth open towards the light and reaching all along the cave; here they have been from their childhood, and have their legs and necks chained so that they cannot move, and can only see before them.`
      },
      {
        pageNumber: 2,
        chapter: 'Shadows of Reality',
        content: `To them, I said, the truth would be literally nothing but the shadows of the images. And if one were released and compelled suddenly to stand up and turn his neck round and walk and look towards the light, he would suffer sharp pains.`
      }
    ],
    reviews: []
  },

  // =================== TECHNOLOGY & CODE (39-44) ===================
  {
    id: 'tech-1',
    title: 'Designing Data-Intensive Applications',
    author: 'Martin Kleppmann',
    category: 'technology',
    price: 44.99,
    originalPrice: 49.99,
    rating: 4.9,
    reviewsCount: 512,
    stock: 9,
    featured: true,
    bestseller: true,
    newArrival: false,
    coverUrl: 'https://covers.openlibrary.org/b/isbn/9781449373320-L.jpg?default=false',
    coverImage: 'https://covers.openlibrary.org/b/isbn/9781449373320-L.jpg?default=false',
    description: 'The definitive guide to the architecture of modern scalable, reliable, and maintainable systems.',
    detailedDescription: 'Data is at the center of many challenges in system design today. Difficult issues need to be figured out, such as scalability, consistency, reliability, efficiency, and maintainability.',
    pages: 616,
    publisher: "O'Reilly Media",
    publishedYear: 2017,
    isbn: '9781449373320',
    language: 'English',
    badge: 'Popular',
    samplePages: [
      {
        pageNumber: 1,
        chapter: 'Reliable, Scalable, and Maintainable Applications',
        content: `Many applications today are data-intensive, as opposed to compute-intensive. Raw CPU power is rarely a limiting factor for these applications—bigger problems are usually the amount of data, the complexity of data, and the speed at which it is changing.`
      },
      {
        pageNumber: 2,
        chapter: 'Reliability Defined',
        content: `Reliability roughly means "continuing to work correctly, even when things go wrong." The things that can go wrong are called faults, and systems that anticipate faults and can cope with them are called fault-tolerant or resilient.`
      }
    ],
    reviews: []
  },
  {
    id: 'tech-2',
    title: 'Clean Code: A Handbook of Agile Craft',
    author: 'Robert C. Martin',
    category: 'technology',
    price: 38.50,
    originalPrice: 45.00,
    rating: 4.5,
    reviewsCount: 620,
    stock: 5,
    featured: false,
    bestseller: false,
    newArrival: false,
    coverUrl: 'https://covers.openlibrary.org/b/isbn/9780132350884-L.jpg?default=false',
    coverImage: 'https://covers.openlibrary.org/b/isbn/9780132350884-L.jpg?default=false',
    description: 'Essential software engineering practices to write robust, readable, and elegant code.',
    detailedDescription: 'Even bad code can function. But if code isn’t clean, it can bring a development organization to its knees.',
    pages: 464,
    publisher: 'Prentice Hall',
    publishedYear: 2008,
    isbn: '9780132350884',
    language: 'English',
    badge: 'Low Stock',
    samplePages: [
      {
        pageNumber: 1,
        chapter: 'Meaningful Names',
        content: `Names are everywhere in software. We name our variables, our functions, our arguments, classes, and packages. Because we do so much of it, we’d better do it well.\n\nThe name of a variable, function, or class, should answer all the big questions. It should tell you why it exists, what it does, and how it is used. If a name requires a comment, then the name does not reveal its intent.`
      },
      {
        pageNumber: 2,
        chapter: 'Small Functions',
        content: `The first rule of functions is that they should be small. The second rule of functions is that they should be smaller than that. Functions should do one thing. They should do it well. They should do it only.`
      }
    ],
    reviews: []
  },
  {
    id: 'tech-3',
    title: 'The Pragmatic Programmer: 20th Anniv.',
    author: 'David Thomas, Andrew Hunt',
    category: 'technology',
    price: 42.00,
    originalPrice: 48.00,
    rating: 4.8,
    reviewsCount: 390,
    stock: 7,
    featured: false,
    bestseller: true,
    newArrival: false,
    coverUrl: 'https://covers.openlibrary.org/b/isbn/9780135957059-L.jpg?default=false',
    coverImage: 'https://covers.openlibrary.org/b/isbn/9780135957059-L.jpg?default=false',
    description: 'Timeless career insights, pragmatic philosophies, and practical coding excellence.',
    detailedDescription: 'The Pragmatic Programmer illustrates the best approaches and major pitfalls of many different aspects of software development.',
    pages: 352,
    publisher: 'Addison-Wesley',
    publishedYear: 2019,
    isbn: '9780135957059',
    language: 'English',
    badge: 'Popular',
    samplePages: [
      {
        pageNumber: 1,
        chapter: 'A Pragmatic Philosophy',
        content: `Care About Your Craft. Why spend your life developing software unless you care about doing it well?\n\nThink! About Your Work. Turn off the autopilot and take control. Constantly critique and appraise your work.`
      },
      {
        pageNumber: 2,
        chapter: 'Software Entropy: Broken Windows',
        content: `Don't leave "broken windows" (bad designs, wrong decisions, or poor code) unrepaired. Fix each one as soon as it is discovered. One broken window left unrepaired for any substantial length of time instills into the inhabitants of the building a sense of abandonment.`
      }
    ],
    reviews: []
  },
  {
    id: 'tech-4',
    title: 'Refactoring: Improving Existing Code',
    author: 'Martin Fowler',
    category: 'technology',
    price: 46.50,
    originalPrice: 52.00,
    rating: 4.8,
    reviewsCount: 275,
    stock: 6,
    featured: false,
    bestseller: false,
    newArrival: true,
    coverUrl: 'https://covers.openlibrary.org/b/isbn/9780134757599-L.jpg?default=false',
    coverImage: 'https://covers.openlibrary.org/b/isbn/9780134757599-L.jpg?default=false',
    description: 'The quintessential catalog of code smells and refactoring recipes, updated for modern JavaScript.',
    detailedDescription: 'For more than twenty years, experienced programmers worldwide have relied on Martin Fowler’s Refactoring to improve the design of existing code and enhance software maintainability.',
    pages: 448,
    publisher: 'Addison-Wesley',
    publishedYear: 2018,
    isbn: '9780134757599',
    language: 'English',
    badge: 'New Edition',
    samplePages: [
      {
        pageNumber: 1,
        chapter: 'What is Refactoring?',
        content: `Refactoring is the process of changing a software system in such a way that it does not alter the external behavior of the code yet improves its internal structure. It is a disciplined way to clean up code that minimizes the chances of introducing bugs.`
      },
      {
        pageNumber: 2,
        chapter: 'When to Refactor',
        content: `The Rule of Three: The first time you do something, you just do it. The second time you do something similar, you wince at having to repeat yourself, but you do it anyway. The third time you do something similar, you refactor.`
      }
    ],
    reviews: []
  },
  {
    id: 'tech-5',
    title: 'Building Microservices: 2nd Edition',
    author: 'Sam Newman',
    category: 'technology',
    price: 47.99,
    originalPrice: 54.00,
    rating: 4.7,
    reviewsCount: 190,
    stock: 7,
    featured: false,
    bestseller: false,
    newArrival: true,
    coverUrl: 'https://covers.openlibrary.org/b/isbn/9781492034025-L.jpg?default=false',
    coverImage: 'https://covers.openlibrary.org/b/isbn/9781492034025-L.jpg?default=false',
    description: 'Fine-grained systems design, domain decomposition, security, and evolutionary architectures.',
    detailedDescription: 'As organizations shift from monolithic applications to smaller, self-contained microservices, distributed architectures have become increasingly popular.',
    pages: 612,
    publisher: "O'Reilly Media",
    publishedYear: 2021,
    isbn: '9781492034025',
    language: 'English',
    badge: 'New',
    samplePages: [
      {
        pageNumber: 1,
        chapter: 'What Are Microservices?',
        content: `Microservices are small, autonomous services that work together. They are modeled around a business domain, and avoid the problem of traditional monolithic codebases.`
      },
      {
        pageNumber: 2,
        chapter: 'Autonomous Lifecycle',
        content: `The key benefit of microservices is independent deployability: the ability to make a change to a single service and release it into production without having to touch or re-deploy any other part of the system.`
      }
    ],
    reviews: []
  },
  {
    id: 'tech-6',
    title: 'Structure and Interpretation of Computer Programs',
    author: 'Harold Abelson, Gerald Jay Sussman',
    category: 'technology',
    price: 49.00,
    originalPrice: 58.00,
    rating: 4.9,
    reviewsCount: 410,
    stock: 8,
    featured: false,
    bestseller: false,
    newArrival: false,
    coverUrl: 'https://covers.openlibrary.org/b/isbn/9780262510875-L.jpg?default=false',
    coverImage: 'https://covers.openlibrary.org/b/isbn/9780262510875-L.jpg?default=false',
    description: 'The legendary MIT textbook (SICP) on functional abstraction, recursion, and computational models.',
    detailedDescription: 'Structure and Interpretation of Computer Programs has had a dramatic impact on computer science curricula over the past thirty years. It teaches computational thinking through abstraction and Scheme.',
    pages: 657,
    publisher: 'MIT Press',
    publishedYear: 1996,
    isbn: '9780262510875',
    language: 'English',
    badge: 'MIT Legend',
    samplePages: [
      {
        pageNumber: 1,
        chapter: 'Building Abstractions with Procedures',
        content: `The acts of the mind, wherein it exerts its power over simple ideas, are chiefly these three: 1. Combining several simple ideas into one compound one, and thus all complex ideas are made. 2. Bringing two ideas together to take a view of them at once. 3. Separating them from all other ideas that accompany them in their real existence: this is called abstraction.`
      },
      {
        pageNumber: 2,
        chapter: 'Computational Processes',
        content: `Computational processes are abstract beings that inhabit computers. As they evolve, processes manipulate other abstract things called data. The evolution of a process is directed by a pattern of rules called a program. In this sense, programs are like a sorcerer’s spells.`
      }
    ],
    reviews: []
  },

  // =================== HISTORY & BIOGRAPHY (45-48) ===================
  {
    id: 'hist-1',
    title: 'Sapiens: A Brief History of Humankind',
    author: 'Yuval Noah Harari',
    category: 'history',
    price: 21.00,
    originalPrice: 28.00,
    rating: 4.7,
    reviewsCount: 710,
    stock: 18,
    featured: true,
    bestseller: true,
    newArrival: false,
    coverUrl: 'https://covers.openlibrary.org/b/isbn/9780062316097-L.jpg?default=false',
    coverImage: 'https://covers.openlibrary.org/b/isbn/9780062316097-L.jpg?default=false',
    description: 'An astonishing narrative of human creation, cognitive revolutions, agriculture, and our future.',
    detailedDescription: 'From a renowned historian comes a groundbreaking narrative of humanity’s creation and evolution—a #1 international bestseller—that explores the ways in which biology and history have defined us.',
    pages: 464,
    publisher: 'Harper',
    publishedYear: 2015,
    isbn: '9780062316097',
    language: 'English',
    badge: 'Bestseller',
    samplePages: [
      {
        pageNumber: 1,
        chapter: 'An Animal of No Significance',
        content: `About 13.5 billion years ago, matter, energy, time and space came into being in what is known as the Big Bang. The story of these fundamental features of our universe is called physics.\n\nOne hundred thousand years ago, at least six different species of humans inhabited the Earth. Yet today there is only one. Us. Homo sapiens.`
      },
      {
        pageNumber: 2,
        chapter: 'The Cognitive Revolution',
        content: `The secret of Sapiens was our ability to communicate about things that exist only in our collective imagination: nations, gods, money, and human rights. Fictions enabled millions of strangers to cooperate toward shared goals.`
      }
    ],
    reviews: []
  },
  {
    id: 'hist-2',
    title: 'Churchill: Walking with Destiny',
    author: 'Andrew Roberts',
    category: 'history',
    price: 27.50,
    originalPrice: 35.00,
    rating: 4.7,
    reviewsCount: 210,
    stock: 6,
    featured: false,
    bestseller: false,
    newArrival: false,
    coverUrl: 'https://covers.openlibrary.org/b/isbn/9781101980996-L.jpg?default=false',
    coverImage: 'https://covers.openlibrary.org/b/isbn/9781101980996-L.jpg?default=false',
    description: 'The definitive single-volume biography of Winston Churchill drawing from King George VI diaries.',
    detailedDescription: 'When we seek an example of great leadership against devastating odds, Winston Churchill remains the gold standard. In this monumental biography, Andrew Roberts draws on newly released personal diaries of King George VI.',
    pages: 1152,
    publisher: 'Viking',
    publishedYear: 2018,
    isbn: '9781101980996',
    language: 'English',
    badge: '',
    samplePages: [
      {
        pageNumber: 1,
        chapter: 'Prologue: Destiny at Midnight',
        content: `At midnight on May 10, 1940, Winston Churchill became Prime Minister of Great Britain. "I felt as if I were walking with destiny," he recalled later, "and that all my past life had been but a preparation for this hour and for this trial."`
      },
      {
        pageNumber: 2,
        chapter: 'The Roar of the Nation',
        content: `Churchill mobilized the English language and sent it into battle. In a dark underground bunker under London, he dictated the speeches that kept European freedom alive against the blitzkrieg.`
      }
    ],
    reviews: []
  },
  {
    id: 'hist-3',
    title: 'Guns, Germs, and Steel',
    author: 'Jared Diamond',
    category: 'history',
    price: 19.50,
    originalPrice: 24.00,
    rating: 4.5,
    reviewsCount: 380,
    stock: 12,
    featured: false,
    bestseller: false,
    newArrival: false,
    coverUrl: 'https://covers.openlibrary.org/b/isbn/9780393317558-L.jpg?default=false',
    coverImage: 'https://covers.openlibrary.org/b/isbn/9780393317558-L.jpg?default=false',
    description: 'Pulitzer Prize-winning chronicle of geographical and environmental factors shaping human destiny.',
    detailedDescription: 'Jared Diamond convincingly argues that geographical and environmental factors shaped the modern world.',
    pages: 528,
    publisher: 'W. W. Norton & Company',
    publishedYear: 1997,
    isbn: '9780393317558',
    language: 'English',
    badge: '',
    samplePages: [
      {
        pageNumber: 1,
        chapter: 'Yali’s Question',
        content: `In July 1972, I was walking along a beach on the tropical island of New Guinea. A local politician named Yali looked at me and asked a simple question that took 25 years to answer: "Why is it that you white people developed so much cargo and brought it to New Guinea, but we black people had little cargo of our own?"`
      },
      {
        pageNumber: 2,
        chapter: 'Continental Axes',
        content: `History followed different courses for different peoples because of differences among peoples' environments, not because of biological differences among peoples themselves. The East-West axis of Eurasia facilitated rapid transmission of crops, livestock, and writing.`
      }
    ],
    reviews: []
  },
  {
    id: 'hist-4',
    title: 'Genghis Khan and the Making of the Modern World',
    author: 'Jack Weatherford',
    category: 'history',
    price: 18.25,
    originalPrice: 22.50,
    rating: 4.8,
    reviewsCount: 330,
    stock: 14,
    featured: false,
    bestseller: false,
    newArrival: false,
    coverUrl: 'https://covers.openlibrary.org/b/isbn/9780609809648-L.jpg?default=false',
    coverImage: 'https://covers.openlibrary.org/b/isbn/9780609809648-L.jpg?default=false',
    description: 'How the Mongol empire revolutionized global trade, communication, religious freedom, and warfare.',
    detailedDescription: 'The Mongol army that Genghis Khan led was unique in world history. They conquered more lands in 25 years than the Romans did in four centuries.',
    pages: 352,
    publisher: 'Crown',
    publishedYear: 2004,
    isbn: '9780609809648',
    language: 'English',
    badge: '',
    samplePages: [
      {
        pageNumber: 1,
        chapter: 'The Steppe Boy',
        content: `The nomad boy Temujin was born holding a clot of dark blood the size of a knucklebone in his tiny fist. Abandoned by his clan on the harsh Siberian steppe after his father was poisoned, he survived on roots and wild mice before uniting the warring nomadic tribes into an unstoppable nation.`
      },
      {
        pageNumber: 2,
        chapter: 'The Pax Mongolica',
        content: `Under Mongol law, a maiden bearing a golden platter on her head could walk unmolested from the Black Sea to Beijing. Genghis Khan instituted meritocracy over aristocracy, free commerce, diplomatic immunity, and total religious tolerance.`
      }
    ],
    reviews: []
  },

  // =================== ART & ARCHITECTURE (49-50) ===================
  {
    id: 'art-1',
    title: 'The Design of Everyday Things',
    author: 'Don Norman',
    category: 'art-design',
    price: 19.99,
    originalPrice: 25.00,
    rating: 4.8,
    reviewsCount: 420,
    stock: 15,
    featured: true,
    bestseller: false,
    newArrival: false,
    coverUrl: 'https://covers.openlibrary.org/b/isbn/9780465050659-L.jpg?default=false',
    coverImage: 'https://covers.openlibrary.org/b/isbn/9780465050659-L.jpg?default=false',
    description: 'The cognitive psychology and industrial design bible for creating intuitive, human-centered products.',
    detailedDescription: 'Even the smartest among us can feel inept when failing to figure out which light switch or oven burner to turn on, or whether to push, pull, or slide a door.',
    pages: 368,
    publisher: 'Basic Books',
    publishedYear: 2013,
    isbn: '9780465050659',
    language: 'English',
    badge: 'Staff Pick',
    samplePages: [
      {
        pageNumber: 1,
        chapter: 'Chapter 1: The Psychopathology of Everyday Things',
        content: `Two orders of complexity exist: one is in the mind, the other is in the world. When a door requires a sign telling you to PUSH or PULL, it is poorly designed. A proper door affords pushing by having a flat plate, and affords pulling by having a handle.`
      },
      {
        pageNumber: 2,
        chapter: 'Signifiers and Affordances',
        content: `Affordance refers to the relationship between a physical object and a person. Signifiers communicate where the action should take place. When affordances and signifiers align, intuitive interaction feels like second nature.`
      }
    ],
    reviews: []
  },
  {
    id: 'art-2',
    title: 'Interaction of Color: 50th Edition',
    author: 'Josef Albers',
    category: 'art-design',
    price: 24.99,
    originalPrice: 30.00,
    rating: 4.8,
    reviewsCount: 180,
    stock: 10,
    featured: false,
    bestseller: false,
    newArrival: false,
    coverUrl: 'https://covers.openlibrary.org/b/isbn/9780300179354-L.jpg?default=false',
    coverImage: 'https://covers.openlibrary.org/b/isbn/9780300179354-L.jpg?default=false',
    description: 'A masterwork on color theory, optical illusions, and visual perception from the Bauhaus master.',
    detailedDescription: 'Josef Albers’s Interaction of Color is a masterwork in art education. Conceived as a handbook and teaching aid for artists, instructors, and students.',
    pages: 208,
    publisher: 'Yale University Press',
    publishedYear: 2013,
    isbn: '9780300179354',
    language: 'English',
    badge: 'Art Classic',
    samplePages: [
      {
        pageNumber: 1,
        chapter: 'Color Recollection and Visual Memory',
        content: `If one says "Red" and there are fifty people listening, it can be expected that there will be fifty reds in their minds. And one can be sure that all these reds will be very different.`
      },
      {
        pageNumber: 2,
        chapter: 'Relativity of Color',
        content: `In visual perception a color is almost never seen as it really is—as it is physically. This fact makes color the most relative medium in art. One color can appear as two different colors depending on its surrounding field.`
      }
    ],
    reviews: []
  }
];

export const PROMO_CODES = {
  'WELCOME10': { discountPercent: 10, description: '10% Off your entire order' },
  'BOOKWORM20': { discountPercent: 20, description: '20% Off for bibliophiles' },
  'FREESHIP': { freeShipping: true, description: 'Free Express Shipping' }
};
