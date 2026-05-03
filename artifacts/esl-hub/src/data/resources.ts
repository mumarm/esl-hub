export interface Resource {
  title: string;
  provider: string;
  site: string;
  cat: string;
  type: string;
  desc: string;
  levels: string[];
  free: boolean;
}

export const CATEGORIES = [
  "All",
  "Dictionaries",
  "Idioms & Phrases",
  "Grammar",
  "Listening & Pronunciation",
  "Reading & Vocabulary",
  "Writing Tools",
  "Teacher Resources",
  "Interactive & Games",
  "Test Prep",
];

export const LEVELS = ["All levels", "A1-A2", "B1-B2", "C1-C2"];
export const TYPES = ["All types", "Website", "App", "Podcast", "Video", "Worksheet", "Tool"];

export const RESOURCES: Resource[] = [
  // --- Dictionaries (12) ---
  { title: "Cambridge Dictionary", provider: "Cambridge University Press", site: "dictionary.cambridge.org", cat: "Dictionaries", type: "Website", desc: "Definitions, pronunciation, grammar info, and CEFR levels indicated for every entry.", levels: ["All levels"], free: true },
  { title: "Oxford Learner's Dictionary", provider: "Oxford University Press", site: "oxfordlearnersdictionaries.com", cat: "Dictionaries", type: "Website", desc: "Designed for ESL students — CEFR levels, collocations, and example sentences.", levels: ["All levels"], free: true },
  { title: "Merriam-Webster Learner's", provider: "Merriam-Webster", site: "learnersdictionary.com", cat: "Dictionaries", type: "Website", desc: "Simplified definitions and example sentences aimed at English learners.", levels: ["A1-A2", "B1-B2"], free: true },
  { title: "Longman Dictionary", provider: "Pearson Longman", site: "ldoceonline.com", cat: "Dictionaries", type: "Website", desc: "Frequency information, corpus examples, and clear pronunciation guides.", levels: ["B1-B2", "C1-C2"], free: true },
  { title: "Macmillan Dictionary", provider: "Macmillan Education", site: "macmillandictionary.com", cat: "Dictionaries", type: "Website", desc: "Integrated thesaurus, buzzword entries, and crowdsourced open dictionary.", levels: ["B1-B2", "C1-C2"], free: true },
  { title: "WordReference", provider: "WordReference.com", site: "wordreference.com", cat: "Dictionaries", type: "Website", desc: "Multilingual dictionary with active forums for tricky usage questions.", levels: ["All levels"], free: true },
  { title: "Thesaurus.com", provider: "Dictionary.com", site: "thesaurus.com", cat: "Dictionaries", type: "Website", desc: "Synonyms, antonyms, and a word strength slider to fine-tune meaning.", levels: ["B1-B2", "C1-C2"], free: true },
  { title: "Power Thesaurus", provider: "Power Thesaurus", site: "powerthesaurus.org", cat: "Dictionaries", type: "Website", desc: "Community-ranked synonyms and antonyms with crowd-voted relevance.", levels: ["B1-B2", "C1-C2"], free: true },
  { title: "Vocabulary.com", provider: "Vocabulary.com", site: "vocabulary.com", cat: "Dictionaries", type: "Website", desc: "Adaptive learning with contextual definitions and personalized practice.", levels: ["B1-B2", "C1-C2"], free: false },
  { title: "Wiktionary", provider: "Wikimedia Foundation", site: "en.wiktionary.org", cat: "Dictionaries", type: "Website", desc: "Free, multilingual dictionary with detailed etymologies and usage notes.", levels: ["All levels"], free: true },
  { title: "Google Dictionary", provider: "Google", site: "chromewebstore.google.com", cat: "Dictionaries", type: "Tool", desc: "Chrome extension for instant double-click definitions on any web page.", levels: ["All levels"], free: true },
  { title: "YouGlish", provider: "YouGlish", site: "youglish.com", cat: "Dictionaries", type: "Website", desc: "Hear any word pronounced in real YouTube contexts by native speakers.", levels: ["All levels"], free: true },

  // --- Idioms & Phrases (8) ---
  { title: "The Idioms", provider: "TheIdioms.com", site: "theidioms.com", cat: "Idioms & Phrases", type: "Website", desc: "15,000+ idioms, fully searchable with examples and origins.", levels: ["B1-B2", "C1-C2"], free: true },
  { title: "UsingEnglish Idioms", provider: "UsingEnglish.com", site: "usingenglish.com", cat: "Idioms & Phrases", type: "Website", desc: "Categorized idiom dictionary with thousands of entries.", levels: ["B1-B2"], free: true },
  { title: "Phrase Finder", provider: "Phrases.org.uk", site: "phrases.org.uk", cat: "Idioms & Phrases", type: "Website", desc: "Origins and meanings of English phrases — great for curious learners.", levels: ["B1-B2", "C1-C2"], free: true },
  { title: "EnglishClub Idioms", provider: "EnglishClub", site: "englishclub.com", cat: "Idioms & Phrases", type: "Website", desc: "Categorized idioms linked to quizzes and ESL practice.", levels: ["A1-A2", "B1-B2"], free: true },
  { title: "Idioms Online", provider: "Idioms Online", site: "idioms.online", cat: "Idioms & Phrases", type: "Website", desc: "Modern idioms with clear, easy-to-understand explanations.", levels: ["B1-B2"], free: true },
  { title: "FluentU Idioms List", provider: "FluentU", site: "fluentu.com", cat: "Idioms & Phrases", type: "Website", desc: "Blog-style idiom collections grouped thematically with video clips.", levels: ["B1-B2", "C1-C2"], free: true },
  { title: "Smart Words Idioms", provider: "Smart-Words.org", site: "smart-words.org", cat: "Idioms & Phrases", type: "Website", desc: "Concise idiom list with meanings — quick-reference style.", levels: ["B1-B2"], free: true },
  { title: "Know Your Phrase", provider: "Know Your Phrase", site: "knowyourphrase.com", cat: "Idioms & Phrases", type: "Website", desc: "Origins, examples, and an alphabetical phrase index.", levels: ["B1-B2", "C1-C2"], free: true },

  // --- Grammar (12) ---
  { title: "Grammarly Blog", provider: "Grammarly", site: "grammarly.com", cat: "Grammar", type: "Website", desc: "Grammar rules explained in plain language with everyday examples.", levels: ["All levels"], free: true },
  { title: "Grammar Monster", provider: "Grammar Monster", site: "grammar-monster.com", cat: "Grammar", type: "Website", desc: "Clear lessons, free exercises, and printable worksheets for every topic.", levels: ["A1-A2", "B1-B2"], free: true },
  { title: "Purdue OWL", provider: "Purdue University", site: "owl.purdue.edu", cat: "Grammar", type: "Website", desc: "The authoritative source for academic writing and grammar.", levels: ["B1-B2", "C1-C2"], free: true },
  { title: "English Grammar Online", provider: "ego4u", site: "ego4u.com", cat: "Grammar", type: "Website", desc: "All 12 tenses with exercises and clean explanations.", levels: ["A1-A2", "B1-B2"], free: true },
  { title: "Perfect English Grammar", provider: "Seonaid Beckwith", site: "perfect-english-grammar.com", cat: "Grammar", type: "Website", desc: "Tense charts, exercises, and free PDF downloads.", levels: ["A1-A2", "B1-B2"], free: true },
  { title: "English Page", provider: "EnglishPage", site: "englishpage.com", cat: "Grammar", type: "Website", desc: "Verb tense tutorials with visual timeline diagrams.", levels: ["A1-A2", "B1-B2"], free: true },
  { title: "British Council Grammar", provider: "British Council", site: "learnenglish.britishcouncil.org", cat: "Grammar", type: "Website", desc: "CEFR-leveled lessons with interactive grammar exercises.", levels: ["All levels"], free: true },
  { title: "GrammarBook.com", provider: "GrammarBook", site: "grammarbook.com", cat: "Grammar", type: "Website", desc: "Rules, quizzes, and a daily grammar tip newsletter.", levels: ["B1-B2"], free: true },
  { title: "Grammar Bytes", provider: "Robin Simmons", site: "chompchomp.com", cat: "Grammar", type: "Website", desc: "Fun, animated exercises plus printable handouts for teachers.", levels: ["B1-B2"], free: true },
  { title: "NoRedInk", provider: "NoRedInk", site: "noredink.com", cat: "Grammar", type: "Website", desc: "Adaptive grammar practice that learns what you need to drill.", levels: ["B1-B2"], free: false },
  { title: "Towson OWL", provider: "Towson University", site: "towson.edu", cat: "Grammar", type: "Website", desc: "Grammar exercises with clear answer keys and explanations.", levels: ["B1-B2"], free: true },
  { title: "Daily Grammar", provider: "Daily Grammar", site: "dailygrammar.com", cat: "Grammar", type: "Website", desc: "Short daily lessons via email or self-paced web archive.", levels: ["A1-A2", "B1-B2"], free: true },

  // --- Listening & Pronunciation (10) ---
  { title: "BBC Learning English", provider: "BBC", site: "bbc.co.uk", cat: "Listening & Pronunciation", type: "Website", desc: "News-based lessons, pronunciation videos, and grammar drama serials.", levels: ["B1-B2"], free: true },
  { title: "VOA Learning English", provider: "Voice of America", site: "learningenglish.voanews.com", cat: "Listening & Pronunciation", type: "Podcast", desc: "Slow-spoken news using everyday vocabulary — ideal for listening practice.", levels: ["A1-A2", "B1-B2"], free: true },
  { title: "Elllo", provider: "Elllo.org", site: "elllo.org", cat: "Listening & Pronunciation", type: "Website", desc: "3,000+ listening lessons with full transcripts and quizzes.", levels: ["A1-A2", "B1-B2"], free: true },
  { title: "Randall's ESL Cyber Lab", provider: "Randall Davis", site: "esl-lab.com", cat: "Listening & Pronunciation", type: "Website", desc: "Listening quizzes organized by level with pre/post-listening tasks.", levels: ["A1-A2", "B1-B2"], free: true },
  { title: "TED Talks", provider: "TED", site: "ted.com", cat: "Listening & Pronunciation", type: "Video", desc: "Authentic English talks with subtitles and downloadable transcripts.", levels: ["B1-B2", "C1-C2"], free: true },
  { title: "Forvo", provider: "Forvo", site: "forvo.com", cat: "Listening & Pronunciation", type: "Website", desc: "Native pronunciation of any word, recorded by speakers worldwide.", levels: ["All levels"], free: true },
  { title: "Rachel's English", provider: "Rachel's English", site: "rachelsenglish.com", cat: "Listening & Pronunciation", type: "Video", desc: "American pronunciation lessons with detailed mouth diagrams.", levels: ["B1-B2", "C1-C2"], free: true },
  { title: "Sounds of Speech", provider: "University of Iowa", site: "soundsofspeech.uiowa.edu", cat: "Listening & Pronunciation", type: "Tool", desc: "Interactive phonetics with animated mouth and tongue positions.", levels: ["B1-B2", "C1-C2"], free: true },
  { title: "English Central", provider: "EnglishCentral", site: "englishcentral.com", cat: "Listening & Pronunciation", type: "App", desc: "Watch, learn, and speak with AI-powered pronunciation feedback.", levels: ["B1-B2"], free: false },
  { title: "Speechling", provider: "Speechling", site: "speechling.com", cat: "Listening & Pronunciation", type: "App", desc: "Free pronunciation coach with native speaker recordings.", levels: ["A1-A2", "B1-B2"], free: true },

  // --- Reading & Vocabulary (10) ---
  { title: "News in Levels", provider: "News in Levels", site: "newsinlevels.com", cat: "Reading & Vocabulary", type: "Website", desc: "The same news story written at three different difficulty levels.", levels: ["A1-A2", "B1-B2"], free: true },
  { title: "Breaking News English", provider: "Sean Banville", site: "breakingnewsenglish.com", cat: "Reading & Vocabulary", type: "Website", desc: "Graded news lessons with extensive printable exercises.", levels: ["A1-A2", "B1-B2"], free: true },
  { title: "ReadTheory", provider: "ReadTheory", site: "readtheory.org", cat: "Reading & Vocabulary", type: "Website", desc: "Adaptive reading comprehension that adjusts to your skill in real time.", levels: ["B1-B2", "C1-C2"], free: true },
  { title: "Lingua.com", provider: "Lingua", site: "lingua.com", cat: "Reading & Vocabulary", type: "Website", desc: "Reading texts organized by CEFR level with comprehension questions.", levels: ["A1-A2", "B1-B2"], free: true },
  { title: "Simple English Wikipedia", provider: "Wikimedia", site: "simple.wikipedia.org", cat: "Reading & Vocabulary", type: "Website", desc: "Wikipedia rewritten in simplified English for learners.", levels: ["A1-A2", "B1-B2"], free: true },
  { title: "Newsela", provider: "Newsela", site: "newsela.com", cat: "Reading & Vocabulary", type: "Website", desc: "Real news articles you can adjust to five different reading levels.", levels: ["B1-B2", "C1-C2"], free: false },
  { title: "English e-Reader", provider: "English e-Reader", site: "english-e-reader.net", cat: "Reading & Vocabulary", type: "Website", desc: "Free downloadable graded readers — short novels for ESL students.", levels: ["A1-A2", "B1-B2"], free: true },
  { title: "British Council Reading", provider: "British Council", site: "learnenglish.britishcouncil.org", cat: "Reading & Vocabulary", type: "Website", desc: "Leveled reading texts with pre- and post-reading tasks.", levels: ["All levels"], free: true },
  { title: "Quill.org", provider: "Quill", site: "quill.org", cat: "Reading & Vocabulary", type: "Website", desc: "Free writing and grammar activities with adaptive feedback.", levels: ["B1-B2"], free: true },
  { title: "WordHippo", provider: "WordHippo", site: "wordhippo.com", cat: "Reading & Vocabulary", type: "Website", desc: "Meanings, rhymes, translations, and word forms in one place.", levels: ["All levels"], free: true },

  // --- Writing Tools (8) ---
  { title: "Hemingway Editor", provider: "Hemingway", site: "hemingwayapp.com", cat: "Writing Tools", type: "Tool", desc: "Readability analysis that highlights complex sentences and weak adverbs.", levels: ["B1-B2", "C1-C2"], free: true },
  { title: "LanguageTool", provider: "LanguageTool", site: "languagetool.org", cat: "Writing Tools", type: "Tool", desc: "Free open-source grammar and style checker for 25+ languages.", levels: ["All levels"], free: true },
  { title: "Write & Improve", provider: "Cambridge English", site: "writeandimprove.com", cat: "Writing Tools", type: "Tool", desc: "AI-scored writing practice graded against the CEFR scale.", levels: ["A1-A2", "B1-B2", "C1-C2"], free: true },
  { title: "Ludwig.guru", provider: "Ludwig", site: "ludwig.guru", cat: "Writing Tools", type: "Tool", desc: "Search any English sentence in published, contextual sources.", levels: ["B1-B2", "C1-C2"], free: false },
  { title: "Reverso Context", provider: "Reverso", site: "context.reverso.net", cat: "Writing Tools", type: "Tool", desc: "Contextual translations with real-world bilingual usage examples.", levels: ["All levels"], free: true },
  { title: "Sentence Stack", provider: "Sentence Stack", site: "sentencestack.com", cat: "Writing Tools", type: "Tool", desc: "Practice building sentences from real published examples.", levels: ["B1-B2"], free: true },
  { title: "Essay Punch", provider: "MerlotX", site: "essaypunch.com", cat: "Writing Tools", type: "Website", desc: "Guided essay writing with prompts for ESL learners.", levels: ["B1-B2", "C1-C2"], free: false },
  { title: "Paragraph Punch", provider: "MerlotX", site: "paragraphpunch.com", cat: "Writing Tools", type: "Website", desc: "Step-by-step paragraph construction with built-in coaching.", levels: ["B1-B2"], free: false },

  // --- Teacher Resources (8) ---
  { title: "ISL Collective", provider: "ISL Collective", site: "en.islcollective.com", cat: "Teacher Resources", type: "Worksheet", desc: "Tens of thousands of free printable worksheets created by teachers.", levels: ["All levels"], free: true },
  { title: "Busy Teacher", provider: "BusyTeacher.org", site: "busyteacher.org", cat: "Teacher Resources", type: "Worksheet", desc: "20,000+ worksheets and full lesson plans, sorted by topic.", levels: ["All levels"], free: true },
  { title: "ESL Printables", provider: "ESL Printables", site: "eslprintables.com", cat: "Teacher Resources", type: "Worksheet", desc: "A worksheet exchange community where teachers share materials.", levels: ["All levels"], free: true },
  { title: "Teach This", provider: "Teach-This", site: "teach-this.com", cat: "Teacher Resources", type: "Worksheet", desc: "Ready-made activities and games for the ESL classroom.", levels: ["A1-A2", "B1-B2"], free: false },
  { title: "Road to Grammar", provider: "Road to Grammar", site: "roadtogrammar.com", cat: "Teacher Resources", type: "Website", desc: "Quizzes and teaching materials covering every grammar point.", levels: ["B1-B2"], free: true },
  { title: "UsingEnglish", provider: "UsingEnglish", site: "usingenglish.com", cat: "Teacher Resources", type: "Website", desc: "Forums, tools, and printable handouts for teachers and students.", levels: ["All levels"], free: true },
  { title: "Dave's ESL Cafe", provider: "Dave Sperling", site: "eslcafe.com", cat: "Teacher Resources", type: "Website", desc: "ESL job boards, idea exchange, and practice quizzes.", levels: ["All levels"], free: true },
  { title: "Lanternfish ESL", provider: "Bogglesworld", site: "bogglesworldesl.com", cat: "Teacher Resources", type: "Worksheet", desc: "Worksheets, flashcards, and phonics materials for young learners.", levels: ["A1-A2"], free: true },

  // --- Interactive & Games (8) ---
  { title: "Duolingo", provider: "Duolingo", site: "duolingo.com", cat: "Interactive & Games", type: "App", desc: "Gamified daily lessons with streaks, leaderboards, and bite-sized practice.", levels: ["A1-A2", "B1-B2"], free: true },
  { title: "Quizlet", provider: "Quizlet", site: "quizlet.com", cat: "Interactive & Games", type: "App", desc: "Flashcard sets, learn mode, and millions of community-made decks.", levels: ["All levels"], free: true },
  { title: "Kahoot", provider: "Kahoot", site: "kahoot.com", cat: "Interactive & Games", type: "App", desc: "Competitive live quizzes — great for classrooms and group play.", levels: ["All levels"], free: true },
  { title: "Baamboozle", provider: "Baamboozle", site: "baamboozle.com", cat: "Interactive & Games", type: "Website", desc: "Free game-based learning platform with thousands of teacher games.", levels: ["A1-A2", "B1-B2"], free: true },
  { title: "Wordwall", provider: "Wordwall", site: "wordwall.net", cat: "Interactive & Games", type: "Tool", desc: "Build custom interactive games and quizzes from your own content.", levels: ["All levels"], free: false },
  { title: "ESL Games Plus", provider: "ESL Games Plus", site: "eslgamesplus.com", cat: "Interactive & Games", type: "Website", desc: "Browser games for grammar, vocabulary, and pronunciation practice.", levels: ["A1-A2", "B1-B2"], free: true },
  { title: "Lyrics Training", provider: "LyricsTraining", site: "lyricstraining.com", cat: "Interactive & Games", type: "App", desc: "Learn English by filling in missing lyrics from real songs.", levels: ["B1-B2", "C1-C2"], free: true },
  { title: "Freerice", provider: "UN World Food Programme", site: "freerice.com", cat: "Interactive & Games", type: "App", desc: "Play vocabulary quizzes — every correct answer donates rice.", levels: ["All levels"], free: true },

  // --- Test Prep (6) ---
  { title: "IELTS Liz", provider: "Liz", site: "ieltsliz.com", cat: "Test Prep", type: "Website", desc: "Free IELTS tips, lessons, and full-length practice tests.", levels: ["B1-B2", "C1-C2"], free: true },
  { title: "IELTS Simon", provider: "Simon", site: "ielts-simon.com", cat: "Test Prep", type: "Website", desc: "Ex-examiner advice with model answers for every IELTS task.", levels: ["B1-B2", "C1-C2"], free: true },
  { title: "TOEFL Resources", provider: "TOEFL Resources", site: "toeflresources.com", cat: "Test Prep", type: "Website", desc: "Free TOEFL practice questions and test-day strategies.", levels: ["B1-B2", "C1-C2"], free: true },
  { title: "ETS TOEFL", provider: "ETS", site: "ets.org", cat: "Test Prep", type: "Website", desc: "Official TOEFL practice tests and detailed test information.", levels: ["B1-B2", "C1-C2"], free: false },
  { title: "Exam English", provider: "Exam English", site: "examenglish.com", cat: "Test Prep", type: "Website", desc: "Practice tests for Cambridge, IELTS, TOEFL, and TOEIC exams.", levels: ["B1-B2", "C1-C2"], free: true },
  { title: "Magoosh IELTS", provider: "Magoosh", site: "magoosh.com", cat: "Test Prep", type: "App", desc: "Video lessons and practice questions for the IELTS exam.", levels: ["B1-B2", "C1-C2"], free: false },
];
