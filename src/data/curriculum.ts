import type { CharacterDefinition, CharacterGender, UserGender } from '../types';

/**
 * Formats the closing question/greeting naturally according to the learner's chosen gender.
 */
export function formatUserAdjective(gender: UserGender, forms: { f: string; m: string; nb: string }): string {
  if (gender === 'female') return forms.f;
  if (gender === 'male') return forms.m;
  return forms.nb;
}

export const CHARACTERS: CharacterDefinition[] = [
  {
    id: 'doctor',
    tableNumber: 1,
    archetypeEn: 'Doctor',
    archetypeIt: 'Il Medico',
    accentColor: '#C2412D',
    emoji: '🩺',
    personas: {
      female: {
        name: 'Dott.ssa Giulia Conti',
        roleLabel: 'Dottoressa',
        tagline: 'Cardiologa di giorno, lettrice appassionata di sera.',
        introIt:
          'Ciao! Sono Giulia, sono una dottoressa e lavoro in ospedale. Ogni mattina bevo un caffè forte prima di iniziare. Durante il giorno aiuto molti pazienti perché la salute è molto importante. Ascolto il cuore e do buoni consigli per il riposo. La sera cucino qualcosa di leggero e leggo un libro. E tu, sei {ready} per fare due chiacchiere?',
        introEn:
          "Hi! I'm Giulia, I'm a doctor and I work in a hospital. Every morning I drink a strong coffee before starting. During the day I help many patients because health is very important. I listen to the heart and give good advice for rest. In the evening I cook something light and read a book. And you, are you ready for a little chat?",
      },
      male: {
        name: 'Dott. Marco Conti',
        roleLabel: 'Dottore',
        tagline: 'Cardiologo di giorno, lettore appassionato di sera.',
        introIt:
          'Ciao! Sono Marco, sono un dottore e lavoro in ospedale. Ogni mattina bevo un caffè forte prima di iniziare. Durante il giorno aiuto molti pazienti perché la salute è molto importante. Ascolto il cuore e do buoni consigli per il riposo. La sera cucino qualcosa di leggero e leggo un libro. E tu, sei {ready} per fare due chiacchiere?',
        introEn:
          "Hi! I'm Marco, I'm a doctor and I work in a hospital. Every morning I drink a strong coffee before starting. During the day I help many patients because health is very important. I listen to the heart and give good advice for rest. In the evening I cook something light and read a book. And you, are you ready for a little chat?",
      },
      nonbinary: {
        name: 'Dott. Alex Conti',
        roleLabel: 'Medico',
        tagline: 'In corsia di giorno, tra i libri di sera.',
        introIt:
          'Ciao! Sono Alex, faccio il medico e lavoro in ospedale. Ogni mattina bevo un caffè forte prima di iniziare. Durante il giorno aiuto molti pazienti perché la salute è molto importante. Ascolto il cuore e do buoni consigli per il riposo. La sera cucino qualcosa di leggero e leggo un libro. E tu, sei {ready} per fare due chiacchiere?',
        introEn:
          "Hi! I'm Alex, I'm a doctor and I work in a hospital. Every morning I drink a strong coffee before starting. During the day I help many patients because health is very important. I listen to the heart and give good advice for rest. In the evening I cook something light and read a book. And you, are you ready for a little chat?",
      },
    },
    words: [
      {
        word: 'lavoro',
        grammar: 'verb (io)',
        pronunciation: 'lah-VOH-roh',
        english: 'I work / work',
        exampleIt: 'Io lavoro in centro da lunedì a venerdì.',
        exampleEn: 'I work downtown from Monday to Friday.',
      },
      {
        word: 'ospedale',
        grammar: 'noun (m.)',
        pronunciation: 'oh-speh-DAH-leh',
        english: 'hospital',
        exampleIt: "L'ospedale è vicino alla stazione.",
        exampleEn: 'The hospital is near the station.',
      },
      {
        word: 'mattina',
        grammar: 'noun (f.)',
        pronunciation: 'maht-TEE-nah',
        english: 'morning',
        exampleIt: 'La mattina ascolto la radio.',
        exampleEn: 'In the morning I listen to the radio.',
      },
      {
        word: 'caffè',
        grammar: 'noun (m.)',
        pronunciation: 'kahf-FEH',
        english: 'coffee',
        exampleIt: 'Prendiamo un caffè insieme?',
        exampleEn: 'Shall we have a coffee together?',
      },
      {
        word: 'aiuto',
        grammar: 'verb (io)',
        pronunciation: 'ah-YOO-toh',
        english: 'I help',
        exampleIt: 'Aiuto spesso i miei amici con italiano.',
        exampleEn: 'I often help my friends with Italian.',
      },
      {
        word: 'pazienti',
        grammar: 'noun (pl.)',
        pronunciation: 'pah-TSYEN-tee',
        english: 'patients',
        exampleIt: 'I pazienti aspettano nella sala.',
        exampleEn: 'The patients wait in the room.',
      },
      {
        word: 'salute',
        grammar: 'noun (f.)',
        pronunciation: 'sah-LOO-teh',
        english: 'health',
        exampleIt: 'Camminare fa bene alla salute.',
        exampleEn: 'Walking is good for your health.',
      },
      {
        word: 'cuore',
        grammar: 'noun (m.)',
        pronunciation: 'KWOH-reh',
        english: 'heart',
        exampleIt: 'Il cuore batte forte quando ti vedo!',
        exampleEn: 'My heart beats fast when I see you!',
      },
      {
        word: 'riposo',
        grammar: 'noun (m.)',
        pronunciation: 'ree-POH-zoh',
        english: 'rest',
        exampleIt: 'Dopo una lunga giornata ho bisogno di riposo.',
        exampleEn: 'After a long day I need rest.',
      },
      {
        word: 'sera',
        grammar: 'noun (f.)',
        pronunciation: 'SEH-rah',
        english: 'evening',
        exampleIt: 'Questa sera andiamo a cena fuori.',
        exampleEn: 'This evening we are going out to dinner.',
      },
    ],
    quiz: [
      {
        before: 'Ogni ',
        after: ' faccio colazione alle sette.',
        answer: 'mattina',
        distractors: ['sera', 'salute', 'cuore'],
        englishHint: 'Every morning I have breakfast at seven.',
      },
      {
        before: 'Mia sorella è infermiera e lavora in ',
        after: '.',
        answer: 'ospedale',
        distractors: ['caffè', 'riposo', 'pazienti'],
        englishHint: 'My sister is a nurse and works in a hospital.',
      },
      {
        before: 'Al bar ordino sempre un ',
        after: ' espresso.',
        answer: 'caffè',
        distractors: ['cuore', 'lavoro', 'riposo'],
        englishHint: 'At the café I always order an espresso coffee.',
      },
      {
        before: 'Io ',
        after: ' in una clinica vicino al parco.',
        answer: 'lavoro',
        distractors: ['aiuto', 'salute', 'sera'],
        englishHint: 'I work in a clinic near the park.',
      },
      {
        before: 'Il medico parla con tutti i ',
        after: ' con molta gentilezza.',
        answer: 'pazienti',
        distractors: ['ospedale', 'mattina', 'caffè'],
        englishHint: 'The doctor speaks with all the patients very kindly.',
      },
      {
        before: 'Quando hai la febbre, hai bisogno di ',
        after: '.',
        answer: 'riposo',
        distractors: ['lavoro', 'mattina', 'pazienti'],
        englishHint: 'When you have a fever, you need rest.',
      },
      {
        before: 'Io ',
        after: ' volentieri le persone in difficoltà.',
        answer: 'aiuto',
        distractors: ['lavoro', 'cuore', 'salute'],
        englishHint: 'I gladly help people in need.',
      },
      {
        before: 'Mangiare frutta e verdura aiuta la ',
        after: '.',
        answer: 'salute',
        distractors: ['sera', 'caffè', 'ospedale'],
        englishHint: 'Eating fruit and vegetables helps your health.',
      },
      {
        before: 'Il ',
        after: ' è il simbolo dell’amore.',
        answer: 'cuore',
        distractors: ['riposo', 'pazienti', 'mattina'],
        englishHint: 'The heart is the symbol of love.',
      },
      {
        before: 'Di ',
        after: ' guardo un film sul divano.',
        answer: 'sera',
        distractors: ['mattina', 'aiuto', 'ospedale'],
        englishHint: 'In the evening I watch a movie on the sofa.',
      },
    ],
  },
  {
    id: 'it-nerd',
    tableNumber: 2,
    archetypeEn: 'IT Nerd',
    archetypeIt: "L'Informatico",
    accentColor: '#2E5B88',
    emoji: '💻',
    personas: {
      female: {
        name: 'Chiara Bellini',
        roleLabel: 'Programmatrice',
        tagline: 'Codice pulito, tastiera meccanica e playlist synthwave.',
        introIt:
          'Piacere, {nice}! Mi chiamo Chiara e sono una programmatrice. Passo molte ore davanti allo schermo del mio computer. In ufficio scrivo codice tutto il giorno per creare un nuovo programma. Ho una connessione molto veloce! Quando torno a casa di notte, ascolto musica elettronica e provo un gioco nuovo. Ti piace la tecnologia? Parliamone insieme!',
        introEn:
          "Nice to meet you! My name is Chiara and I'm a programmer. I spend many hours in front of my computer screen. In the office I write code all day to create a new program. I have a very fast connection! When I come home at night, I listen to electronic music and try a new game. Do you like technology? Let's talk about it together!",
      },
      male: {
        name: 'Matteo Bellini',
        roleLabel: 'Programmatore',
        tagline: 'Codice pulito, tastiera meccanica e playlist synthwave.',
        introIt:
          'Piacere, {nice}! Mi chiamo Matteo e sono un programmatore. Passo molte ore davanti allo schermo del mio computer. In ufficio scrivo codice tutto il giorno per creare un nuovo programma. Ho una connessione molto veloce! Quando torno a casa di notte, ascolto musica elettronica e provo un gioco nuovo. Ti piace la tecnologia? Parliamone insieme!',
        introEn:
          "Nice to meet you! My name is Matteo and I'm a programmer. I spend many hours in front of my computer screen. In the office I write code all day to create a new program. I have a very fast connection! When I come home at night, I listen to electronic music and try a new game. Do you like technology? Let's talk about it together!",
      },
      nonbinary: {
        name: 'Sam Bellini',
        roleLabel: 'Sviluppo Software',
        tagline: 'Codice pulito, tastiera meccanica e playlist synthwave.',
        introIt:
          'Piacere, {nice}! Mi chiamo Sam e sviluppo software. Passo molte ore davanti allo schermo del mio computer. In ufficio scrivo codice tutto il giorno per creare un nuovo programma. Ho una connessione molto veloce! Quando torno a casa di notte, ascolto musica elettronica e provo un gioco nuovo. Ti piace la tecnologia? Parliamone insieme!',
        introEn:
          "Nice to meet you! My name is Sam and I develop software. I spend many hours in front of my computer screen. In the office I write code all day to create a new program. I have a very fast connection! When I come home at night, I listen to electronic music and try a new game. Do you like technology? Let's talk about it together!",
      },
    },
    words: [
      {
        word: 'schermo',
        grammar: 'noun (m.)',
        pronunciation: 'SKER-moh',
        english: 'screen',
        exampleIt: 'Lo schermo del telefono è molto grande.',
        exampleEn: 'The phone screen is very big.',
      },
      {
        word: 'computer',
        grammar: 'noun (m.)',
        pronunciation: 'kohm-PYOO-ter',
        english: 'computer',
        exampleIt: 'Porto sempre il mio computer nello zaino.',
        exampleEn: 'I always carry my computer in my backpack.',
      },
      {
        word: 'ufficio',
        grammar: 'noun (m.)',
        pronunciation: 'oof-FEE-choh',
        english: 'office',
        exampleIt: 'Vado in ufficio in metropolitana.',
        exampleEn: 'I go to the office by subway.',
      },
      {
        word: 'scrivo',
        grammar: 'verb (io)',
        pronunciation: 'SKREE-voh',
        english: 'I write',
        exampleIt: 'Scrivo un messaggio al mio amico.',
        exampleEn: 'I write a message to my friend.',
      },
      {
        word: 'codice',
        grammar: 'noun (m.)',
        pronunciation: 'KOH-dee-cheh',
        english: 'code',
        exampleIt: 'Questo codice funziona benissimo!',
        exampleEn: 'This code works really well!',
      },
      {
        word: 'programma',
        grammar: 'noun (m.)',
        pronunciation: 'proh-GRAHM-mah',
        english: 'program / app',
        exampleIt: 'Uso un programma semplice per disegnare.',
        exampleEn: 'I use a simple program to draw.',
      },
      {
        word: 'veloce',
        grammar: 'adj.',
        pronunciation: 'veh-LOH-cheh',
        english: 'fast / quick',
        exampleIt: 'Il treno per Milano è molto veloce.',
        exampleEn: 'The train to Milan is very fast.',
      },
      {
        word: 'notte',
        grammar: 'noun (f.)',
        pronunciation: 'NOHT-teh',
        english: 'night',
        exampleIt: 'Di notte la città è silenziosa.',
        exampleEn: 'At night the city is quiet.',
      },
      {
        word: 'musica',
        grammar: 'noun (f.)',
        pronunciation: 'MOO-zee-kah',
        english: 'music',
        exampleIt: 'Ascolto musica italiana mentre cucino.',
        exampleEn: 'I listen to Italian music while I cook.',
      },
      {
        word: 'gioco',
        grammar: 'noun (m.)',
        pronunciation: 'JOH-koh',
        english: 'game',
        exampleIt: 'Questo gioco di carte è divertente.',
        exampleEn: 'This card game is fun.',
      },
    ],
    quiz: [
      {
        before: 'Accendo il ',
        after: ' alle nove per lavorare.',
        answer: 'computer',
        distractors: ['notte', 'musica', 'gioco'],
        englishHint: 'I turn on the computer at nine to work.',
      },
      {
        before: 'Io ',
        after: ' una lista di parole nuove.',
        answer: 'scrivo',
        distractors: ['codice', 'veloce', 'ufficio'],
        englishHint: 'I write a list of new words.',
      },
      {
        before: 'La mia scrivania è in ',
        after: ', al terzo piano.',
        answer: 'ufficio',
        distractors: ['schermo', 'programma', 'notte'],
        englishHint: 'My desk is in the office, on the third floor.',
      },
      {
        before: 'Sullo ',
        after: ' vedo una foto bellissima.',
        answer: 'schermo',
        distractors: ['codice', 'gioco', 'musica'],
        englishHint: 'On the screen I see a beautiful photo.',
      },
      {
        before: 'Il mio internet a casa è super ',
        after: '.',
        answer: 'veloce',
        distractors: ['computer', 'scrivo', 'notte'],
        englishHint: 'My home internet is super fast.',
      },
      {
        before: 'Imparo a scrivere ',
        after: ' in TypeScript.',
        answer: 'codice',
        distractors: ['ufficio', 'musica', 'schermo'],
        englishHint: 'I am learning to write code in TypeScript.',
      },
      {
        before: 'Ho scaricato un nuovo ',
        after: ' per imparare le lingue.',
        answer: 'programma',
        distractors: ['gioco', 'veloce', 'notte'],
        englishHint: 'I downloaded a new program to learn languages.',
      },
      {
        before: 'La ',
        after: ' classica mi rilassa molto.',
        answer: 'musica',
        distractors: ['codice', 'ufficio', 'computer'],
        englishHint: 'Classical music relaxes me a lot.',
      },
      {
        before: 'Sabato sera proviamo un nuovo ',
        after: ' da tavolo.',
        answer: 'gioco',
        distractors: ['programma', 'schermo', 'scrivo'],
        englishHint: 'Saturday night we are trying a new board game.',
      },
      {
        before: 'Di ',
        after: ' guardo le stelle dalla finestra.',
        answer: 'notte',
        distractors: ['veloce', 'musica', 'codice'],
        englishHint: 'At night I look at the stars from the window.',
      },
    ],
  },
  {
    id: 'sport-freak',
    tableNumber: 3,
    archetypeEn: 'Sport Freak',
    archetypeIt: 'Lo Sportivo',
    accentColor: '#2F5D46',
    emoji: '🏃',
    personas: {
      female: {
        name: 'Elena Lombardi',
        roleLabel: 'Sportiva',
        tagline: 'Sempre in movimento tra piscina, sentieri e campi.',
        introIt:
          'Ciao! Sono Elena, sono molto sportiva e piena di energia! Ogni giorno corro al parco o vado in palestra per allenarmi. Bevo molta acqua e amo anche il nuoto. Nel tempo libero vado in bicicletta e gioco a pallavolo in una squadra locale. La domenica faccio lunghe passeggiate in montagna. Ti va di fare sport insieme qualche volta, {dear}?',
        introEn:
          "Hi! I'm Elena, I'm very athletic and full of energy! Every day I run in the park or go to the gym to train. I drink a lot of water and I also love swimming. In my free time I ride my bicycle and play volleyball in a local team. On Sunday I go for long walks in the mountains. Would you like to do sports together sometime?",
      },
      male: {
        name: 'Luca Lombardi',
        roleLabel: 'Sportivo',
        tagline: 'Sempre in movimento tra piscina, sentieri e campi.',
        introIt:
          'Ciao! Sono Luca, sono molto sportivo e pieno di energia! Ogni giorno corro al parco o vado in palestra per allenarmi. Bevo molta acqua e amo anche il nuoto. Nel tempo libero vado in bicicletta e gioco a pallavolo in una squadra locale. La domenica faccio lunghe passeggiate in montagna. Ti va di fare sport insieme qualche volta, {dear}?',
        introEn:
          "Hi! I'm Luca, I'm very athletic and full of energy! Every day I run in the park or go to the gym to train. I drink a lot of water and I also love swimming. In my free time I ride my bicycle and play volleyball in a local team. On Sunday I go for long walks in the mountains. Would you like to do sports together sometime?",
      },
      nonbinary: {
        name: 'Andrea Lombardi',
        roleLabel: 'Atleta',
        tagline: 'Sempre in movimento tra piscina, sentieri e campi.',
        introIt:
          'Ciao! Sono Andrea, adoro lo sport e ho sempre tanta energia! Ogni giorno corro al parco o vado in palestra per allenarmi. Bevo molta acqua e amo anche il nuoto. Nel tempo libero vado in bicicletta e gioco a pallavolo in una squadra locale. La domenica faccio lunghe passeggiate in montagna. Ti va di fare sport insieme qualche volta, {dear}?',
        introEn:
          "Hi! I'm Andrea, I adore sports and always have lots of energy! Every day I run in the park or go to the gym to train. I drink a lot of water and I also love swimming. In my free time I ride my bicycle and play volleyball in a local team. On Sunday I go for long walks in the mountains. Would you like to do sports together sometime?",
      },
    },
    words: [
      {
        word: 'energia',
        grammar: 'noun (f.)',
        pronunciation: 'eh-ner-JEE-ah',
        english: 'energy',
        exampleIt: 'Dopo il caffè ho subito più energia.',
        exampleEn: 'After coffee I immediately have more energy.',
      },
      {
        word: 'corro',
        grammar: 'verb (io)',
        pronunciation: 'KOHR-roh',
        english: 'I run',
        exampleIt: 'Corro cinque chilometri ogni mattina.',
        exampleEn: 'I run five kilometers every morning.',
      },
      {
        word: 'parco',
        grammar: 'noun (m.)',
        pronunciation: 'PAR-koh',
        english: 'park',
        exampleIt: 'Il parco ha molti alberi verdi.',
        exampleEn: 'The park has many green trees.',
      },
      {
        word: 'palestra',
        grammar: 'noun (f.)',
        pronunciation: 'pah-LES-trah',
        english: 'gym',
        exampleIt: 'Vado in palestra tre volte a settimana.',
        exampleEn: 'I go to the gym three times a week.',
      },
      {
        word: 'acqua',
        grammar: 'noun (f.)',
        pronunciation: 'AHK-wah',
        english: 'water',
        exampleIt: 'Vorrei un bicchiere di acqua fresca.',
        exampleEn: 'I would like a glass of fresh water.',
      },
      {
        word: 'nuoto',
        grammar: 'noun (m.)',
        pronunciation: 'NWOH-toh',
        english: 'swimming',
        exampleIt: 'Il nuoto è uno sport completo.',
        exampleEn: 'Swimming is a complete sport.',
      },
      {
        word: 'bicicletta',
        grammar: 'noun (f.)',
        pronunciation: 'bee-chee-KLET-tah',
        english: 'bicycle',
        exampleIt: 'In città uso la bicicletta rossa.',
        exampleEn: 'In the city I use the red bicycle.',
      },
      {
        word: 'squadra',
        grammar: 'noun (f.)',
        pronunciation: 'SKWAH-drah',
        english: 'team',
        exampleIt: 'La nostra squadra vince spesso.',
        exampleEn: 'Our team wins often.',
      },
      {
        word: 'domenica',
        grammar: 'noun (f.)',
        pronunciation: 'doh-MEH-nee-kah',
        english: 'Sunday',
        exampleIt: 'La domenica pranzo con la famiglia.',
        exampleEn: 'On Sunday I have lunch with family.',
      },
      {
        word: 'insieme',
        grammar: 'adverb',
        pronunciation: 'een-SYEH-meh',
        english: 'together',
        exampleIt: 'Cuciniamo la pasta insieme!',
        exampleEn: "Let's cook pasta together!",
      },
    ],
    quiz: [
      {
        before: 'Al ristorante prendo una bottiglia di ',
        after: ' naturale.',
        answer: 'acqua',
        distractors: ['energia', 'squadra', 'palestra'],
        englishHint: 'At the restaurant I order a bottle of still water.',
      },
      {
        before: 'Io ',
        after: ' velocemente per prendere l’autobus!',
        answer: 'corro',
        distractors: ['nuoto', 'parco', 'domenica'],
        englishHint: 'I run fast to catch the bus!',
      },
      {
        before: 'Andiamo al ',
        after: ' a prendere un po’ di sole.',
        answer: 'parco',
        distractors: ['palestra', 'acqua', 'insieme'],
        englishHint: "Let's go to the park to get some sun.",
      },
      {
        before: 'Vado al lavoro in ',
        after: ' perché non c’è traffico.',
        answer: 'bicicletta',
        distractors: ['squadra', 'nuoto', 'energia'],
        englishHint: 'I go to work by bicycle because there is no traffic.',
      },
      {
        before: 'La ',
        after: ' è il giorno perfetto per rilassarsi.',
        answer: 'domenica',
        distractors: ['palestra', 'corro', 'acqua'],
        englishHint: 'Sunday is the perfect day to relax.',
      },
      {
        before: 'Faccio esercizi in ',
        after: ' ogni martedì sera.',
        answer: 'palestra',
        distractors: ['parco', 'bicicletta', 'domenica'],
        englishHint: 'I do exercises at the gym every Tuesday evening.',
      },
      {
        before: 'La mia ',
        after: ' preferita gioca stasera.',
        answer: 'squadra',
        distractors: ['energia', 'acqua', 'insieme'],
        englishHint: 'My favorite team is playing tonight.',
      },
      {
        before: 'D’estate pratico molto ',
        after: ' al mare.',
        answer: 'nuoto',
        distractors: ['corro', 'palestra', 'bicicletta'],
        englishHint: 'In summer I practice a lot of swimming at the sea.',
      },
      {
        before: 'La frutta fresca dà molta ',
        after: '.',
        answer: 'energia',
        distractors: ['squadra', 'domenica', 'parco'],
        englishHint: 'Fresh fruit gives a lot of energy.',
      },
      {
        before: 'Usciamo ',
        after: ' venerdì sera?',
        answer: 'insieme',
        distractors: ['corro', 'nuoto', 'acqua'],
        englishHint: 'Shall we go out together Friday night?',
      },
    ],
  },
  {
    id: 'travel',
    tableNumber: 4,
    archetypeEn: 'Travel Enthusiast',
    archetypeIt: 'Il Viaggiatore',
    accentColor: '#C57B27',
    emoji: '🧳',
    personas: {
      female: {
        name: 'Sofia Moretti',
        roleLabel: 'Viaggiatrice',
        tagline: 'Sempre con uno zaino pronto per la prossima meta.',
        introIt:
          "Ciao! Mi chiamo Sofia e sono una grande viaggiatrice. Il mio sogno è vedere tutto il mondo! Quando viaggio, preparo subito la valigia e prendo il treno o l'aereo. Amo visitare ogni nuova città con una mappa in mano, ma adoro anche il mare d'estate. Scatto sempre molte foto e studio nuove lingue per parlare con tutti. E tu, sei {curious} di scoprire nuovi posti?",
        introEn:
          "Hi! My name is Sofia and I'm a big traveler. My dream is to see the whole world! When I travel, I pack my suitcase right away and take the train or airplane. I love visiting every new city with a map in hand, and I also adore the sea in summer. I always take lots of photos and study new languages to talk with everyone. And you, are you curious to discover new places?",
      },
      male: {
        name: 'Lorenzo Moretti',
        roleLabel: 'Viaggiatore',
        tagline: 'Sempre con uno zaino pronto per la prossima meta.',
        introIt:
          "Ciao! Mi chiamo Lorenzo e sono un grande viaggiatore. Il mio sogno è vedere tutto il mondo! Quando viaggio, preparo subito la valigia e prendo il treno o l'aereo. Amo visitare ogni nuova città con una mappa in mano, ma adoro anche il mare d'estate. Scatto sempre molte foto e studio nuove lingue per parlare con tutti. E tu, sei {curious} di scoprire nuovi posti?",
        introEn:
          "Hi! My name is Lorenzo and I'm a big traveler. My dream is to see the whole world! When I travel, I pack my suitcase right away and take the train or airplane. I love visiting every new city with a map in hand, and I also adore the sea in summer. I always take lots of photos and study new languages to talk with everyone. And you, are you curious to discover new places?",
      },
      nonbinary: {
        name: 'Nico Moretti',
        roleLabel: 'Esploratore / Viaggi',
        tagline: 'Sempre con uno zaino pronto per la prossima meta.',
        introIt:
          "Ciao! Mi chiamo Nico e adoro scoprire posti nuovi. Il mio sogno è vedere tutto il mondo! Quando viaggio, preparo subito la valigia e prendo il treno o l'aereo. Amo visitare ogni nuova città con una mappa in mano, ma adoro anche il mare d'estate. Scatto sempre molte foto e studio nuove lingue per parlare con tutti. E tu, sei {curious} di scoprire nuovi posti?",
        introEn:
          "Hi! My name is Nico and I love discovering new places. My dream is to see the whole world! When I travel, I pack my suitcase right away and take the train or airplane. I love visiting every new city with a map in hand, and I also adore the sea in summer. I always take lots of photos and study new languages to talk with everyone. And you, are you curious to discover new places?",
      },
    },
    words: [
      {
        word: 'mondo',
        grammar: 'noun (m.)',
        pronunciation: 'MOHN-doh',
        english: 'world',
        exampleIt: 'Ci sono tanti paesi belli nel mondo.',
        exampleEn: 'There are so many beautiful countries in the world.',
      },
      {
        word: 'viaggio',
        grammar: 'verb (io) / noun',
        pronunciation: 'VYAHJ-joh',
        english: 'I travel / trip',
        exampleIt: 'Viaggio spesso in Italia in primavera.',
        exampleEn: 'I often travel to Italy in spring.',
      },
      {
        word: 'valigia',
        grammar: 'noun (f.)',
        pronunciation: 'vah-LEE-jah',
        english: 'suitcase',
        exampleIt: 'La mia valigia è blu e molto leggera.',
        exampleEn: 'My suitcase is blue and very light.',
      },
      {
        word: 'treno',
        grammar: 'noun (m.)',
        pronunciation: 'TREH-noh',
        english: 'train',
        exampleIt: 'Il treno per Firenze parte alle dieci.',
        exampleEn: 'The train to Florence leaves at ten.',
      },
      {
        word: 'aereo',
        grammar: 'noun (m.)',
        pronunciation: 'ah-EH-reh-oh',
        english: 'airplane',
        exampleIt: "L'aereo arriva a Roma in due ore.",
        exampleEn: 'The airplane arrives in Rome in two hours.',
      },
      {
        word: 'città',
        grammar: 'noun (f.)',
        pronunciation: 'cheet-TAH',
        english: 'city',
        exampleIt: 'Bologna è una città storica e vivace.',
        exampleEn: 'Bologna is a historic and lively city.',
      },
      {
        word: 'mappa',
        grammar: 'noun (f.)',
        pronunciation: 'MAHP-pah',
        english: 'map',
        exampleIt: 'Guardo la mappa per trovare il museo.',
        exampleEn: 'I look at the map to find the museum.',
      },
      {
        word: 'mare',
        grammar: 'noun (m.)',
        pronunciation: 'MAH-reh',
        english: 'sea',
        exampleIt: 'In agosto vado al mare in Sicilia.',
        exampleEn: 'In August I go to the sea in Sicily.',
      },
      {
        word: 'foto',
        grammar: 'noun (f.)',
        pronunciation: 'FOH-toh',
        english: 'photo(s)',
        exampleIt: 'Faccio una foto davanti al Colosseo.',
        exampleEn: 'I take a photo in front of the Colosseum.',
      },
      {
        word: 'lingue',
        grammar: 'noun (f. pl.)',
        pronunciation: 'LEEN-gweh',
        english: 'languages',
        exampleIt: 'Parlo tre lingue: italiano, inglese e spagnolo.',
        exampleEn: 'I speak three languages: Italian, English, and Spanish.',
      },
    ],
    quiz: [
      {
        before: 'Metto i vestiti dentro la ',
        after: ' prima di partire.',
        answer: 'valigia',
        distractors: ['mappa', 'foto', 'lingue'],
        englishHint: 'I put clothes inside the suitcase before leaving.',
      },
      {
        before: 'Prendo il ',
        after: ' dalla stazione centrale.',
        answer: 'treno',
        distractors: ['mare', 'mondo', 'valigia'],
        englishHint: 'I take the train from the central station.',
      },
      {
        before: 'Roma è una ',
        after: ' piena di storia.',
        answer: 'città',
        distractors: ['aereo', 'mappa', 'foto'],
        englishHint: 'Rome is a city full of history.',
      },
      {
        before: 'Per andare a New York prendo un ',
        after: '.',
        answer: 'aereo',
        distractors: ['treno', 'mare', 'mondo'],
        englishHint: 'To go to New York I take an airplane.',
      },
      {
        before: 'Se ci perdiamo, apriamo la ',
        after: ' sul telefono.',
        answer: 'mappa',
        distractors: ['valigia', 'città', 'lingue'],
        englishHint: 'If we get lost, we open the map on the phone.',
      },
      {
        before: 'L’acqua del ',
        after: ' in Sardegna è trasparente.',
        answer: 'mare',
        distractors: ['treno', 'aereo', 'viaggio'],
        englishHint: 'The water of the sea in Sardinia is crystal clear.',
      },
      {
        before: 'Io ',
        after: ' sempre con uno zaino piccolo.',
        answer: 'viaggio',
        distractors: ['mondo', 'città', 'foto'],
        englishHint: 'I always travel with a small backpack.',
      },
      {
        before: 'Che bella questa ',
        after: ' del tramonto!',
        answer: 'foto',
        distractors: ['mappa', 'valigia', 'treno'],
        englishHint: 'How beautiful this photo of the sunset is!',
      },
      {
        before: 'Studio molte ',
        after: ' straniere perché amo parlare con la gente.',
        answer: 'lingue',
        distractors: ['città', 'mare', 'aereo'],
        englishHint: 'I study many foreign languages because I love talking with people.',
      },
      {
        before: 'Voglio visitare ogni angolo del ',
        after: '.',
        answer: 'mondo',
        distractors: ['viaggio', 'foto', 'valigia'],
        englishHint: 'I want to visit every corner of the world.',
      },
    ],
  },
  {
    id: 'teacher',
    tableNumber: 5,
    archetypeEn: 'Teacher',
    archetypeIt: "L'Insegnante",
    accentColor: '#8B3A62',
    emoji: '📚',
    personas: {
      female: {
        name: 'Prof.ssa Martina Ferrari',
        roleLabel: 'Insegnante',
        tagline: 'Ama le storie antiche, i libri usati e le domande curiose.',
        introIt:
          "Buonasera! Sono Martina e sono un'insegnante di storia in una scuola del centro. Mi piace entrare in classe e fare lezione con i miei studenti. Uso sempre un buon libro e una penna rossa per gli appunti. Quando qualcuno fa una domanda, rispondo con calma perché imparo anch'io ogni giorno! Con un sorriso, tutto diventa più facile. Sei {happy} di studiare l'italiano?",
        introEn:
          "Good evening! I'm Martina and I'm a history teacher in a downtown school. I like walking into the classroom and teaching a lesson with my students. I always use a good book and a red pen for notes. When someone asks a question, I answer calmly because I also learn every day! With a smile, everything becomes easier. Are you happy to study Italian?",
      },
      male: {
        name: 'Prof. Davide Ferrari',
        roleLabel: 'Insegnante',
        tagline: 'Ama le storie antiche, i libri usati e le domande curiose.',
        introIt:
          "Buonasera! Sono Davide e sono un insegnante di storia in una scuola del centro. Mi piace entrare in classe e fare lezione con i miei studenti. Uso sempre un buon libro e una penna rossa per gli appunti. Quando qualcuno fa una domanda, rispondo con calma perché imparo anch'io ogni giorno! Con un sorriso, tutto diventa più facile. Sei {happy} di studiare l'italiano?",
        introEn:
          "Good evening! I'm Davide and I'm a history teacher in a downtown school. I like walking into the classroom and teaching a lesson with my students. I always use a good book and a red pen for notes. When someone asks a question, I answer calmly because I also learn every day! With a smile, everything becomes easier. Are you happy to study Italian?",
      },
      nonbinary: {
        name: 'Prof. Robin Ferrari',
        roleLabel: 'Insegnante',
        tagline: 'Ama le storie antiche, i libri usati e le domande curiose.',
        introIt:
          "Buonasera! Sono Robin e insegno storia in una scuola del centro. Mi piace entrare in classe e fare lezione con i miei studenti. Uso sempre un buon libro e una penna rossa per gli appunti. Quando qualcuno fa una domanda, rispondo con calma perché imparo anch'io ogni giorno! Con un sorriso, tutto diventa più facile. Sei {happy} di studiare l'italiano?",
        introEn:
          "Good evening! I'm Robin and I teach history in a downtown school. I like walking into the classroom and teaching a lesson with my students. I always use a good book and a red pen for notes. When someone asks a question, I answer calmly because I also learn every day! With a smile, everything becomes easier. Are you happy to study Italian?",
      },
    },
    words: [
      {
        word: 'storia',
        grammar: 'noun (f.)',
        pronunciation: 'STOH-ryah',
        english: 'history / story',
        exampleIt: 'La storia di Roma è affascinante.',
        exampleEn: 'The history of Rome is fascinating.',
      },
      {
        word: 'scuola',
        grammar: 'noun (f.)',
        pronunciation: 'SKWOH-lah',
        english: 'school',
        exampleIt: 'La scuola apre alle otto di mattina.',
        exampleEn: 'The school opens at eight in the morning.',
      },
      {
        word: 'classe',
        grammar: 'noun (f.)',
        pronunciation: 'KLAHS-seh',
        english: 'class / classroom',
        exampleIt: 'Nella nostra classe ci sono dodici banchi.',
        exampleEn: 'In our classroom there are twelve desks.',
      },
      {
        word: 'lezione',
        grammar: 'noun (f.)',
        pronunciation: 'leh-TSYOH-neh',
        english: 'lesson',
        exampleIt: 'La lezione di oggi è molto interessante.',
        exampleEn: "Today's lesson is very interesting.",
      },
      {
        word: 'studenti',
        grammar: 'noun (m. pl.)',
        pronunciation: 'stoo-DEN-tee',
        english: 'students',
        exampleIt: 'Gli studenti ascoltano con attenzione.',
        exampleEn: 'The students listen carefully.',
      },
      {
        word: 'libro',
        grammar: 'noun (m.)',
        pronunciation: 'LEE-broh',
        english: 'book',
        exampleIt: 'Leggo un libro prima di dormire.',
        exampleEn: 'I read a book before sleeping.',
      },
      {
        word: 'penna',
        grammar: 'noun (f.)',
        pronunciation: 'PEN-nah',
        english: 'pen',
        exampleIt: 'Hai una penna blu da prestarmi?',
        exampleEn: 'Do you have a blue pen to lend me?',
      },
      {
        word: 'domanda',
        grammar: 'noun (f.)',
        pronunciation: 'doh-MAHN-dah',
        english: 'question',
        exampleIt: 'Posso fare una domanda?',
        exampleEn: 'May I ask a question?',
      },
      {
        word: 'imparo',
        grammar: 'verb (io)',
        pronunciation: 'eem-PAH-roh',
        english: 'I learn',
        exampleIt: 'Ogni giorno imparo dieci parole italiane.',
        exampleEn: 'Every day I learn ten Italian words.',
      },
      {
        word: 'facile',
        grammar: 'adj.',
        pronunciation: 'FAH-chee-leh',
        english: 'easy',
        exampleIt: 'Questo esercizio è davvero facile!',
        exampleEn: 'This exercise is really easy!',
      },
    ],
    quiz: [
      {
        before: 'I bambini vanno a ',
        after: ' con lo zaino.',
        answer: 'scuola',
        distractors: ['penna', 'storia', 'facile'],
        englishHint: 'The children go to school with their backpack.',
      },
      {
        before: 'Scrivo gli appunti con una ',
        after: ' nera.',
        answer: 'penna',
        distractors: ['classe', 'lezione', 'domanda'],
        englishHint: 'I write notes with a black pen.',
      },
      {
        before: 'Tutti gli ',
        after: ' fanno i compiti a casa.',
        answer: 'studenti',
        distractors: ['libro', 'scuola', 'imparo'],
        englishHint: 'All the students do their homework at home.',
      },
      {
        before: 'Questo ',
        after: ' racconta una bella avventura.',
        answer: 'libro',
        distractors: ['penna', 'classe', 'facile'],
        englishHint: 'This book tells a great adventure.',
      },
      {
        before: 'Posso farti una ',
        after: ' personale?',
        answer: 'domanda',
        distractors: ['lezione', 'storia', 'scuola'],
        englishHint: 'May I ask you a personal question?',
      },
      {
        before: 'Io ',
        after: ' l’italiano con piacere!',
        answer: 'imparo',
        distractors: ['facile', 'studenti', 'libro'],
        englishHint: 'I learn Italian with pleasure!',
      },
      {
        before: 'La ',
        after: ' di italiano dura cinquanta minuti.',
        answer: 'lezione',
        distractors: ['domanda', 'penna', 'storia'],
        englishHint: 'The Italian lesson lasts fifty minutes.',
      },
      {
        before: 'Mi piace studiare la ',
        after: ' dell’arte.',
        answer: 'storia',
        distractors: ['classe', 'scuola', 'imparo'],
        englishHint: 'I like studying the history of art.',
      },
      {
        before: 'Siamo venti persone nella stessa ',
        after: '.',
        answer: 'classe',
        distractors: ['libro', 'domanda', 'penna'],
        englishHint: 'We are twenty people in the same class.',
      },
      {
        before: 'Con un buon metodo, parlare italiano è ',
        after: '.',
        answer: 'facile',
        distractors: ['lezione', 'studenti', 'storia'],
        englishHint: 'With a good method, speaking Italian is easy.',
      },
    ],
  },
];

export function renderIntroText(raw: string, userGender: UserGender): string {
  const ready = formatUserAdjective(userGender, { f: 'pronta', m: 'pronto', nb: 'felice' });
  const nice = formatUserAdjective(userGender, { f: 'cara', m: 'caro', nb: 'piacere di conoscerti' });
  const dear = formatUserAdjective(userGender, { f: 'cara', m: 'caro', nb: 'con me' });
  const curious = formatUserAdjective(userGender, { f: 'curiosa', m: 'curioso', nb: 'entusiasta' });
  const happy = formatUserAdjective(userGender, { f: 'contenta', m: 'contento', nb: 'felice' });

  // Handle "Piacere, {nice}!" for non-binary cleanly without awkward repetition
  let text = raw;
  if (userGender === 'nonbinary') {
    text = text.replace('Piacere, {nice}!', 'Piacere di conoscerti!');
    text = text.replace('insieme qualche volta, {dear}?', 'insieme qualche volta?');
  }
  return text
    .replace('{ready}', ready)
    .replace('{nice}', nice)
    .replace('{dear}', dear)
    .replace('{curious}', curious)
    .replace('{happy}', happy);
}

export function resolveCharacterGender(
  preference: 'female' | 'male' | 'nonbinary' | 'any',
  index: number,
  override?: CharacterGender,
): CharacterGender {
  if (override) return override;
  if (preference !== 'any') return preference;
  const cycle: CharacterGender[] = ['female', 'male', 'female', 'male', 'nonbinary'];
  return cycle[index % cycle.length] ?? 'female';
}
