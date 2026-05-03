export interface LessonExercise {
  type: "mcq";
  question: string;
  options: string[];
  answer: number;
}

export interface VisualToken {
  word: string;
  pos: string;
  color: string;
}

export interface LessonData {
  id: string;
  slug: string;
  title: string;
  module: string;
  moduleSlug: string;
  level: string;
  objectives: string[];
  formula?: string;
  content_sections: { heading: string; body: string }[];
  visual_sentence?: { sentence: string; tokens: VisualToken[] };
  exercises: LessonExercise[];
  related_resources: string[];
}

export interface ModuleData {
  id: string;
  n: string;
  slug: string;
  title: string;
  desc: string;
  color: string;
  lessons: LessonData[];
}

const C = {
  noun: "bg-blue-500",
  pronoun: "bg-violet-500",
  verb: "bg-rose-500",
  aux: "bg-rose-400",
  adj: "bg-emerald-500",
  adv: "bg-amber-500",
  prep: "bg-cyan-500",
  conj: "bg-fuchsia-500",
  det: "bg-slate-500",
  obj: "bg-blue-500",
};

const MOD_A: LessonData[] = [
  {
    id: "nouns", slug: "nouns", title: "Nouns: People, Places, Things & Ideas",
    module: "Parts of Speech", moduleSlug: "parts-of-speech", level: "A1-A2",
    objectives: [
      "Identify common, proper, abstract, and collective nouns",
      "Distinguish countable from uncountable nouns",
      "Use singular and plural forms correctly",
    ],
    content_sections: [
      { heading: "What is a noun?", body: "A noun is a word that names a person (teacher, Maria), a place (city, London), a thing (book, laptop), or an idea (freedom, happiness)." },
      { heading: "Main types of nouns", body: "Common nouns name general things (dog, country). Proper nouns name specific things and start with a capital letter (Rex, Brazil). Abstract nouns name ideas (love, courage). Collective nouns name groups (team, family). Uncountable nouns can't be counted directly (water, advice, information)." },
    ],
    visual_sentence: {
      sentence: "Maria visited London for the conference.",
      tokens: [
        { word: "Maria", pos: "Proper noun", color: C.noun },
        { word: "visited", pos: "Verb", color: C.verb },
        { word: "London", pos: "Proper noun", color: C.noun },
        { word: "for the conference", pos: "Prepositional phrase", color: C.prep },
      ],
    },
    exercises: [
      { type: "mcq", question: "Which is a proper noun?", options: ["city", "London", "happiness", "team"], answer: 1 },
      { type: "mcq", question: "Which noun is uncountable?", options: ["chair", "apple", "advice", "book"], answer: 2 },
      { type: "mcq", question: "Which is a collective noun?", options: ["dog", "family", "house", "child"], answer: 1 },
    ],
    related_resources: ["Cambridge Dictionary", "British Council Grammar"],
  },
  {
    id: "pronouns", slug: "pronouns", title: "Pronouns: Replacing Nouns",
    module: "Parts of Speech", moduleSlug: "parts-of-speech", level: "A1-A2",
    objectives: [
      "Use personal, possessive, and reflexive pronouns",
      "Choose between subject and object pronouns",
      "Recognize relative and demonstrative pronouns",
    ],
    content_sections: [
      { heading: "Why we use pronouns", body: "Pronouns replace nouns so we don't repeat them: 'Maria called Maria's mother' becomes 'Maria called her mother.'" },
      { heading: "Categories", body: "Personal: I, you, he, she, it, we, they. Object: me, him, her, us, them. Possessive: my/mine, your/yours, his, her/hers, our/ours, their/theirs. Reflexive: myself, yourself, himself, herself, ourselves. Relative: who, which, that. Demonstrative: this, that, these, those." },
    ],
    visual_sentence: {
      sentence: "She gave him the book that she wrote herself.",
      tokens: [
        { word: "She", pos: "Subject pronoun", color: C.pronoun },
        { word: "gave", pos: "Verb", color: C.verb },
        { word: "him", pos: "Object pronoun", color: C.pronoun },
        { word: "the book", pos: "Noun phrase", color: C.noun },
        { word: "that", pos: "Relative pronoun", color: C.pronoun },
        { word: "she wrote", pos: "Clause", color: C.verb },
        { word: "herself", pos: "Reflexive pronoun", color: C.pronoun },
      ],
    },
    exercises: [
      { type: "mcq", question: "Choose the correct pronoun: ___ are my friends.", options: ["Them", "Their", "They", "Theirs"], answer: 2 },
      { type: "mcq", question: "Which is a reflexive pronoun?", options: ["yours", "yourself", "you", "your"], answer: 1 },
      { type: "mcq", question: "She trusts ___ (me / I).", options: ["I", "me", "my", "mine"], answer: 1 },
    ],
    related_resources: ["Perfect English Grammar", "ego4u"],
  },
  {
    id: "verbs", slug: "verbs", title: "Verbs: The Action & State Words",
    module: "Parts of Speech", moduleSlug: "parts-of-speech", level: "A1-A2",
    objectives: [
      "Distinguish action, linking, and helping verbs",
      "Identify transitive vs. intransitive verbs",
      "Recognize main verb plus auxiliary structure",
    ],
    content_sections: [
      { heading: "Three jobs verbs do", body: "Action verbs show what someone does (run, write, eat). Linking verbs connect a subject to a description (be, seem, become). Helping (auxiliary) verbs support the main verb (be, have, do, will, can)." },
      { heading: "Transitive vs intransitive", body: "Transitive verbs need an object: 'She wrote a letter.' Intransitive verbs do not: 'She slept.'" },
    ],
    visual_sentence: {
      sentence: "She is writing an important email.",
      tokens: [
        { word: "She", pos: "Pronoun", color: C.pronoun },
        { word: "is", pos: "Auxiliary", color: C.aux },
        { word: "writing", pos: "Main verb", color: C.verb },
        { word: "an important email", pos: "Object", color: C.obj },
      ],
    },
    exercises: [
      { type: "mcq", question: "Which is a linking verb?", options: ["run", "is", "throw", "build"], answer: 1 },
      { type: "mcq", question: "Which sentence has a transitive verb?", options: ["He sleeps.", "She arrived.", "I read a book.", "They laughed."], answer: 2 },
      { type: "mcq", question: "Which is an auxiliary verb?", options: ["have", "house", "happy", "honestly"], answer: 0 },
    ],
    related_resources: ["English Page", "Grammar Monster"],
  },
  {
    id: "adjectives", slug: "adjectives", title: "Adjectives: Describing Nouns",
    module: "Parts of Speech", moduleSlug: "parts-of-speech", level: "A2-B1",
    objectives: [
      "Use adjectives to describe nouns",
      "Apply the order of multiple adjectives",
      "Form comparative and superlative adjectives",
    ],
    content_sections: [
      { heading: "What adjectives do", body: "Adjectives describe nouns or pronouns: a tall man, a beautiful idea." },
      { heading: "Order and degree", body: "Order: opinion → size → age → shape → color → origin → material → purpose. Comparative: bigger / more interesting. Superlative: the biggest / the most interesting." },
    ],
    visual_sentence: {
      sentence: "She bought a beautiful old wooden chair.",
      tokens: [
        { word: "She", pos: "Pronoun", color: C.pronoun },
        { word: "bought", pos: "Verb", color: C.verb },
        { word: "a", pos: "Article", color: C.det },
        { word: "beautiful", pos: "Opinion adj.", color: C.adj },
        { word: "old", pos: "Age adj.", color: C.adj },
        { word: "wooden", pos: "Material adj.", color: C.adj },
        { word: "chair", pos: "Noun", color: C.noun },
      ],
    },
    exercises: [
      { type: "mcq", question: "Which adjective order is correct?", options: ["wooden old beautiful chair", "old beautiful wooden chair", "beautiful old wooden chair", "wooden beautiful old chair"], answer: 2 },
      { type: "mcq", question: "Comparative of 'good':", options: ["gooder", "more good", "better", "best"], answer: 2 },
      { type: "mcq", question: "Superlative of 'happy':", options: ["happier", "most happy", "happiest", "more happy"], answer: 2 },
    ],
    related_resources: ["Cambridge Dictionary", "British Council Grammar"],
  },
  {
    id: "adverbs", slug: "adverbs", title: "Adverbs: How, When, Where, How Much",
    module: "Parts of Speech", moduleSlug: "parts-of-speech", level: "A2-B1",
    objectives: [
      "Identify the main types of adverbs",
      "Place adverbs correctly in a sentence",
      "Avoid the common adverb-vs-adjective mistake",
    ],
    content_sections: [
      { heading: "Adverb types", body: "Manner: quickly, carefully. Time: yesterday, soon. Place: here, outside. Frequency: always, often, never. Degree: very, quite, extremely." },
      { heading: "Adverb vs adjective", body: "She drives careful → wrong. She drives carefully → correct. Adverbs modify verbs, adjectives, or other adverbs." },
    ],
    visual_sentence: {
      sentence: "He quickly finished his homework yesterday.",
      tokens: [
        { word: "He", pos: "Pronoun", color: C.pronoun },
        { word: "quickly", pos: "Adverb of manner", color: C.adv },
        { word: "finished", pos: "Verb", color: C.verb },
        { word: "his homework", pos: "Object", color: C.obj },
        { word: "yesterday", pos: "Adverb of time", color: C.adv },
      ],
    },
    exercises: [
      { type: "mcq", question: "Choose the adverb: She sings ___.", options: ["beautiful", "beauty", "beautifully", "beautify"], answer: 2 },
      { type: "mcq", question: "Which is an adverb of frequency?", options: ["here", "carefully", "often", "very"], answer: 2 },
      { type: "mcq", question: "Which sentence is correct?", options: ["He drives careful.", "He drives carefully.", "He drives carely.", "He carefully."], answer: 1 },
    ],
    related_resources: ["Perfect English Grammar"],
  },
  {
    id: "prepositions", slug: "prepositions", title: "Prepositions: Showing Relationships",
    module: "Parts of Speech", moduleSlug: "parts-of-speech", level: "A2-B1",
    objectives: [
      "Use prepositions of time (in, on, at)",
      "Use prepositions of place and direction",
      "Avoid common preposition errors",
    ],
    content_sections: [
      { heading: "Time: in / on / at", body: "in + months, years, seasons (in July, in 2024, in summer). on + days and dates (on Monday, on July 4). at + clock times and specific moments (at 7 pm, at noon)." },
      { heading: "Place and direction", body: "Place: in (a country/room), on (a surface), at (a point). Direction: to, from, into, onto, towards." },
    ],
    visual_sentence: {
      sentence: "The book is on the table in the kitchen.",
      tokens: [
        { word: "The book", pos: "Noun phrase", color: C.noun },
        { word: "is", pos: "Verb", color: C.verb },
        { word: "on", pos: "Preposition", color: C.prep },
        { word: "the table", pos: "Noun phrase", color: C.noun },
        { word: "in", pos: "Preposition", color: C.prep },
        { word: "the kitchen", pos: "Noun phrase", color: C.noun },
      ],
    },
    exercises: [
      { type: "mcq", question: "I was born ___ June.", options: ["in", "on", "at", "by"], answer: 0 },
      { type: "mcq", question: "Meet me ___ 7 pm.", options: ["in", "on", "at", "by"], answer: 2 },
      { type: "mcq", question: "Put the keys ___ the table.", options: ["at", "in", "on", "to"], answer: 2 },
    ],
    related_resources: ["British Council Grammar", "Grammar Monster"],
  },
  {
    id: "conjunctions", slug: "conjunctions", title: "Conjunctions: Connecting Ideas",
    module: "Parts of Speech", moduleSlug: "parts-of-speech", level: "B1",
    objectives: [
      "Use coordinating conjunctions (FANBOYS)",
      "Use subordinating conjunctions to add detail",
      "Recognize correlative conjunction pairs",
    ],
    content_sections: [
      { heading: "Three families", body: "Coordinating: For, And, Nor, But, Or, Yet, So (FANBOYS) — connect equals. Subordinating: because, although, when, if, while — introduce dependent clauses. Correlative: either…or, neither…nor, not only…but also, both…and." },
      { heading: "Comma rules", body: "Use a comma BEFORE a coordinating conjunction joining two independent clauses: 'I was tired, but I kept reading.' No comma needed for short joined items." },
    ],
    visual_sentence: {
      sentence: "She studied hard because she wanted to pass.",
      tokens: [
        { word: "She studied hard", pos: "Main clause", color: C.verb },
        { word: "because", pos: "Subordinating conj.", color: C.conj },
        { word: "she wanted to pass", pos: "Subordinate clause", color: C.verb },
      ],
    },
    exercises: [
      { type: "mcq", question: "Which is a coordinating conjunction?", options: ["because", "although", "but", "while"], answer: 2 },
      { type: "mcq", question: "I was tired, ___ I kept working.", options: ["because", "but", "so that", "if"], answer: 1 },
      { type: "mcq", question: "Which pair is correlative?", options: ["either / or", "and / but", "but / yet", "for / so"], answer: 0 },
    ],
    related_resources: ["Purdue OWL"],
  },
  {
    id: "interjections-determiners", slug: "interjections-determiners", title: "Interjections & Determiners",
    module: "Parts of Speech", moduleSlug: "parts-of-speech", level: "A2-B1",
    objectives: [
      "Choose between a, an, and the",
      "Use demonstratives and quantifiers correctly",
      "Recognize interjections and their punctuation",
    ],
    content_sections: [
      { heading: "Determiners", body: "Articles: a/an (indefinite), the (definite), zero article (general/uncountable). Demonstratives: this, that, these, those. Quantifiers: some, any, much, many, a lot of, few, little." },
      { heading: "Interjections", body: "Short words showing emotion: Oh! Wow! Ouch! Hey! They are usually followed by a comma or exclamation mark and stand alone grammatically." },
    ],
    visual_sentence: {
      sentence: "Wow! That clever boy found an answer.",
      tokens: [
        { word: "Wow!", pos: "Interjection", color: C.adv },
        { word: "That", pos: "Demonstrative", color: C.det },
        { word: "clever", pos: "Adjective", color: C.adj },
        { word: "boy", pos: "Noun", color: C.noun },
        { word: "found", pos: "Verb", color: C.verb },
        { word: "an", pos: "Article", color: C.det },
        { word: "answer", pos: "Noun", color: C.noun },
      ],
    },
    exercises: [
      { type: "mcq", question: "Choose the article: I saw ___ honest man.", options: ["a", "an", "the", "(none)"], answer: 1 },
      { type: "mcq", question: "Use ___ for a specific item we already know.", options: ["a", "an", "the", "some"], answer: 2 },
      { type: "mcq", question: "Which is an interjection?", options: ["Run!", "Wow!", "Quickly!", "Today!"], answer: 1 },
    ],
    related_resources: ["British Council Grammar"],
  },
];

const tense = (
  id: string,
  title: string,
  level: string,
  formula: string,
  when: string,
  vs: { sentence: string; tokens: VisualToken[] },
  exs: LessonExercise[],
): LessonData => ({
  id, slug: id, title,
  module: "Tenses", moduleSlug: "tenses", level,
  objectives: [
    `Understand when to use the ${title.toLowerCase()}`,
    "Form affirmative, negative, and question sentences",
    "Recognize the typical signal words",
  ],
  formula,
  content_sections: [
    { heading: "When do we use it?", body: when },
    { heading: "Form", body: `Use the structure: ${formula}. To make negatives, add the appropriate auxiliary + 'not'. To make questions, invert subject and auxiliary.` },
  ],
  visual_sentence: vs,
  exercises: exs,
  related_resources: ["Perfect English Grammar", "English Page"],
});

const MOD_B: LessonData[] = [
  tense("simple-present", "Simple Present", "A1-A2",
    "S + V1 (s/es for he/she/it)",
    "Facts, habits, routines, schedules, and general truths. Signal words: always, usually, often, sometimes, every day, never.",
    {
      sentence: "She teaches English every day.",
      tokens: [
        { word: "She", pos: "Pronoun", color: C.pronoun },
        { word: "teaches", pos: "Verb (3rd-person s)", color: C.verb },
        { word: "English", pos: "Noun", color: C.noun },
        { word: "every day", pos: "Time adverb", color: C.adv },
      ],
    },
    [
      { type: "mcq", question: "She ___ to school every morning.", options: ["go", "goes", "going", "gone"], answer: 1 },
      { type: "mcq", question: "Which is a signal word for simple present?", options: ["yesterday", "now", "usually", "next week"], answer: 2 },
      { type: "mcq", question: "Negative form: 'He works here.'", options: ["He don't works here.", "He doesn't work here.", "He not works here.", "He isn't work here."], answer: 1 },
    ],
  ),
  tense("present-continuous", "Present Continuous", "A1-A2",
    "S + am/is/are + V-ing",
    "Actions happening right now or around the present period. Temporary situations. Signal words: now, right now, at the moment, currently, today.",
    {
      sentence: "They are studying for the exam right now.",
      tokens: [
        { word: "They", pos: "Pronoun", color: C.pronoun },
        { word: "are", pos: "Auxiliary", color: C.aux },
        { word: "studying", pos: "V-ing", color: C.verb },
        { word: "for the exam", pos: "Prep. phrase", color: C.prep },
        { word: "right now", pos: "Time adverb", color: C.adv },
      ],
    },
    [
      { type: "mcq", question: "Look! She ___ a cake.", options: ["bake", "bakes", "is baking", "baking"], answer: 2 },
      { type: "mcq", question: "Which is a signal word?", options: ["always", "every week", "at the moment", "yesterday"], answer: 2 },
      { type: "mcq", question: "Question form: They are eating.", options: ["Do they eating?", "Are they eating?", "They are eating?", "Is they eat?"], answer: 1 },
    ],
  ),
  tense("present-perfect", "Present Perfect", "B1",
    "S + has/have + V3 (past participle)",
    "Past actions with present relevance, life experience, unfinished time periods. Signal words: ever, never, already, yet, just, since, for.",
    {
      sentence: "I have lived in Tokyo for five years.",
      tokens: [
        { word: "I", pos: "Pronoun", color: C.pronoun },
        { word: "have lived", pos: "Present perfect", color: C.verb },
        { word: "in Tokyo", pos: "Prep. phrase", color: C.prep },
        { word: "for five years", pos: "Duration", color: C.adv },
      ],
    },
    [
      { type: "mcq", question: "I ___ this movie before.", options: ["see", "saw", "have seen", "am seeing"], answer: 2 },
      { type: "mcq", question: "Pick the signal word for present perfect:", options: ["yesterday", "since 2020", "right now", "every day"], answer: 1 },
      { type: "mcq", question: "She ___ already finished her work.", options: ["have", "has", "is", "did"], answer: 1 },
    ],
  ),
  tense("present-perfect-continuous", "Present Perfect Continuous", "B1-B2",
    "S + has/have + been + V-ing",
    "An action that started in the past and continues to now, or just stopped, with emphasis on duration. Signal words: for, since, all day, lately.",
    {
      sentence: "She has been studying for three hours.",
      tokens: [
        { word: "She", pos: "Pronoun", color: C.pronoun },
        { word: "has been studying", pos: "Pres. perf. continuous", color: C.verb },
        { word: "for three hours", pos: "Duration", color: C.adv },
      ],
    },
    [
      { type: "mcq", question: "I ___ here for two hours.", options: ["wait", "have waited", "have been waiting", "am waiting"], answer: 2 },
      { type: "mcq", question: "Best signal word:", options: ["yesterday", "all morning", "next week", "usually"], answer: 1 },
      { type: "mcq", question: "She is tired because she ___ all day.", options: ["worked", "has been working", "works", "is working"], answer: 1 },
    ],
  ),
  tense("simple-past", "Simple Past", "A2",
    "S + V2 (past form)",
    "Completed actions at a definite past time. Signal words: yesterday, last week, in 2010, ago.",
    {
      sentence: "He visited Paris last summer.",
      tokens: [
        { word: "He", pos: "Pronoun", color: C.pronoun },
        { word: "visited", pos: "Verb (V2)", color: C.verb },
        { word: "Paris", pos: "Proper noun", color: C.noun },
        { word: "last summer", pos: "Time adverb", color: C.adv },
      ],
    },
    [
      { type: "mcq", question: "We ___ to the cinema yesterday.", options: ["go", "went", "have gone", "are going"], answer: 1 },
      { type: "mcq", question: "Past form of 'buy':", options: ["buyed", "bought", "boughts", "buying"], answer: 1 },
      { type: "mcq", question: "Negative: I ___ see him.", options: ["don't", "didn't", "haven't", "wasn't"], answer: 1 },
    ],
  ),
  tense("past-continuous", "Past Continuous", "B1",
    "S + was/were + V-ing",
    "An action in progress at a specific past moment, or interrupted by another past action. Signal words: while, when, at 8 pm yesterday.",
    {
      sentence: "I was reading when the phone rang.",
      tokens: [
        { word: "I", pos: "Pronoun", color: C.pronoun },
        { word: "was reading", pos: "Past continuous", color: C.verb },
        { word: "when", pos: "Conjunction", color: C.conj },
        { word: "the phone", pos: "Subject", color: C.noun },
        { word: "rang", pos: "Past simple", color: C.verb },
      ],
    },
    [
      { type: "mcq", question: "I ___ TV when she called.", options: ["watch", "watched", "was watching", "have watched"], answer: 2 },
      { type: "mcq", question: "While he ___, the phone rang.", options: ["sleeps", "slept", "was sleeping", "is sleeping"], answer: 2 },
      { type: "mcq", question: "Question: ___ you working at 9?", options: ["Did", "Were", "Was", "Have"], answer: 1 },
    ],
  ),
  tense("past-perfect", "Past Perfect", "B2",
    "S + had + V3",
    "An action completed BEFORE another past action. Signal words: by the time, before, after, already, just, never (in the past).",
    {
      sentence: "By 8 pm, they had already left.",
      tokens: [
        { word: "By 8 pm", pos: "Time marker", color: C.adv },
        { word: "they", pos: "Pronoun", color: C.pronoun },
        { word: "had already left", pos: "Past perfect", color: C.verb },
      ],
    },
    [
      { type: "mcq", question: "When I arrived, the train ___.", options: ["leaves", "left", "had left", "has left"], answer: 2 },
      { type: "mcq", question: "She ___ never ___ sushi before.", options: ["has / eaten", "had / eaten", "have / eaten", "did / eat"], answer: 1 },
      { type: "mcq", question: "Best signal word:", options: ["yesterday", "right now", "by 6 pm", "always"], answer: 2 },
    ],
  ),
  tense("past-perfect-continuous", "Past Perfect Continuous", "B2-C1",
    "S + had + been + V-ing",
    "Duration of an action up to a point in the past. Signal words: for, since, before, by the time.",
    {
      sentence: "He had been working there for ten years before he retired.",
      tokens: [
        { word: "He", pos: "Pronoun", color: C.pronoun },
        { word: "had been working", pos: "Past perf. continuous", color: C.verb },
        { word: "there", pos: "Adverb of place", color: C.adv },
        { word: "for ten years", pos: "Duration", color: C.adv },
        { word: "before he retired", pos: "Subordinate clause", color: C.conj },
      ],
    },
    [
      { type: "mcq", question: "She ___ for an hour before he arrived.", options: ["waited", "was waiting", "had been waiting", "has waited"], answer: 2 },
      { type: "mcq", question: "Pick the signal phrase:", options: ["right now", "before that", "every day", "at the moment"], answer: 1 },
      { type: "mcq", question: "He was tired because he ___.", options: ["ran", "had been running", "is running", "runs"], answer: 1 },
    ],
  ),
  tense("simple-future", "Simple Future (will / going to)", "A2-B1",
    "S + will + V1 / S + am-is-are going to + V1",
    "WILL: predictions, promises, spontaneous decisions. GOING TO: plans, intentions, evidence-based predictions.",
    {
      sentence: "We will travel to Italy next summer.",
      tokens: [
        { word: "We", pos: "Pronoun", color: C.pronoun },
        { word: "will travel", pos: "Future simple", color: C.verb },
        { word: "to Italy", pos: "Prep. phrase", color: C.prep },
        { word: "next summer", pos: "Time adverb", color: C.adv },
      ],
    },
    [
      { type: "mcq", question: "Look at those clouds! It ___ rain.", options: ["will", "is going to", "rains", "is raining"], answer: 1 },
      { type: "mcq", question: "I ___ help you carry that. (offer)", options: ["am going to", "will", "am", "do"], answer: 1 },
      { type: "mcq", question: "We ___ visit Spain next summer. (plan)", options: ["will", "are going to", "visit", "would"], answer: 1 },
    ],
  ),
  tense("future-continuous", "Future Continuous", "B1-B2",
    "S + will be + V-ing",
    "An action in progress at a specific future time, or polite questions about future plans. Signal words: this time tomorrow, at 8 pm tonight.",
    {
      sentence: "This time tomorrow, I will be flying to Tokyo.",
      tokens: [
        { word: "This time tomorrow", pos: "Time marker", color: C.adv },
        { word: "I", pos: "Pronoun", color: C.pronoun },
        { word: "will be flying", pos: "Future continuous", color: C.verb },
        { word: "to Tokyo", pos: "Prep. phrase", color: C.prep },
      ],
    },
    [
      { type: "mcq", question: "This time tomorrow I ___ on the beach.", options: ["lie", "will lie", "will be lying", "am lying"], answer: 2 },
      { type: "mcq", question: "Polite question: ___ you ___ the car tonight?", options: ["Will / use", "Will / be using", "Are / using", "Do / use"], answer: 1 },
      { type: "mcq", question: "Pick the signal phrase:", options: ["yesterday", "at 8 pm tonight", "last week", "ago"], answer: 1 },
    ],
  ),
  tense("future-perfect", "Future Perfect", "B2",
    "S + will have + V3",
    "An action that will be completed BEFORE a specific future time. Signal words: by, by the time, before.",
    {
      sentence: "By 2030, she will have graduated from university.",
      tokens: [
        { word: "By 2030", pos: "Future time marker", color: C.adv },
        { word: "she", pos: "Pronoun", color: C.pronoun },
        { word: "will have graduated", pos: "Future perfect", color: C.verb },
        { word: "from university", pos: "Prep. phrase", color: C.prep },
      ],
    },
    [
      { type: "mcq", question: "By next year, I ___ here for ten years.", options: ["work", "will work", "will have worked", "had worked"], answer: 2 },
      { type: "mcq", question: "She ___ the book by Friday.", options: ["finished", "will finish", "will have finished", "has finished"], answer: 2 },
      { type: "mcq", question: "Pick the signal word:", options: ["now", "by 9 pm", "always", "ago"], answer: 1 },
    ],
  ),
  tense("future-perfect-continuous", "Future Perfect Continuous", "C1",
    "S + will have been + V-ing",
    "Duration of an action up to a point in the future. Signal words: by, for, by the time.",
    {
      sentence: "By June, they will have been living here for five years.",
      tokens: [
        { word: "By June", pos: "Future time marker", color: C.adv },
        { word: "they", pos: "Pronoun", color: C.pronoun },
        { word: "will have been living", pos: "Future perf. continuous", color: C.verb },
        { word: "here", pos: "Adverb of place", color: C.adv },
        { word: "for five years", pos: "Duration", color: C.adv },
      ],
    },
    [
      { type: "mcq", question: "By June, we ___ here for five years.", options: ["live", "will live", "will have been living", "have lived"], answer: 2 },
      { type: "mcq", question: "She ___ for the test for a month by Sunday.", options: ["studies", "has studied", "will have been studying", "studied"], answer: 2 },
      { type: "mcq", question: "Best signal phrase:", options: ["right now", "by 2030", "yesterday", "ago"], answer: 1 },
    ],
  ),
  tense("tense-overview-timeline", "Tense Overview & Timeline", "B2",
    "All 12 tenses on one timeline",
    "Choosing the right tense depends on TIME (past/present/future) and ASPECT (simple/continuous/perfect/perfect-continuous). Compare and review all 12 forms together to feel the system as a whole.",
    {
      sentence: "Past, present, and future actions live on one timeline.",
      tokens: [
        { word: "Past", pos: "Time (past)", color: C.adv },
        { word: "present", pos: "Time (present)", color: C.adv },
        { word: "future", pos: "Time (future)", color: C.adv },
        { word: "actions", pos: "Noun", color: C.noun },
        { word: "live", pos: "Verb", color: C.verb },
        { word: "on one timeline", pos: "Prep. phrase", color: C.prep },
      ],
    },
    [
      { type: "mcq", question: "Which tense for: 'I ___ TV when she called.'?", options: ["Past Simple", "Past Continuous", "Past Perfect", "Present Perfect"], answer: 1 },
      { type: "mcq", question: "Which tense expresses duration up to now?", options: ["Simple Present", "Present Perfect Continuous", "Past Perfect", "Future Simple"], answer: 1 },
      { type: "mcq", question: "Best tense for a finished past time: 'last week':", options: ["Present Perfect", "Past Continuous", "Simple Past", "Past Perfect"], answer: 2 },
    ],
  ),
];

const MOD_C: LessonData[] = [
  {
    id: "active-voice", slug: "active-voice", title: "Active Voice",
    module: "Voice", moduleSlug: "voice", level: "B1",
    objectives: [
      "Identify active voice sentences",
      "Understand why active voice is usually clearer",
      "Recognize subject + verb + object structure",
    ],
    content_sections: [
      { heading: "Subject does the action", body: "In active voice, the subject performs the action: 'The chef cooked the meal.' Active voice is direct, clear, and energetic — preferred in most writing." },
    ],
    visual_sentence: {
      sentence: "The chef cooked a delicious meal.",
      tokens: [
        { word: "The chef", pos: "Subject (doer)", color: C.noun },
        { word: "cooked", pos: "Active verb", color: C.verb },
        { word: "a delicious meal", pos: "Object", color: C.obj },
      ],
    },
    exercises: [
      { type: "mcq", question: "Which sentence is in active voice?", options: ["The cake was eaten.", "The boy ate the cake.", "The cake had been eaten.", "The cake is being eaten."], answer: 1 },
      { type: "mcq", question: "Active voice usually feels:", options: ["Vague", "Clear and direct", "Formal and distant", "Wordy"], answer: 1 },
      { type: "mcq", question: "Choose the active sentence:", options: ["The car was driven by Maria.", "Maria drove the car.", "The car is driven daily.", "Driving the car is fun."], answer: 1 },
    ],
    related_resources: ["Purdue OWL", "Hemingway Editor"],
  },
  {
    id: "passive-voice", slug: "passive-voice", title: "Passive Voice",
    module: "Voice", moduleSlug: "voice", level: "B2",
    objectives: [
      "Form the passive voice in different tenses",
      "Decide when passive voice is the right choice",
      "Convert sentences from active to passive",
    ],
    formula: "S + be (in any tense) + V3 (+ by + agent)",
    content_sections: [
      { heading: "When to use it", body: "Use passive voice when the action or receiver matters more than the doer, when the doer is unknown or obvious, or in scientific/formal writing: 'The bridge was built in 1890.'" },
      { heading: "Conversion across tenses", body: "Present: is/are + V3. Past: was/were + V3. Present Perfect: has/have been + V3. Future: will be + V3. Modal: can/should/must + be + V3." },
    ],
    visual_sentence: {
      sentence: "The bridge was built by skilled engineers.",
      tokens: [
        { word: "The bridge", pos: "Subject (receiver)", color: C.noun },
        { word: "was built", pos: "Passive verb", color: C.verb },
        { word: "by skilled engineers", pos: "Agent", color: C.prep },
      ],
    },
    exercises: [
      { type: "mcq", question: "Passive of 'They build houses.':", options: ["Houses build them.", "Houses are built.", "Houses were build.", "Houses are building."], answer: 1 },
      { type: "mcq", question: "Passive of 'The cat ate the fish.':", options: ["The fish was eaten by the cat.", "The fish ate the cat.", "The fish is eaten by cat.", "The fish has eat by the cat."], answer: 0 },
      { type: "mcq", question: "Best use of passive voice:", options: ["A friend told me a story.", "The window was broken last night.", "I cooked dinner.", "She runs every morning."], answer: 1 },
    ],
    related_resources: ["British Council Grammar", "Perfect English Grammar"],
  },
];

const MOD_D: LessonData[] = [
  {
    id: "reported-statements", slug: "reported-statements", title: "Direct vs. Indirect Speech — Statements",
    module: "Narration", moduleSlug: "narration", level: "B1-B2",
    objectives: [
      "Convert direct speech to indirect speech",
      "Apply the tense backshift rule",
      "Change pronouns and time expressions correctly",
    ],
    content_sections: [
      { heading: "Backshift", body: "When the reporting verb is in the past (said, told), the reported verb usually shifts back: present → past, past → past perfect, will → would, can → could." },
      { heading: "Pronoun & time changes", body: "I → he/she, we → they, today → that day, yesterday → the previous day, tomorrow → the next day, here → there." },
    ],
    visual_sentence: {
      sentence: "She said that she was tired.",
      tokens: [
        { word: "She", pos: "Reporter (pronoun)", color: C.pronoun },
        { word: "said", pos: "Reporting verb", color: C.verb },
        { word: "that", pos: "Conjunction", color: C.conj },
        { word: "she was tired", pos: "Reported clause (backshifted)", color: C.verb },
      ],
    },
    exercises: [
      { type: "mcq", question: "Direct: 'I am tired.' → She said ___.", options: ["she is tired", "she was tired", "she has been tired", "she will be tired"], answer: 1 },
      { type: "mcq", question: "Direct: 'I will call you.' → He said ___.", options: ["he will call me", "he would call me", "he calls me", "he has called me"], answer: 1 },
      { type: "mcq", question: "Direct: 'I saw it yesterday.' → She said she ___ it ___.", options: ["saw / yesterday", "had seen / the previous day", "sees / today", "has seen / now"], answer: 1 },
    ],
    related_resources: ["Perfect English Grammar"],
  },
  {
    id: "reported-questions", slug: "reported-questions", title: "Reported Questions",
    module: "Narration", moduleSlug: "narration", level: "B2",
    objectives: [
      "Report yes/no questions with if / whether",
      "Report wh-questions with the question word",
      "Use statement word order in reported questions",
    ],
    content_sections: [
      { heading: "Yes/No questions", body: "Use 'if' or 'whether'. 'Are you tired?' → She asked if I was tired." },
      { heading: "Wh-questions", body: "Keep the question word, but use STATEMENT word order. 'Where do you live?' → She asked where I lived. (NOT 'where did I live')" },
    ],
    visual_sentence: {
      sentence: "He asked where I lived.",
      tokens: [
        { word: "He", pos: "Reporter", color: C.pronoun },
        { word: "asked", pos: "Reporting verb", color: C.verb },
        { word: "where", pos: "Question word", color: C.conj },
        { word: "I lived", pos: "Statement word order", color: C.verb },
      ],
    },
    exercises: [
      { type: "mcq", question: "'Do you like coffee?' → He asked ___.", options: ["if I liked coffee", "do I like coffee", "if did I like coffee", "if I like coffee"], answer: 0 },
      { type: "mcq", question: "'Where are you from?' → She asked ___.", options: ["where am I from", "where I was from", "where was I from", "from where I was"], answer: 1 },
      { type: "mcq", question: "Reported questions use:", options: ["question word order", "statement word order", "no auxiliary at all", "always present tense"], answer: 1 },
    ],
    related_resources: ["British Council Grammar"],
  },
  {
    id: "reported-commands", slug: "reported-commands", title: "Reported Commands, Requests & Exclamations",
    module: "Narration", moduleSlug: "narration", level: "B2",
    objectives: [
      "Report commands using told/asked/ordered + to-infinitive",
      "Report requests politely",
      "Convert exclamations into reported speech",
    ],
    content_sections: [
      { heading: "Commands and requests", body: "'Sit down.' → He told me to sit down. 'Please open the window.' → She asked me to open the window. Use 'not + to' for negatives: He told me not to be late." },
      { heading: "Exclamations", body: "'What a beautiful day!' → She exclaimed that it was a beautiful day." },
    ],
    visual_sentence: {
      sentence: "The teacher told us to be quiet.",
      tokens: [
        { word: "The teacher", pos: "Reporter (subject)", color: C.noun },
        { word: "told", pos: "Reporting verb", color: C.verb },
        { word: "us", pos: "Object", color: C.pronoun },
        { word: "to be quiet", pos: "to-infinitive command", color: C.verb },
      ],
    },
    exercises: [
      { type: "mcq", question: "'Close the door.' → He told me ___.", options: ["close the door", "to close the door", "closing the door", "that I closed the door"], answer: 1 },
      { type: "mcq", question: "'Don't speak.' → She asked me ___.", options: ["not to speak", "to not speak", "no speaking", "don't speak"], answer: 0 },
      { type: "mcq", question: "'Please help me.' → He asked me ___.", options: ["help him", "to help him", "if I help him", "for help me"], answer: 1 },
    ],
    related_resources: ["Perfect English Grammar"],
  },
];

const MOD_E: LessonData[] = [
  {
    id: "zero-conditional", slug: "zero-conditional", title: "Zero Conditional",
    module: "Conditionals", moduleSlug: "conditionals", level: "A2-B1",
    objectives: [
      "Use the zero conditional for general truths",
      "Form: If + present, present",
      "Replace 'if' with 'when' for habitual results",
    ],
    formula: "If + present simple, present simple",
    content_sections: [
      { heading: "Facts and truths", body: "The zero conditional describes things that are always true: 'If you heat water to 100°C, it boils.' You can replace 'if' with 'when' with the same meaning." },
    ],
    visual_sentence: {
      sentence: "If you heat water, it boils.",
      tokens: [
        { word: "If", pos: "Conditional", color: C.conj },
        { word: "you heat water", pos: "Condition (present)", color: C.verb },
        { word: "it boils", pos: "Result (present)", color: C.verb },
      ],
    },
    exercises: [
      { type: "mcq", question: "If you heat ice, it ___.", options: ["melts", "will melt", "would melt", "is melting"], answer: 0 },
      { type: "mcq", question: "Zero conditional describes:", options: ["future plans", "wishes", "general truths", "polite requests"], answer: 2 },
      { type: "mcq", question: "Correct form:", options: ["If it rains, plants grow.", "If it will rain, plants grow.", "If it rains, plants will grow.", "If rains, plants grow."], answer: 0 },
    ],
    related_resources: ["British Council Grammar"],
  },
  {
    id: "first-conditional", slug: "first-conditional", title: "First Conditional",
    module: "Conditionals", moduleSlug: "conditionals", level: "B1",
    objectives: [
      "Use the first conditional for real future possibilities",
      "Form: If + present, will + verb",
      "Distinguish from zero and second conditionals",
    ],
    formula: "If + present simple, will + V1",
    content_sections: [
      { heading: "Real future possibility", body: "Used when something is likely to happen: 'If it rains, we will stay inside.' The if-clause uses present (NOT will)." },
    ],
    visual_sentence: {
      sentence: "If it rains, we will stay inside.",
      tokens: [
        { word: "If", pos: "Conditional", color: C.conj },
        { word: "it rains", pos: "Condition (present)", color: C.verb },
        { word: "we", pos: "Pronoun", color: C.pronoun },
        { word: "will stay", pos: "Result (will + V1)", color: C.verb },
        { word: "inside", pos: "Adverb", color: C.adv },
      ],
    },
    exercises: [
      { type: "mcq", question: "If it rains, we ___ at home.", options: ["stay", "will stay", "would stay", "stayed"], answer: 1 },
      { type: "mcq", question: "If you ___ hard, you will pass.", options: ["study", "will study", "studied", "studying"], answer: 0 },
      { type: "mcq", question: "First conditional describes:", options: ["impossible past", "general truths", "real future possibility", "polite suggestion"], answer: 2 },
    ],
    related_resources: ["Perfect English Grammar"],
  },
  {
    id: "second-conditional", slug: "second-conditional", title: "Second Conditional",
    module: "Conditionals", moduleSlug: "conditionals", level: "B1-B2",
    objectives: [
      "Use the second conditional for unreal/hypothetical present",
      "Form: If + past, would + verb",
      "Use 'were' for all subjects with 'be'",
    ],
    formula: "If + past simple, would + V1",
    content_sections: [
      { heading: "Unreal present", body: "Used to talk about hypothetical situations: 'If I won the lottery, I would travel the world.' Use 'were' for all subjects: 'If I were you...'" },
    ],
    visual_sentence: {
      sentence: "If I were rich, I would travel the world.",
      tokens: [
        { word: "If", pos: "Conditional", color: C.conj },
        { word: "I were rich", pos: "Unreal condition (past)", color: C.verb },
        { word: "I", pos: "Pronoun", color: C.pronoun },
        { word: "would travel", pos: "Result (would + V1)", color: C.verb },
        { word: "the world", pos: "Object", color: C.obj },
      ],
    },
    exercises: [
      { type: "mcq", question: "If I ___ rich, I would help others.", options: ["am", "was", "were", "will be"], answer: 2 },
      { type: "mcq", question: "If I won the lottery, I ___ buy a house.", options: ["will", "would", "won't", "have"], answer: 1 },
      { type: "mcq", question: "Second conditional is used for:", options: ["likely future events", "unreal hypotheticals", "facts", "past habits"], answer: 1 },
    ],
    related_resources: ["British Council Grammar"],
  },
  {
    id: "third-conditional-mixed", slug: "third-conditional-mixed", title: "Third Conditional & Mixed",
    module: "Conditionals", moduleSlug: "conditionals", level: "B2-C1",
    objectives: [
      "Use the third conditional to talk about unreal past",
      "Form: If + past perfect, would have + V3",
      "Recognize mixed conditional structures",
    ],
    formula: "If + past perfect, would have + V3",
    content_sections: [
      { heading: "Unreal past", body: "Used to imagine different past outcomes: 'If I had studied harder, I would have passed.' (But I didn't, so I didn't.)" },
      { heading: "Mixed conditionals", body: "Combine clauses for past condition + present result: 'If I had taken that job, I would be in Paris now.'" },
    ],
    visual_sentence: {
      sentence: "If she had studied, she would have passed.",
      tokens: [
        { word: "If", pos: "Conditional", color: C.conj },
        { word: "she had studied", pos: "Unreal past condition", color: C.verb },
        { word: "she", pos: "Pronoun", color: C.pronoun },
        { word: "would have passed", pos: "Unreal past result", color: C.verb },
      ],
    },
    exercises: [
      { type: "mcq", question: "If I ___ harder, I would have passed.", options: ["study", "studied", "had studied", "would study"], answer: 2 },
      { type: "mcq", question: "If she had left earlier, she ___ the train.", options: ["would catch", "caught", "would have caught", "had caught"], answer: 2 },
      { type: "mcq", question: "Third conditional refers to:", options: ["future possibility", "unreal past", "general truth", "polite request"], answer: 1 },
    ],
    related_resources: ["Perfect English Grammar"],
  },
];

const MOD_F: LessonData[] = [
  {
    id: "subject-verb-agreement", slug: "subject-verb-agreement", title: "Subject-Verb Agreement",
    module: "Essential Grammar", moduleSlug: "essential-grammar", level: "B1-B2",
    objectives: [
      "Match singular subjects with singular verbs",
      "Handle tricky cases: collective nouns, either/or, there is/are",
      "Avoid common agreement errors",
    ],
    content_sections: [
      { heading: "Tricky cases", body: "With either/or and neither/nor, the verb agrees with the nearer subject. Collective nouns (team, family) take a singular verb in American English. 'There is + singular' / 'There are + plural'." },
    ],
    visual_sentence: {
      sentence: "The team is playing well today.",
      tokens: [
        { word: "The team", pos: "Collective noun (singular)", color: C.noun },
        { word: "is playing", pos: "Singular verb", color: C.verb },
        { word: "well", pos: "Adverb", color: C.adv },
        { word: "today", pos: "Adverb of time", color: C.adv },
      ],
    },
    exercises: [
      { type: "mcq", question: "The team ___ playing well.", options: ["is", "are", "be", "were"], answer: 0 },
      { type: "mcq", question: "Neither John nor his friends ___ here.", options: ["is", "are", "was", "be"], answer: 1 },
      { type: "mcq", question: "There ___ many books on the shelf.", options: ["is", "was", "are", "be"], answer: 2 },
    ],
    related_resources: ["Purdue OWL"],
  },
  {
    id: "articles-deep-dive", slug: "articles-deep-dive", title: "Articles (a, an, the) Deep Dive",
    module: "Essential Grammar", moduleSlug: "essential-grammar", level: "A2-B1",
    objectives: [
      "Choose between a, an, and the correctly",
      "Recognize when to use no article (zero article)",
      "Avoid common ESL article mistakes",
    ],
    content_sections: [
      { heading: "Rules", body: "Use 'a/an' for any one of many (a book, an apple). Use 'the' when both speaker and listener know the specific item. Use no article for general plural or uncountable nouns: 'I love music.'" },
    ],
    visual_sentence: {
      sentence: "The cat sat on a soft cushion.",
      tokens: [
        { word: "The", pos: "Definite article", color: C.det },
        { word: "cat", pos: "Noun", color: C.noun },
        { word: "sat", pos: "Verb", color: C.verb },
        { word: "on", pos: "Preposition", color: C.prep },
        { word: "a", pos: "Indefinite article", color: C.det },
        { word: "soft", pos: "Adjective", color: C.adj },
        { word: "cushion", pos: "Noun", color: C.noun },
      ],
    },
    exercises: [
      { type: "mcq", question: "I bought ___ apple and ___ banana.", options: ["a / a", "an / a", "the / the", "an / the"], answer: 1 },
      { type: "mcq", question: "He plays ___ guitar.", options: ["a", "an", "the", "(no article)"], answer: 2 },
      { type: "mcq", question: "I love ___ music.", options: ["a", "an", "the", "(no article)"], answer: 3 },
    ],
    related_resources: ["British Council Grammar"],
  },
  {
    id: "modal-verbs", slug: "modal-verbs", title: "Modal Verbs",
    module: "Essential Grammar", moduleSlug: "essential-grammar", level: "B1-B2",
    objectives: [
      "Use modals to express ability, permission, and obligation",
      "Distinguish between can / could / may / might",
      "Use 'must' vs. 'have to' correctly",
    ],
    content_sections: [
      { heading: "Common modals", body: "Can/could (ability, permission). May/might (possibility, polite permission). Must / have to (obligation). Should / ought to (advice). Will / would (future / polite). Shall (offers)." },
    ],
    visual_sentence: {
      sentence: "You should call your mother today.",
      tokens: [
        { word: "You", pos: "Pronoun", color: C.pronoun },
        { word: "should", pos: "Modal (advice)", color: C.aux },
        { word: "call", pos: "Main verb", color: C.verb },
        { word: "your mother", pos: "Object", color: C.obj },
        { word: "today", pos: "Adverb of time", color: C.adv },
      ],
    },
    exercises: [
      { type: "mcq", question: "You ___ smoke here. (prohibition)", options: ["must not", "don't have to", "should", "could"], answer: 0 },
      { type: "mcq", question: "I ___ swim when I was five.", options: ["can", "could", "may", "must"], answer: 1 },
      { type: "mcq", question: "It ___ rain later. (possibility)", options: ["must", "might", "shall", "would"], answer: 1 },
    ],
    related_resources: ["Perfect English Grammar"],
  },
  {
    id: "gerunds-infinitives", slug: "gerunds-infinitives", title: "Gerunds vs. Infinitives",
    module: "Essential Grammar", moduleSlug: "essential-grammar", level: "B2",
    objectives: [
      "Identify verbs followed by gerund (V-ing)",
      "Identify verbs followed by infinitive (to + V)",
      "Notice meaning changes: stop, remember, try, forget",
    ],
    content_sections: [
      { heading: "Common patterns", body: "Gerund verbs: enjoy, avoid, finish, suggest, mind, consider. Infinitive verbs: want, need, hope, decide, plan, agree." },
      { heading: "Meaning changes", body: "'Stop smoking' = quit. 'Stop to smoke' = pause to have one. 'Remember to lock' (do it) vs. 'remember locking' (recall doing)." },
    ],
    visual_sentence: {
      sentence: "She enjoys swimming but wants to rest.",
      tokens: [
        { word: "She", pos: "Pronoun", color: C.pronoun },
        { word: "enjoys", pos: "Gerund-taking verb", color: C.verb },
        { word: "swimming", pos: "Gerund", color: C.verb },
        { word: "but", pos: "Conjunction", color: C.conj },
        { word: "wants", pos: "Infinitive-taking verb", color: C.verb },
        { word: "to rest", pos: "to-infinitive", color: C.verb },
      ],
    },
    exercises: [
      { type: "mcq", question: "I enjoy ___ to music.", options: ["listen", "to listen", "listening", "listened"], answer: 2 },
      { type: "mcq", question: "She decided ___ early.", options: ["leave", "to leave", "leaving", "left"], answer: 1 },
      { type: "mcq", question: "He stopped ___ a coffee. (paused for a coffee)", options: ["drink", "drinking", "to drink", "drank"], answer: 2 },
    ],
    related_resources: ["British Council Grammar"],
  },
  {
    id: "relative-clauses", slug: "relative-clauses", title: "Relative Clauses",
    module: "Essential Grammar", moduleSlug: "essential-grammar", level: "B2",
    objectives: [
      "Use defining and non-defining relative clauses",
      "Choose who, which, that, whose, where",
      "Punctuate non-defining clauses with commas",
    ],
    content_sections: [
      { heading: "Defining vs. non-defining", body: "Defining clauses identify the noun (no commas): 'The man who called is my uncle.' Non-defining add extra info (use commas): 'My uncle, who lives in Rome, called.'" },
      { heading: "Choosing pronouns", body: "Who → people. Which → things. That → people or things (defining only). Whose → possession. Where → places. When → times." },
    ],
    visual_sentence: {
      sentence: "The book that I read was excellent.",
      tokens: [
        { word: "The book", pos: "Main noun", color: C.noun },
        { word: "that", pos: "Relative pronoun", color: C.pronoun },
        { word: "I read", pos: "Defining clause", color: C.verb },
        { word: "was", pos: "Linking verb", color: C.verb },
        { word: "excellent", pos: "Adjective", color: C.adj },
      ],
    },
    exercises: [
      { type: "mcq", question: "The book ___ I read was great.", options: ["who", "which", "whose", "where"], answer: 1 },
      { type: "mcq", question: "The man ___ wallet I found called me.", options: ["who", "which", "whose", "that"], answer: 2 },
      { type: "mcq", question: "Non-defining clauses use:", options: ["no punctuation", "commas", "dashes only", "parentheses only"], answer: 1 },
    ],
    related_resources: ["Perfect English Grammar"],
  },
  {
    id: "common-esl-errors", slug: "common-esl-errors", title: "Common ESL Errors & Confusing Words",
    module: "Essential Grammar", moduleSlug: "essential-grammar", level: "B1-C1",
    objectives: [
      "Distinguish frequently confused word pairs",
      "Avoid the most common ESL grammar mistakes",
      "Build self-editing awareness",
    ],
    content_sections: [
      { heading: "Top confusable pairs", body: "affect (verb) vs. effect (noun); its (possessive) vs. it's (it is); much (uncountable) vs. many (countable); since (point in time) vs. for (duration); borrow (take) vs. lend (give)." },
      { heading: "Tense traps", body: "Native speakers expect present perfect with 'since/for/yet/already', simple past with 'yesterday/ago', and present continuous (not simple) for actions happening right now." },
    ],
    visual_sentence: {
      sentence: "I have lived here since 2020, not for 2020.",
      tokens: [
        { word: "I", pos: "Pronoun", color: C.pronoun },
        { word: "have lived", pos: "Present perfect", color: C.verb },
        { word: "here", pos: "Adverb of place", color: C.adv },
        { word: "since 2020", pos: "Correct: point in time", color: C.adj },
        { word: "not for 2020", pos: "Wrong: 'for' = duration", color: C.adv },
      ],
    },
    exercises: [
      { type: "mcq", question: "How does sleep ___ your mood?", options: ["effect", "affect", "affected", "effected"], answer: 1 },
      { type: "mcq", question: "I've worked here ___ 2020.", options: ["for", "since", "during", "from"], answer: 1 },
      { type: "mcq", question: "Can I ___ your pen?", options: ["lend", "borrow", "take it", "give"], answer: 1 },
    ],
    related_resources: ["Grammarly Blog", "LanguageTool"],
  },
];

export const MODULES: ModuleData[] = [
  { id: "parts-of-speech", n: "A", slug: "parts-of-speech", title: "Parts of Speech",
    desc: "The 8 building blocks of English grammar — nouns, verbs, adjectives, and more.",
    color: "from-blue-600 to-blue-500", lessons: MOD_A },
  { id: "tenses", n: "B", slug: "tenses", title: "Tenses",
    desc: "All 12 English tenses explained, plus a master timeline overview.",
    color: "from-blue-600 to-violet-500", lessons: MOD_B },
  { id: "voice", n: "C", slug: "voice", title: "Voice",
    desc: "Active vs. passive voice — and when to choose each.",
    color: "from-violet-500 to-violet-600", lessons: MOD_C },
  { id: "narration", n: "D", slug: "narration", title: "Narration / Reported Speech",
    desc: "Tense backshift, pronoun changes, and reported questions.",
    color: "from-violet-500 to-fuchsia-500", lessons: MOD_D },
  { id: "conditionals", n: "E", slug: "conditionals", title: "Conditionals",
    desc: "Zero, first, second, third, and mixed if-clauses.",
    color: "from-fuchsia-500 to-rose-500", lessons: MOD_E },
  { id: "essential-grammar", n: "F", slug: "essential-grammar", title: "Essential Grammar Topics",
    desc: "Articles, modals, gerunds vs. infinitives, relative clauses, and confusing words.",
    color: "from-rose-500 to-amber-500", lessons: MOD_F },
];

export const getLesson = (moduleSlug: string, lessonSlug: string): LessonData | undefined => {
  const mod = MODULES.find((m) => m.slug === moduleSlug);
  return mod?.lessons.find((l) => l.slug === lessonSlug);
};

export const ALL_LESSONS: LessonData[] = MODULES.flatMap((m) => m.lessons);
