import type { EnumerationList, StudyDeck, StudyTerm, TermCategory } from "../types/study";

interface RawTermInput {
  term: string;
  category: TermCategory;
  module: string;
  definition: string;
  clue: string;
  aliases?: string[];
  listGroup?: string;
  sourceExcerpt?: string;
}

interface RawListItemObject {
  text: string;
  clue: string;
  definition: string;
  aliases?: string[];
  /** Set true when the exact concept already has a canonical entry in RAW_TERMS. */
  skipTermCreation?: boolean;
}

interface RawListInput {
  title: string;
  module: string;
  ordered: boolean;
  context: string;
  items: RawListItemObject[];
}

const RAW_TERMS: RawTermInput[] = [
  // =========================================================================
  // MODULE 3: UNDERSTANDING CONFLICT AND VIOLENCE (pp. 109–149)
  // =========================================================================

  // --- Lesson 1: Concept of Conflict ---
  {
    term: "Austin Ranney",
    category: "person",
    module: "Module 3",
    definition:
      "Political scientist (2001/2003, Governing: An Introduction to Political Science) who stated that no two people are exactly alike and conflict is an inevitable consequence of living together in societies rather than in isolation.",
    clue: "Author of Governing (2001/2003) who argued conflict is an inescapable consequence of living in society.",
    aliases: ["Ranney", "Ranney (2001)", "Ranney (2003)"],
    sourceExcerpt: "Module 3 · Lesson 1 (pp. 109–111)",
  },
  {
    term: "Loreta Navarro-Castro & Jasmin Nario-Galace",
    category: "person",
    module: "Module 3",
    definition:
      "Miriam College Center for Peace Education authors (2010, Peace Education: A Pathway to a Culture of Peace) cited across Modules 3–5 on conflict consequences, movement-based conflict responses, and violence typology.",
    clue: "Miriam College authors of Peace Education: A Pathway to a Culture of Peace (2010).",
    aliases: [
      "Castro and Galace",
      "Navarro-Castro and Galace",
      "Castro & Galace",
      "Navaro-Castro & Galace",
    ],
    sourceExcerpt: "Module 3–5 (pp. 109, 143, 151, 181)",
  },
  {
    term: "Marsh et al.",
    category: "person",
    module: "Module 3",
    definition:
      "Authors of Peace Education: Handbook for Educators (2015, IFM-SEI Brussels) who traced the word 'conflict' to the Latin word 'conflictus'.",
    clue: "2015 Peace Education Handbook authors who traced 'conflict' to the Latin 'conflictus'.",
    aliases: ["Marsh", "Marsh et al. (2015)"],
    sourceExcerpt: "Module 3 · Lesson 1 (pp. 109, 111)",
  },
  {
    term: "Gregg Walker",
    category: "person",
    module: "Module 3",
    definition:
      "Conflict scholar whose comparative table of recognized definitions of conflict (Coser, Galtung, Deutsch, Wall, Pruitt & Rubin, Conrad, Glasl) is adapted in Module 3, Lesson 1.",
    clue: "Scholar whose comparative selection table of seven conflict definitions is adapted in Lesson 1.",
    aliases: ["Walker"],
    sourceExcerpt: "Module 3 · Lesson 1 (p. 110)",
  },
  {
    term: "Lewis A. Coser",
    category: "person",
    module: "Module 3",
    definition:
      "Sociologist (1956, The Functions of Social Conflict) who defined conflict as a struggle between opponents over values and claims to scarce status, power, and resources (key terms: struggle, opposition, scarcity).",
    clue: "1956 scholar of The Functions of Social Conflict; key terms: struggle, opposition, scarcity.",
    aliases: ["Coser", "Coser (1956)", "Lewis Coser"],
    sourceExcerpt: "Module 3 · Lesson 1 (pp. 109, 111)",
  },
  {
    term: "Johan Galtung",
    category: "person",
    module: "Module 3",
    definition:
      "Norwegian peace theorist (1969, 1996, Peace by Peaceful Means) who defined conflict as a dynamic process of structure, attitude, and behavior, and formulated the Triangle/Dimensions of Violence (direct, structural, cultural).",
    clue: "Pioneer peace theorist known for Structure–Attitude–Behavior and the Direct/Structural/Cultural Triangle of Violence.",
    aliases: ["Galtung", "Galtung (1969)", "Galtung (1996)"],
    sourceExcerpt: "Module 3 · Lessons 1 & 8 (pp. 109, 139–142)",
  },
  {
    term: "Morton Deutsch",
    category: "person",
    module: "Module 3",
    definition:
      "Psychologist (1973, The Resolution of Conflict) who defined conflict as incompatible activities where one party interferes, disrupts, obstructs, or makes another's actions less effective (key terms: incompatibility, interference, effectiveness).",
    clue: "1973 conflict resolution scholar; key terms: incompatibility, interference, effectiveness.",
    aliases: ["Deutsch", "Deutsch (1973)"],
    sourceExcerpt: "Module 3 · Lesson 1 (pp. 109–111)",
  },
  {
    term: "J. A. Wall",
    category: "person",
    module: "Module 3",
    definition:
      "Scholar (1985, Negotiation: Theory and Practice) who defined conflict as a process where parties attempt to frustrate each other's goals, driven by interdependence, differences in goals, and differences in perceptions.",
    clue: "1985 negotiation scholar; threefold conflict factors: goals, interdependence, perceptions.",
    aliases: ["Wall", "Wall (1985)", "A. Wall"],
    sourceExcerpt: "Module 3 · Lesson 1 (pp. 110–111)",
  },
  {
    term: "Dean G. Pruitt & Jeffrey Z. Rubin",
    category: "person",
    module: "Module 3",
    definition:
      "Co-authors (1986, Social Conflict: Escalation, Stalemate and Settlement) who defined conflict as a perceived divergence of interest or belief that current aspirations cannot be achieved simultaneously (key terms: interests, aspirations, beliefs).",
    clue: "1986 scholars who defined conflict as perceived divergence of interest (key terms: interests, aspirations, beliefs).",
    aliases: ["Pruitt and Rubin", "Pruitt & Rubin", "Pruitt and Rubin (1986)"],
    sourceExcerpt: "Module 3 · Lesson 1 (pp. 110–111)",
  },
  {
    term: "C. Conrad",
    category: "person",
    module: "Module 3",
    definition:
      "Communication scholar (1991) who defined conflict as communicative interactions among interdependent people perceiving incompatible, inconsistent, or tense interests (key terms: communication, interdependence, tension).",
    clue: "1991 scholar focusing on communicative interactions; key terms: communication, interdependence, tension.",
    aliases: ["Conrad", "Conrad (1991)"],
    sourceExcerpt: "Module 3 · Lesson 1 (pp. 110–111)",
  },
  {
    term: "Friedrich Glasl",
    category: "person",
    module: "Module 3",
    definition:
      "Conflict theorist (1994) who defined conflict as an interaction between actors where at least one senses incompatibilities in thinking, imagination, perception, or feeling (key terms: interaction, incompatibility, impairment).",
    clue: "1994 theorist who focused on perceived incompatibility in thinking, feeling, and perception; key term: impairment.",
    aliases: ["Glasl", "Glasl (1994)"],
    sourceExcerpt: "Module 3 · Lesson 1 (pp. 110–111)",
  },
  {
    term: "Conflict",
    category: "term",
    module: "Module 3",
    definition:
      "Derived from the Latin 'conflictus' (collision or clash); an inescapable fact of human life arising from diverse beliefs, attitudes, behaviors, and interests—neither inherently good nor bad.",
    clue: "Term from Latin 'conflictus' describing an inevitable human clash of beliefs, goals, or interests.",
    sourceExcerpt: "Module 3 · Lesson 1 (p. 109)",
  },
  {
    term: "Conflictus",
    category: "term",
    module: "Module 3",
    definition: "Latin root word of 'conflict', meaning collision or clash (Marsh et al., 2015).",
    clue: "Latin root word meaning 'collision or clash'.",
    sourceExcerpt: "Module 3 · Lesson 1 (p. 109)",
  },
  {
    term: "CPCS Cambodia Peace Education Training at MSU-Marawi (2018)",
    category: "event",
    module: "Module 3",
    definition:
      "Training on Peace Education conducted by the Center for Peace and Conflict Studies (CPCS), Cambodia, on May 28–June 1, 2018 at Mindanao State University, Marawi City.",
    clue: "May 28–June 1, 2018 peace education training held by a Cambodian center at MSU-Marawi City.",
    aliases: ["CPCS Training", "CPCS Lectures 2018", "CPCS Cambodia Training"],
    sourceExcerpt: "Module 3–5 References (pp. 110–111, 155, 181)",
  },

  // --- Lesson 2: Conflict vs. Violence ---
  {
    term: "Jasmin Nordien",
    category: "person",
    module: "Module 3",
    definition:
      "Educator who distinguished conflict (neutral expression of difference or suppressed rights) from violence (any physical, emotional, verbal, institutional, or structural action aiming to diminish, dominate, or destroy).",
    clue: "Author who defined violence as an extreme response aiming to 'diminish, dominate, or destroy'.",
    aliases: ["Nordien"],
    sourceExcerpt: "Module 3 · Lesson 2 (pp. 112, 115)",
  },
  {
    term: "Divya Shah",
    category: "person",
    module: "Module 3",
    definition:
      "Writer (Sept. 10, 2017) who noted that conflict can be positive or negative, whereas a violent act is intended to be negative and destructive, and constructive conflict invites creative solutions.",
    clue: "2017 writer contrasting destructive violent acts with constructive conflict that invites co-creation.",
    aliases: ["Shah", "Shah (2017)", "Divya Shah, B."],
    sourceExcerpt: "Module 3 · Lesson 2 (pp. 112, 115)",
  },
  {
    term: "Christine (2016)",
    category: "person",
    module: "Module 3",
    definition:
      "Writer (Aug. 23, 2016) who defined violence as 'control over' or 'power over' another that rejects their autonomy, whereas constructive conflict offers 'creation with' and unconditional respect.",
    clue: "2016 writer contrasting violence ('power over') with constructive conflict ('creation with').",
    aliases: ["Christine"],
    sourceExcerpt: "Module 3 · Lesson 2 (pp. 112, 115)",
  },
  {
    term: "Sherrie Campbell",
    category: "person",
    module: "Module 3",
    definition:
      "Psychologist and author of 'The 10 Benefits of Conflict', explaining how conflict fosters new ideas, active listening, limits, emotional control, and differentiation.",
    clue: "Psychologist who authored 'The 10 Benefits of Conflict'.",
    aliases: ["Campbell", "S. Campbell"],
    sourceExcerpt: "Module 3 · Lesson 2 (pp. 112–115)",
  },
  {
    term: "Constructive Conflict",
    category: "term",
    module: "Module 3",
    definition:
      "Conflict approached with self-confidence, unconditional respect, and acceptance—characterized as 'creation with' rather than 'power over', inviting co-creation of innovative solutions.",
    clue: "Positive conflict form characterized as 'creation with' and unconditional respect.",
    sourceExcerpt: "Module 3 · Lesson 2 (p. 112)",
  },
  {
    term: "Differentiation",
    category: "term",
    module: "Module 3",
    definition:
      "Sherrie Campbell's 10th benefit of conflict: the capacity to speak our truth and perspective clearly while staying engaged with those who believe differently from us.",
    clue: "Capacity to speak one's truth clearly amidst disagreement while staying engaged with others.",
    sourceExcerpt: "Module 3 · Lesson 2 (pp. 114–115)",
  },

  // --- Lesson 3: Levels of Conflict ---
  {
    term: "Don Hellriegel & John W. Slocum",
    category: "person",
    module: "Module 3",
    definition:
      "Authors of Organizational Behavior (13th ed., 2010), cited for categorizing intrapersonal conflict approaches and the five sources of interpersonal power.",
    clue: "Organizational Behavior (2010) co-authors cited for intrapersonal conflict types and 5 sources of power.",
    aliases: ["Hellriegel & Slocum", "Hellriegel and Slocum", "Hellriegel, D. & Slocum, J."],
    sourceExcerpt: "Module 3 · Lesson 3 (p. 116)",
  },
  {
    term: "Intrapersonal conflict",
    category: "term",
    module: "Module 3",
    definition: "Level of conflict occurring within an individual.",
    clue: "Conflict occurring internally within one individual.",
    sourceExcerpt: "Module 3 · Lesson 3 (p. 116)",
  },
  {
    term: "Interpersonal conflict",
    category: "term",
    module: "Module 3",
    definition: "Level of conflict occurring between two or more individuals.",
    clue: "Conflict occurring directly between individuals.",
    sourceExcerpt: "Module 3 · Lesson 3 (p. 116)",
  },
  {
    term: "Intragroup conflict",
    category: "term",
    module: "Module 3",
    definition: "Level of conflict occurring within a single group.",
    clue: "Conflict taking place inside a single group.",
    sourceExcerpt: "Module 3 · Lesson 3 (p. 116)",
  },
  {
    term: "Intergroup conflict",
    category: "term",
    module: "Module 3",
    definition: "Level of conflict occurring between two or more distinct groups.",
    clue: "Conflict taking place between separate groups.",
    sourceExcerpt: "Module 3 · Lesson 3 (p. 116)",
  },
  {
    term: "Approach–approach conflict",
    category: "term",
    module: "Module 3",
    definition:
      "Intrapersonal conflict where an individual must choose among alternatives, each expected to yield a positive outcome.",
    clue: "Intrapersonal choice between two positive alternatives.",
    aliases: ["Approach-approach conflict"],
    sourceExcerpt: "Module 3 · Lesson 3 (p. 116)",
  },
  {
    term: "Avoidance–avoidance conflict",
    category: "term",
    module: "Module 3",
    definition:
      "Intrapersonal conflict where an individual must choose among alternatives, each expected to yield a negative outcome.",
    clue: "Intrapersonal choice between two negative alternatives.",
    aliases: ["Avoidance-avoidance conflict"],
    sourceExcerpt: "Module 3 · Lesson 3 (p. 116)",
  },
  {
    term: "Approach–avoidance conflict",
    category: "term",
    module: "Module 3",
    definition:
      "Intrapersonal conflict where an individual must decide whether to do something that has both positive and negative outcomes.",
    clue: "Intrapersonal conflict involving a single option with both positive and negative outcomes.",
    aliases: ["Approach-avoidance conflict"],
    sourceExcerpt: "Module 3 · Lesson 3 (p. 116)",
  },
  {
    term: "Reward power",
    category: "term",
    module: "Module 3",
    definition: "An individual's ability to influence others' behaviors by rewarding them.",
    clue: "Interpersonal power based on granting rewards.",
    sourceExcerpt: "Module 3 · Lesson 3 (p. 116)",
  },
  {
    term: "Coercive power",
    category: "term",
    module: "Module 3",
    definition: "An individual's ability to influence others' behaviors by punishing them.",
    clue: "Interpersonal power based on the ability to punish.",
    sourceExcerpt: "Module 3 · Lesson 3 (p. 116)",
  },
  {
    term: "Legitimate power",
    category: "term",
    module: "Module 3",
    definition:
      "A manager's or leader's ability to influence subordinates' behavior because of a formal position in the organization.",
    clue: "Interpersonal power derived from formal authority or position in an organization.",
    sourceExcerpt: "Module 3 · Lesson 3 (p. 116)",
  },
  {
    term: "Expert power",
    category: "term",
    module: "Module 3",
    definition:
      "An individual's ability to influence others' behaviors because of recognized competencies, talents, or specialized knowledge.",
    clue: "Interpersonal power earned through specialized knowledge, talent, or competence.",
    sourceExcerpt: "Module 3 · Lesson 3 (p. 116)",
  },
  {
    term: "Referent power",
    category: "term",
    module: "Module 3",
    definition:
      "An individual's ability to influence others' behaviors as a result of being respected, admired, or liked.",
    clue: "Interpersonal power stemming from admiration, respect, or personal likability.",
    sourceExcerpt: "Module 3 · Lesson 3 (p. 116)",
  },

  // --- Lesson 4: Causes of Conflict ---
  {
    term: "Danish Centre for Conflict Transformation",
    category: "person",
    module: "Module 3",
    definition:
      "Organization that suggested analyzing the causes of conflict across personal and structural dimensions.",
    clue: "Center credited with framing conflict causes into personal and structural dimensions.",
    sourceExcerpt: "Module 3 · Lesson 4 (p. 117)",
  },
  {
    term: "Lawrence Blum",
    category: "person",
    module: "Module 3",
    definition:
      "Philosopher (2003/2004, Stereotypes and Stereotyping: A Moral Analysis) who defined stereotypes as false or misleading generalizations largely immune to counter-evidence.",
    clue: "Scholar (2003/2004) who defined stereotypes as misleading generalizations immune to counter-evidence.",
    aliases: ["Blum", "Blum, L.", "Blum (2004)"],
    sourceExcerpt: "Module 3 · Lesson 4 (pp. 120, 126)",
  },
  {
    term: "Emily Ramirez",
    category: "person",
    module: "Module 3",
    definition:
      "Author (2017) who categorized 8 types of stereotypes: religious, political, racial, class, country, gender, sex, and physical.",
    clue: "2017 author who classified the 8 types of stereotypes.",
    aliases: ["Ramirez", "Emily Ramirez (2017)"],
    sourceExcerpt: "Module 3 · Lesson 4 (p. 120)",
  },
  {
    term: "Thomas F. Pettigrew",
    category: "person",
    module: "Module 3",
    definition:
      "Social psychologist (1997) who demonstrated that exposing people to outgroup members in positive social contexts and contradicting stereotypes helps eliminate them.",
    clue: "1997 psychologist who showed prolonged positive intergroup contact eliminates stereotypes.",
    aliases: ["Pettigrew", "Pettigrew (1997)"],
    sourceExcerpt: "Module 3 · Lesson 4 (p. 120)",
  },
  {
    term: "Gordon Allport",
    category: "person",
    module: "Module 3",
    definition:
      "Psychologist (1958) who defined prejudice as a negative feeling or attitude toward a person or group lacking basis in experience or reason.",
    clue: "1958 psychologist who defined prejudice as an unfounded negative attitude.",
    aliases: ["Allport", "Allport (1958)"],
    sourceExcerpt: "Module 3 · Lesson 4 (p. 120)",
  },
  {
    term: "McGinnis & Oehlberg",
    category: "person",
    module: "Module 3",
    definition:
      "Authors (1991) who defined sexism as a system of attitudes, actions, and institutional structures that subordinates women on the basis of their sex.",
    clue: "1991 authors cited for defining sexism as institutional subordination of women.",
    aliases: ["Mcginnis & Oehlberg", "McGinnis and Oehlberg"],
    sourceExcerpt: "Module 3 · Lesson 4 (p. 121)",
  },
  {
    term: "Bernice Lott",
    category: "person",
    module: "Module 3",
    definition:
      "Psychologist (1995) who defined classism as distancing from and perceiving the poor as 'the other'.",
    clue: "1995 author who defined classism as perceiving the poor as 'the other'.",
    aliases: ["Lott", "Lott (1995)"],
    sourceExcerpt: "Module 3 · Lesson 4 (p. 121)",
  },
  {
    term: "Chen-Hayes, Chen & Athar",
    category: "person",
    module: "Module 3",
    definition:
      "Scholars who defined linguicism as negative attitudes held by members of dominant language groups against non-dominant language groups.",
    clue: "Scholars cited for defining linguicism.",
    aliases: ["Chen-Hayes"],
    sourceExcerpt: "Module 3 · Lesson 4 (p. 121)",
  },
  {
    term: "Jasmin Nario-Galace",
    category: "person",
    module: "Module 3",
    definition:
      "Peace educator (2003, 2006) who defined 'looksism' as prejudice against people not meeting beauty standards (overweight, undersized, dark-skinned) and authored Conflict Resolution and Peer Mediation Sourcebook.",
    clue: "Author cited for defining 'looksism' (2003) and Conflict Resolution and Peer Mediation Sourcebook (2006).",
    aliases: ["Nario-Galace", "Nario-Galace (2003)", "Galace"],
    sourceExcerpt: "Module 3 · Lesson 4 (p. 121); Module 4 (p. 165)",
  },
  {
    term: "Stephen L. Franzoi",
    category: "person",
    module: "Module 3",
    definition:
      "Social psychologist (1986) who defined discrimination as negative actions toward a social group manifested in avoidance, aversion, or violence.",
    clue: "1986 scholar who defined discrimination as negative actions (avoidance, aversion, or violence).",
    aliases: ["Franzoi", "Franzoi (1986)"],
    sourceExcerpt: "Module 3 · Lesson 4 (p. 121)",
  },
  {
    term: "Prescott (2017)",
    category: "person",
    module: "Module 3",
    definition:
      "Author (2017) who defined discrimination as an act of abuse and injustice violating the right to equality and identified 18 common types of discrimination.",
    clue: "2017 author who posted 18 common types of discrimination.",
    aliases: ["Prescott"],
    sourceExcerpt: "Module 3 · Lesson 4 (p. 121)",
  },
  {
    term: "Iris Young",
    category: "person",
    module: "Module 3",
    definition:
      "Political theorist (printed as 'Irish Young' in manual) who formulated the 5 Types of Oppression: Exploitation, Marginalization, Powerlessness, Cultural Imperialism, and Violence.",
    clue: "Theorist (spelled 'Irish Young' in manual) who categorized the 5 Types of Oppression.",
    aliases: ["Irish Young", "Iris Marion Young", "Young"],
    sourceExcerpt: "Module 3 · Lesson 4 (p. 122)",
  },
  {
    term: "Karl Marx",
    category: "person",
    module: "Module 3",
    definition:
      "Socialist theorist cited on powerlessness ('have' vs. 'have-not') in Lesson 4 and on structural violence embedded in political and social systems in Lesson 8.",
    clue: "Theorist linked to 'have vs. have-not' powerlessness and systemic/structural violence.",
    aliases: ["Marx"],
    sourceExcerpt: "Module 3 · Lessons 4 & 8 (pp. 122, 138)",
  },
  {
    term: "Gene Sharp",
    category: "person",
    module: "Module 3",
    definition:
      "Scholar (2005) who documented 198 methods of nonviolent action (protest & persuasion, noncooperation, intervention) and 4 mechanisms of change (conversion, accommodation, nonviolent coercion, disintegration).",
    clue: "2005 scholar who cataloged 198 methods of nonviolent action and 4 mechanisms of change.",
    aliases: ["Sharp", "Gene Sharp (2005)"],
    sourceExcerpt: "Module 3 · Lesson 4 (p. 124)",
  },
  {
    term: "UNESCO (1995)",
    category: "person",
    module: "Module 3",
    definition:
      "UN body (1995) that defined tolerance as respect, acceptance, and appreciation of cultural diversity and declared education the most effective means of preventing intolerance.",
    clue: "International organization (1995) defining tolerance and championing tolerance education.",
    aliases: ["UNESCO"],
    sourceExcerpt: "Module 3 · Lesson 4 (p. 125)",
  },
  {
    term: "Caryl Stern-LaRosa & Ellen Betmann",
    category: "person",
    module: "Module 3",
    definition:
      "Authors (2000) credited alongside the Teaching Tolerance Project (1991) for four student reflection statements confronting prejudice and skin color bias.",
    clue: "2000 co-authors of reflection statements on skin color, diversity, and individual worth.",
    aliases: ["Stern-LaRosa and Betmann", "Stern-LaRosa & Betmann"],
    sourceExcerpt: "Module 3 · Lesson 4 (p. 125)",
  },
  {
    term: "Teaching Tolerance Project (1991)",
    category: "person",
    module: "Module 3",
    definition:
      "1991 educational initiative co-credited with Stern-LaRosa and Betmann for reflection statements on teaching tolerance.",
    clue: "1991 project co-credited with tolerance reflection prompts for students.",
    aliases: ["Teaching Tolerance Project"],
    sourceExcerpt: "Module 3 · Lesson 4 (p. 125)",
  },
  {
    term: "L. Helde & P. O'Connor",
    category: "person",
    module: "Module 3",
    definition: "Authors (2004) of Oppression, Privilege, & Resistance (McGraw Hill Boston).",
    clue: "2004 authors of Oppression, Privilege, & Resistance.",
    aliases: ["Helde and O'Connor", "Helde & O'Connor"],
    sourceExcerpt: "Module 3 · Lesson 4 References (p. 126)",
  },
  {
    term: "Viega, Prieto & Carreon",
    category: "person",
    module: "Module 3",
    definition: "Co-authors (2015) of Social Dimensions of Education (pp. 47–49).",
    clue: "2015 co-authors of Social Dimensions of Education.",
    aliases: ["Viega, Prieto and Carreon"],
    sourceExcerpt: "Module 3 · Lesson 4 References (p. 126)",
  },
  {
    term: "Discrimination Act of 1991",
    category: "event",
    module: "Module 3",
    definition: "National anti-discrimination statute listed under Laws on Discrimination.",
    clue: "1991 statute listed first under Laws on Discrimination.",
    sourceExcerpt: "Module 3 · Lesson 4 (p. 122)",
  },
  {
    term: "CEDAW (Convention on the Elimination of All Forms of Violence/Discrimination Against Women)",
    category: "event",
    module: "Module 3",
    definition:
      "International treaty listed under Laws on Discrimination (printed in the manual as Convention on the Elimination of all forms of violence against women).",
    clue: "International UN convention protecting women listed under Laws on Discrimination.",
    aliases: [
      "CEDAW",
      "Convention on the Elimination of all forms of violence against women",
    ],
    sourceExcerpt: "Module 3 · Lesson 4 (p. 122)",
  },
  {
    term: "Personal dimension of conflict",
    category: "term",
    module: "Module 3",
    definition:
      "Root dimension of conflict driven by strong emotions, fears, identity, loyalties, rejection, self-esteem, unmet psychological needs, and cultural/moral values.",
    clue: "Dimension of conflict rooted in emotions, identity, fears, psychological needs, and personal values.",
    sourceExcerpt: "Module 3 · Lesson 4 (pp. 117–118)",
  },
  {
    term: "Human needs",
    category: "term",
    module: "Module 3",
    definition:
      "Universal requirements for survival and development: biological needs (food, water, shelter) and psychological needs (safety, security, self-esteem, personal fulfillment, distributive justice).",
    clue: "Fundamental biological (food, water, shelter) and psychological (safety, identity, justice) drivers.",
    sourceExcerpt: "Module 3 · Lesson 4 (pp. 117–118)",
  },
  {
    term: "Value conflicts",
    category: "term",
    module: "Module 3",
    definition:
      "Non-negotiable conflicts arising when individuals or groups impose ideological, religious, moral, aesthetic, or political beliefs that parties consider sacred.",
    clue: "Non-negotiable conflicts over ideological, religious, or moral beliefs.",
    sourceExcerpt: "Module 3 · Lesson 4 (p. 118)",
  },
  {
    term: "Structural dimension of conflict",
    category: "term",
    module: "Module 3",
    definition:
      "External framework (legislation, ownership, organizational structures) producing conflict through unequal power/resource distribution, illegitimate governance, or poor access.",
    clue: "External systemic framework causing conflict via unequal power, laws, or resource distribution.",
    sourceExcerpt: "Module 3 · Lesson 4 (p. 119)",
  },
  {
    term: "Stereotype",
    category: "term",
    module: "Module 3",
    definition:
      "Negative opinion about a person or group based on incomplete knowledge; false or misleading generalizations largely immune to counter-evidence (Blum, 2004).",
    clue: "False or misleading generalization about a group largely immune to counter-evidence.",
    sourceExcerpt: "Module 3 · Lesson 4 (p. 120)",
  },
  {
    term: "Prejudice",
    category: "term",
    module: "Module 3",
    definition:
      "Negative feeling or attitude toward a person or group even if it lacks basis in experience or reason (Allport, 1958).",
    clue: "Unfounded negative feeling or attitude toward a person or group (Allport, 1958).",
    sourceExcerpt: "Module 3 · Lesson 4 (p. 120)",
  },
  {
    term: "Racism",
    category: "term",
    module: "Module 3",
    definition:
      "The belief that one's own cultural or racial heritage is innately superior to that of others, resulting in lack of respect for different races.",
    clue: "Prejudice asserting innate superiority of one's own racial or cultural heritage.",
    sourceExcerpt: "Module 3 · Lesson 4 (p. 121)",
  },
  {
    term: "Sexism",
    category: "term",
    module: "Module 3",
    definition:
      "A system of attitudes, actions, and institutional structures that subordinates women on the basis of their sex (McGinnis & Oehlberg, 1991).",
    clue: "Institutional and attitudinal system subordinating women based on sex.",
    sourceExcerpt: "Module 3 · Lesson 4 (p. 121)",
  },
  {
    term: "Heterosexism",
    category: "term",
    module: "Module 3",
    definition: "Negative attitudes held toward lesbians and gay men.",
    clue: "Type of prejudice involving negative attitudes toward lesbians and gay men.",
    sourceExcerpt: "Module 3 · Lesson 4 (p. 121)",
  },
  {
    term: "Classism",
    category: "term",
    module: "Module 3",
    definition: "Distancing from and perceiving the poor as 'the other' (Lott, 1995).",
    clue: "Prejudice defined as distancing from and treating the poor as 'the other'.",
    sourceExcerpt: "Module 3 · Lesson 4 (p. 121)",
  },
  {
    term: "Linguicism",
    category: "term",
    module: "Module 3",
    definition:
      "Negative attitudes members of dominant language groups hold against non-dominant language groups (Chen-Hayes, Chen & Athar).",
    clue: "Prejudice by dominant language speakers against non-dominant language groups.",
    sourceExcerpt: "Module 3 · Lesson 4 (p. 121)",
  },
  {
    term: "Ageism",
    category: "term",
    module: "Module 3",
    definition: "Negative attitudes held against the young or the elderly.",
    clue: "Prejudice directed against people because they are young or elderly.",
    sourceExcerpt: "Module 3 · Lesson 4 (p. 121)",
  },
  {
    term: "\"Looksism\"",
    category: "term",
    module: "Module 3",
    definition:
      "Prejudice against those who do not measure up to set standards of beauty, usually targeting overweight, undersized, and dark-skinned people (Nario-Galace, 2003).",
    clue: "Prejudice against those who do not meet beauty standards (Nario-Galace, 2003).",
    aliases: ["Looksism"],
    sourceExcerpt: "Module 3 · Lesson 4 (p. 121)",
  },
  {
    term: "Religious intolerance",
    category: "term",
    module: "Module 3",
    definition: "Prejudice against those who are followers of religions other than one's own.",
    clue: "Prejudice directed against followers of different religions.",
    sourceExcerpt: "Module 3 · Lesson 4 (p. 121)",
  },
  {
    term: "Discrimination",
    category: "term",
    module: "Module 3",
    definition:
      "Negative actions (avoidance, aversion, violence) or omissions making derogatory distinctions that violate equality of opportunity (Franzoi, 1986; Prescott, 2017).",
    clue: "Action or omission acting out prejudice that violates the right to equality.",
    sourceExcerpt: "Module 3 · Lesson 4 (p. 121)",
  },
  {
    term: "Oppression",
    category: "term",
    module: "Module 3",
    definition:
      "Exercise of tyranny by a ruling group reducing people's full human potential through policies, embedded unquestioned norms, habits, symbols, and structural barriers.",
    clue: "Tyranny by a ruling group reducing others' humanity via policies and embedded societal barriers.",
    sourceExcerpt: "Module 3 · Lesson 4 (p. 122)",
  },
  {
    term: "Exploitation",
    category: "term",
    module: "Module 3",
    definition:
      "Type of oppression involving using people's labor to produce profit without compensating them fairly (e.g., sweatshops, African miners).",
    clue: "Oppression type (Iris/Irish Young) using workers' labor for profit without fair wages.",
    sourceExcerpt: "Module 3 · Lesson 4 (p. 122)",
  },
  {
    term: "Marginalization",
    category: "term",
    module: "Module 3",
    definition:
      "Process of exclusion relegating or confining a group to a lower social standing or outer edge of society (e.g., Aboriginal Australians pushed from homelands).",
    clue: "Oppression type confining groups to society's margins because society refuses them even labor.",
    sourceExcerpt: "Module 3 · Lesson 4 (p. 122)",
  },
  {
    term: "Powerlessness",
    category: "term",
    module: "Module 3",
    definition:
      "Linked to Marx's 'have' vs. 'have-not': domination by a ruling class leaving people taking orders without decision-making power, capacity development, or respect.",
    clue: "Oppression type where 'have-nots' take orders without democratic or workplace decision-making power.",
    sourceExcerpt: "Module 3 · Lesson 4 (p. 122)",
  },
  {
    term: "Cultural Imperialism",
    category: "term",
    module: "Module 3",
    definition:
      "Taking the culture of the ruling class and establishing it as the universal norm while looking down on other languages, beliefs, and cultures.",
    clue: "Oppression type establishing the ruling class's culture as the dominant norm.",
    sourceExcerpt: "Module 3 · Lesson 4 (pp. 122–123)",
  },
  {
    term: "Xenophobia",
    category: "term",
    module: "Module 3",
    definition:
      "An intense and irrational fear of people, ideas, or customs that seem strange or foreign—a direct driver of violent oppression and hate crimes.",
    clue: "Intense, irrational fear of strange or foreign people, ideas, or customs.",
    sourceExcerpt: "Module 3 · Lesson 4 (p. 123)",
  },
  {
    term: "Nonviolent Direct Action",
    category: "term",
    module: "Module 3",
    definition:
      "Efforts to persuade with action via protest, noncooperation, and intervention without using physical violence (e.g., overthrowing dictatorship in Chile, Indian independence).",
    clue: "Action using protest, noncooperation, and intervention without physical violence.",
    sourceExcerpt: "Module 3 · Lesson 4 (p. 124)",
  },
  {
    term: "Conversion",
    category: "term",
    module: "Module 3",
    definition:
      "Gene Sharp's first mechanism of change where the opponent genuinely comes around to a new point of view embracing the nonviolent activists' goal.",
    clue: "Sharp's change mechanism where the opponent adopts the activists' point of view.",
    sourceExcerpt: "Module 3 · Lesson 4 (p. 124)",
  },
  {
    term: "Accommodation (Sharp mechanism)",
    category: "term",
    module: "Module 3",
    definition:
      "Gene Sharp's mechanism of change where the opponent is not converted but concludes it is best to agree to some or all demands.",
    clue: "Sharp's mechanism where the opponent concedes demands without changing beliefs.",
    aliases: ["Accommodation"],
    sourceExcerpt: "Module 3 · Lesson 4 (p. 124)",
  },
  {
    term: "Nonviolent coercion",
    category: "term",
    module: "Module 3",
    definition:
      "Gene Sharp's mechanism where the opponent wants to continue fighting but cannot because the sources of their power have been removed.",
    clue: "Sharp's mechanism where an opponent's sources of power are removed so they cannot continue.",
    sourceExcerpt: "Module 3 · Lesson 4 (p. 124)",
  },
  {
    term: "Disintegration",
    category: "term",
    module: "Module 3",
    definition:
      "Gene Sharp's fourth mechanism of change where the opponent's power has simply dissolved completely.",
    clue: "Sharp's mechanism where the opponent's power completely dissolves.",
    sourceExcerpt: "Module 3 · Lesson 4 (p. 124)",
  },
  {
    term: "Tolerance",
    category: "term",
    module: "Module 3",
    definition:
      "Respect, acceptance, and appreciation of the rich diversity of cultures and forms of human expression; the foundation of democracy and human rights (UNESCO, 1995).",
    clue: "UNESCO (1995): respect, acceptance, and appreciation of cultural diversity and human rights.",
    sourceExcerpt: "Module 3 · Lesson 4 (p. 125)",
  },

  // --- Lesson 5: ABC of Conflict ---
  {
    term: "Katharina Schilling",
    category: "person",
    module: "Module 3",
    definition:
      "Author (2012, Resource Book on Peace and Conflict Transformation, CPS/BfdW Berlin) cited across Modules 3 and 4 on conflict analysis, ABC Triangle, Conflict Tree, conflict styles, effective communication, and active listening.",
    clue: "2012 Resource Book author cited across ABC Triangle, Conflict Tree, effective communication, and listening.",
    aliases: ["Schilling", "K. Schilling", "Schilling, K."],
    sourceExcerpt: "Module 3 & 4 (pp. 128, 131, 144, 155, 157, 160)",
  },
  {
    term: "S. Rychar & S. Mason",
    category: "person",
    module: "Module 3",
    definition:
      "Co-authors (2005, Conflict Analysis Tools: Tip Sheet, Swiss Agency for Development and Cooperation) cited in Lessons 5 and 6 for ABC of Conflict and Conflict Tree analysis.",
    clue: "2005 SDC authors of Conflict Analysis Tools: Tip Sheet.",
    aliases: ["Rychar and Mason", "Rychar & Mason"],
    sourceExcerpt: "Module 3 · Lessons 5 & 6 (pp. 128, 131)",
  },
  {
    term: "Conflict analysis",
    category: "term",
    module: "Module 3",
    definition:
      "Systematic study of the profile, causes, actors, and dynamics of a conflict from various perspectives—the cornerstone of a conflict-sensitive approach.",
    clue: "Systematic study of a conflict's profile, causes, actors, and dynamics.",
    sourceExcerpt: "Module 3 · Lesson 5 (p. 127)",
  },
  {
    term: "ABC of Conflict",
    category: "term",
    module: "Module 3",
    definition:
      "Triangular assessment tool identifying three interconnected conflict components: Attitude (e.g., fear, hatred, stereotypes), Behaviour (e.g., riots, bombings), and Context (e.g., unjust land ownership, scarce resources).",
    clue: "Triangular conflict analysis framework standing for Attitude, Behavior, and Context.",
    aliases: ["ABC Triangle"],
    sourceExcerpt: "Module 3 · Lesson 5 (pp. 127–128)",
  },

  // --- Lesson 6: Conflict Tree Analysis ---
  {
    term: "Conflict Tree",
    category: "term",
    module: "Module 3",
    definition:
      "Graphic visualizing and sorting tool using a tree to map Structural Factors/root causes (roots), Manifest Issues/core problem (trunk), and Dynamic Factors/effects (branches/leaves).",
    clue: "Visual sorting tool mapping conflict causes (roots), core problem (trunk), and effects (branches).",
    aliases: ["Conflict Tree Analysis"],
    sourceExcerpt: "Module 3 · Lesson 6 (pp. 129–130)",
  },
  {
    term: "Dynamic Factors (Conflict Tree Leaves)",
    category: "term",
    module: "Module 3",
    definition:
      "Visualized as leaves moving in the wind: communication forms, escalation level, and relationship aspects over a short time horizon, often needing 'quick money' interventions.",
    clue: "Leaves/branches on the Conflict Tree representing communication, escalation, and short-term effects.",
    aliases: ["Dynamic Factors"],
    sourceExcerpt: "Module 3 · Lesson 6 (p. 129)",
  },
  {
    term: "Manifest Issues (Conflict Tree Trunk)",
    category: "term",
    module: "Module 3",
    definition:
      "Visualized as the trunk: the core problem or 'topic' conflict parties want to talk about, linking underlying structural factors to dynamic factors.",
    clue: "Trunk of the Conflict Tree representing the visible core problem parties talk about.",
    aliases: ["Manifest Issues"],
    sourceExcerpt: "Module 3 · Lesson 6 (p. 129)",
  },
  {
    term: "Structural Factors (Conflict Tree Roots)",
    category: "term",
    module: "Module 3",
    definition:
      "Visualized as static roots: basic long-term causes of conflict requiring development cooperation and prevention of structural violence (Human Needs Theory).",
    clue: "Roots of the Conflict Tree representing deep-seated static causes tied to Human Needs Theory.",
    aliases: ["Structural Factors"],
    sourceExcerpt: "Module 3 · Lesson 6 (p. 129)",
  },
  {
    term: "Human Needs Theory",
    category: "term",
    module: "Module 3",
    definition:
      "Theoretical basis linked to addressing the Structural Factors (roots) of a Conflict Tree and preventing structural violence over the long term.",
    clue: "Theory linked in Lesson 6 to resolving Structural Factors and preventing structural violence.",
    sourceExcerpt: "Module 3 · Lesson 6 (p. 129)",
  },

  // --- Lesson 7: Navigating the Sea of Mindanao Conflict to Find Peace ---
  {
    term: "Francisco Lara, Jr. & Phil Champain",
    category: "person",
    module: "Module 3",
    definition:
      "Scholars (2009) who explained how Mindanao is problematized across security insurgency, political greed, relative deprivation, exclusionary economy, and Muslim-Christian identity.",
    clue: "2009 scholars cited on the multiple paradigms of the Mindanao conflict.",
    aliases: ["Lara, Jr & Champain", "Lara & Champain"],
    sourceExcerpt: "Module 3 · Lesson 7 (p. 132)",
  },
  {
    term: "Sultan Kudarat",
    category: "person",
    module: "Module 3",
    definition:
      "Ruler of Maguindanao who entered the 1636 Simuay Treaty with Spain during the Spanish colonization period.",
    clue: "Maguindanao Sultan who signed the 1636 Simuay Treaty with Spain.",
    sourceExcerpt: "Module 3 · Lesson 7 (p. 133)",
  },
  {
    term: "President Ferdinand Marcos",
    category: "person",
    module: "Module 3",
    definition:
      "Philippine president whose 1972 dictatorship saw Martial Law, Wao/Jabidah massacres, birth of MNLF, 1976 Tripoli Agreement, and 1977 Divided Autonomy (Proclamation 1628 / PD 1618).",
    clue: "President during Martial Law (1972), the 1976 Tripoli Agreement, and Proclamation 1628.",
    aliases: ["Marcos", "Ferdinand Marcos", "Marcos Administration"],
    sourceExcerpt: "Module 3 · Lesson 7 (pp. 134–135)",
  },
  {
    term: "President Corazon Aquino",
    category: "person",
    module: "Module 3",
    definition:
      "Philippine president (1987 Constitution) who reopened talks with the MNLF and enacted RA 6734 (Organic Act for ARMM) on August 1, 1989.",
    clue: "President who enacted RA 6734 creating the 4-province ARMM under the 1987 Constitution.",
    aliases: ["Aquino", "Corazon Aquino", "Aquino Administration"],
    sourceExcerpt: "Module 3 · Lesson 7 (p. 135)",
  },
  {
    term: "President Fidel V. Ramos (FVR)",
    category: "person",
    module: "Module 3",
    definition:
      "Philippine president who formed the National Unification Commission (1992), signed the September 2, 1996 Final Peace Agreement (Jakarta Agreement) with the MNLF, and created SPCPD.",
    clue: "President (FVR) who signed the 1996 Jakarta Peace Agreement with the MNLF and created SPCPD.",
    aliases: ["Ramos", "FVR", "Fidel Ramos", "Fidel V. Ramos"],
    sourceExcerpt: "Module 3 · Lesson 7 (pp. 134–135)",
  },
  {
    term: "President Joseph Estrada",
    category: "person",
    module: "Module 3",
    definition:
      "Philippine president elected in 1998 who declared an 'All-out-war' against the MILF in 2000 and became the first Philippine president ousted in 2001.",
    clue: "President elected in 1998 who declared All-out-war against the MILF in 2000 before being ousted in 2001.",
    aliases: ["Estrada", "Joseph Estrada"],
    sourceExcerpt: "Module 3 · Lesson 7 (pp. 134–135)",
  },
  {
    term: "President Gloria Macapagal Arroyo",
    category: "person",
    module: "Module 3",
    definition:
      "Philippine president (2001–2010) who succeeded Estrada and whose administration crafted the 2008 MOA-AD with the MILF, which failed after a Supreme Court TRO and triggered fighting in Mindanao.",
    clue: "President (2001–2010) whose administration crafted the blocked 2008 MOA-AD with the MILF.",
    aliases: ["Gloria Macapagal", "Arroyo", "Gloria Macapagal-Arroyo"],
    sourceExcerpt: "Module 3 · Lesson 7 (pp. 135–136)",
  },
  {
    term: "President Benigno Aquino",
    category: "person",
    module: "Module 3",
    definition:
      "Philippine president (2010–2016) whose administration signed the 2014 Comprehensive Agreement on the Bangsamoro (CAB) pending Congressional enactment.",
    clue: "President (2010–2016) under whom the 2014 Comprehensive Agreement on the Bangsamoro (CAB) was signed.",
    aliases: ["Benigno Aquino", "Benigno Aquino Administration"],
    sourceExcerpt: "Module 3 · Lesson 7 (p. 136)",
  },
  {
    term: "President Rodrigo Duterte",
    category: "person",
    module: "Module 3",
    definition:
      "Philippine president (2016 onward) who launched the 6-Point Peace and Development Agenda and enacted RA 11054 (Bangsamoro Organic Law) in 2018.",
    clue: "President from 2016 onward who championed the 6-Point Peace Agenda and enacted RA 11054 (BOL) in 2018.",
    aliases: ["Duterte", "Rodrigo Duterte"],
    sourceExcerpt: "Module 3 · Lesson 7 (p. 136)",
  },
  {
    term: "Tri-people of Mindanao",
    category: "term",
    module: "Module 3",
    definition:
      "Collective name for Mindanao's population: 13 Islamized ethnic groups (Moro), 18 ethnic indigenous groups (Lumad), and at least 9 migrant ethnic groups from Luzon and Visayas.",
    clue: "Term covering Mindanao's Moro (13 groups), Lumad (18 groups), and Luzon/Visayas migrants (9+ groups).",
    aliases: ["Tri-people"],
    sourceExcerpt: "Module 3 · Lesson 7 (p. 132)",
  },
  {
    term: "ARMM (Autonomous Region in Muslim Mindanao)",
    category: "term",
    module: "Module 3",
    definition:
      "Autonomous region created via RA 6734 (1989) covering 4 initial provinces (Lanao del Sur, Maguindanao, Sulu, Tawi-Tawi), later expanded to 14 provinces and 9 cities in 1996.",
    clue: "Autonomous region created under RA 6734 in 1989; initially 4 provinces, expanded in 1996.",
    aliases: ["ARMM"],
    sourceExcerpt: "Module 3 · Lesson 7 (pp. 133–135)",
  },
  {
    term: "MNLF (Moro National Liberation Front)",
    category: "term",
    module: "Module 3",
    definition:
      "Moro liberation organization established in 1972 that signed the 1976 Tripoli Agreement and the 1996 Jakarta Final Peace Agreement with the Philippine government.",
    clue: "Organization founded in 1972 that signed the 1976 Tripoli and 1996 Jakarta peace agreements.",
    aliases: ["MNLF"],
    sourceExcerpt: "Module 3 · Lesson 7 (pp. 134–136)",
  },
  {
    term: "MILF (Moro Islamic Liberation Front)",
    category: "term",
    module: "Module 3",
    definition:
      "Armed movement formed in 1977 as a splinter of the MNLF that later negotiated the 2008 MOA-AD and signed the 2014 Comprehensive Agreement on the Bangsamoro (CAB).",
    clue: "1977 splinter of the MNLF that signed the 2014 Comprehensive Agreement on the Bangsamoro.",
    aliases: ["MILF"],
    sourceExcerpt: "Module 3 · Lesson 7 (pp. 134–136)",
  },
  {
    term: "SPCPD (Southern Philippines Council for Peace and Development)",
    category: "term",
    module: "Module 3",
    definition:
      "Body created in 1997 following the 1996 GPH–MNLF Final Peace Agreement to coordinate peace and development across Southern Philippines.",
    clue: "Peace and development council established in 1997 after the 1996 GPH–MNLF accord.",
    aliases: ["SPCPD"],
    sourceExcerpt: "Module 3 · Lesson 7 (pp. 134–135)",
  },
  {
    term: "CPP/NPA/NDF",
    category: "term",
    module: "Module 3",
    definition:
      "Communist Party of the Philippines / New People's Army / National Democratic Front; targeted in point 3 of Duterte's 6-Point Peace and Development Agenda.",
    clue: "Armed leftist coalition cited in Duterte's 6-Point Peace and Development Agenda.",
    sourceExcerpt: "Module 3 · Lesson 7 (p. 136)",
  },
  {
    term: "CPLA & RPMP-RPA-ABB",
    category: "term",
    module: "Module 3",
    definition:
      "Armed groups whose peace processes were slated for immediate conclusion under point 4 of Duterte's 6-Point Peace and Development Agenda.",
    clue: "Two domestic rebel groups targeted for immediate peace closure in Duterte's 6-Point Agenda.",
    aliases: ["CPLA", "RPMP-RPA-ABB"],
    sourceExcerpt: "Module 3 · Lesson 7 (p. 136)",
  },
  // Mindanao Timeline Events
  {
    term: "1280 AD: Advent of Islam in the Philippines",
    category: "event",
    module: "Module 3",
    definition: "Pre-colonial milestone marking the arrival of Islam in the Philippines.",
    clue: "1280 AD pre-colonial Mindanao timeline milestone.",
    aliases: ["Advent of Islam in the Philippines"],
    sourceExcerpt: "Module 3 · Lesson 7 (p. 133)",
  },
  {
    term: "1450: Sultanate in Sulu Established",
    category: "event",
    module: "Module 3",
    definition: "Pre-colonial establishment of the Sultanate in Sulu.",
    clue: "1450 pre-colonial political milestone in Sulu.",
    aliases: ["Sultanate in Sulu established"],
    sourceExcerpt: "Module 3 · Lesson 7 (p. 133)",
  },
  {
    term: "1619: Sultanate in Maguindanao Established",
    category: "event",
    module: "Module 3",
    definition:
      "Establishment of the Sultanate in Maguindanao formed from the principalities of Maguindanao and Buayan.",
    clue: "1619 unification of the principalities of Maguindanao and Buayan.",
    aliases: ["Sultanate in Maguindanao established"],
    sourceExcerpt: "Module 3 · Lesson 7 (p. 133)",
  },
  {
    term: "1521–1898: Spanish Era",
    category: "event",
    module: "Module 3",
    definition:
      "Spanish colonization period featuring the advent of Christianity, divide-and-conquer use of Christianized natives versus Moro, and early mutual prejudices.",
    clue: "Colonization era marked by Christianization and divide-and-conquer conflicts against the Moro.",
    aliases: ["Spanish Era"],
    sourceExcerpt: "Module 3 · Lesson 7 (p. 133)",
  },
  {
    term: "1636: Simuay Treaty",
    category: "event",
    module: "Module 3",
    definition: "1636 treaty signed between Maguindanao Sultan Kudarat and Spain.",
    clue: "1636 peace treaty between Sultan Kudarat and Spain.",
    aliases: ["Simuay Treaty"],
    sourceExcerpt: "Module 3 · Lesson 7 (p. 133)",
  },
  {
    term: "1645: Sulu-Spanish Treaty",
    category: "event",
    module: "Module 3",
    definition: "1645 treaty between Sulu and Spain.",
    clue: "1645 treaty negotiated between Sulu and Spanish forces.",
    aliases: ["Sulu-Spanish Treaty"],
    sourceExcerpt: "Module 3 · Lesson 7 (p. 133)",
  },
  {
    term: "1876: Destruction of the Sulu Fleet",
    category: "event",
    module: "Module 3",
    definition: "1876 Spanish military destruction of the Sulu naval fleet.",
    clue: "1876 naval blow dealt by Spaniards against Sulu.",
    aliases: ["Destruction of the Sulu fleet by the Spaniards"],
    sourceExcerpt: "Module 3 · Lesson 7 (p. 133)",
  },
  {
    term: "1898: Treaty of Paris",
    category: "event",
    module: "Module 3",
    definition: "1898 treaty ceding Philippine territory from Spain to the United States.",
    clue: "1898 treaty ending the Spanish era and transferring sovereignty claims.",
    aliases: ["Treaty of Paris"],
    sourceExcerpt: "Module 3 · Lesson 7 (p. 133)",
  },
  {
    term: "1889–1945: American Regime in Mindanao",
    category: "event",
    module: "Module 3",
    definition:
      "American colonial rule featuring War vs. the Moro, the Public School System, Public Land Act, Settlement Projects, and Agriculture Colonies.",
    clue: "Colonial era introducing the Public Land Act, public schools, and agricultural settlement colonies.",
    aliases: ["American Regime"],
    sourceExcerpt: "Module 3 · Lesson 7 (p. 133)",
  },
  {
    term: "1902: Philippine Bill of July 1, 1902",
    category: "event",
    module: "Module 3",
    definition:
      "1902 law where the American government recognized distinctions between Moro, 'pagan', and Christian Filipinos and adapted governance accordingly.",
    clue: "July 1, 1902 US bill classifying Moro, 'pagan', and Christian Filipinos separately.",
    aliases: ["Philippine Bill of July 1, 1902"],
    sourceExcerpt: "Module 3 · Lesson 7 (p. 133)",
  },
  {
    term: "1903 & 1907: Recognition of Moro and Agusan Provinces",
    category: "event",
    module: "Module 3",
    definition:
      "American colonial administrative recognitions establishing Moro Province (1903) and Agusan Province (1907).",
    clue: "1903 and 1907 provincial recognitions during the American regime.",
    aliases: ["Moro province recognized", "Agusan province recognized"],
    sourceExcerpt: "Module 3 · Lesson 7 (p. 133)",
  },
  {
    term: "1913: Act No. 2254",
    category: "event",
    module: "Module 3",
    definition:
      "1913 act passed creating the Philippine Commission agricultural colonies in Mindanao.",
    clue: "1913 law creating agricultural colonies under the Philippine Commission.",
    aliases: ["Act No. 2254"],
    sourceExcerpt: "Module 3 · Lesson 7 (p. 133)",
  },
  {
    term: "1946–1971: Philippine Republic Resettlement Era",
    category: "event",
    module: "Module 3",
    definition:
      "Post-independence period marked by heightened resettlement programs, land grabbing, pushing Moro and Lumad away, settler political control, and political subdivision.",
    clue: "1946–1971 period of resettlement, land grabbing, and settler political dominance.",
    aliases: ["The Philippine Republic (1946-1971)"],
    sourceExcerpt: "Module 3 · Lesson 7 (pp. 133–134)",
  },
  {
    term: "1972: Martial Law, Wao & Jabidah Massacres, Birth of MNLF",
    category: "event",
    module: "Module 3",
    definition:
      "Watershed year under the Marcos dictatorship featuring the Wao and Jabidah massacres, Martial Law, more land grabbing/MNCs, and the founding of the MNLF.",
    clue: "1972 turning point marked by Martial Law, Wao/Jabidah massacres, and founding of the MNLF.",
    aliases: ["Marcos Dictatorship 1972", "Jabidah Massacre"],
    sourceExcerpt: "Module 3 · Lesson 7 (p. 134)",
  },
  {
    term: "1972–1975: Moro-Filipino War",
    category: "event",
    module: "Module 3",
    definition: "Open armed conflict between Moro forces and the Philippine military following Martial Law.",
    clue: "1972–1975 armed conflict immediately following the declaration of Martial Law.",
    aliases: ["Moro-Filipino War"],
    sourceExcerpt: "Module 3 · Lesson 7 (p. 134)",
  },
  {
    term: "December 23, 1976: Tripoli Agreement",
    category: "event",
    module: "Module 3",
    definition:
      "Peace accord between the GPH and MNLF under the Marcos administration proposing autonomy in 13 provinces and 9 cities with Shari'ah courts, schools, and a Regional Security Force.",
    clue: "Dec 23, 1976 GPH–MNLF pact promising autonomy across 13 provinces and 9 cities.",
    aliases: ["Tripoli Agreement"],
    sourceExcerpt: "Module 3 · Lesson 7 (pp. 134–135)",
  },
  {
    term: "1977: Birth of the MILF",
    category: "event",
    module: "Module 3",
    definition: "1977 split within the MNLF leading to the birth of the Moro Islamic Liberation Front.",
    clue: "1977 organizational split from the MNLF.",
    aliases: ["Birth of MILF"],
    sourceExcerpt: "Module 3 · Lesson 7 (p. 134)",
  },
  {
    term: "March 25, 1977: Proclamation 1628 & PD No. 1618 (Divided Autonomy)",
    category: "event",
    module: "Module 3",
    definition:
      "Decrees establishing a provisional government and leading to the April 1977 referendum in which 10 provinces approved autonomy divided into Regions IX and XII.",
    clue: "March 25, 1977 Marcos decrees creating divided autonomy across Regions IX and XII.",
    aliases: ["Proclamation 1628", "PD 1618", "Divided Autonomy"],
    sourceExcerpt: "Module 3 · Lesson 7 (p. 135)",
  },
  {
    term: "August 1, 1989: Enactment of RA 6734 (Organic Act for ARMM)",
    category: "event",
    module: "Module 3",
    definition:
      "Enactment of the Organic Act for ARMM under Corazon Aquino; a plebiscite yielded 4 provinces under ARMM: Lanao del Sur, Maguindanao, Sulu, and Tawi-Tawi.",
    clue: "Aug 1, 1989 law establishing the 4-province Autonomous Region in Muslim Mindanao.",
    aliases: ["RA 6734", "Organic Act for ARMM"],
    sourceExcerpt: "Module 3 · Lesson 7 (pp. 134–135)",
  },
  {
    term: "1992: National Unification Commission",
    category: "event",
    module: "Module 3",
    definition:
      "Initiative under President Fidel V. Ramos reopening formal peace negotiations with the MNLF.",
    clue: "1992 commission marking Ramos's reopening of peace talks with the MNLF.",
    aliases: ["National Unification Commission"],
    sourceExcerpt: "Module 3 · Lesson 7 (pp. 134–135)",
  },
  {
    term: "September 2, 1996: Jakarta Agreement (Final Peace Agreement)",
    category: "event",
    module: "Module 3",
    definition:
      "GPH–MNLF peace accord under the Ramos administration establishing SPCPD, expanding ARMM to 14 provinces and 9 cities, and bringing UN, World Bank, USAID, and JICA aid.",
    clue: "Sep 2, 1996 GPH–MNLF Final Peace Agreement expanding ARMM to 14 provinces and 9 cities.",
    aliases: ["Jakarta Agreement", "1996 Final Peace Agreement"],
    sourceExcerpt: "Module 3 · Lesson 7 (pp. 134–135)",
  },
  {
    term: "2000: Estrada All-Out-War",
    category: "event",
    module: "Module 3",
    definition:
      "Military offensive declared by President Joseph Estrada against the MILF in 2000, prior to his ouster in 2001.",
    clue: "2000 military campaign declared by President Estrada against the MILF.",
    aliases: ["All-out-war"],
    sourceExcerpt: "Module 3 · Lesson 7 (pp. 134–135)",
  },
  {
    term: "2008: MOA-AD Blocked by TRO & Selected War in Lanao",
    category: "event",
    module: "Module 3",
    definition:
      "Collapse of the Memorandum of Agreement on Ancestral Domain (MOA-AD) with the MILF due to a Temporary Restraining Order, triggering fighting in Lanao provinces.",
    clue: "2008 ancestral domain accord halted by a TRO, sparking conflict in Lanao.",
    aliases: ["MOA-AD"],
    sourceExcerpt: "Module 3 · Lesson 7 (pp. 134, 136)",
  },
  {
    term: "2014: Comprehensive Agreement on the Bangsamoro (CAB)",
    category: "event",
    module: "Module 3",
    definition:
      "Landmark peace agreement signed between the Benigno Aquino administration and the MILF awaiting Congressional enactment.",
    clue: "2014 final peace accord signed between the Philippine government and the MILF.",
    aliases: ["CAB", "Comprehensive Agreement on the Bangsamoro"],
    sourceExcerpt: "Module 3 · Lesson 7 (p. 136)",
  },
  {
    term: "2018: Enactment of RA 11054 (Bangsamoro Organic Law)",
    category: "event",
    module: "Module 3",
    definition:
      "Enactment under the Duterte administration of the Bangsamoro Organic Law, formerly known as the Bangsamoro Basic Law (BBL).",
    clue: "2018 statute (formerly Bangsamoro Basic Law) implementing Bangsamoro autonomy.",
    aliases: ["RA 11054", "Bangsamoro Organic Law", "BOL", "Bangsamoro Basic Law"],
    sourceExcerpt: "Module 3 · Lesson 7 (p. 136)",
  },

  // --- Lesson 8: Dimensions of Violence ---
  {
    term: "Toh Swee-Hin & Virginia Cawagas",
    category: "person",
    module: "Module 3",
    definition:
      "Peace educators who formulated the conceptual map 'A Typology of Violence' across four forms (Direct/Physical, Structural, Socio-cultural, Ecological) and four societal levels.",
    clue: "Peace educators whose 4x4 Typology of Violence matrix is reproduced in Lesson 8.",
    aliases: ["Swee-Hin & Cawagas", "Toh Swee-Hin and Virginia Cawagas"],
    sourceExcerpt: "Module 3 · Lesson 8 (p. 143)",
  },
  {
    term: "Direct / Personal Violence",
    category: "term",
    module: "Module 3",
    definition:
      "First dimension of Galtung's triangle: visible aggressive behavior (beating, torturing, killing, domestic violence, rape, war) with a clear offender (subject) and victim (object).",
    clue: "Galtung's visible physical/behavioral violence linking an identifiable offender and victim.",
    aliases: ["Direct violence", "Personal violence"],
    sourceExcerpt: "Module 3 · Lesson 8 (pp. 139–140)",
  },
  {
    term: "Indirect / Structural Violence",
    category: "term",
    module: "Module 3",
    definition:
      "Galtung's second dimension: avoidable restriction of basic human needs built impersonally into unjust institutions, laws, and economic structures—synonymous with social injustice.",
    clue: "Galtung's invisible, impersonal systemic violence synonymous with social injustice.",
    aliases: ["Structural violence", "Indirect violence"],
    sourceExcerpt: "Module 3 · Lesson 8 (pp. 139–142)",
  },
  {
    term: "Cultural Violence",
    category: "term",
    module: "Module 3",
    definition:
      "Galtung's third dimension (added in the 1990s): aspects of culture—flags, hymns, laws, ideologies, media, traditions—used to justify or legitimize direct or structural violence.",
    clue: "Galtung's 1990s category describing cultural symbols, norms, or ideologies that justify violence.",
    sourceExcerpt: "Module 3 · Lesson 8 (pp. 139, 142–143)",
  },
  {
    term: "War (Minimum definition)",
    category: "term",
    module: "Module 3",
    definition: "Defined in Lesson 8 (thought #16) as the use of organized military aggression between different social groups.",
    clue: "Minimum definition: organized military aggression between different social groups.",
    sourceExcerpt: "Module 3 · Lesson 8 (p. 138)",
  },
  {
    term: "Peace (Minimum definition)",
    category: "term",
    module: "Module 3",
    definition: "Defined in Lesson 8 (thought #16) as the absence of war in a minimum definition.",
    clue: "Minimum definition of peace contrasted with organized military aggression.",
    sourceExcerpt: "Module 3 · Lesson 8 (p. 138)",
  },
  {
    term: "G7, GATT & IMF",
    category: "term",
    module: "Module 3",
    definition:
      "International institutions whose global policies are cited as examples of structural violence reinforcing unequal distribution of wealth and poverty.",
    clue: "Three global economic institutions cited as examples of structural violence.",
    aliases: ["G7", "GATT", "IMF"],
    sourceExcerpt: "Module 3 · Lesson 8 (p. 141)",
  },

  // --- Lesson 9: Violent Extremism ---
  {
    term: "UNSG Plan of Action to Prevent Violent Extremism",
    category: "event",
    module: "Module 3",
    definition:
      "UN Secretary-General's practical operational framework adopting prevention without waiting for a single universal legal definition of violent extremism.",
    clue: "UN Secretary-General framework taking a practical approach to preventing violent extremism.",
    aliases: ["UNSG Plan of Action"],
    sourceExcerpt: "Module 3 · Lesson 9 (p. 145)",
  },
  {
    term: "UN Global Counter-Terrorism Strategy",
    category: "event",
    module: "Module 3",
    definition:
      "Consensus strategy adopted by the UN General Assembly providing a common strategic and operational approach to counter-terrorism.",
    clue: "Consensus UN General Assembly framework coordinating global counter-terrorism.",
    sourceExcerpt: "Module 3 · Lesson 9 (p. 145)",
  },
  {
    term: "UN General Assembly Resolution A/RES/64/297",
    category: "event",
    module: "Module 3",
    definition:
      "Landmark UN resolution unequivocally condemning terrorism in all forms and manifestations as a grave threat to international peace and security.",
    clue: "UN General Assembly resolution (64/297) unequivocally condemning terrorism in all forms.",
    aliases: ["A/RES/64/297"],
    sourceExcerpt: "Module 3 · Lesson 9 (p. 147)",
  },
  {
    term: "UN Security Council Resolution 1566 (2004)",
    category: "event",
    module: "Module 3",
    definition:
      "2004 UNSC resolution characterizing terrorism via three cumulative criteria: (i) intent, (ii) purpose, and (iii) specific conduct under anti-terrorism conventions.",
    clue: "2004 Security Council resolution defining terrorism by intent, purpose, and specific conduct.",
    aliases: ["Resolution 1566", "UNSC Resolution 1566"],
    sourceExcerpt: "Module 3 · Lesson 9 (p. 147)",
  },
  {
    term: "AMISOM",
    category: "person",
    module: "Module 3",
    definition:
      "Regional force whose intervention with Kenya against Al-Shabaab in Somalia is cited as a global/geopolitical driver example.",
    clue: "Force cited alongside Kenya in Somalia's intervention against Al-Shabaab.",
    sourceExcerpt: "Module 3 · Lesson 9 (p. 148)",
  },
  {
    term: "Extremism",
    category: "term",
    module: "Module 3",
    definition:
      "Belief in and support for ideas very far from what most people consider correct or reasonable; inherently subjective attitudes outside accepted norms.",
    clue: "Support for ideas, attitudes, or behaviors deemed outside accepted societal norms.",
    sourceExcerpt: "Module 3 · Lesson 9 (p. 145)",
  },
  {
    term: "Violent Extremism",
    category: "term",
    module: "Module 3",
    definition:
      "Beliefs and actions of people who support or use ideologically, religiously, or politically motivated violence, refusing difference and imposing exclusive views by force.",
    clue: "Use or support of ideologically, religiously, or politically motivated violence to impose exclusive views.",
    sourceExcerpt: "Module 3 · Lesson 9 (p. 146)",
  },
  {
    term: "Push Factors",
    category: "term",
    module: "Module 3",
    definition:
      "Socioeconomic, historical, and rights-denial grievances (marginalization, inequality, discrimination, persecution, poor education) that drive individuals toward violent extremism.",
    clue: "Grievances like marginalization, inequality, and persecution that drive people into extremism.",
    sourceExcerpt: "Module 3 · Lesson 9 (p. 146)",
  },
  {
    term: "Pull Factors",
    category: "term",
    module: "Module 3",
    definition:
      "Appeals offered by organized extremist groups (services, revenue, jobs, adventure, spiritual comfort, 'a place to belong') that attract recruits.",
    clue: "Incentives like jobs, belonging, and compelling narratives used by extremist groups to attract recruits.",
    sourceExcerpt: "Module 3 · Lesson 9 (p. 146)",
  },
  {
    term: "Contextual Factors (Violent Extremism)",
    category: "term",
    module: "Module 3",
    definition:
      "Enabling conditions providing favorable terrain for extremist emergence: fragile states, lack of rule of law, corruption, and criminality.",
    clue: "Conditions like fragile states, corruption, and weak rule of law enabling extremist groups.",
    sourceExcerpt: "Module 3 · Lesson 9 (p. 146)",
  },
  {
    term: "Terrorism",
    category: "term",
    module: "Module 3",
    definition:
      "A strategy to achieve a political goal specifically through the deliberate creation and exploitation of fear or terror as a means to an end.",
    clue: "Form of violent extremism distinguished by deliberate creation and exploitation of fear.",
    sourceExcerpt: "Module 3 · Lesson 9 (pp. 146–147)",
  },
  {
    term: "Radicalization",
    category: "term",
    module: "Module 3",
    definition:
      "Process by which a person adopts extreme views or practices to the point of legitimizing the use of violence ('radicalization leading to violence').",
    clue: "Process through which an individual comes to embrace and legitimize the use of violence.",
    sourceExcerpt: "Module 3 · Lesson 9 (p. 147)",
  },

  // =========================================================================
  // MODULE 4: RESOLVING CONFLICT (pp. 150–169)
  // =========================================================================

  // --- Lesson 1: Responses to Conflict ---
  {
    term: "Kenneth Thomas & Ralph Kilmann (Thomas-Kilmann Conflict Model, 1974)",
    category: "person",
    module: "Module 4",
    definition:
      "Creators of the 1974 Thomas-Kilmann Conflict Model (cited via LSU 2014) mapping Avoiding, Accommodating, Compromising, Competing, and Collaborating on Assertiveness vs. Cooperativeness axes.",
    clue: "1974 conflict model mapping 5 responses across Assertiveness and Cooperativeness.",
    aliases: ["Thomas-Kilmann", "Thomas-Kilmann Conflict Model", "Thomas and Kilmann"],
    sourceExcerpt: "Module 4 · Lesson 1 (p. 150)",
  },
  {
    term: "Louisiana State University (LSU, 2014)",
    category: "person",
    module: "Module 4",
    definition:
      "Sponsor/source of Effective Conflict Resolution Strategies: Participant's Manual (2014), cited for assertiveness/cooperativeness definitions and Thomas-Kilmann diagram.",
    clue: "University whose 2014 manual supplied the Thomas-Kilmann diagram and assertiveness definitions.",
    aliases: ["LSU", "LSU 2014"],
    sourceExcerpt: "Module 4 · Lesson 1 (pp. 150, 155)",
  },
  {
    term: "Assertive vs. Cooperative",
    category: "term",
    module: "Module 4",
    definition:
      "Two axes of conflict response (LSU, 2014): 'Assertive' aims at satisfying your own concerns; 'Cooperative' aims at satisfying the other person's concern.",
    clue: "Dual axes balancing concern for own goals versus concern for the other person.",
    aliases: ["Assertive", "Cooperative", "Assertiveness and Cooperativeness"],
    sourceExcerpt: "Module 4 · Lesson 1 (p. 150)",
  },
  {
    term: "Avoidance (\"Do nothing\")",
    category: "term",
    module: "Module 4",
    definition:
      "Unassertive, uncooperative response ('moving away', denying or hiding conflict) where both parties lose because neither addresses the issue.",
    clue: "Conflict style nicknamed 'Do nothing' (unassertive, uncooperative; both parties lose).",
    aliases: ["Avoidance", "Avoiding"],
    sourceExcerpt: "Module 4 · Lesson 1 (pp. 150–151)",
  },
  {
    term: "Accommodation (\"I lose, you win\")",
    category: "term",
    module: "Module 4",
    definition:
      "Unassertive, very cooperative response yielding one's own concern to satisfy the other party and preserve relationships/harmony.",
    clue: "Conflict style nicknamed 'I lose, you win' (prioritizing relationship harmony over one's own issue).",
    aliases: ["Accommodation", "Accommodating"],
    sourceExcerpt: "Module 4 · Lesson 1 (pp. 150–151)",
  },
  {
    term: "Compromise (\"You lose, I lose\")",
    category: "term",
    module: "Module 4",
    definition:
      "Moderately assertive and moderately cooperative style seeking expedient middle ground by splitting the difference or exchanging concessions; both win and lose something.",
    clue: "Middle-ground conflict style ('You lose, I lose') involving splitting the difference.",
    aliases: ["Compromise", "Compromising"],
    sourceExcerpt: "Module 4 · Lesson 1 (pp. 150–152)",
  },
  {
    term: "Competition / Confrontation / Domination (\"I win, you lose\")",
    category: "term",
    module: "Module 4",
    definition:
      "Power-oriented, assertive, uncooperative response ('moving against' others) using pressure or force to push one's position regardless of relationship cost.",
    clue: "Power-oriented style ('I win, you lose') prioritizing issue victory over relationships.",
    aliases: ["Competition", "Competing", "Confrontation", "Domination"],
    sourceExcerpt: "Module 4 · Lesson 1 (pp. 150, 152)",
  },
  {
    term: "Collaboration (\"I win, you win\")",
    category: "term",
    module: "Module 4",
    definition:
      "Both assertive and cooperative ('moving towards' others), exploring disagreements to craft an integrative, creative solution satisfying both parties.",
    clue: "Integrative style ('I win, you win') combining high assertiveness and high cooperativeness.",
    aliases: ["Collaboration", "Collaborating", "Cooperation"],
    sourceExcerpt: "Module 4 · Lesson 1 (pp. 150–152)",
  },

  // --- Lesson 2: Effective Communication ---
  {
    term: "Steven McCornack (2014)",
    category: "person",
    module: "Module 4",
    definition:
      "Communication scholar (2014) who defined communication as a process of sharing and conveying messages or information within and across channels, contexts, media, and cultures.",
    clue: "2014 scholar defining communication across channels, contexts, media, and cultures.",
    aliases: ["McCornack", "McCornack (2014)"],
    sourceExcerpt: "Module 4 · Lesson 2 (p. 156)",
  },
  {
    term: "Garber (2008)",
    category: "person",
    module: "Module 4",
    definition: "Author of 50 Communications Activities, Icebreakers, and Exercises (HRD Press).",
    clue: "2008 author of 50 Communications Activities, Icebreakers, and Exercises.",
    aliases: ["Garber"],
    sourceExcerpt: "Module 4 · Lesson 2 References (p. 159)",
  },
  {
    term: "CRC (1998) — Panagtagbo sa Kalinaw",
    category: "person",
    module: "Module 4",
    definition:
      "Authors of Panagtagbo sa Kalinaw: A Basic Orientation Manual towards a Culture of Peace for Mindanao Communities (Philippines: UNICEF).",
    clue: "1998 UNICEF orientation manual for building a Culture of Peace in Mindanao.",
    aliases: ["CRC", "Panagtagbo sa Kalinaw"],
    sourceExcerpt: "Module 4 · Lesson 2 & Module 3 References (pp. 136, 159)",
  },
  {
    term: "US Embassy Manila Peace Education Training at MSU-Marawi (2018)",
    category: "event",
    module: "Module 4",
    definition:
      "Peace Education training conducted by the US Embassy, Manila on June 23–27, 2018 at MSU-Marawi City.",
    clue: "June 23–27, 2018 Peace Education training hosted at MSU-Marawi by the US Embassy Manila.",
    aliases: ["US Embassy Training 2018"],
    sourceExcerpt: "Module 4 · Lessons 2 & 3 References (pp. 159, 162)",
  },
  {
    term: "Communication",
    category: "term",
    module: "Module 4",
    definition:
      "From Latin 'communicare' ('sharing'); process of sharing and conveying verbal or nonverbal messages across channels, contexts, media, and cultures (McCornack, 2014).",
    clue: "Process derived from Latin 'communicare' ('sharing') involving speaker, message, channel, and feedback.",
    aliases: ["Communicare"],
    sourceExcerpt: "Module 4 · Lesson 2 (p. 156)",
  },
  {
    term: "Dialogue",
    category: "term",
    module: "Module 4",
    definition:
      "A genuine, empathetic conversation among equals bringing assumptions into the open to build trust, shared meaning, and cooperation beyond polarization.",
    clue: "Genuine, non-combative conversation aiming at mutual understanding rather than winning.",
    sourceExcerpt: "Module 4 · Lesson 2 (pp. 157–158)",
  },
  {
    term: "I Message",
    category: "term",
    module: "Module 4",
    definition:
      "Speaking in first-person singular (Schilling, 2012) to take responsibility, express real feelings/opinions directly, and avoid blaming generalizations.",
    clue: "First-person communication technique expressing one's own feelings honestly without blaming others.",
    aliases: ["Convey I message"],
    sourceExcerpt: "Module 4 · Lesson 2 (p. 157)",
  },

  // --- Lesson 3: Active Listening Skills ---
  {
    term: "Active Listening",
    category: "term",
    module: "Module 4",
    definition:
      "Focused, empathetic listening involving the whole body and all senses (ears, eyes, mind, heart, touch, imagination) without taking sides or judging, so mutual understanding grows.",
    clue: "Empathetic, non-judgmental listening involving all senses to grasp both words and underlying feelings.",
    aliases: ["Active Listening Skills"],
    sourceExcerpt: "Module 4 · Lesson 3 (p. 160)",
  },

  // --- Lesson 4: Conventional Methods of Resolving Conflict ---
  {
    term: "Gotanes & Brilharet (1997)",
    category: "person",
    module: "Module 4",
    definition:
      "Scholars (1997) cited alongside Fisher & Ury (1983) on principled negotiation as meeting needs without damaging relationships.",
    clue: "1997 scholars cited with Fisher & Ury on principled negotiation.",
    aliases: ["Gotanes and Brilharet"],
    sourceExcerpt: "Module 4 · Lesson 4 (p. 163)",
  },
  {
    term: "Roger Fisher & William Ury (1983)",
    category: "person",
    module: "Module 4",
    definition:
      "Scholars (1983) cited alongside Gotanes & Brilharet on principled negotiation and 'win-win' conflict resolution.",
    clue: "1983 principled negotiation co-authors cited in Lesson 4.",
    aliases: ["Fisher and Ury", "Fisher & Ury"],
    sourceExcerpt: "Module 4 · Lesson 4 (p. 163)",
  },
  {
    term: "Kofi Anan",
    category: "person",
    module: "Module 4",
    definition:
      "Author (2005) of 'Strategies for World Peace: The View of the UN Secretary General' in R. Jackson (ed.), Global Issues.",
    clue: "UN Secretary-General cited (2005) for 'Strategies for World Peace'.",
    aliases: ["Anan", "K. Anan", "Kofi Annan"],
    sourceExcerpt: "Module 4 · Lessons 4 & 5 References (pp. 165, 168)",
  },
  {
    term: "P. Bikhur (Bhikhu Parekh)",
    category: "person",
    module: "Module 4",
    definition:
      "Author (2000, Harvard University Press) of Rethinking Multiculturalism: Cultural Diversity and Political Theory.",
    clue: "2000 author of Rethinking Multiculturalism: Cultural Diversity and Political Theory.",
    aliases: ["Bikhur", "P. Bikhur", "Parekh"],
    sourceExcerpt: "Module 4 · Lessons 4 & 5 References (pp. 165, 168)",
  },
  {
    term: "Mark Burch",
    category: "person",
    module: "Module 4",
    definition: "Author (2000, New Society Publisher) of Stepping Lightly: Simplicity for People and the Planet.",
    clue: "2000 author of Stepping Lightly: Simplicity for People and the Planet.",
    aliases: ["Burch", "M. Burch"],
    sourceExcerpt: "Module 4 · Lessons 4 & 5 References (pp. 165, 168)",
  },
  {
    term: "T. Hun, V. Floresch-Cawagas & O. Durante",
    category: "person",
    module: "Module 4",
    definition:
      "Co-authors (1992) of Building a Peace Education Program: Critical Reflection on the Notre Dame University Experience in the Philippines.",
    clue: "1992 co-authors reflecting on the Notre Dame University peace education program.",
    aliases: ["Hun, Floresch-Cawagas and Durante", "Floresch-Cawagas", "Durante"],
    sourceExcerpt: "Module 4 · Lessons 4 & 5 References (pp. 165, 169)",
  },
  {
    term: "G. Khann & J. Ferdi",
    category: "person",
    module: "Module 4",
    definition: "Co-authors (2000) of Approaches to Social Change.",
    clue: "2000 co-authors of Approaches to Social Change.",
    aliases: ["Khann and Ferdi", "Khann & Ferdi"],
    sourceExcerpt: "Module 4 · Lessons 4 & 5 References (pp. 165, 169)",
  },
  {
    term: "E. Lampang, J. Perez & G. Ortigas",
    category: "person",
    module: "Module 4",
    definition:
      "Co-authors (2000, Peace Institute) of Beyond Issues: A Study on Conflict Resolution in the Philippines Peace Movement.",
    clue: "2000 Peace Institute authors of Beyond Issues: Conflict Resolution in the Philippines Peace Movement.",
    aliases: ["Lampang, Perez and Ortigas"],
    sourceExcerpt: "Module 4 · Lessons 4 & 5 References (pp. 165, 169)",
  },
  {
    term: "Macapado A. Muslim",
    category: "person",
    module: "Module 4",
    definition:
      "Scholar (2004, 2007) who wrote Poverty Alleviation and Peace Building in Multi-ethnic Societies and Managing Conflicts in Multicultural Societies.",
    clue: "Philippine scholar (2004, 2007) on multiculturalist governance and conflict management.",
    aliases: ["Muslim", "M. Muslim"],
    sourceExcerpt: "Module 4 · Lessons 4 & 5 References (pp. 165, 169)",
  },
  {
    term: "M. Ramos-Mayo",
    category: "person",
    module: "Module 4",
    definition: "Compiler (2000) of Compilation of Peace Education Manuals, Vols. 1–4.",
    clue: "Author (2000) of Compilation of Peace Education Manuals, Vols. 1–4.",
    aliases: ["Ramos-Mayo"],
    sourceExcerpt: "Module 4 · Lessons 4 & 5 References (pp. 165, 169)",
  },
  {
    term: "Betty Reardon",
    category: "person",
    module: "Module 4",
    definition:
      "Peace educator (1995, University of Philadelphia Publishers) and author of Educating for Human Dignity (and 2003 Peace Building Toolkit).",
    clue: "1995 author of Educating for Human Dignity.",
    aliases: ["Reardon", "B. Reardon"],
    sourceExcerpt: "Module 4 · Lessons 4 & 5 References (pp. 165–166, 169)",
  },
  {
    term: "Negotiation",
    category: "term",
    module: "Module 4",
    definition:
      "Discussion among two or more disputing parties aiming to find mutually acceptable ('win-win') solutions to common problems without damaging relationships.",
    clue: "Direct discussion among disputants seeking a mutually acceptable 'win-win' agreement.",
    aliases: ["Principled Negotiation"],
    sourceExcerpt: "Module 4 · Lesson 4 (p. 163)",
  },
  {
    term: "Distributive Negotiation",
    category: "term",
    module: "Module 4",
    definition:
      "Form of negotiation whereby disputing parties divide and share limited resources (money, material, natural resources)—linked to the process of slicing a pie.",
    clue: "Negotiation form dividing fixed, limited resources, likened to 'slicing a pie'.",
    sourceExcerpt: "Module 4 · Lesson 4 (p. 163)",
  },
  {
    term: "Integrative Negotiation",
    category: "term",
    module: "Module 4",
    definition:
      "Form of negotiation whereby disputing parties explore opportunities beyond limited disputed resources to reach mutually gainful outcomes both prefer.",
    clue: "Negotiation form looking beyond limited resources for mutually gainful outcomes.",
    sourceExcerpt: "Module 4 · Lesson 4 (p. 163)",
  },
  {
    term: "Mediation",
    category: "term",
    module: "Module 4",
    definition:
      "Voluntary, confidential process wherein an impartial third-party facilitator helps disputants frame issues and create their own solutions without decision-making power.",
    clue: "Voluntary third-party facilitation process where the neutral helper has no power to impose a ruling.",
    sourceExcerpt: "Module 4 · Lesson 4 (pp. 163–164)",
  },
  {
    term: "Arbitration",
    category: "term",
    module: "Module 4",
    definition:
      "Hybrid conflict management procedure where parties agree to try mediation first, but grant the neutral third party authority to make a decision if mediation fails.",
    clue: "Hybrid process where the neutral third party has authority to decide if mediation fails.",
    sourceExcerpt: "Module 4 · Lesson 4 (p. 165)",
  },

  // --- Lesson 5: Indigenous Methods of Resolving Conflict ---
  {
    term: "Alternative Dispute Resolution (ADR)",
    category: "term",
    module: "Module 4",
    definition:
      "Processes encouraging nonviolent dispute resolution outside the traditional court system (e.g., Meranaw indigenous conflict resolution with LGU/army witnesses).",
    clue: "Nonviolent conflict settlement practices operating outside formal courts.",
    aliases: ["ADR"],
    sourceExcerpt: "Module 4 · Lesson 5 (p. 167)",
  },
  {
    term: "Taritib",
    category: "term",
    module: "Module 4",
    definition: "Arabic term used in Meranaw customary conflict resolution meaning 'Order' or 'rulings'.",
    clue: "Arabic term meaning 'Order or rulings' in Meranaw customary law.",
    sourceExcerpt: "Module 4 · Lesson 5 (p. 167)",
  },
  {
    term: "Ijmah",
    category: "term",
    module: "Module 4",
    definition: "Arabic term used in Meranaw customary conflict resolution meaning 'Custom' or 'tradition'.",
    clue: "Arabic term meaning 'Custom or tradition' in Meranaw customary law.",
    sourceExcerpt: "Module 4 · Lesson 5 (p. 167)",
  },
  {
    term: "Taritib and Ijmah",
    category: "term",
    module: "Module 4",
    definition:
      "Meranaw Customary Law combining traditional rulings (order) and consensus among groups of Ulama or traditional leaders (Panoroganan).",
    clue: "Meranaw customary resolution system using Ulama/Panoroganan consensus and traditional order.",
    aliases: ["Taritib anad Ijmah"],
    sourceExcerpt: "Module 4 · Lesson 5 (p. 167)",
  },
  {
    term: "Panoroganan",
    category: "term",
    module: "Module 4",
    definition:
      "Group of Meranaw traditional leaders—such as a Sultan, Datu, or Bai-a-labi—who help build consensus under Taritib and Ijmah.",
    clue: "Council of traditional Meranaw leaders (Sultan, Datu, Bai-a-labi) resolving disputes.",
    sourceExcerpt: "Module 4 · Lesson 5 (p. 167)",
  },
  {
    term: "Bai-a-labi",
    category: "term",
    module: "Module 4",
    definition: "Female traditional Meranaw leader listed alongside Sultan and Datu within the Panoroganan.",
    clue: "Traditional female Meranaw title listed with Sultan and Datu under Panoroganan.",
    sourceExcerpt: "Module 4 · Lesson 5 (p. 167)",
  },
  {
    term: "Kandori",
    category: "term",
    module: "Module 4",
    definition:
      "'The Big Event' in Taritib and Ijmah: a thanksgiving gathering celebrating conflict settlement, witnessed by LGU leaders, military, officials, and both families.",
    clue: "Meranaw thanksgiving feast sealing a conflict settlement before LGU and military witnesses.",
    sourceExcerpt: "Module 4 · Lesson 5 (p. 168)",
  },
  {
    term: "Hiyas",
    category: "term",
    module: "Module 4",
    definition:
      "Blood money paid as part of the healing and transformation process—alongside inter-marriages—when settling conflicts involving death (Rido).",
    clue: "Meranaw term for blood money given to heal conflict where death occurred.",
    sourceExcerpt: "Module 4 · Lesson 5 (p. 168)",
  },
  {
    term: "Rido",
    category: "term",
    module: "Module 4",
    definition:
      "Clan feud or conflict, especially where death is involved, healed through Hiyas (blood money) and inter-marriages under Meranaw customary settlement.",
    clue: "Clan conflict (often involving death) settled through Hiyas and inter-marriages.",
    sourceExcerpt: "Module 4 · Lesson 5 (p. 168)",
  },
  {
    term: "Salsilah",
    category: "term",
    module: "Module 4",
    definition:
      "Lineage or pedigree tracing used in Meranaw culture to uncover shared kinship between conflicting parties through respected common relatives.",
    clue: "Meranaw lineage/pedigree tracing used by respected relatives to settle clan disputes.",
    sourceExcerpt: "Module 4 · Lesson 5 (p. 168)",
  },
  {
    term: "Katotonganaya",
    category: "term",
    module: "Module 4",
    definition: "Meranaw term referring to being relatives either by affinity (marriage) or consanguinity (blood).",
    clue: "Meranaw term meaning being relatives by affinity or consanguinity.",
    sourceExcerpt: "Module 4 · Lesson 5 (pp. 167–168)",
  },
  {
    term: "Kapakatotompoktompok",
    category: "term",
    module: "Module 4",
    definition: "Meranaw term referring to relationship (used in Kapakatotompoktompok a Bangsa).",
    clue: "Meranaw term meaning 'relationship' in family/clan kinship reconciliation.",
    sourceExcerpt: "Module 4 · Lesson 5 (p. 168)",
  },
  {
    term: "Bangsa",
    category: "term",
    module: "Module 4",
    definition: "Meranaw term referring to nationhood.",
    clue: "Meranaw term meaning 'nationhood'.",
    sourceExcerpt: "Module 4 · Lesson 5 (p. 168)",
  },

  // =========================================================================
  // MODULE 5: CONFLICT TRANSFORMATION AS TRANSCENDENCE (pp. 170–187)
  // =========================================================================

  // --- Lesson 1: Conflict Transformation as a Concept ---
  {
    term: "John Paul Lederach",
    category: "person",
    module: "Module 5",
    definition:
      "Peacebuilder (2003, The Little Book of Conflict Transformation) who defined conflict transformation, the Head/Heart/Hands/Legs metaphor, and peace as a 'process-structure'.",
    clue: "Author of The Little Book of Conflict Transformation (2003) and the Head–Heart–Hands–Legs model.",
    aliases: ["Lederach", "Lederach (2003)", "J.P. Lederach", "Laderach"],
    sourceExcerpt: "Module 5 · Lesson 1 (pp. 170–181)",
  },
  {
    term: "Hugh Miall",
    category: "person",
    module: "Module 5",
    definition:
      "Theorist (2004, Conflict Transformation: A Multi-Dimensional Task) who expanded Galtung's ABC triangle with Context, Memories, and Relationships and outlined the 5 Transformers of Conflict.",
    clue: "2004 Berghof author who expanded Galtung's ABC triangle and categorized 5 Transformers of Conflict.",
    aliases: ["Miall", "H. Miall", "Miall (2004)"],
    sourceExcerpt: "Module 5 · Lesson 1 (pp. 178–181)",
  },
  {
    term: "Conflict Transformation",
    category: "term",
    module: "Module 5",
    definition:
      "Lederach (2003): Envisioning and responding to the ebb and flow of social conflict as life-giving opportunities for creating constructive change processes that reduce violence, increase justice, and heal human relationships.",
    clue: "Higher goal than resolution: turning conflict's ebb and flow into constructive relational and structural justice.",
    sourceExcerpt: "Module 5 · Lesson 1 (pp. 170–171, 178)",
  },
  {
    term: "Envision",
    category: "term",
    module: "Module 5",
    definition:
      "Part of 'Head' in Lederach's definition: an intentional perspective and capacity to see conflict positively as a natural phenomenon creating potential for growth.",
    clue: "Active 'Head' foundation meaning seeing conflict positively as a catalyst for growth.",
    sourceExcerpt: "Module 5 · Lesson 1 (p. 172)",
  },
  {
    term: "Respond",
    category: "term",
    module: "Module 5",
    definition:
      "Part of 'Head' in Lederach's definition: turning vision into action and engaging real-life conflict opportunities to maximize positive change.",
    clue: "Second 'Head' foundation turning vision into real-life involvement and action.",
    sourceExcerpt: "Module 5 · Lesson 1 (p. 172)",
  },
  {
    term: "Ebb and Flow",
    category: "term",
    module: "Module 5",
    definition:
      "Metaphor viewing conflict as larger patterns, rhythms, and seasons in the sea of relationships (the entire mountain range) rather than a single isolated wave or episode.",
    clue: "Sea metaphor for conflict's rise, fall, and deeper relational patterns beyond isolated peaks.",
    sourceExcerpt: "Module 5 · Lesson 1 (p. 173)",
  },
  {
    term: "Constructive & Change Processes ('Hands')",
    category: "term",
    module: "Module 5",
    definition:
      "'Hands' component of transformation: building and shaping creative change processes and 'platforms' that move conflict from destructive toward positive relational/structural outcomes.",
    clue: "'Hands-on' mechanisms turning conflict from destructive cycles into positive creative platforms.",
    aliases: ["Change processes", "Hands"],
    sourceExcerpt: "Module 5 · Lesson 1 (p. 175)",
  },
  {
    term: "Process-structure",
    category: "term",
    module: "Module 5",
    definition:
      "Term borrowed from the New Sciences describing peace as simultaneously dynamic, adaptive, and changing yet having a form, purpose, and direction.",
    clue: "New Sciences term for peace as simultaneously dynamic/adaptive and structured/purposeful.",
    sourceExcerpt: "Module 5 · Lesson 1 (p. 177)",
  },
  {
    term: "Context, Memories & Relationships (Miall's Expansion)",
    category: "term",
    module: "Module 5",
    definition:
      "Miall's (2004) expansion onto Galtung's triangle: Context built onto Contradiction (C); Memories built onto Attitudes (A); Relationships built onto Behavior (B).",
    clue: "Three elements Miall layered onto Contradiction, Attitudes, and Behavior.",
    aliases: ["Context", "Memories", "Relationships"],
    sourceExcerpt: "Module 5 · Lesson 1 (pp. 179–180)",
  },
  {
    term: "Track I, Track II & Track III Initiatives",
    category: "term",
    module: "Module 5",
    definition:
      "Peacebuilding interventions identified as 'transformers' in Miall's Figure 1 diagram (countering triggers like arms sales, diasporas, and overspill of regional conflicts).",
    clue: "Multi-track diplomatic and community peace initiatives depicted as 'transformers' in Figure 1.",
    aliases: ["Track I", "Track II", "Track III"],
    sourceExcerpt: "Module 5 · Lesson 1 (p. 179)",
  },

  // --- Lesson 2 & 3: Healing, Reconciliation, Humility, Closure & Conclusion ---
  {
    term: "Martina Fischer",
    category: "person",
    module: "Module 5",
    definition:
      "Author of Recovering from Conflict (Berghof Research Center for Constructive Conflict Management), cited in Lessons 2 and 3.",
    clue: "Berghof Research Center author of Recovering from Conflict.",
    aliases: ["Fischer", "M. Fischer"],
    sourceExcerpt: "Module 5 · Lessons 2 & 3 References (pp. 183, 186)",
  },
  {
    term: "Florentino Timbreza",
    category: "person",
    module: "Module 5",
    definition: "Author (2008, Kalayaan Press) of Filipino Philosophy Today, cited in Lessons 2 and 3.",
    clue: "2008 author of Filipino Philosophy Today.",
    aliases: ["Timbreza", "F. Timbreza"],
    sourceExcerpt: "Module 5 · Lessons 2 & 3 References (pp. 183, 186)",
  },
  {
    term: "Rick Warren",
    category: "person",
    module: "Module 5",
    definition: "Author (2002, OMF Literature Inc.) of The Purpose Driven Life, cited in Lessons 2 and 3.",
    clue: "2002 author of The Purpose Driven Life cited in Module 5.",
    aliases: ["Warren", "R. Warren"],
    sourceExcerpt: "Module 5 · Lessons 2 & 3 References (pp. 183, 186)",
  },
  {
    term: "Physical Healing",
    category: "term",
    module: "Module 5",
    definition: "Healing of the body after experiencing conflict.",
    clue: "First dimension of healing focused on recovery of the body.",
    sourceExcerpt: "Module 5 · Lesson 2 (p. 182)",
  },
  {
    term: "Spiritual Healing",
    category: "term",
    module: "Module 5",
    definition: "Healing of the mind and spirit (inner self) after experiencing conflict.",
    clue: "Second dimension of healing focused on recovery of the mind and spirit.",
    sourceExcerpt: "Module 5 · Lesson 2 (p. 182)",
  },
  {
    term: "Humility",
    category: "term",
    module: "Module 5",
    definition:
      "A virtue that neutralizes pride and arrogance, inclining a person to accept mistakes, acknowledge participation in conflict, and amend them for better relationships.",
    clue: "Virtue neutralizing pride and arrogance; inclining one to admit fault and mend relationships.",
    sourceExcerpt: "Module 5 · Lesson 3 (p. 185)",
  },
  {
    term: "Closure",
    category: "term",
    module: "Module 5",
    definition:
      "Literally 'the end' of conflict—the readiness to start a more meaningful relationship and celebration of a brand new, better self.",
    clue: "Literally 'the end' of conflict signaling readiness for a renewed relationship and better self.",
    sourceExcerpt: "Module 5 · Lesson 3 (p. 185)",
  },
  {
    term: "MINSUPALA",
    category: "term",
    module: "Module 5",
    definition:
      "Mindanao, Sulu, and Palawan region cited in the Conclusion as Mindanao State University's core mission region for attaining peace through FPE 101.",
    clue: "Acronym in the Conclusion for Mindanao, Sulu, and Palawan.",
    sourceExcerpt: "Conclusion (p. 187)",
  },
];

const RAW_LISTS: RawListInput[] = [
  // ================= MODULE 3 LISTS =================
  {
    title: "Consequences of Violent and Unmanaged Conflict (Castro & Galace, 2010)",
    module: "Module 3",
    ordered: false,
    context: "Module 3, Lesson 1 (p. 109)",
    items: [
      {
        text: "Loss of lives",
        clue: "Consequence of unmanaged conflict (Castro & Galace, 2010): physical fatalities occurring when disputes turn violent.",
        definition: "Fatal human casualties resulting from violent escalation of unmanaged conflict (Castro & Galace, 2010).",
      },
      {
        text: "Destruction of property",
        clue: "Consequence of unmanaged conflict (Castro & Galace, 2010): physical ruin or damage to homes, buildings, and infrastructure.",
        definition: "Material ruin of homes, public facilities, and personal belongings during violent conflict.",
      },
      {
        text: "Disruption of economic and cultural activities",
        clue: "Consequence of unmanaged conflict (Castro & Galace, 2010): halting of everyday commerce, livelihoods, and community traditions.",
        definition: "Interruption of local livelihoods, trade, and cultural practices caused by ongoing violence.",
        aliases: ["Disruption of economic activities", "Disruption of cultural activities"],
      },
      {
        text: "Disruption in the delivery of socio-economic services",
        clue: "Consequence of unmanaged conflict (Castro & Galace, 2010): breakdown in government/public provision of healthcare, schools, and utilities.",
        definition: "Failure or suspension of essential public services such as schooling, health aid, and welfare delivery.",
        aliases: ["Disruption of socio-economic services"],
      },
      {
        text: "Exploitation of civilians especially women and children",
        clue: "Consequence of unmanaged conflict (Castro & Galace, 2010): abuse and heightened vulnerability targeting non-combatants, notably mothers and youth.",
        definition: "Abuse, displacement, or mistreatment suffered by vulnerable non-combatant groups during armed conflict.",
        aliases: ["Exploitation of civilians"],
      },
      {
        text: "Economic losses",
        clue: "Consequence of unmanaged conflict (Castro & Galace, 2010): decline in income, trade revenue, and financial stability.",
        definition: "Financial setbacks, lost productivity, and impoverished livelihoods resulting from conflict.",
      },
      {
        text: "Anguish and stress among disputants",
        clue: "Consequence of unmanaged conflict (Castro & Galace, 2010): severe psychological trauma, grief, and emotional strain on conflicting parties.",
        definition: "Emotional suffering, fear, trauma, and mental distress experienced by those caught in conflict.",
        aliases: ["Anguish and stress"],
      },
      {
        text: "Breakdown of relationships",
        clue: "Consequence of unmanaged conflict (Castro & Galace, 2010): fracturing of interpersonal bonds, friendships, and community trust.",
        definition: "Severing of trust and social ties between individuals, families, or neighboring communities.",
      },
    ],
  },
  {
    title: "Definitions of Conflict Key Terms by Theorist (Adapted from Gregg Walker)",
    module: "Module 3",
    ordered: false,
    context: "Module 3, Lesson 1 (pp. 109–110)",
    items: [
      {
        text: "Coser (1956): Struggle, Opposition, Scarcity",
        clue: "Gregg Walker conflict-table entry for 1956 sociologist Lewis A. Coser (specify theorist, year, and 3 key terms on values and limited status/power).",
        definition: "Walker's key-term distillation of Lewis A. Coser (1956): Struggle, Opposition, Scarcity.",
        aliases: ["Struggle, Opposition, Scarcity", "Coser: Struggle, Opposition, Scarcity"],
      },
      {
        text: "Galtung (1969): Structure, Attitude, Behavior",
        clue: "Gregg Walker conflict-table entry for 1969 peace theorist Johan Galtung (specify theorist, year, and 3 key triangle components).",
        definition: "Walker's key-term distillation of Johan Galtung (1969): Structure, Attitude, Behavior.",
        aliases: ["Structure, Attitude, Behavior", "Galtung: Structure, Attitude, Behavior"],
      },
      {
        text: "Deutsch (1973): Incompatibility, Interference, Effectiveness",
        clue: "Gregg Walker conflict-table entry for 1973 scholar Morton Deutsch (specify theorist, year, and 3 key terms on disrupted actions).",
        definition: "Walker's key-term distillation of Morton Deutsch (1973): Incompatibility, Interference, Effectiveness.",
        aliases: ["Incompatibility, Interference, Effectiveness", "Deutsch: Incompatibility, Interference, Effectiveness"],
      },
      {
        text: "Wall (1985): Goals, Interdependence, Perceptions",
        clue: "Gregg Walker conflict-table entry for 1985 negotiation scholar J. A. Wall (specify theorist, year, and 3 underlying conflict factors).",
        definition: "Walker's key-term distillation of J. A. Wall (1985): Goals, Interdependence, Perceptions.",
        aliases: ["Goals, Interdependence, Perceptions", "Wall: Goals, Interdependence, Perceptions"],
      },
      {
        text: "Pruitt & Rubin (1986): Interests, Aspirations, Beliefs",
        clue: "Gregg Walker conflict-table entry for 1986 co-authors Dean Pruitt & Jeffrey Rubin (specify theorists, year, and 3 key terms).",
        definition: "Walker's key-term distillation of Pruitt & Rubin (1986): Interests, Aspirations, Beliefs.",
        aliases: ["Interests, Aspirations, Beliefs", "Pruitt and Rubin: Interests, Aspirations, Beliefs"],
      },
      {
        text: "Conrad (1991): Communication, Interdependence, Tension",
        clue: "Gregg Walker conflict-table entry for 1991 scholar C. Conrad (specify theorist, year, and 3 key terms on communicative interactions).",
        definition: "Walker's key-term distillation of C. Conrad (1991): Communication, Interdependence, Tension.",
        aliases: ["Communication, Interdependence, Tension", "Conrad: Communication, Interdependence, Tension"],
      },
      {
        text: "Glasl (1994): Interaction, Incompatibility, Impairment",
        clue: "Gregg Walker conflict-table entry for 1994 theorist Friedrich Glasl (specify theorist, year, and 3 key terms ending in perceived hindrance).",
        definition: "Walker's key-term distillation of Friedrich Glasl (1994): Interaction, Incompatibility, Impairment.",
        aliases: ["Interaction, Incompatibility, Impairment", "Glasl: Interaction, Incompatibility, Impairment"],
      },
    ],
  },
  {
    title: "Wall's (1985) Threefold Factors Underlying Conflict",
    module: "Module 3",
    ordered: false,
    context: "Module 3, Lesson 1 (p. 110)",
    items: [
      {
        text: "Interdependence",
        clue: "Wall's (1985) factor #1 underlying conflict: mutual reliance where one party's actions directly affect the other.",
        definition: "Mutual reliance between parties such that neither can achieve outcomes independently.",
      },
      {
        text: "Differences in goals",
        clue: "Wall's (1985) factor #2 underlying conflict: clash arising when parties pursue competing objectives or desired end-states.",
        definition: "Divergence in the specific objectives or outcomes each party seeks to attain.",
      },
      {
        text: "Differences in perceptions",
        clue: "Wall's (1985) factor #3 underlying conflict: clash arising because parties interpret facts, motives, or reality differently.",
        definition: "Divergent interpretations or viewpoints held by conflicting parties regarding the same situation.",
      },
    ],
  },
  {
    title: "10 Benefits of Conflict (Sherrie Campbell)",
    module: "Module 3",
    ordered: true,
    context: "Module 3, Lesson 2 (pp. 112–114)",
    items: [
      {
        text: "Opens our eyes to new ideas",
        clue: "Benefit #1 of 10 (Sherrie Campbell): conflict expands tunnel vision and reveals fresh viewpoints we could not see alone.",
        definition: "Campbell's 1st benefit: stepping out of one's own tunnel vision to consider unfamiliar ideas.",
      },
      {
        text: "Opportunity to verbalize needs",
        clue: "Benefit #2 of 10 (Sherrie Campbell): conflict invites stating unspoken expectations openly so resentment does not fester.",
        definition: "Campbell's 2nd benefit: expressing real personal needs directly rather than suppressing them.",
      },
      {
        text: "Teaches flexibility",
        clue: "Benefit #3 of 10 (Sherrie Campbell): conflict fosters humility so we stop insisting on always being right and adapt to others.",
        definition: "Campbell's 3rd benefit: learning adaptability and humility through compromise and openness.",
      },
      {
        text: "Teaches us to listen",
        clue: "Benefit #4 of 10 (Sherrie Campbell): resolving disputes forces us to genuinely hear the other person rather than only waiting to speak.",
        definition: "Campbell's 4th benefit: practicing genuine attention to others' experiences during disagreement.",
      },
      {
        text: "Teaches us patterns of behavior",
        clue: "Benefit #5 of 10 (Sherrie Campbell): conflict exposes recurring emotional habits and triggers in how we and others react.",
        definition: "Campbell's 5th benefit: recognizing repeatable habits and behavioral tendencies under tension.",
      },
      {
        text: "Leads to solutions",
        clue: "Benefit #6 of 10 (Sherrie Campbell): constructive confrontation pushes parties beyond avoidance toward practical answers.",
        definition: "Campbell's 6th benefit: moving past stalemate to generate workable resolutions.",
      },
      {
        text: "Practice communication skills",
        clue: "Benefit #7 of 10 (Sherrie Campbell): tense disagreements give real-world training in clear, respectful expression.",
        definition: "Campbell's 7th benefit: sharpening clarity, tact, and assertiveness under pressure.",
      },
      {
        text: "Helps us to set limits",
        clue: "Benefit #8 of 10 (Sherrie Campbell): conflict clarifies personal boundaries around what treatment we will and will not tolerate.",
        definition: "Campbell's 8th benefit: defining healthy personal boundaries in relationships.",
      },
      {
        text: "Practice emotional control",
        clue: "Benefit #9 of 10 (Sherrie Campbell): conflict challenges us to regulate anger and stay composed instead of reacting impulsively.",
        definition: "Campbell's 9th benefit: cultivating self-restraint and composure amid heated emotions.",
      },
      {
        text: "Allows us to differentiate ourselves",
        clue: "Benefit #10 of 10 (Sherrie Campbell): conflict strengthens our capacity to speak our truth clearly while staying engaged with differing views.",
        definition: "Campbell's 10th benefit: maintaining personal integrity and voice amidst disagreement.",
        aliases: ["Differentiate ourselves"],
      },
    ],
  },
  {
    title: "4 Levels of Conflict",
    module: "Module 3",
    ordered: false,
    context: "Module 3, Lesson 3 (p. 116)",
    items: [
      {
        text: "Intrapersonal (within an individual)",
        clue: "Level 1 of 4 in conflict classification: internal struggle taking place inside one person's own mind.",
        definition: "Conflict occurring within a single individual.",
        skipTermCreation: true,
      },
      {
        text: "Interpersonal (between individuals)",
        clue: "Level 2 of 4 in conflict classification: direct clash occurring between two or more people.",
        definition: "Conflict occurring between two or more individuals.",
        skipTermCreation: true,
      },
      {
        text: "Intragroup (within a group)",
        clue: "Level 3 of 4 in conflict classification: friction occurring among members inside one group or organization.",
        definition: "Conflict occurring inside a single group.",
        skipTermCreation: true,
      },
      {
        text: "Intergroup (between groups)",
        clue: "Level 4 of 4 in conflict classification: dispute occurring between two or more distinct groups.",
        definition: "Conflict occurring between separate groups.",
        skipTermCreation: true,
      },
    ],
  },
  {
    title: "3 Basic Types of Intrapersonal Approach",
    module: "Module 3",
    ordered: false,
    context: "Module 3, Lesson 3 (p. 116)",
    items: [
      {
        text: "Approach–approach conflict",
        clue: "Intrapersonal choice between two positive alternatives.",
        definition: "Choosing between two desirable options.",
        skipTermCreation: true,
      },
      {
        text: "Avoidance–avoidance conflict",
        clue: "Intrapersonal choice between two negative alternatives.",
        definition: "Choosing between two undesirable options.",
        skipTermCreation: true,
      },
      {
        text: "Approach–avoidance conflict",
        clue: "Intrapersonal conflict involving a single option with both positive and negative outcomes.",
        definition: "Deciding on one option carrying both gains and drawbacks.",
        skipTermCreation: true,
      },
    ],
  },
  {
    title: "5 Sources of Interpersonal Power (Hellriegel & Slocum, 2010)",
    module: "Module 3",
    ordered: false,
    context: "Module 3, Lesson 3 (p. 116)",
    items: [
      { text: "Reward power", clue: "Power based on granting rewards.", definition: "Influencing others via rewards.", skipTermCreation: true },
      { text: "Coercive power", clue: "Power based on punishment.", definition: "Influencing others via punishment.", skipTermCreation: true },
      { text: "Legitimate power", clue: "Power from formal organizational position.", definition: "Formal positional authority.", skipTermCreation: true },
      { text: "Expert power", clue: "Power from specialized knowledge or skill.", definition: "Influence via expertise.", skipTermCreation: true },
      { text: "Referent power", clue: "Power from admiration or respect.", definition: "Influence via likability and respect.", skipTermCreation: true },
    ],
  },
  {
    title: "Sequence of Events in the Causes and Emergence of Conflicts",
    module: "Module 3",
    ordered: true,
    context: "Module 3, Lesson 4 Diagram (p. 119)",
    items: [
      {
        text: "Conditions favourable to conflict",
        clue: "Stage 1 of 4 in the Lesson 4 conflict-emergence sequence (before Tensions): underlying structural or personal preconditions.",
        definition: "Pre-existing structural or personal conditions that create fertile ground for conflict.",
      },
      {
        text: "Tensions",
        clue: "Stage 2 of 4 in the Lesson 4 conflict-emergence sequence (between favourable conditions and Incident): mounting interpersonal or group strain.",
        definition: "Rising emotional, social, or political strain preceding a triggering event.",
      },
      {
        text: "Incident",
        clue: "Stage 3 of 4 in the Lesson 4 conflict-emergence sequence (between Tensions and Conflict): the specific triggering spark.",
        definition: "A concrete triggering event that turns simmering tensions into overt conflict.",
      },
      {
        text: "Conflict",
        clue: "Stage 4 of 4 in the Lesson 4 conflict-emergence sequence (following Incident): full-blown open confrontation.",
        definition: "The overt clash that erupts once an incident ignites prior tensions.",
        skipTermCreation: true,
      },
    ],
  },
  {
    title: "8 Types of Stereotypes (Emily Ramirez, 2017)",
    module: "Module 3",
    ordered: false,
    context: "Module 3, Lesson 4 (p. 120)",
    items: [
      {
        text: "Religious stereotypes",
        clue: "Type of stereotype (Emily Ramirez, 2017) generalizing people based on their faith, creed, or spiritual tradition.",
        definition: "Overgeneralizations applied to followers of a particular religion.",
      },
      {
        text: "Political stereotypes",
        clue: "Type of stereotype (Emily Ramirez, 2017) generalizing people based on party affiliation, ideology, or civic stance.",
        definition: "Overgeneralizations applied to supporters of specific political ideologies or parties.",
      },
      {
        text: "Racial stereotypes",
        clue: "Type of stereotype (Emily Ramirez, 2017) generalizing people based on race or inherited ethnic origin.",
        definition: "Overgeneralizations tied to racial background or ethnicity.",
      },
      {
        text: "Class stereotypes",
        clue: "Type of stereotype (Emily Ramirez, 2017) generalizing people based on wealth, income, or socio-economic stratum.",
        definition: "Overgeneralizations directed at rich, middle-income, or poor social classes.",
      },
      {
        text: "Country stereotypes",
        clue: "Type of stereotype (Emily Ramirez, 2017) generalizing people based on their nationality or home nation.",
        definition: "Overgeneralizations made about citizens of a specific country.",
      },
      {
        text: "Gender stereotypes",
        clue: "Type of stereotype (Emily Ramirez, 2017) generalizing social expectations around masculinity, femininity, or gender roles.",
        definition: "Overgeneralizations assigning rigid social roles based on gender identity.",
      },
      {
        text: "Sex stereotypes",
        clue: "Type of stereotype (Emily Ramirez, 2017) generalizing traits based strictly on biological sex (male vs. female).",
        definition: "Overgeneralizations tied strictly to biological sex traits.",
      },
      {
        text: "Physical stereotypes",
        clue: "Type of stereotype (Emily Ramirez, 2017) generalizing traits based on body size, skin tone, or outward appearance.",
        definition: "Overgeneralizations rooted in bodily appearance, height, weight, or physical traits.",
      },
    ],
  },
  {
    title: "The Bad in All Stereotypes (3 Elements)",
    module: "Module 3",
    ordered: false,
    context: "Module 3, Lesson 4 (p. 120)",
    items: [
      {
        text: "Not seeing members of stereotyped groups as individuals",
        clue: "Universal flaw #1 of 3 in stereotyping (Blum): erasing personal uniqueness by treating every group member as identical.",
        definition: "Failure to perceive each person's distinct character apart from a group label.",
        aliases: ["Not seeing members as individuals"],
      },
      {
        text: "Blindness to internal variety of stereotyped group",
        clue: "Universal flaw #2 of 3 in stereotyping (Blum): ignoring diverse subgroups, beliefs, and traits existing inside the labeled group.",
        definition: "Overlooking the diversity and differences present within any stereotyped group.",
        aliases: ["Blindness to internal variety"],
      },
      {
        text: "Moral distancing",
        clue: "Universal flaw #3 of 3 in stereotyping (Blum): creating emotional detachment ('us vs. them') that weakens empathy.",
        definition: "Ethical and emotional separation from stereotyped groups that reduces moral concern for them.",
      },
    ],
  },
  {
    title: "Differential Badness of Stereotypes Dependent on Content (3 Factors)",
    module: "Module 3",
    ordered: false,
    context: "Module 3, Lesson 4 (p. 120)",
    items: [
      {
        text: "Explicit content of stereotypes",
        clue: "Factor #1 of 3 determining how harmful a stereotype is (Blum): the overt trait or accusation stated directly in the generalization.",
        definition: "The literal claim or negative characteristic asserted directly by the stereotype.",
        aliases: ["Explicit content"],
      },
      {
        text: "Historical associations and cultural",
        clue: "Factor #2 of 3 determining how harmful a stereotype is (Blum): past oppression, violence, or cultural legacy linked to that label.",
        definition: "Historical injustices and cultural baggage attached to specific group stereotypes.",
        aliases: ["Historical associations", "Historical and cultural associations"],
      },
      {
        text: "Meaning of stereotype content",
        clue: "Factor #3 of 3 determining how harmful a stereotype is (Blum): the broader social stigma or devaluation implied by the claim.",
        definition: "Deeper social significance and demeaning implication carried by the stereotype's content.",
      },
    ],
  },
  {
    title: "8 Types of Prejudice",
    module: "Module 3",
    ordered: false,
    context: "Module 3, Lesson 4 (p. 121)",
    items: [
      { text: "Racism", clue: "Racial superiority prejudice.", definition: "Believing one's race is superior.", skipTermCreation: true },
      { text: "Sexism", clue: "Subordination of women based on sex.", definition: "Institutional subordination of women.", skipTermCreation: true },
      { text: "Heterosexism", clue: "Negative attitudes toward lesbians and gay men.", definition: "Prejudice against gay/lesbian persons.", skipTermCreation: true },
      { text: "Classism", clue: "Treating the poor as 'the other'.", definition: "Distancing from the poor.", skipTermCreation: true },
      { text: "Linguicism", clue: "Dominant-language bias.", definition: "Bias against non-dominant language speakers.", skipTermCreation: true },
      { text: "Ageism", clue: "Prejudice against young or elderly.", definition: "Bias based on age.", skipTermCreation: true },
      { text: "\"Looksism\"", clue: "Prejudice against non-standard beauty.", definition: "Bias based on physical beauty standards.", skipTermCreation: true },
      { text: "Religious intolerance", clue: "Prejudice against other faiths.", definition: "Bias against followers of other religions.", skipTermCreation: true },
    ],
  },
  {
    title: "18 Common Types of Discrimination (Prescott, 2017)",
    module: "Module 3",
    ordered: false,
    context: "Module 3, Lesson 4 (p. 121)",
    items: [
      { text: "Racism", clue: "Racial discrimination.", definition: "Racial bias.", skipTermCreation: true },
      { text: "Xenophobia", clue: "Irrational fear of foreigners.", definition: "Fear/hostility toward foreigners.", skipTermCreation: true },
      {
        text: "Homophobia or different forms of machismo",
        clue: "Prescott (2017) discrimination type: hostility against LGBTQ+ people or aggressive hyper-masculine attitudes.",
        definition: "Prejudiced actions rooted in anti-LGBTQ+ hostility or hyper-masculine dominance (machismo).",
        aliases: ["Homophobia", "Machismo"],
      },
      {
        text: "Discrimination by nationality or ethnic origin",
        clue: "Prescott (2017) discrimination type: unequal treatment based on citizenship, country of birth, or ancestral heritage.",
        definition: "Denial of equal rights or treatment due to nationality or ethnic background.",
      },
      {
        text: "Discrimination based on sexual orientation",
        clue: "Prescott (2017) discrimination type: unfair treatment tied to whom a person is romantically or sexually attracted to.",
        definition: "Exclusion or mistreatment on account of sexual orientation.",
      },
      {
        text: "Discrimination by gender",
        clue: "Prescott (2017) discrimination type: unfair treatment rooted in socially constructed masculine/feminine roles.",
        definition: "Inequality or bias based on gender identity or gender roles.",
      },
      {
        text: "Age discrimination",
        clue: "Prescott (2017) discrimination type: denying jobs, services, or respect because someone is too young or elderly.",
        definition: "Unfair treatment of individuals based solely on chronological age.",
      },
      {
        text: "Cultural discrimination",
        clue: "Prescott (2017) discrimination type: mistreatment targeting a community's customs, traditions, or way of life.",
        definition: "Marginalization of individuals because of their cultural heritage or practices.",
      },
      {
        text: "Social class discrimination",
        clue: "Prescott (2017) discrimination type: unequal treatment based on poverty, wealth, or perceived socio-economic rank.",
        definition: "Exclusion or disrespect directed at people due to their economic or social standing.",
      },
      {
        text: "Wage discrimination",
        clue: "Prescott (2017) discrimination type: paying workers unequal compensation for the exact same work or productivity.",
        definition: "Paying lower salaries or wages to certain groups performing equal labor.",
      },
      {
        text: "Religious discrimination",
        clue: "Prescott (2017) discrimination type: denying equal treatment or opportunities because of a person's faith or worship.",
        definition: "Unequal treatment toward persons practicing a different religion or belief.",
      },
      {
        text: "Linguistic discrimination",
        clue: "Prescott (2017) discrimination type: unfair treatment based on accent, dialect, or native language spoken.",
        definition: "Penalizing or demeaning speakers of non-dominant languages or dialects.",
      },
      {
        text: "Ideology discrimination",
        clue: "Prescott (2017) discrimination type: unfair treatment based on a person's political, social, or philosophical convictions.",
        definition: "Exclusion or mistreatment targeting specific political or ideological beliefs.",
      },
      {
        text: "Discrimination against women at work",
        clue: "Prescott (2017) discrimination type: workplace barriers in hiring, promotion, or pay directed specifically at female staff.",
        definition: "Biased treatment of female employees within workplaces and professions.",
      },
      {
        text: "Maternity discrimination",
        clue: "Prescott (2017) discrimination type: firing, demoting, or penalizing women due to pregnancy, childbirth, or motherhood.",
        definition: "Unfair workplace or social treatment against pregnant women or new mothers.",
      },
      {
        text: "Discrimination at school / in school organization",
        clue: "Prescott (2017) discrimination type: exclusion or unfair rules inside educational institutions and student groups.",
        definition: "Discriminatory practices occurring within classrooms, admissions, or school organizations.",
        aliases: ["Discrimination at school"],
      },
      {
        text: "Discrimination in economic distribution",
        clue: "Prescott (2017) discrimination type: unfair allocation of public wealth, resources, or financial opportunities.",
        definition: "Inequitable distribution of economic benefits, credit, or resources across groups.",
      },
      {
        text: "Discrimination due to disability or illness",
        clue: "Prescott (2017) discrimination type: denying access, jobs, or dignity because of physical/mental impairment or sickness.",
        definition: "Exclusion or mistreatment targeting persons with disabilities or chronic/acute illnesses.",
      },
    ],
  },
  {
    title: "Laws on Discrimination",
    module: "Module 3",
    ordered: false,
    context: "Module 3, Lesson 4 (p. 122)",
    items: [
      { text: "Discrimination Act of 1991", clue: "1991 anti-discrimination statute.", definition: "National anti-discrimination act (1991).", skipTermCreation: true },
      { text: "Convention on the Elimination of all forms of violence against women (CEDAW)", clue: "UN treaty protecting women.", definition: "International women's rights treaty.", skipTermCreation: true },
    ],
  },
  {
    title: "5 Types of Oppression (Iris / Irish Young)",
    module: "Module 3",
    ordered: false,
    context: "Module 3, Lesson 4 (pp. 122–123)",
    items: [
      { text: "Exploitation", clue: "Using labor without fair pay.", definition: "Unfair extraction of profit from workers.", skipTermCreation: true },
      { text: "Marginalization", clue: "Confining groups to society's edge.", definition: "Exclusion from useful social participation.", skipTermCreation: true },
      { text: "Powerlessness", clue: "Have-nots lacking decision-making power.", definition: "Lack of authority or autonomy.", skipTermCreation: true },
      { text: "Cultural Imperialism", clue: "Ruling culture treated as universal norm.", definition: "Dominant culture erasing minority cultures.", skipTermCreation: true },
      {
        text: "Violence",
        clue: "5th Type of Oppression (Iris/Irish Young): systematic physical/psychological attacks, humiliation, or property ruin fueled by xenophobia.",
        definition: "Oppression through unprovoked physical assaults, intimidation, and hate crimes directed at marginalized groups.",
      },
    ],
  },
  {
    title: "8 Other Causes of Conflict",
    module: "Module 3",
    ordered: true,
    context: "Module 3, Lesson 4 (pp. 123–124)",
    items: [
      {
        text: "Misunderstanding, misperception and miscommunication",
        clue: "Other Cause of Conflict #1 of 8 (Lesson 4): friction caused by misreading intent, false assumptions, or unclear exchange of messages.",
        definition: "Conflict sparked when messages are garbled or intentions are wrongly perceived.",
      },
      {
        text: "Gaps between expectations and results",
        clue: "Other Cause of Conflict #2 of 8 (Lesson 4): disappointment when actual outcomes fall short of promises or hopes.",
        definition: "Disparity between what parties anticipated and what actually occurred.",
      },
      {
        text: "Incompatibility of ideas, opinions, and beliefs",
        clue: "Other Cause of Conflict #3 of 8 (Lesson 4): intellectual or ideological clash when viewpoints appear irreconcilable.",
        definition: "Clashes rooted in sharply opposing views, doctrines, or convictions.",
      },
      {
        text: "Incompatibility of values and practice",
        clue: "Other Cause of Conflict #4 of 8 (Lesson 4): tension when stated moral principles contradict everyday conduct or norms.",
        definition: "Friction caused by clashes between moral standards and actual behavior.",
      },
      {
        text: "Competition over material resource",
        clue: "Other Cause of Conflict #5 of 8 (Lesson 4): rivalry over scarce tangible goods such as land, water, money, or territory.",
        definition: "Contention over limited physical wealth, territory, or essential supplies.",
      },
      {
        text: "Desire for revenge",
        clue: "Other Cause of Conflict #6 of 8 (Lesson 4): retaliatory urge to pay back a past injury, insult, or loss.",
        definition: "Cycle of retaliation driven by wanting to avenge prior harm.",
      },
      {
        text: "Need for attention and appreciation",
        clue: "Other Cause of Conflict #7 of 8 (Lesson 4): tension provoked when people feel ignored, neglected, or undervalued.",
        definition: "Emotional friction arising from unmet desires for recognition and care.",
      },
      {
        text: "Unacceptable Attitudes and Behaviours",
        clue: "Other Cause of Conflict #8 of 8 (Lesson 4): toxic personal habits—such as arrogance, meddling, lying, or defamation—that spark disputes.",
        definition: "Harmful personal traits and actions (7 listed in Lesson 4) that routinely trigger hostility.",
      },
    ],
  },
  {
    title: "7 Unacceptable Attitudes and Behaviours",
    module: "Module 3",
    ordered: false,
    context: "Module 3, Lesson 4 (pp. 123–124)",
    items: [
      {
        text: "Arrogance and coercion",
        clue: "Unacceptable attitude/behavior (1 of 7 in Lesson 4): haughty pride paired with forcing others to comply against their will.",
        definition: "Overbearing superiority combined with pressuring or intimidating others.",
      },
      {
        text: "Intolerance",
        clue: "Unacceptable attitude/behavior (2 of 7 in Lesson 4): stubborn refusal to respect differing beliefs, backgrounds, or views.",
        definition: "Unwillingness to accept opinions, faiths, or customs different from one's own.",
      },
      {
        text: "Self-centeredness and pride",
        clue: "Unacceptable attitude/behavior (3 of 7 in Lesson 4): egotistical self-absorption and refusal to acknowledge personal faults.",
        definition: "Excessive focus on one's own ego and status at the expense of others.",
      },
      {
        text: "Meddling",
        clue: "Unacceptable attitude/behavior (4 of 7 in Lesson 4): intrusive interference in another person's private business without invitation.",
        definition: "Unwanted, officious interference in the private affairs of others.",
      },
      {
        text: "Lying and Cheating",
        clue: "Unacceptable attitude/behavior (5 of 7 in Lesson 4): deliberate falsehood and dishonest rule-breaking that shatters trust.",
        definition: "Deceitful and fraudulent conduct destroying credibility between people.",
      },
      {
        text: "Nagging",
        clue: "Unacceptable attitude/behavior (6 of 7 in Lesson 4): relentless, irritating fault-finding and complaining that wears people down.",
        definition: "Persistent scolding or complaining that breeds resentment in relationships.",
      },
      {
        text: "Defamation / \"Character assassination\"",
        clue: "Unacceptable attitude/behavior (7 of 7 in Lesson 4): spreading false or malicious claims to destroy someone's good name.",
        definition: "Maliciously attacking and ruining another person's reputation.",
        aliases: ["Defamation", "Character assassination"],
      },
    ],
  },
  {
    title: "3 Categories of Nonviolent Action (Gene Sharp, 2005 — 198 Methods)",
    module: "Module 3",
    ordered: false,
    context: "Module 3, Lesson 4 (p. 124)",
    items: [
      {
        text: "Nonviolent Protest and Persuasion (e.g., petitions, banners, lobbying, vigils)",
        clue: "Gene Sharp (2005) category #1 of 3 for nonviolent action: symbolic public expression such as petitions, banners, lobbying, and vigils.",
        definition: "Symbolic acts aimed at expressing dissent and persuading opponents without violence.",
        aliases: ["Nonviolent Protest and Persuasion"],
      },
      {
        text: "Nonviolent noncooperation (e.g., consumer's boycott, general strike, civil disobedience)",
        clue: "Gene Sharp (2005) category #2 of 3 for nonviolent action: withholding social, economic, or political participation via boycotts or strikes.",
        definition: "Deliberately withdrawing cooperation (boycotts, strikes, civil disobedience) to weaken oppressive power.",
        aliases: ["Nonviolent noncooperation"],
      },
      {
        text: "Nonviolent intervention",
        clue: "Gene Sharp (2005) category #3 of 3 for nonviolent action: direct physical/psychological disruption or parallel institutions (sit-ins, blockades).",
        definition: "Active direct action creating new social patterns or disrupting unjust systems without violence.",
      },
    ],
  },
  {
    title: "4 Mechanisms of Change in Nonviolent Struggle (Gene Sharp, 2005)",
    module: "Module 3",
    ordered: false,
    context: "Module 3, Lesson 4 (p. 124)",
    items: [
      { text: "Conversion", clue: "Opponent adopts activists' view.", definition: "Genuine change of heart by opponent.", skipTermCreation: true },
      {
        text: "Accommodation",
        clue: "Gene Sharp (2005) change mechanism #2 of 4: the opponent is not converted in belief, yet chooses to grant some or all demands.",
        definition: "Opponent concedes demands out of prudence or calculation without changing core beliefs.",
      },
      { text: "Nonviolent coercion", clue: "Opponent loses power sources.", definition: "Power sources removed so fighting stops.", skipTermCreation: true },
      { text: "Disintegration", clue: "Opponent's power dissolves.", definition: "Total collapse of opponent's regime/power.", skipTermCreation: true },
    ],
  },
  {
    title: "6 Ways to Teach and Learn Tolerance",
    module: "Module 3",
    ordered: false,
    context: "Module 3, Lesson 4 (p. 125)",
    items: [
      {
        text: "Examine your own biases",
        clue: "Tolerance teaching strategy (1 of 6 in Lesson 4): personal educator reflection to uncover hidden prejudices before teaching.",
        definition: "Self-scrutiny by teachers and learners to recognize their own ingrained biases.",
      },
      {
        text: "Use inclusive and/or non-discriminating language",
        clue: "Tolerance teaching strategy (2 of 6 in Lesson 4): adopting respectful speech free from slurs, stereotypes, or exclusionary phrasing.",
        definition: "Using respectful vocabulary that welcomes all identities without demeaning labels.",
        aliases: ["Use inclusive language"],
      },
      {
        text: "Give appropriate attention and treat each student fairly regardless of sex or socio-economic status",
        clue: "Tolerance teaching strategy (3 of 6 in Lesson 4): ensuring impartial care and equitable treatment across gender and income levels.",
        definition: "Providing fair attention and equal respect to every learner regardless of sex or class.",
        aliases: ["Treat each student fairly"],
      },
      {
        text: "Highlight the thought that diversity is enriching",
        clue: "Tolerance teaching strategy (4 of 6 in Lesson 4): framing cultural and human variety as a positive gift rather than a threat.",
        definition: "Teaching that varied backgrounds enrich community life and learning.",
        aliases: ["Diversity is enriching"],
      },
      {
        text: "Show a variety of racial and physical features in teaching aids and classroom decorations",
        clue: "Tolerance teaching strategy (5 of 6 in Lesson 4): displaying diverse ethnicities, skin tones, and body traits in classroom visuals.",
        definition: "Reflecting human diversity visibly across posters, books, and learning materials.",
      },
      {
        text: "Know where our students are (allow reflection on views about differences)",
        clue: "Tolerance teaching strategy (6 of 6 in Lesson 4): assessing learners' current attitudes by inviting honest reflection on differences.",
        definition: "Understanding students' baseline perceptions through guided reflection exercises.",
      },
    ],
  },
  {
    title: "4 Reflection Statements on Differences (Stern-LaRosa & Betmann / Teaching Tolerance Project)",
    module: "Module 3",
    ordered: false,
    context: "Module 3, Lesson 4 (p. 125)",
    items: [
      {
        text: "It is not fair to form an opinion based solely on what we see; the color of one's skin has nothing to do with what is in one's heart",
        clue: "Tolerance reflection #1 of 4 (Stern-LaRosa & Betmann): condemns surface judgment because skin color says nothing about inner character.",
        definition: "Statement teaching that outward skin color cannot measure inner moral character.",
        aliases: ["Color of one's skin has nothing to do with what is in one's heart"],
      },
      {
        text: "It is okay to make friends based upon legitimate standards but not on characteristics over which a person has no control",
        clue: "Tolerance reflection #2 of 4 (Stern-LaRosa & Betmann): affirms choosing friends by valid character traits rather than unchosen birth traits.",
        definition: "Statement distinguishing fair friendship standards from traits beyond a person's control.",
      },
      {
        text: "It is important to see people as individuals rather than as members of an offending group",
        clue: "Tolerance reflection #3 of 4 (Stern-LaRosa & Betmann): urges judging each person on individual merit rather than collective blame.",
        definition: "Statement warning against blaming individuals for offenses committed by others in their group.",
      },
      {
        text: "Healthy self-concepts can neither be developed nor sustained through the devaluation of others",
        clue: "Tolerance reflection #4 of 4 (Stern-LaRosa & Betmann): explains that true self-worth never grows by belittling other people.",
        definition: "Statement affirming that genuine self-esteem cannot rely on demeaning others.",
      },
    ],
  },
  {
    title: "ABC of Conflict (3 Components)",
    module: "Module 3",
    ordered: false,
    context: "Module 3, Lesson 5 (pp. 127–128)",
    items: [
      {
        text: "Attitude",
        clue: "Component 'A' of the ABC of Conflict triangle: internal feelings, hatreds, fears, and stereotypes held by conflict parties.",
        definition: "Psychological and emotional perceptions (fear, anger, stereotypes) shaping a conflict.",
      },
      {
        text: "Behavior",
        clue: "Component 'B' of the ABC of Conflict triangle: observable hostile or peaceful actions such as riots, bombings, or talks.",
        definition: "Visible actions and reactions exhibited by parties during a conflict.",
      },
      {
        text: "Context",
        clue: "Component 'C' of the ABC of Conflict triangle: structural background issues such as unjust land ownership or scarce resources.",
        definition: "Surrounding institutional, political, and socio-economic conditions driving a conflict.",
      },
    ],
  },
  {
    title: "3 Components/Factors of Conflict Tree Analysis",
    module: "Module 3",
    ordered: false,
    context: "Module 3, Lesson 6 (p. 129)",
    items: [
      { text: "Dynamic Factors (Leaves/Branches — communication, escalation, relationships)", clue: "Conflict Tree leaves/branches.", definition: "Short-term escalation and communication dynamics.", skipTermCreation: true },
      { text: "Manifest Issues (Trunk — core problem or topic)", clue: "Conflict Tree trunk.", definition: "Core visible issue parties argue over.", skipTermCreation: true },
      { text: "Structural Factors (Roots — static root causes / Human Needs Theory)", clue: "Conflict Tree roots.", definition: "Long-term root causes.", skipTermCreation: true },
    ],
  },
  {
    title: "6 Step-by-Step Instructions for Conflict Tree Analysis",
    module: "Module 3",
    ordered: true,
    context: "Module 3, Lesson 6 (p. 130)",
    items: [
      {
        text: "Draw a picture of a tree, including its roots, trunk and branches on a large sheet or flipchart",
        clue: "Conflict Tree Step 1 of 6: sketching the blank visual outline (roots, trunk, branches) on a large sheet or flipchart.",
        definition: "Step 1: Prepare the large shared tree diagram template.",
      },
      {
        text: "Each person writes or draws symbols of important conflict factors on several index cards",
        clue: "Conflict Tree Step 2 of 6: individual brainstorming where each participant records key conflict factors on separate index cards.",
        definition: "Step 2: Participants individually document key causes, issues, and effects on cards.",
      },
      {
        text: "Invite people to attach cards on roots (causes), trunk (manifest issue/topic), and branches (dynamic factors)",
        clue: "Conflict Tree Step 3 of 6: pinning participants' cards onto the matching tree zones—roots, trunk, and branches.",
        definition: "Step 3: Sort and place factor cards onto roots, trunk, and canopy.",
      },
      {
        text: "Facilitate discussion on card placement to create a common snapshot of the conflict",
        clue: "Conflict Tree Step 4 of 6: guiding group dialogue on card placement to build a shared picture of the conflict.",
        definition: "Step 4: Discuss card positions together to form a collective conflict snapshot.",
      },
      {
        text: "Visualize own conflict transformation efforts (e.g., as a bird or worm) in relation to factors worked on",
        clue: "Conflict Tree Step 5 of 6: adding an icon like a bird or worm to show where the group's own peace efforts intervene.",
        definition: "Step 5: Map one's own transformation work symbolically onto the tree.",
      },
      {
        text: "Discuss the links between root causes and dynamics factors and how to address them",
        clue: "Conflict Tree Step 6 of 6 (final step): connecting deep causes to outward effects and planning how to address them.",
        definition: "Step 6: Analyze cause-and-effect links to plan strategic interventions.",
      },
    ],
  },
  {
    title: "Tri-people of Mindanao",
    module: "Module 3",
    ordered: false,
    context: "Module 3, Lesson 7 (p. 132)",
    items: [
      {
        text: "13 Islamized ethnic groups (Moro people)",
        clue: "Tri-people of Mindanao group #1 of 3: the exact count of Islamized ethnic communities.",
        definition: "The 13 Islamized indigenous ethnolinguistic groups collectively known as the Moro people.",
        aliases: ["13 Islamized ethnic groups", "Moro people"],
      },
      {
        text: "18 Ethnic indigenous groups (Lumad)",
        clue: "Tri-people of Mindanao group #2 of 3: the exact count of non-Islamized indigenous communities.",
        definition: "The 18 non-Islamized indigenous peoples of Mindanao collectively called Lumad.",
        aliases: ["18 Ethnic indigenous groups", "Lumad"],
      },
      {
        text: "At least 9 migrant ethnic groups from Luzon and Visayas",
        clue: "Tri-people of Mindanao group #3 of 3: settler ethnic communities originating from northern and central Philippines (specify minimum count).",
        definition: "At least 9 Christian/migrant settler groups who moved to Mindanao from Luzon and Visayas.",
      },
    ],
  },
  {
    title: "Philippine Economy Dependence on Mindanao (9 Statistics)",
    module: "Module 3",
    ordered: false,
    context: "Module 3, Lesson 7 (p. 132)",
    items: [
      {
        text: "25% of rice",
        clue: "Mindanao economic statistic (Lesson 7): quarter-share (25%) contributed to the country's supply of this staple grain.",
        definition: "Mindanao supplies 25% of the Philippines' rice output.",
      },
      {
        text: "65% of cattle and tuna",
        clue: "Mindanao economic statistic (Lesson 7): 65% national share covering beef livestock and a major ocean fish catch.",
        definition: "Mindanao supplies 65% of the Philippines' cattle and tuna.",
      },
      {
        text: "More than 50% of corn, fish and chicken",
        clue: "Mindanao economic statistic (Lesson 7): majority (>50%) national share of three major food staples (one grain, seafood, poultry).",
        definition: "Mindanao accounts for over half of the nation's corn, fish, and chicken production.",
      },
      {
        text: "100% of pineapple, rubber and banana exports",
        clue: "Mindanao economic statistic (Lesson 7): complete 100% national monopoly on three major agricultural export crops.",
        definition: "Mindanao produces 100% of Philippine pineapple, rubber, and banana exports.",
      },
      {
        text: "90% of plywood and lumber",
        clue: "Mindanao economic statistic (Lesson 7): nine-tenths (90%) of the nation's timber and wood-panel output.",
        definition: "Mindanao supplies 90% of the country's plywood and lumber.",
      },
      {
        text: "63% (1 billion metric tons) of RP's nickel reserves",
        clue: "Mindanao mineral statistic (Lesson 7): 63% (1 billion metric tons) of the Philippines' reserves of this industrial metal.",
        definition: "Mindanao holds 63% (1 billion metric tons) of the Republic's nickel reserves.",
        aliases: ["63% of nickel reserves"],
      },
      {
        text: "48.3% (50.3 million metric tons) of gold reserves",
        clue: "Mindanao mineral statistic (Lesson 7): 48.3% (50.3 million metric tons) of the nation's precious-metal reserves.",
        definition: "Mindanao holds 48.3% (50.3 million metric tons) of Philippine gold reserves.",
        aliases: ["48.3% of gold reserves"],
      },
      {
        text: "38.5% (2.6 hectares / million) of forest",
        clue: "Mindanao land statistic (Lesson 7): 38.5% (2.6 million hectares) of national woodland cover.",
        definition: "Mindanao contains 38.5% (2.6 million hectares) of the country's forests.",
        aliases: ["38.5% of forest"],
      },
      {
        text: "38% (3.73 hectares / million) of farmlands",
        clue: "Mindanao land statistic (Lesson 7): 38% (3.73 million hectares) of the nation's cultivated agricultural area.",
        definition: "Mindanao comprises 38% (3.73 million hectares) of Philippine farmlands.",
        aliases: ["38% of farmlands"],
      },
    ],
  },
  {
    title: "4 Original Provinces Under ARMM (RA 6734 Plebiscite)",
    module: "Module 3",
    ordered: false,
    context: "Module 3, Lesson 7 (p. 135)",
    items: [
      {
        text: "Lanao del Sur",
        clue: "Original ARMM province #1 of 4 (1989 RA 6734): mainland Meranaw province surrounding Lake Lanao (home to Marawi City).",
        definition: "One of the four founding ARMM provinces approved in the 1989 RA 6734 plebiscite.",
      },
      {
        text: "Maguindanao",
        clue: "Original ARMM province #2 of 4 (1989 RA 6734): central mainland Mindanao province sharing its name with a historic Sultanate.",
        definition: "One of the four founding ARMM provinces approved in the 1989 RA 6734 plebiscite.",
      },
      {
        text: "Sulu",
        clue: "Original ARMM province #3 of 4 (1989 RA 6734): island province home to the historic Sultanate of Sulu.",
        definition: "One of the four founding ARMM provinces approved in the 1989 RA 6734 plebiscite.",
      },
      {
        text: "Tawi-Tawi",
        clue: "Original ARMM province #4 of 4 (1989 RA 6734): southernmost island province in the Sulu archipelago.",
        definition: "One of the four founding ARMM provinces approved in the 1989 RA 6734 plebiscite.",
      },
    ],
  },
  {
    title: "Duterte 6-Point Peace and Development Agenda",
    module: "Module 3",
    ordered: true,
    context: "Module 3, Lesson 7 (p. 136)",
    items: [
      {
        text: "Meaningful implementation of the CAB Peace Agreement with the MILF towards healing in the Bangsamoro",
        clue: "Duterte Peace Agenda Point 1 of 6: executing the 2014 CAB accord with the MILF for Bangsamoro healing.",
        definition: "Point 1: Implement the Comprehensive Agreement on the Bangsamoro (CAB) with the MILF.",
        aliases: ["Meaningful implementation of the CAB Peace Agreement"],
      },
      {
        text: "Completion of the implementation of remaining commitments under the GPH–MNLF Peace Agreement",
        clue: "Duterte Peace Agenda Point 2 of 6: fulfilling leftover government commitments under the earlier MNLF peace accord.",
        definition: "Point 2: Finish remaining GPH–MNLF peace agreement commitments.",
      },
      {
        text: "Accelerated signing and implementation of the final peace agreement with the CPP/NPA/NDF",
        clue: "Duterte Peace Agenda Point 3 of 6: fast-tracking talks and final settlement with communist coalition CPP/NPA/NDF.",
        definition: "Point 3: Accelerate final peace accord with the CPP/NPA/NDF.",
      },
      {
        text: "Immediate conclusion of the peace processes with the CPLA and the RPMP-RPA-ABB",
        clue: "Duterte Peace Agenda Point 4 of 6: wrapping up peace tracks with two domestic rebel factions (CPLA and RPMP-RPA-ABB).",
        definition: "Point 4: Immediately conclude peace agreements with CPLA and RPMP-RPA-ABB.",
      },
      {
        text: "Implementation of peace promoting catch-up socio-economic development in conflict affected area",
        clue: "Duterte Peace Agenda Point 5 of 6: rolling out catch-up livelihood and infrastructure programs in war-torn areas.",
        definition: "Point 5: Deliver catch-up socio-economic development to conflict-affected areas.",
      },
      {
        text: "Building of a culture of peace and conflict sensitivity",
        clue: "Duterte Peace Agenda Point 6 of 6 (final point): fostering long-term societal peace awareness and conflict sensitivity.",
        definition: "Point 6: Cultivate a nationwide culture of peace and conflict sensitivity.",
      },
    ],
  },
  {
    title: "4 Challenges in Navigating the Mindanao Conflict",
    module: "Module 3",
    ordered: false,
    context: "Module 3, Lesson 7 (p. 136)",
    items: [
      {
        text: "Is lasting peace possible?",
        clue: "Mindanao Challenge #1 of 4 (Lesson 7 closing questions): asks fundamentally whether enduring peace can truly be attained.",
        definition: "Closing reflective question on the real possibility of lasting peace in Mindanao.",
      },
      {
        text: "How can we truly live peacefully, coexist harmoniously with respect and tolerance?",
        clue: "Mindanao Challenge #2 of 4 (Lesson 7 closing questions): asks how diverse peoples can coexist harmoniously with respect and tolerance.",
        definition: "Challenge on fostering respectful, tolerant coexistence among Mindanao's Tri-people.",
      },
      {
        text: "How can we overcome social and development barriers (injustices, poverty, health and other problems)?",
        clue: "Mindanao Challenge #3 of 4 (Lesson 7 closing questions): asks how to conquer structural injustices, poverty, and health gaps.",
        definition: "Challenge on addressing poverty, health deficits, and systemic barriers to development.",
      },
      {
        text: "How to counter stereotypes, prejudices, discrimination and oppression?",
        clue: "Mindanao Challenge #4 of 4 (Lesson 7 closing questions): asks how to dismantle bias, unfairness, and group subjugation.",
        definition: "Challenge on overcoming intergroup stereotypes, prejudice, discrimination, and oppression.",
      },
    ],
  },
  {
    title: "Johan Galtung's 3 Dimensions (Triangle) of Violence",
    module: "Module 3",
    ordered: false,
    context: "Module 3, Lesson 8 (p. 139)",
    items: [
      { text: "Direct / personal violence", clue: "Visible physical violence.", definition: "Direct physical harm.", skipTermCreation: true },
      { text: "Indirect / structural violence", clue: "Invisible systemic injustice.", definition: "Structural social injustice.", skipTermCreation: true },
      { text: "Cultural violence", clue: "Cultural legitimation of violence.", definition: "Norms/symbols justifying violence.", skipTermCreation: true },
    ],
  },
  {
    title: "3 Examples of Direct Violence",
    module: "Module 3",
    ordered: false,
    context: "Module 3, Lesson 8 (p. 140)",
    items: [
      {
        text: "Domestic violence",
        clue: "Lesson 8 Direct Violence example #1 of 3: physical or emotional abuse inflicted inside the home or family.",
        definition: "Direct interpersonal violence occurring within a household or intimate partnership.",
      },
      {
        text: "Rape",
        clue: "Lesson 8 Direct Violence example #2 of 3: non-consensual sexual assault cited as an act of visible aggression.",
        definition: "Violent sexual assault cited under Galtung's direct personal violence.",
      },
      {
        text: "War and civil riots",
        clue: "Lesson 8 Direct Violence example #3 of 3: large-scale armed combat and violent public unrest.",
        definition: "Organized armed warfare and violent civil disturbances.",
      },
    ],
  },
  {
    title: "5 Inclusions of Structural Violence (Galtung)",
    module: "Module 3",
    ordered: false,
    context: "Module 3, Lesson 8 (p. 140)",
    items: [
      {
        text: "All forms of discrimination",
        clue: "Galtung structural violence inclusion #1 of 5: covers every type of unfair differential treatment across groups.",
        definition: "All systemic forms of prejudice-driven exclusion and unfair treatment.",
      },
      {
        text: "Unequal distribution of income, educational opportunities and life expectancy",
        clue: "Galtung structural violence inclusion #2 of 5: systemic gaps in wealth, schooling access, and lifespan.",
        definition: "Disparities in wealth, schooling, and years of life produced by social structures.",
      },
      {
        text: "Unequal prosperity between the various 'worlds'",
        clue: "Galtung structural violence inclusion #3 of 5: economic divide between wealthier and poorer global regions.",
        definition: "Global wealth disparity dividing 'First World' and 'Third World' nations.",
      },
      {
        text: "Limited life chances due to environmental pollution",
        clue: "Galtung structural violence inclusion #4 of 5: shortened health and survival prospects caused by toxic environmental contamination.",
        definition: "Reduced opportunities and health damage inflicted via polluted air, water, and soil.",
      },
      {
        text: "Hindrance of emancipatory endeavors",
        clue: "Galtung structural violence inclusion #5 of 5: systemic obstruction of grassroots movements seeking liberation and dignity.",
        definition: "Blocking of efforts aimed at freeing oppressed people from unjust conditions.",
      },
    ],
  },
  {
    title: "7 Examples of Structural Violence",
    module: "Module 3",
    ordered: false,
    context: "Module 3, Lesson 8 (p. 141)",
    items: [
      {
        text: "Injustices of the worldwide system for trade in goods",
        clue: "Lesson 8 Structural Violence example (Global Trade): rigged international rules governing commerce in commodities.",
        definition: "Unfair terms of global trade disadvantaging poorer nations.",
      },
      {
        text: "Global policies by international institutions (G7, GATT, IMF)",
        clue: "Lesson 8 Structural Violence example (Multilateral Bodies): economic mandates imposed by three major global institutions (G7, GATT, IMF).",
        definition: "Policies of G7, GATT, and the IMF that deepen poverty and global inequality.",
      },
      {
        text: "Racial inequality",
        clue: "Lesson 8 Structural Violence example (Race): systemic disparities favoring one racial group over others.",
        definition: "Institutionalized social and economic disparity based on race.",
      },
      {
        text: "Industrial pollution causing polar melting and island flooding",
        clue: "Lesson 8 Structural Violence example (Climate): industrial emissions melting ice caps and submerging low-lying islands.",
        definition: "Ecological harm from industry driving sea-level rise that threatens island peoples.",
      },
      {
        text: "Laws that marginalize sections or specific groups of the population",
        clue: "Lesson 8 Structural Violence example (Legislation): statutes that legally exclude or disadvantage minority communities.",
        definition: "Discriminatory legislation keeping specific populations at the margins of society.",
      },
      {
        text: "Imbalanced health systems",
        clue: "Lesson 8 Structural Violence example (Healthcare): medical infrastructure skewed away from poor or remote citizens.",
        definition: "Unequal healthcare access leaving vulnerable populations without basic treatment.",
      },
      {
        text: "Poor road networks hindering access to basic facilities (health, education, markets)",
        clue: "Lesson 8 Structural Violence example (Infrastructure): broken or missing roads cutting communities off from clinics, schools, and commerce.",
        definition: "Inadequate transport infrastructure blocking access to hospitals, schools, and markets.",
      },
    ],
  },
  {
    title: "3 General Examples of Cultural Violence",
    module: "Module 3",
    ordered: false,
    context: "Module 3, Lesson 8 (p. 142)",
    items: [
      {
        text: "Culturally accepted discrimination against women (deprived vote, inheritance, domestic abuse, lower wages)",
        clue: "Lesson 8 Cultural Violence example #1 of 3: social traditions denying women voting, inheritance, equal pay, or safety at home.",
        definition: "Normalized social norms that justify depriving women of rights, property, and safety.",
      },
      {
        text: "Glorification of violence in media (films, comics, daily news)",
        clue: "Lesson 8 Cultural Violence example #2 of 3: romanticizing bloodshed and aggression across movies, comics, and news.",
        definition: "Media portrayals that celebrate or normalize violent behavior as heroic or entertaining.",
      },
      {
        text: "Female Genital Mutilation",
        clue: "Lesson 8 Cultural Violence example #3 of 3: traditional non-medical cutting or alteration of female genitalia.",
        definition: "Harmful cultural practice involving partial or total removal of external female genitalia.",
        aliases: ["FGM"],
      },
    ],
  },
  {
    title: "5 Examples of Cultural Violence in Cameroon",
    module: "Module 3",
    ordered: false,
    context: "Module 3, Lesson 8 (p. 143)",
    items: [
      {
        text: "Certain tribes insist on traditional post-mortems on corpses suspected of witchcraft",
        clue: "Cameroon cultural violence example #1 of 5: forced customary autopsies performed on bodies suspected of sorcery.",
        definition: "Traditional post-mortem examination mandated on corpses accused of witchcraft.",
      },
      {
        text: "Families forced to keep parts of mortal remains of deceased relatives in houses for protection",
        clue: "Cameroon cultural violence example #2 of 5: compelling relatives to keep bodily relics of the dead inside homes for spiritual defense.",
        definition: "Custom requiring families to store remains of deceased kin in their homes as protective charms.",
      },
      {
        text: "A woman is not allowed to stand in front of the Fon",
        clue: "Cameroon cultural violence example #3 of 5: gender taboo forbidding women from standing before the traditional ruler (Fon).",
        definition: "Customary restriction barring women from standing directly before the Fon (traditional chief).",
      },
      {
        text: "It is forbidden for women to eat gizzard",
        clue: "Cameroon cultural violence example #4 of 5: dietary gender taboo banning women from eating a specific organ meat.",
        definition: "Traditional food taboo forbidding women from consuming chicken gizzard.",
      },
      {
        text: "It is forbidden or rare for a woman to be an heir apparent or successor",
        clue: "Cameroon cultural violence example #5 of 5: inheritance rule barring or rarely allowing women to inherit leadership or family succession.",
        definition: "Patriarchal rule excluding women from becoming heir apparent or successor.",
      },
    ],
  },
  {
    title: "4 Forms & 4 Levels in Toh Swee-Hin & Virginia Cawagas Typology of Violence",
    module: "Module 3",
    ordered: false,
    context: "Module 3, Lesson 8 Matrix (p. 143)",
    items: [
      {
        text: "Form: Direct/Physical (Suicide, Drug abuse, Domestic violence, Violent crimes, War, Human rights abuses)",
        clue: "Swee-Hin & Cawagas matrix row 1 of 4: bodily/physical harms ranging from suicide and domestic abuse to war and human rights abuses.",
        definition: "Direct/Physical form in the 4x4 Typology of Violence matrix.",
        aliases: ["Direct/Physical"],
      },
      {
        text: "Form: Structural/Economic, Political (Powerlessness, Local/National/Global inequalities, Poverty, Hunger)",
        clue: "Swee-Hin & Cawagas matrix row 2 of 4: systemic political and economic harms including powerlessness, poverty, and hunger.",
        definition: "Structural (Economic & Political) form in the 4x4 Typology of Violence matrix.",
        aliases: ["Structural/Economic, Political"],
      },
      {
        text: "Form: Socio-cultural/Psychological (Alienation, Low self-esteem, Anxiety, Prejudice/enemy images, Cultural domination, Racism, Sexism, Religious intolerance)",
        clue: "Swee-Hin & Cawagas matrix row 3 of 4: inner psychological and cultural harms including alienation, enemy images, racism, and sexism.",
        definition: "Socio-cultural/Psychological form in the 4x4 Typology of Violence matrix.",
        aliases: ["Socio-cultural/Psychological"],
      },
      {
        text: "Form: Ecological (Overconsumption, Pollution, Chemical and Biological warfare, Nuclear power radiation)",
        clue: "Swee-Hin & Cawagas matrix row 4 of 4: environmental harms including overconsumption, pollution, and nuclear radiation.",
        definition: "Ecological form in the 4x4 Typology of Violence matrix.",
        aliases: ["Ecological"],
      },
      {
        text: "4 Societal Levels: Personal, Interpersonal/Community, National, Global",
        clue: "Swee-Hin & Cawagas matrix columns: the 4 societal scales spanning from individual self up to worldwide society.",
        definition: "Four nested columns of the Typology of Violence: Personal, Interpersonal/Community, National, Global.",
        aliases: ["Personal, Interpersonal/Community, National, Global"],
      },
    ],
  },
  {
    title: "UN Security Council Resolution 1566 (2004) — 3 Cumulative Criteria of Terrorism",
    module: "Module 3",
    ordered: true,
    context: "Module 3, Lesson 9 (p. 147)",
    items: [
      {
        text: "Intent: Criminal acts, including against civilians, committed with intent of causing death, serious bodily injury, or taking hostages",
        clue: "UNSC Resolution 1566 Criterion #1 of 3 ('Intent'): criminal acts committed specifically to kill, severely injure, or take hostages.",
        definition: "Criterion 1 (Intent): Deliberate deadly violence, grave injury, or hostage-taking.",
        aliases: ["Intent"],
      },
      {
        text: "Purpose: Provoking a state of terror, intimidating a population, or compelling a government or international organization",
        clue: "UNSC Resolution 1566 Criterion #2 of 3 ('Purpose'): spreading terror, intimidating civilians, or forcing state/international action.",
        definition: "Criterion 2 (Purpose): Instilling fear or coercing governments and populations.",
        aliases: ["Purpose"],
      },
      {
        text: "Specific conduct: Offences within the scope of and defined in international conventions and protocols relating to terrorism",
        clue: "UNSC Resolution 1566 Criterion #3 of 3 ('Specific conduct'): offenses already covered by international anti-terrorism treaties.",
        definition: "Criterion 3 (Specific conduct): Acts classified as offences under anti-terrorism conventions.",
        aliases: ["Specific conduct"],
      },
    ],
  },
  {
    title: "Examples of Violent Extremism Mentioned in Lesson 9",
    module: "Module 3",
    ordered: false,
    context: "Module 3, Lesson 9 (pp. 146–147)",
    items: [
      {
        text: "Neo-Nazis",
        clue: "Lesson 9 violent extremism example (Far-Right): modern white supremacist groups reviving Hitler's Nazi ideology.",
        definition: "Modern extremist movements adopting fascist and white-supremacist Nazi ideology.",
      },
      {
        text: "Ku Klux Klan",
        clue: "Lesson 9 violent extremism example (US Hate Group): historic American white supremacist organization (KKK).",
        definition: "American white supremacist extremist group cited in Lesson 9.",
        aliases: ["KKK"],
      },
      {
        text: "Eco-terrorism",
        clue: "Lesson 9 violent extremism example (Environmental): acts of violent sabotage or harm committed in defense of ecological causes.",
        definition: "Use of violence or sabotage to advance radical environmentalist goals.",
      },
      {
        text: "Islamic State in Iraq and the Levant (ISIL / ISIS / Dae'sh)",
        clue: "Lesson 9 violent extremism example (Middle East): militant group known by the acronyms ISIL, ISIS, and Dae'sh.",
        definition: "Transnational militant extremist group in Iraq and Syria.",
        aliases: ["ISIL", "ISIS", "Dae'sh", "Islamic State"],
      },
      {
        text: "Boko Haram",
        clue: "Lesson 9 violent extremism example (West Africa): militant group infamous for insurgency and kidnappings in Nigeria.",
        definition: "Violent extremist insurgency operating in Nigeria and the Lake Chad basin.",
      },
      {
        text: "Al-Qaeda",
        clue: "Lesson 9 violent extremism example (Transnational): global militant network behind major international terror attacks.",
        definition: "Transnational violent extremist network cited in Lesson 9.",
      },
      {
        text: "Al-Shabaab",
        clue: "Lesson 9 violent extremism example (East Africa): Somali militant group fighting against Kenya and AMISOM forces.",
        definition: "Somalia-based violent extremist group engaged against Kenyan and AMISOM forces.",
      },
    ],
  },
  {
    title: "6 Drivers of Radicalization to Violent Extremism",
    module: "Module 3",
    ordered: true,
    context: "Module 3, Lesson 9 (pp. 147–148)",
    items: [
      {
        text: "Ideological Drivers",
        clue: "Driver #1 of 6 in radicalization (Lesson 9): rigid religious, nationalist, or political doctrines framed to justify violence.",
        definition: "Radicalization driven by absolutist religious, political, or cultural belief systems.",
      },
      {
        text: "Socio-economic Drivers",
        clue: "Driver #2 of 6 in radicalization (Lesson 9): grievances rooted in poverty, unemployment, inequality, and economic exclusion.",
        definition: "Radicalization driven by material deprivation, lack of jobs, and economic marginalization.",
      },
      {
        text: "Political Drivers",
        clue: "Driver #3 of 6 in radicalization (Lesson 9): grievances fueled by repression, weak rule of law, corruption, and authoritarian governance.",
        definition: "Radicalization triggered by political disenfranchisement, injustice, and state abuse.",
      },
      {
        text: "Personal Drivers",
        clue: "Driver #4 of 6 in radicalization (Lesson 9): individual identity crises, trauma, alienation, or desire for belonging and revenge.",
        definition: "Individual psychological vulnerabilities and personal grievances motivating extremist recruitment.",
      },
      {
        text: "Global/Geopolitical Drivers",
        clue: "Driver #5 of 6 in radicalization (Lesson 9): cross-border wars, foreign military interventions, and regional instability (e.g., Somalia).",
        definition: "International conflicts, interventions, and geopolitical crises fueling radicalization.",
      },
      {
        text: "Technological Drivers",
        clue: "Driver #6 of 6 in radicalization (Lesson 9): use of smartphones, social media, blogs, and encrypted messaging to recruit and spread propaganda.",
        definition: "Digital platforms, internet networks, and social media accelerating extremist propaganda and outreach.",
      },
    ],
  },
  {
    title: "8 Signs and Symptoms of Indoctrination Towards Extreme Violence or Radicalisation",
    module: "Module 3",
    ordered: true,
    context: "Module 3, Lesson 9 (p. 149)",
    items: [
      {
        text: "Significant behavior change in ideology, social relations, and criminal activity",
        clue: "Indoctrination Sign #1 of 8 (Lesson 9): sudden major shifts across a person's belief system, friendships, and law-breaking.",
        definition: "Marked transformation in beliefs, social ties, and involvement in unlawful acts.",
      },
      {
        text: "Keeping away from normal activities, family, and friends",
        clue: "Indoctrination Sign #2 of 8 (Lesson 9): social isolation by pulling back from routine pastimes and loved ones.",
        definition: "Withdrawal from familiar hobbies, family life, and longtime peers.",
      },
      {
        text: "Constant disagreement with friends and family members over ideological views",
        clue: "Indoctrination Sign #3 of 8 (Lesson 9): persistent arguments with relatives and peers specifically over radical beliefs.",
        definition: "Chronic ideological friction with close family and friends.",
      },
      {
        text: "Advocating use of violence or other unlawful activities to promote particular ideologies",
        clue: "Indoctrination Sign #4 of 8 (Lesson 9): openly defending bloodshed or illegal action as valid tools for a cause.",
        definition: "Explicitly endorsing violence or crime in service of an ideology.",
      },
      {
        text: "Use of discriminatory language identifying an enemy blamed for all failures and dehumanized",
        clue: "Indoctrination Sign #5 of 8 (Lesson 9): dehumanizing slurs scapegoating an outgroup enemy as responsible for all ills.",
        definition: "Scapegoating and dehumanizing speech targeting a designated enemy group.",
      },
      {
        text: "Use of internet to view, download, and spread materials promoting violent extremism",
        clue: "Indoctrination Sign #6 of 8 (Lesson 9): actively browsing, saving, and circulating online extremist propaganda.",
        definition: "Online consumption and distribution of violent extremist materials.",
      },
      {
        text: "Making threats and promoting violence online (Facebook/Twitter) while nervous about government/intelligence scrutiny",
        clue: "Indoctrination Sign #7 of 8 (Lesson 9): posting violent threats on social media (Facebook/Twitter) paired with paranoia about surveillance.",
        definition: "Online violent threats accompanied by fear of intelligence or police monitoring.",
      },
      {
        text: "Downloading and sharing violent extremist literature, images, and/or video clips",
        clue: "Indoctrination Sign #8 of 8 (Lesson 9): collecting and passing along militant texts, photos, and video files.",
        definition: "Storing and sharing violent extremist documents, graphics, and videos.",
      },
    ],
  },

  // ================= MODULE 4 LISTS =================
  {
    title: "5 Patterns / Responses to Conflict (Thomas-Kilmann & Castro/Galace)",
    module: "Module 4",
    ordered: false,
    context: "Module 4, Lesson 1 (pp. 150–152)",
    items: [
      { text: "Avoidance (\"Do nothing\" — both lose)", clue: "Do nothing conflict style.", definition: "Unassertive, uncooperative style.", skipTermCreation: true },
      { text: "Accommodation (\"I lose, you win\")", clue: "I lose, you win style.", definition: "Yielding own issue for harmony.", skipTermCreation: true },
      { text: "Compromise (\"You lose, I lose\" — both win and lose something)", clue: "Middle-ground concession style.", definition: "Splitting the difference.", skipTermCreation: true },
      { text: "Competition / Confrontation / Domination (\"I win, you lose\")", clue: "Power-oriented I win, you lose style.", definition: "Forcing own way over others.", skipTermCreation: true },
      { text: "Collaboration (\"I win, you win\")", clue: "Integrative I win, you win style.", definition: "High assertive, high cooperative.", skipTermCreation: true },
    ],
  },
  {
    title: "9 Elements of Communication",
    module: "Module 4",
    ordered: true,
    context: "Module 4, Lesson 2 (p. 156)",
    items: [
      {
        text: "Speaker",
        clue: "Communication Element #1 of 9 (before Message): the sender or source initiating the message.",
        definition: "Element 1: The person or source formulating and sending the message.",
      },
      {
        text: "Message",
        clue: "Communication Element #2 of 9 (between Speaker and Encoding): the thought, idea, or information to be shared.",
        definition: "Element 2: The ideas, feelings, or information being communicated.",
      },
      {
        text: "Encoding",
        clue: "Communication Element #3 of 9 (between Message and Channel): converting thoughts into spoken words, gestures, or symbols.",
        definition: "Element 3: Process of translating ideas into verbal or nonverbal symbols.",
      },
      {
        text: "Channel",
        clue: "Communication Element #4 of 9 (between Encoding and Decoding): the medium or pathway carrying the message.",
        definition: "Element 4: Medium (speech, text, face-to-face, digital) transmitting the encoded message.",
      },
      {
        text: "Decoding",
        clue: "Communication Element #5 of 9 (between Channel and Receiver): translating received symbols back into meaning.",
        definition: "Element 5: Process by which the receiver interprets the incoming symbols.",
      },
      {
        text: "Receiver",
        clue: "Communication Element #6 of 9 (between Decoding and Feedback): the intended audience or listener.",
        definition: "Element 6: The person or group receiving and interpreting the message.",
      },
      {
        text: "Feedback",
        clue: "Communication Element #7 of 9 (after Receiver): the response showing how the message was understood.",
        definition: "Element 7: Verbal or nonverbal reaction returned by the receiver to the speaker.",
      },
      {
        text: "Context",
        clue: "Communication Element #8 of 9 (between Feedback and Barrier): the physical, cultural, or social setting of the exchange.",
        definition: "Element 8: Environment and situational backdrop shaping how messages are sent and interpreted.",
      },
      {
        text: "Barrier",
        clue: "Communication Element #9 of 9 (final element): noise, bias, or interference that blocks or distorts understanding.",
        definition: "Element 9: Any obstacle or interference disrupting accurate communication.",
      },
    ],
  },
  {
    title: "6 Ways Communication Becomes More Effective (Schilling, 2012)",
    module: "Module 4",
    ordered: true,
    context: "Module 4, Lesson 2 (p. 157)",
    items: [
      {
        text: "Be explicit and clear",
        clue: "Effective communication rule #1 of 6 (Schilling, 2012): state meaning plainly and directly instead of relying on hints.",
        definition: "Rule 1: Avoid vagueness by articulating thoughts directly and clearly.",
      },
      {
        text: "Be concrete",
        clue: "Effective communication rule #2 of 6 (Schilling, 2012): use specific facts and observable examples instead of sweeping generalizations.",
        definition: "Rule 2: Ground communication in specific instances rather than broad accusations.",
      },
      {
        text: "Convey I message",
        clue: "First-person technique avoiding blame.",
        definition: "Speaking in first-person singular.",
        skipTermCreation: true,
      },
      {
        text: "Respect others",
        clue: "Effective communication rule #4 of 6 (Schilling, 2012): honor the partner's dignity and right to their view even amid conflict.",
        definition: "Rule 4: Maintain courtesy and value the other person's perspective.",
      },
      {
        text: "Set context and state the purpose of one's actions",
        clue: "Effective communication rule #5 of 6 (Schilling, 2012): share background and intent behind actions so motives aren't misread.",
        definition: "Rule 5: Clarify situational context and intentions upfront.",
      },
      {
        text: "State wishes rather than demands",
        clue: "Effective communication rule #6 of 6 (Schilling, 2012): express needs as constructive requests instead of coercive ultimatums.",
        definition: "Rule 6: Voice preferences invitingly rather than issuing threatening orders.",
      },
    ],
  },
  {
    title: "3 Features of a Dialogue",
    module: "Module 4",
    ordered: true,
    context: "Module 4, Lesson 2 (p. 158)",
    items: [
      {
        text: "Equality and absence of coercive influences",
        clue: "Dialogue Feature #1 of 3: participants interact as peers without intimidation, pressure, or dominance.",
        definition: "Feature 1: Equal footing free from coercion among dialogue partners.",
      },
      {
        text: "Listen with empathy",
        clue: "Dialogue Feature #2 of 3 (between Equality and Open Assumptions): attentive listening aimed at sensing the other's lived feelings.",
        definition: "Feature 2: Empathetic attention focused on understanding the speaker's experience.",
      },
      {
        text: "Bringing assumptions into the open",
        clue: "Dialogue Feature #3 of 3 (final feature): surfacing hidden presuppositions so everyone can examine them honestly.",
        definition: "Feature 3: Making unstated beliefs visible for shared reflection.",
      },
    ],
  },
  {
    title: "3 Steps to Dialogue (Diagram)",
    module: "Module 4",
    ordered: true,
    context: "Module 4, Lesson 2 (p. 158)",
    items: [
      {
        text: "Know Where You Stand (vision, goals/purpose, values, analyze the situation)",
        clue: "Dialogue Diagram Step 1 of 3: examine your own vision, goals, values, and analysis before meeting the other side.",
        definition: "Step 1: Clarify self-awareness, purpose, and core values.",
        aliases: ["Know Where You Stand"],
      },
      {
        text: "Meet The Other (dialogue, data gathering, explore interests, breaking of stereotypes, joint action)",
        clue: "Dialogue Diagram Step 2 of 3: engage across the divide to gather facts, explore shared interests, and break stereotypes.",
        definition: "Step 2: Connect directly with the other party to share perspectives and dispel stereotypes.",
        aliases: ["Meet The Other"],
      },
      {
        text: "See What We Can Do Together (generate/explore options, problem-solving, joint action)",
        clue: "Dialogue Diagram Step 3 of 3: collaborate to brainstorm solutions, solve problems, and launch joint action.",
        definition: "Step 3: Co-create options and pursue collaborative problem-solving.",
        aliases: ["See What We Can Do Together"],
      },
    ],
  },
  {
    title: "7 Steps in the Process of Dialogue in Peacebuilding",
    module: "Module 4",
    ordered: true,
    context: "Module 4, Lesson 2 (p. 158)",
    items: [
      {
        text: "Provide a safe place",
        clue: "Peacebuilding Dialogue Step 1 of 7: secure a neutral, non-threatening space where parties can speak freely.",
        definition: "Step 1: Establish physical and emotional safety for participants.",
      },
      {
        text: "Agree to the objective of the dialogue",
        clue: "Peacebuilding Dialogue Step 2 of 7 (after safe place): reach shared consent on why the talks are taking place.",
        definition: "Step 2: Align on clear goals and purpose for the dialogue.",
      },
      {
        text: "Build the capacity to communicate",
        clue: "Peacebuilding Dialogue Step 3 of 7: strengthen parties' skills to speak constructively and hear one another.",
        definition: "Step 3: Equip participants with effective communication skills.",
      },
      {
        text: "Focus on the relationship even as the issue is discussed",
        clue: "Peacebuilding Dialogue Step 4 of 7: safeguard human rapport and trust while tackling tough disagreements.",
        definition: "Step 4: Prioritize relational care alongside substantive issue debate.",
      },
      {
        text: "Be committed and true to your disposition",
        clue: "Peacebuilding Dialogue Step 5 of 7: remain sincere, steady, and faithful to a peaceful posture throughout the exchange.",
        definition: "Step 5: Stay genuine and committed to constructive engagement.",
      },
      {
        text: "Be prepared to change because of the dialogue",
        clue: "Peacebuilding Dialogue Step 6 of 7: stay willing to grow and adjust one's views in light of new insight.",
        definition: "Step 6: Remain open to personal learning and transformation through dialogue.",
      },
      {
        text: "No hidden agenda",
        clue: "Peacebuilding Dialogue Step 7 of 7 (final step): participate transparently without secret motives or traps.",
        definition: "Step 7: Maintain full honesty without covert manipulation.",
      },
    ],
  },
  {
    title: "4 Reasons Why Dialogue Sometimes Fails",
    module: "Module 4",
    ordered: true,
    context: "Module 4, Lesson 2 (p. 159)",
    items: [
      {
        text: "Lack of the right disposition",
        clue: "Dialogue Failure Reason #1 of 4: parties enter without openness, respect, humility, or good faith.",
        definition: "Reason 1: Unconstructive attitudes preventing honest exchange.",
      },
      {
        text: "Not the right time",
        clue: "Dialogue Failure Reason #2 of 4: premature timing when wounds or conditions are not yet ripe for conversation.",
        definition: "Reason 2: Attempting talks at an unripe or overly volatile moment.",
      },
      {
        text: "Not the right partner",
        clue: "Dialogue Failure Reason #3 of 4: engaging counterparts who lack sincerity, authority, or readiness to talk.",
        definition: "Reason 3: Talking with parties unsuitable or unwilling for genuine dialogue.",
      },
      {
        text: "Lack of preparation",
        clue: "Dialogue Failure Reason #4 of 4: entering talks without groundwork, factual clarity, or self-understanding.",
        definition: "Reason 4: Insufficient background planning and readiness before meeting.",
      },
    ],
  },
  {
    title: "6 Dispositions of a Party in a Successful Dialogue",
    module: "Module 4",
    ordered: false,
    context: "Module 4, Lesson 2 (p. 159)",
    items: [
      {
        text: "Openness",
        clue: "Successful Dialogue Disposition (1 of 6, starts with 'O'): willingness to receive new viewpoints without defensive rigidity.",
        definition: "Receptivity to unfamiliar ideas and differing perspectives.",
      },
      {
        text: "Respect",
        clue: "Successful Dialogue Disposition (2 of 6, starts with 'R'): honoring the dignity and equal worth of the dialogue partner.",
        definition: "Treating the other person with inherent dignity and courtesy.",
      },
      {
        text: "Wonder",
        clue: "Successful Dialogue Disposition (3 of 6, starts with 'W'): genuine curiosity to learn why the other side sees things differently.",
        definition: "Curious, non-judgmental interest in understanding another's perspective.",
      },
      {
        text: "Understanding",
        clue: "Successful Dialogue Disposition (4 of 6, starts with 'U'): striving to grasp the meaning and experience behind the partner's words.",
        definition: "Genuine comprehension of the other party's viewpoint and context.",
      },
      {
        text: "Humility",
        clue: "Successful Dialogue Disposition (5 of 6, starts with 'H'): modest recognition that you do not hold a monopoly on truth.",
        definition: "Ego-free acknowledgment of personal limits and willingness to learn.",
      },
      {
        text: "Love",
        clue: "Successful Dialogue Disposition (6 of 6, starts with 'L'): deep goodwill and care for the well-being of the other party.",
        definition: "Compassionate goodwill guiding peaceful dialogue.",
      },
    ],
  },
  {
    title: "4 Qualities of a Good Party in Dialogue",
    module: "Module 4",
    ordered: false,
    context: "Module 4, Lesson 2 (p. 159)",
    items: [
      {
        text: "Silence – to listen well",
        clue: "Quality of a Good Dialogue Party (1 of 4): practicing quiet stillness so one can truly hear the speaker.",
        definition: "Silence: creating mental and vocal quietness in order to listen deeply.",
        aliases: ["Silence"],
      },
      {
        text: "Position – knowing where you stand",
        clue: "Quality of a Good Dialogue Party (2 of 4): having clear awareness of your own core principles and stance.",
        definition: "Position: clarity about one's own values and perspective.",
        aliases: ["Position"],
      },
      {
        text: "Tension – to seek the truth",
        clue: "Quality of a Good Dialogue Party (3 of 4): welcoming constructive discomfort as a spur to uncover truth.",
        definition: "Tension: healthy energy that drives participants to seek deeper truth.",
        aliases: ["Tension"],
      },
      {
        text: "Patience – to prepare for the long wait",
        clue: "Quality of a Good Dialogue Party (4 of 4): enduring slow, gradual progress without forcing premature agreement.",
        definition: "Patience: steady endurance required across long dialogue processes.",
        aliases: ["Patience"],
      },
    ],
  },
  {
    title: "4 Traits of an Active Listener",
    module: "Module 4",
    ordered: true,
    context: "Module 4, Lesson 3 (p. 160)",
    items: [
      {
        text: "Focuses on trying to understand what the speaker is expressing",
        clue: "Active Listener Trait #1 of 4: concentrating fully on grasping the exact message the speaker wishes to convey.",
        definition: "Trait 1: Directing attention squarely toward comprehending the speaker.",
      },
      {
        text: "Gives the speaker time, space and the attention necessary to fully express thoughts, needs, feelings and experiences",
        clue: "Active Listener Trait #2 of 4: granting unhurried time, space, and presence so the speaker shares thoughts and feelings completely.",
        definition: "Trait 2: Offering safe, unhurried attention for complete self-expression.",
      },
      {
        text: "Uses communication skills and techniques",
        clue: "Active Listener Trait #3 of 4: deliberately applying verbal and nonverbal listening methods (paraphrasing, cues, feedback).",
        definition: "Trait 3: Practicing structured communication and active-listening techniques.",
      },
      {
        text: "Is aware of the feelings and emotions that arise within oneself (listener) while keeping focus on the speaker",
        clue: "Active Listener Trait #4 of 4: monitoring one's own inner emotional reactions while keeping attention centered on the speaker.",
        definition: "Trait 4: Self-awareness of personal feelings without hijacking the speaker's moment.",
      },
    ],
  },
  {
    title: "4 Other Important Elements in Listening",
    module: "Module 4",
    ordered: true,
    context: "Module 4, Lesson 3 (p. 160)",
    items: [
      {
        text: "Set aside what you are doing and attend fully to the person",
        clue: "Listening Element #1 of 4 (Lesson 3): stopping background tasks and distractions to give undivided presence.",
        definition: "Element 1: Dropping distractions to give full, present attention.",
      },
      {
        text: "Be aware of your own feelings, concerns and reactions as you listen",
        clue: "Listening Element #2 of 4 (Lesson 3): noticing internal biases, anxieties, or reactions triggered while hearing the speaker.",
        definition: "Element 2: Mindful monitoring of the listener's own inner reactions.",
      },
      {
        text: "Acknowledge, affirm or restate what is said, regardless whether you agree or disagree",
        clue: "Listening Element #3 of 4 (Lesson 3): paraphrasing and validating what was heard even when holding a different opinion.",
        definition: "Element 3: Confirming understanding without requiring prior agreement.",
      },
      {
        text: "Wait until the other person has finished before you speak",
        clue: "Listening Element #4 of 4 (Lesson 3): exercising patience by holding your reply until the speaker concludes.",
        definition: "Element 4: Avoiding interruption until the speaker finishes speaking.",
      },
    ],
  },
  {
    title: "7 Skills for Listening and Questioning",
    module: "Module 4",
    ordered: true,
    context: "Module 4, Lesson 3 (p. 161)",
    items: [
      {
        text: "Listening to the content of the message by making an effort to hear precisely what is offered",
        clue: "Listening/Questioning Skill #1 of 7: focusing carefully to capture the exact factual content being stated.",
        definition: "Skill 1: Accurately hearing the substantive facts and words shared.",
      },
      {
        text: "Listening to the feelings of the speaker through the way the message is delivered",
        clue: "Listening/Questioning Skill #2 of 7: tuning in to the speaker's underlying emotions via tone and delivery.",
        definition: "Skill 2: Discerning emotional states behind how words are spoken.",
      },
      {
        text: "Responding to the feelings of the speaker by demonstrating recognition and understanding",
        clue: "Listening/Questioning Skill #3 of 7: acknowledging and validating the speaker's emotions openly.",
        definition: "Skill 3: Showing empathy and recognition toward the speaker's feelings.",
      },
      {
        text: "Paying attention to the speaker's cues, both verbal and non-verbal",
        clue: "Listening/Questioning Skill #4 of 7: noticing posture, facial expressions, gestures, and spoken hints together.",
        definition: "Skill 4: Observing both spoken signals and body language cues.",
      },
      {
        text: "Identifying mixed and/or contracting messages the speaker may be expressing",
        clue: "Listening/Questioning Skill #5 of 7: spotting conflicting or ambivalent signals between words and delivery.",
        definition: "Skill 5: Detecting mixed or contradictory messages expressed by the speaker.",
      },
      {
        text: "Reflecting back what was heard by restating and/or summarizing what was understood",
        clue: "Listening/Questioning Skill #6 of 7: paraphrasing or summarizing the message back to confirm accurate grasp.",
        definition: "Skill 6: Restating and summarizing understood points back to the speaker.",
      },
      {
        text: "Allowing the speaker to respond and/or give feedback for further clarification",
        clue: "Listening/Questioning Skill #7 of 7 (final skill): inviting the speaker to verify or correct your summary.",
        definition: "Skill 7: Giving space for speaker feedback to clear up any misunderstanding.",
      },
    ],
  },
  {
    title: "7 Healing Benefits of Listening",
    module: "Module 4",
    ordered: false,
    context: "Module 4, Lesson 3 (p. 161)",
    items: [
      {
        text: "Listening has a healing effect",
        clue: "Healing Benefit #1 of 7 (Lesson 3): general restorative power that feeling heard brings to emotional wounds.",
        definition: "Benefit 1: Deep listening naturally soothes hurt and aids emotional recovery.",
      },
      {
        text: "It is most direct and simplest way of resolving conflicts with people",
        clue: "Healing Benefit #2 of 7 (Lesson 3): identifies listening as the straightest, least complicated route to settling disputes.",
        definition: "Benefit 2: Serves as the most direct and simple conflict-resolution method.",
      },
      {
        text: "Self-worth of a person is re-affirmed",
        clue: "Healing Benefit #3 of 7 (Lesson 3): restores a speaker's confidence, dignity, and sense of personal value.",
        definition: "Benefit 3: Reaffirms the speaker's dignity and self-worth.",
      },
      {
        text: "The person feels cared for and loved",
        clue: "Healing Benefit #4 of 7 (Lesson 3): conveys genuine warmth, affection, and personal concern to the speaker.",
        definition: "Benefit 4: Helps the speaker experience genuine care and love.",
      },
      {
        text: "Children who really listen to their parents work magic too",
        clue: "Healing Benefit #5 of 7 (Lesson 3): highlights the transformative power when sons and daughters attentively hear their parents.",
        definition: "Benefit 5: Mutual parent-child listening strengthens family harmony.",
      },
      {
        text: "Families that spend time to interact are happy families",
        clue: "Healing Benefit #6 of 7 (Lesson 3): links regular quality household conversation to lasting domestic joy.",
        definition: "Benefit 6: Quality family interaction fosters happy households.",
      },
      {
        text: "Genuine communication is established",
        clue: "Healing Benefit #7 of 7 (Lesson 3): creates authentic, unguarded human connection between people.",
        definition: "Benefit 7: Builds authentic two-way understanding.",
      },
    ],
  },
  {
    title: "2 General Forms of Negotiation",
    module: "Module 4",
    ordered: true,
    context: "Module 4, Lesson 4 (p. 163)",
    items: [
      { text: "Distributive Negotiation (linked to slicing a pie)", clue: "Dividing fixed pie.", definition: "Dividing limited resources.", skipTermCreation: true },
      { text: "Integrative Negotiation (exploring opportunities beyond limited disputed resources)", clue: "Expanding mutually gainful options.", definition: "Win-win resource expansion.", skipTermCreation: true },
    ],
  },
  {
    title: "5 Basic Steps in Mediation",
    module: "Module 4",
    ordered: true,
    context: "Module 4, Lesson 4 (pp. 163–164)",
    items: [
      {
        text: "Gathering information",
        clue: "Mediation Basic Step 1 of 5 (before Framing issues): collecting facts, background stories, and perspectives from disputants.",
        definition: "Step 1: Collecting background facts and perspectives from both parties.",
      },
      {
        text: "Framing the issues",
        clue: "Mediation Basic Step 2 of 5 (between Gathering information and Developing options): defining the core questions to solve.",
        definition: "Step 2: Clarifying and organizing the specific disputes that need agreement.",
      },
      {
        text: "Developing options",
        clue: "Mediation Basic Step 3 of 5 (between Framing issues and Negotiating): brainstorming creative solutions before committing.",
        definition: "Step 3: Generating varied possibilities for resolving each framed issue.",
      },
      {
        text: "Negotiating",
        clue: "Mediation Basic Step 4 of 5 (between Developing options and Formalizing agreements): weighing trade-offs to reach mutual terms.",
        definition: "Step 4: Discussing proposals and exchanging terms toward a mutually acceptable deal.",
      },
      {
        text: "Formalizing agreements",
        clue: "Mediation Basic Step 5 of 5 (final basic step): putting the finalized terms into a clear written settlement.",
        definition: "Step 5: Recording and signing the settled terms into an official agreement.",
      },
    ],
  },
  {
    title: "7 Merits of Mediation",
    module: "Module 4",
    ordered: false,
    context: "Module 4, Lesson 4 (p. 164)",
    items: [
      {
        text: "Economical decisions",
        clue: "Merit of Mediation (Cost, 1 of 7): saves money compared to expensive formal court litigation.",
        definition: "Low-cost dispute resolution compared with formal litigation.",
      },
      {
        text: "Rapid settlements",
        clue: "Merit of Mediation (Speed, 2 of 7): resolves disputes much faster than prolonged court dockets.",
        definition: "Fast resolution timelines avoiding lengthy judicial delays.",
      },
      {
        text: "Mutually satisfactory outcomes",
        clue: "Merit of Mediation (Fairness, 3 of 7): crafts 'win-win' solutions pleasing both sides rather than imposing a winner-take-all verdict.",
        definition: "Balanced agreements satisfying both disputing parties.",
      },
      {
        text: "High rate of compliance",
        clue: "Merit of Mediation (Follow-through, 4 of 7): parties reliably honor settlements they voluntarily helped design.",
        definition: "Strong adherence to agreements because parties co-authored them.",
      },
      {
        text: "Comprehensive and \"customized\" agreements",
        clue: "Merit of Mediation (Tailoring, 5 of 7): crafts detailed terms uniquely fitted to the specific needs of the parties.",
        definition: "Flexible settlements tailored to concrete relational and practical needs.",
        aliases: ["Comprehensive and customized agreements"],
      },
      {
        text: "Greater degree of control and predictability",
        clue: "Merit of Mediation (Agency, 6 of 7): disputants keep ownership over outcomes instead of surrendering power to a judge.",
        definition: "Direct participant influence over process and predictable outcomes.",
      },
      {
        text: "Personal empowerment",
        clue: "Merit of Mediation (Growth, 7 of 7): equips people to voice needs directly and handle future conflicts constructively.",
        definition: "Confidence and agency gained by resolving disputes cooperatively.",
      },
    ],
  },
  {
    title: "Mediator's Intervention Process (4 Stages + 7 Session Flow Steps)",
    module: "Module 4",
    ordered: true,
    context: "Module 4, Lesson 4 Diagrams (p. 164)",
    items: [
      {
        text: "Phase 1: Conflict Mapping",
        clue: "Mediator Intervention Phase 1 of 4: initial analysis identifying causes, actors, type, and stages of the dispute.",
        definition: "Pre-session mapping of conflict actors, causes, and dynamics.",
        aliases: ["Conflict Mapping"],
      },
      {
        text: "Phase 2: Pre-Mediation (Conciliation)",
        clue: "Mediator Intervention Phase 2 of 4 (between Conflict Mapping and Mediation): building readiness and trust before joint sessions.",
        definition: "Conciliation stage preparing parties to enter joint mediation.",
        aliases: ["Pre-Mediation", "Conciliation"],
      },
      {
        text: "Phase 3: Mediation",
        clue: "Mediator Intervention Phase 3 of 4 (between Pre-Mediation and Post-Mediation): conducting the structured joint resolution session.",
        definition: "Core facilitated negotiation session between disputing parties.",
      },
      {
        text: "Phase 4: Post-Mediation (Monitoring & Evaluation)",
        clue: "Mediator Intervention Phase 4 of 4 (final phase): follow-up monitoring and assessing whether settled terms are honored.",
        definition: "Follow-up monitoring and evaluation after an agreement is reached.",
        aliases: ["Post-Mediation"],
      },
      {
        text: "Session Step 1: Mediator's Opening Remarks",
        clue: "Mediation Session Step 1 of 7: the neutral facilitator welcomes parties and sets ground rules at the start.",
        definition: "Opening statement setting tone, confidentiality, and ground rules.",
        aliases: ["Mediator's Opening Remarks"],
      },
      {
        text: "Session Step 2: Parties' Sharing of Perspectives on the Problem",
        clue: "Mediation Session Step 2 of 7 (after Opening Remarks): each side tells their view of the dispute uninterrupted.",
        definition: "Uninterrupted storytelling by each party explaining their perspective.",
        aliases: ["Parties' Sharing of Perspectives on the Problem"],
      },
      {
        text: "Session Step 3: Mediator's Summary of Issues",
        clue: "Mediation Session Step 3 of 7 (between Perspectives and Problem Solving): neutral recap organizing key topics to address.",
        definition: "Neutral synthesis framing the core points raised by both parties.",
        aliases: ["Mediator's Summary of Issues"],
      },
      {
        text: "Session Step 4: Problem Solving on Each Issue",
        clue: "Mediation Session Step 4 of 7 (middle step): working through each summarized topic systematically to generate solutions.",
        definition: "Structured joint brainstorming and negotiation item by item.",
        aliases: ["Problem Solving on Each Issue"],
      },
      {
        text: "Session Step 5: Reaching Closure (Summarizing and Packaging Agreements)",
        clue: "Mediation Session Step 5 of 7 (before Writing/Signing): consolidating settled points into a coherent package.",
        definition: "Wrapping up resolved issues into a clear summary package.",
        aliases: ["Reaching Closure"],
      },
      {
        text: "Session Step 6: Writing and Signing of Agreement",
        clue: "Mediation Session Step 6 of 7 (between Closure and Healing): documenting final commitments and affixing signatures.",
        definition: "Drafting and formally signing the written peace agreement.",
        aliases: ["Writing and Signing of Agreement"],
      },
      {
        text: "Session Step 7: Healing and Reconciliation",
        clue: "Mediation Session Step 7 of 7 (final session step): restoring damaged relationships beyond the signed paper.",
        definition: "Post-settlement emotional healing and relational restoration.",
        aliases: ["Healing and Reconciliation"],
      },
    ],
  },
  {
    title: "8 Steps in Conflict Resolution Using Taritib and Ijmah (Meranaw)",
    module: "Module 4",
    ordered: true,
    context: "Module 4, Lesson 5 (pp. 167–168)",
    items: [
      {
        text: "Conflict Mapping (causes, actors, type, issues, and stages)",
        clue: "Taritib & Ijmah Step 1 of 8: initial diagnosis of causes, actors, conflict type, issues, and escalation stage.",
        definition: "Step 1: Mapping actors, root causes, and context of the Meranaw dispute.",
        aliases: ["Conflict Mapping"],
      },
      {
        text: "Identification and appointment of common respected Mediator/Arbitrator/Conciliator/Negotiator (Ulama or Traditional Leader)",
        clue: "Taritib & Ijmah Step 2 of 8: selecting mutually respected Ulama or Panoroganan leaders to facilitate settlement.",
        definition: "Step 2: Appointing trusted Ulama or traditional leaders acceptable to both clans.",
        aliases: ["Appointment of respected Mediator"],
      },
      {
        text: "Determination of mutually agreeable Negotiation, mediation, arbitration, conciliation process",
        clue: "Taritib & Ijmah Step 3 of 8 (before counselling): agreeing which dispute-settlement approach will govern talks.",
        definition: "Step 3: Choosing the mutually acceptable mode of settlement.",
      },
      {
        text: "Setting of counselling procedures on both conflicting parties and families",
        clue: "Taritib & Ijmah Step 4 of 8 (between process choice and Agreement Points): advising both disputants and extended kin.",
        definition: "Step 4: Conducting preparatory moral and emotional counselling with both families.",
      },
      {
        text: "Setting of Agreements' Points for both conflicting parties and their families",
        clue: "Taritib & Ijmah Step 5 of 8 (between counselling and settlement schedule): drafting concrete terms for both clans.",
        definition: "Step 5: Defining specific obligations and terms of settlement.",
      },
      {
        text: "Schedule of Settlement agreed by conflicting parties and families",
        clue: "Taritib & Ijmah Step 6 of 8 (right before Kandori): locking in the formal date and timetable for peace ceremony.",
        definition: "Step 6: Finalizing the agreed calendar date for public settlement.",
      },
      {
        text: "The Big Events – Kandori (Thanksgiving witnessed by LGU leaders, Military, officials, and families)",
        clue: "Taritib & Ijmah Step 7 of 8: 'The Big Event' public thanksgiving feast witnessed by LGU leaders, military, and both clans.",
        definition: "Step 7: Public thanksgiving gathering sealing peace before community and official witnesses.",
        aliases: ["The Big Events - Kandori", "Kandori"],
      },
      {
        text: "Healing Process and transformation – giving of HIYAS (Blood Money) and inter-marriages where death is involved (RIDO)",
        clue: "Taritib & Ijmah Step 8 of 8 (final step): deep reconciliation involving Hiyas (blood money) and inter-marriages in fatal Rido cases.",
        definition: "Step 8: Long-term clan healing through Hiyas restitution and inter-marriage ties.",
        aliases: ["Giving of Hiyas and inter-marriages"],
      },
    ],
  },
  {
    title: "4 Key Terms in Salsilah (Lineage Tracing) Resolution",
    module: "Module 4",
    ordered: false,
    context: "Module 4, Lesson 5 (p. 168)",
    items: [
      { text: "Salsilah (lineage / pedigree relationship)", clue: "Lineage tracing.", definition: "Meranaw lineage/pedigree.", skipTermCreation: true },
      { text: "Katotonganaya (relatives either by affinity or consanguinity)", clue: "Relatives by marriage or blood.", definition: "Kinship by affinity or consanguinity.", skipTermCreation: true },
      { text: "Kapakatotompoktompok (relationship)", clue: "Clan relationship.", definition: "Meranaw term for relationship.", skipTermCreation: true },
      { text: "Bangsa (nationhood)", clue: "Nationhood.", definition: "Meranaw term for nationhood.", skipTermCreation: true },
    ],
  },
  {
    title: "3 Steps in Resolving Conflict Through Salsilah",
    module: "Module 4",
    ordered: true,
    context: "Module 4, Lesson 5 (p. 168)",
    items: [
      {
        text: "Identification of Common Most Respected Relatives to act as mediator/arbitrator and trace Salsilah between conflicting parties",
        clue: "Salsilah Resolution Step 1 of 3: finding mutually honored shared kin to mediate and map family bloodlines.",
        definition: "Step 1: Appoint respected common relatives to trace shared lineage between parties.",
      },
      {
        text: "Getting and analyzing the facts and circumstances surrounding the case or conflict",
        clue: "Salsilah Resolution Step 2 of 3 (middle step): gathering and reviewing the actual events and context of the dispute.",
        definition: "Step 2: Investigating and analyzing facts of the conflict.",
      },
      {
        text: "Making proposition to conflicting parties on the settlement of the conflict",
        clue: "Salsilah Resolution Step 3 of 3 (final step): presenting concrete peace terms grounded in shared kinship.",
        definition: "Step 3: Proposing a kinship-based settlement to both disputing parties.",
      },
    ],
  },

  // ================= MODULE 5 LISTS =================
  {
    title: "Conflict Resolution vs. Conflict Transformation Goals (Table)",
    module: "Module 5",
    ordered: false,
    context: "Module 5, Lesson 1 (p. 171)",
    items: [
      {
        text: "Resolution seeks to: Contain the conflict",
        clue: "Resolution vs. Transformation table (Resolution goal #1 of 4): limiting or holding the dispute in check.",
        definition: "Conflict Resolution goal focused on containing immediate hostilities.",
        aliases: ["Contain the conflict"],
      },
      {
        text: "Resolution seeks to: End the discomfort",
        clue: "Resolution vs. Transformation table (Resolution goal #2 of 4): stopping immediate pain or visible tension quickly.",
        definition: "Conflict Resolution goal aimed at ending acute tension.",
        aliases: ["End the discomfort"],
      },
      {
        text: "Resolution seeks to: Find a solution acceptable to all parties",
        clue: "Resolution vs. Transformation table (Resolution goal #3 of 4): reaching a mutually agreeable deal on the immediate issue.",
        definition: "Conflict Resolution goal seeking an agreed settlement.",
        aliases: ["Find a solution acceptable to all parties"],
      },
      {
        text: "Resolution seeks to: Re-establish the status quo",
        clue: "Resolution vs. Transformation table (Resolution goal #4 of 4): restoring prior normal conditions as they were before the flare-up.",
        definition: "Conflict Resolution goal returning society to the pre-conflict status quo.",
        aliases: ["Re-establish the status quo"],
      },
      {
        text: "Transformation seeks to: Address deeper structural, cultural, and long-term relational aspects",
        clue: "Resolution vs. Transformation table (Transformation goal #1 of 8): tackling underlying systemic, cultural, and enduring relational roots.",
        definition: "Conflict Transformation goal addressing structural, cultural, and long-term patterns.",
        aliases: ["Address deeper structural, cultural, and long-term relational aspects"],
      },
      {
        text: "Transformation seeks to: Heal wounds",
        clue: "Resolution vs. Transformation table (Transformation goal #2 of 8): mending deep emotional and historical trauma.",
        definition: "Conflict Transformation goal focused on emotional and social healing.",
        aliases: ["Heal wounds"],
      },
      {
        text: "Transformation seeks to: Shift perceptions",
        clue: "Resolution vs. Transformation table (Transformation goal #3 of 8): changing how adversaries view each other and the conflict.",
        definition: "Conflict Transformation goal aimed at altering mutual mindsets and stereotypes.",
        aliases: ["Shift perceptions"],
      },
      {
        text: "Transformation seeks to: Change the conversation",
        clue: "Resolution vs. Transformation table (Transformation goal #4 of 8): moving dialogue away from blame toward constructive futures.",
        definition: "Conflict Transformation goal reframing how parties talk together.",
        aliases: ["Change the conversation"],
      },
      {
        text: "Transformation seeks to: Create 'right relationships'",
        clue: "Resolution vs. Transformation table (Transformation goal #5 of 8): building just, respectful human bonds rather than restoring an unjust status quo.",
        definition: "Conflict Transformation goal cultivating equitable 'right relationships'.",
        aliases: ["Create right relationships"],
      },
      {
        text: "Transformation seeks to: Open up new possibilities",
        clue: "Resolution vs. Transformation table (Transformation goal #6 of 8): unlocking fresh creative futures beyond old stalemates.",
        definition: "Conflict Transformation goal expanding future creative opportunities.",
        aliases: ["Open up new possibilities"],
      },
      {
        text: "Transformation seeks to: Empower all concerned",
        clue: "Resolution vs. Transformation table (Transformation goal #7 of 8): strengthening voice and agency across every affected stakeholder.",
        definition: "Conflict Transformation goal building empowerment for all parties.",
        aliases: ["Empower all concerned"],
      },
      {
        text: "Transformation seeks to: Foster interdependence",
        clue: "Resolution vs. Transformation table (Transformation goal #8 of 8): cultivating mutual reliance and shared destiny between communities.",
        definition: "Conflict Transformation goal nurturing constructive interdependence.",
        aliases: ["Foster interdependence"],
      },
    ],
  },
  {
    title: "4 Journey Components of Conflict Transformation (Lederach, 2003)",
    module: "Module 5",
    ordered: true,
    context: "Module 5, Lesson 1 (pp. 171–176)",
    items: [
      {
        text: "Head (conceptual view: envision, respond, ebb and flow)",
        clue: "Lederach (2003) body metaphor #1 of 4: conceptual mindset covering envisioning, responding, and ebb-and-flow awareness.",
        definition: "Head: intellectual lens viewing conflict constructively as an opportunity for growth.",
        aliases: ["Head"],
      },
      {
        text: "Heart (center of life/emotions: human relationships, life-giving opportunities)",
        clue: "Lederach (2003) body metaphor #2 of 4: emotional center focused on healing relationships and life-giving opportunities.",
        definition: "Heart: relational and emotional core of conflict transformation.",
        aliases: ["Heart"],
      },
      {
        text: "Hands (practice: constructive change processes & creative platforms)",
        clue: "Lederach (2003) body metaphor #3 of 4: practical craft building constructive change processes and creative platforms.",
        definition: "Hands: hands-on practices shaping creative change processes.",
        aliases: ["Hands"],
      },
      {
        text: "Legs and Feet (point of action: reduce violence and increase justice in direct interaction & social structures)",
        clue: "Lederach (2003) body metaphor #4 of 4: grounded action walking to reduce violence and increase justice across interactions and structures.",
        definition: "Legs and Feet: concrete action reducing violence and advancing social justice.",
        aliases: ["Legs and Feet"],
      },
    ],
  },
  {
    title: "2 Foundations of a Transformational Perspective (Head)",
    module: "Module 5",
    ordered: false,
    context: "Module 5, Lesson 1 (p. 172)",
    items: [
      {
        text: "A capacity to envision conflict positively, as a natural phenomenon creating potential for constructive growth",
        clue: "Head Foundation #1 of 2 (Lederach): the positive conceptual ability to view conflict naturally as a catalyst for growth.",
        definition: "Envisioning conflict as a natural phenomenon full of constructive potential.",
      },
      {
        text: "A willingness to respond in ways that maximize this potential for positive change",
        clue: "Head Foundation #2 of 2 (Lederach): the active readiness to step in and harness conflict's potential for positive change.",
        definition: "Responding intentionally to maximize constructive transformation.",
      },
    ],
  },
  {
    title: "6 Principles of Conflict Transformation",
    module: "Module 5",
    ordered: true,
    context: "Module 5, Lesson 1 (p. 178)",
    items: [
      {
        text: "Conflict should not be regarded as an isolated event, but as an integral part of society's on-going evolution and development",
        clue: "Conflict Transformation Principle #1 of 6: views conflict not as an isolated incident but as part of ongoing social evolution.",
        definition: "Principle 1: Conflict belongs organically to society's continuous development.",
      },
      {
        text: "Conflict transformation is always a non-violent process fundamentally opposed to violent expressions of conflict",
        clue: "Conflict Transformation Principle #2 of 6: affirms transformation is strictly nonviolent and opposes violent conflict behavior.",
        definition: "Principle 2: Strictly nonviolent methodology rejecting violent expression.",
      },
      {
        text: "Conflict transformation is particularly suited for intractable conflicts where deep-rooted issues fuel protracted violence",
        clue: "Conflict Transformation Principle #3 of 6: highlights suitability for deep-rooted, stubborn, long-running conflicts.",
        definition: "Principle 3: Designed especially for intractable, protracted conflicts.",
      },
      {
        text: "Conflict transformation is a long-term, gradual and complex process addressing immediate issues and long-term personal, relational, structural, and cultural transformation",
        clue: "Conflict Transformation Principle #4 of 6: stresses a gradual, long-term journey across personal, relational, structural, and cultural layers.",
        definition: "Principle 4: Gradual multi-dimensional work across short- and long-term horizons.",
      },
      {
        text: "Tensions must be overcome first by recognizing violent resort does not serve interests, and second by seeking consensus on what and how to transform",
        clue: "Conflict Transformation Principle #5 of 6: requires rejecting violence first and then building consensus on transformation goals and methods.",
        definition: "Principle 5: Two-step tension reduction—rejecting violence and seeking shared consensus.",
      },
      {
        text: "Conflict transformation does not resort to predetermined approaches, but respects and adapts to particularities of a given setting",
        clue: "Conflict Transformation Principle #6 of 6 (final principle): rejects rigid templates in favor of tailoring approaches to local context.",
        definition: "Principle 6: Context-sensitive adaptation rather than one-size-fits-all blueprints.",
      },
    ],
  },
  {
    title: "5 Types of Transformers of Conflict (Miall, 2004 — Table 1)",
    module: "Module 5",
    ordered: true,
    context: "Module 5, Lesson 1 (pp. 180–181)",
    items: [
      {
        text: "Context transformations (change in the international or regional environment)",
        clue: "Miall (2004) Transformer #1 of 5: shifts in the broader international, geopolitical, or regional environment.",
        definition: "Changes in the surrounding global or regional backdrop altering conflict dynamics.",
        aliases: ["Context transformations"],
      },
      {
        text: "Structure transformations (asymmetric to symmetric relations, power structures, markets of violence)",
        clue: "Miall (2004) Transformer #2 of 5: transforming asymmetric power relations, institutions, and war economies.",
        definition: "Rebalancing unequal structures, institutions, and markets of violence.",
        aliases: ["Structure transformations"],
      },
      {
        text: "Actor transformations (changes of leadership, goals, intra-party change, constituencies, changing actors)",
        clue: "Miall (2004) Transformer #3 of 5: shifts in leaders, goals, internal factions, or participating stakeholders.",
        definition: "Evolution in leadership, goals, constituencies, or party makeup.",
        aliases: ["Actor transformations"],
      },
      {
        text: "Issue transformations (transcendence of contested issues, constructive compromise, de-linking or re-linking issues)",
        clue: "Miall (2004) Transformer #4 of 5: reframing, de-linking, or transcending contested topics through constructive compromise.",
        definition: "Reframing or transcending the core contested issues at stake.",
        aliases: ["Issue transformations"],
      },
      {
        text: "Personal/elite transformations (changes of perspective, heart, will, gestures of conciliation)",
        clue: "Miall (2004) Transformer #5 of 5: inner changes of heart, perspective, or conciliatory gestures among key individuals.",
        definition: "Shifts in personal outlook, will, and conciliatory gestures by leaders/elites.",
        aliases: ["Personal/elite transformations", "Personal transformations"],
      },
    ],
  },
  {
    title: "Healing and Reconciliation Outline (4 Stages + Sub-Strategies)",
    module: "Module 5",
    ordered: true,
    context: "Module 5, Lesson 2 (pp. 182–183)",
    items: [
      { text: "Physical Healing (Healing of the body)", clue: "Healing of the body.", definition: "Physical bodily recovery.", skipTermCreation: true },
      { text: "Spiritual Healing (Healing of the mind and spirit)", clue: "Healing of mind and spirit.", definition: "Inner spiritual recovery.", skipTermCreation: true },
      {
        text: "Mind Yourself (spend quiet time, reflect, learn from mistakes, be positive, know what you need)",
        clue: "Spiritual Healing sub-strategy #1 of 4: self-care practices including quiet reflection, learning from mistakes, and positivity.",
        definition: "Self-directed spiritual healing focused on reflection, learning, and self-care.",
        aliases: ["Mind Yourself"],
      },
      {
        text: "Mind Others (sympathize, talk to trusted person, consult expert, family support group, inspirational books, joyful movies)",
        clue: "Spiritual Healing sub-strategy #2 of 4: leaning on trusted people, experts, family support, and uplifting media.",
        definition: "Relational healing through empathy, trusted confidants, family, and positive media.",
        aliases: ["Mind Others"],
      },
      {
        text: "Talk to God (offer constant prayer, ask mercy/forgiveness/guidance, thank Him)",
        clue: "Spiritual Healing sub-strategy #3 of 4: vertical spiritual practice of constant prayer, seeking mercy, and giving thanks.",
        definition: "Prayerful connection with God asking mercy, guidance, and gratitude.",
        aliases: ["Talk to God"],
      },
      {
        text: "Move on (undo destructive things, value life & vulnerability, inspire others, widen perspective)",
        clue: "Spiritual Healing sub-strategy #4 of 4: forward-looking healing by undoing harm, affirming life, and inspiring others.",
        definition: "Forward-moving healing stage centered on renewal and wider perspective.",
        aliases: ["Move on"],
      },
    ],
  },
  {
    title: "4 Expressions of Humility",
    module: "Module 5",
    ordered: true,
    context: "Module 5, Lessons 2 & 3 (pp. 183, 185)",
    items: [
      {
        text: "Recognizing the hurt or brokenness",
        clue: "Expression of Humility #1 of 4: honestly seeing and acknowledging the pain or brokenness caused.",
        definition: "Step 1: Facing the reality of relational hurt or brokenness.",
      },
      {
        text: "Admitting your fault",
        clue: "Expression of Humility #2 of 4 (after recognizing hurt): owning up honestly to one's own mistake without excuses.",
        definition: "Step 2: Taking personal responsibility for one's wrongdoing.",
      },
      {
        text: "Sending the message \"I am sorry\" and \"I regret\"",
        clue: "Expression of Humility #3 of 4 (between admitting fault and forgiveness): voicing sincere apology and remorse.",
        definition: "Step 3: Communicating genuine sorrow and regret to the injured party.",
        aliases: ["I am sorry and I regret"],
      },
      {
        text: "Asking for, and granting of, forgiveness (Reconciling / Reuniting / Restoring relationship)",
        clue: "Expression of Humility #4 of 4 (final step): requesting and offering pardon so relationships reunite and heal.",
        definition: "Step 4: Seeking and extending forgiveness to reconcile and restore the bond.",
        aliases: ["Asking for and granting forgiveness"],
      },
    ],
  },
  {
    title: "5 Harmonious-Relationship Songs Suggested in Lesson 3",
    module: "Module 5",
    ordered: false,
    context: "Module 5, Lesson 3 (p. 185)",
    items: [
      {
        text: "Ebony and Ivory",
        clue: "Harmonious-relationship song #1 of 5 in Module 5 Lesson 3 (starts with 'E...', 3 words): celebrates harmony across dark and light.",
        definition: "Suggested Lesson 3 harmony song #1.",
      },
      {
        text: "What Wonderful World",
        clue: "Harmonious-relationship song #2 of 5 in Module 5 Lesson 3 (3 words, printed without 'a'): celebrates the beauty of the world.",
        definition: "Suggested Lesson 3 harmony song #2 (spelled 'What Wonderful World' in manual).",
      },
      {
        text: "If We Hold on Together",
        clue: "Harmonious-relationship song #3 of 5 in Module 5 Lesson 3 (5 words starting 'If We...'): theme of sticking together through trials.",
        definition: "Suggested Lesson 3 harmony song #3.",
      },
      {
        text: "Where is the Love",
        clue: "Harmonious-relationship song #4 of 5 in Module 5 Lesson 3 (4-word question): asks where compassion has gone in a troubled world.",
        definition: "Suggested Lesson 3 harmony song #4.",
      },
      {
        text: "What's Going on",
        clue: "Harmonious-relationship song #5 of 5 in Module 5 Lesson 3 (3-word question starting \"What's...\"): reflects on societal turmoil and peace.",
        definition: "Suggested Lesson 3 harmony song #5.",
      },
    ],
  },
  {
    title: "Key Statements / Thoughts on Violence (Lesson 8, #1–16 Highlights)",
    module: "Module 3",
    ordered: true,
    context: "Module 3, Lesson 8 (pp. 137–138)",
    items: [
      {
        text: "Intentional physically aggressive behavior against another person",
        clue: "Lesson 8 Thought on Violence (Highlight #1): defines violence strictly as deliberate bodily aggression toward someone else.",
        definition: "Behavioral definition framing violence as intentional physical aggression.",
      },
      {
        text: "Expression of physical or verbal force compelling action against one's will on pain of hurt",
        clue: "Lesson 8 Thought on Violence (Highlight #2): highlights physical or spoken coercion forcing someone against their will under threat of harm.",
        definition: "Coercive definition emphasizing physical or verbal force against personal will.",
      },
      {
        text: "Destructive power belittling, harming, or destroying dignity; greed to exploit and overpower",
        clue: "Lesson 8 Thought on Violence (Highlight #3): defines violence as destructive power fueled by greed to demean dignity and dominate.",
        definition: "Dignity-centered thought linking violence to greed, exploitation, and overpowering others.",
      },
      {
        text: "Intentional use of physical force or power causing injury, death, psychological harm, mal-development, or deprivation",
        clue: "Lesson 8 Thought on Violence (Highlight #4, WHO-style): lists five specific harms—injury, death, psychological harm, mal-development, or deprivation.",
        definition: "Comprehensive public-health framing of intentional force causing physical, mental, or developmental harm.",
      },
      {
        text: "Worldwide tool of manipulation perceived variably by psychologists and societies",
        clue: "Lesson 8 Thought on Violence (Highlight #5): calls violence a global instrument of manipulation viewed differently across disciplines and cultures.",
        definition: "Observation that violence acts as a global manipulative tool understood variably by societies.",
      },
      {
        text: "Karl Marx: Violence rooted in political/social conditions as a structural principle",
        clue: "Lesson 8 Thought on Violence (Highlight #6): names the 19th-century theorist who linked violence to political/social structures.",
        definition: "Marxist framing of violence as a structural feature embedded in political and social conditions.",
      },
      {
        text: "Anything avoidable that hinders human self-realization",
        clue: "Lesson 8 Thought on Violence (Highlight #7): broad structural definition encompassing anything preventable that blocks human fulfillment.",
        definition: "Galtung-aligned thought defining violence as any avoidable obstacle to human self-realization.",
      },
      {
        text: "Racism legitimizing harm by constructing devaluing features",
        clue: "Lesson 8 Thought on Violence (Highlight #8): explains how racial prejudice justifies abuse by inventing inferior traits in targets.",
        definition: "Insight into how racism manufactures devaluing traits to legitimize violence.",
      },
      {
        text: "Pursued as an antidote to shame or humiliation (often linked to pride/manhood)",
        clue: "Lesson 8 Thought on Violence (Highlight #9): psychological motive linking violent acts to wounded pride, masculinity, and escaping humiliation.",
        definition: "Psychological insight framing violence as a misguided attempt to erase shame or humiliation.",
      },
    ],
  },
  {
    title: "9 Differences Between Debate and Dialogue",
    module: "Module 4",
    ordered: false,
    context: "Module 4, Lesson 2 Table (p. 158)",
    items: [
      {
        text: "Debate: One right answer (you have it) vs. Dialogue: Many have pieces of the answer to craft a solution together",
        clue: "Debate vs. Dialogue Table (Row 1 — Answers): contrasts claiming sole possession of the one truth versus combining shared pieces to craft a solution.",
        definition: "Contrast on truth-holding: singular right answer (Debate) vs. shared pieces of solution (Dialogue).",
        aliases: ["One right answer vs many have pieces"],
      },
      {
        text: "Debate: Combative (other side is wrong) vs. Dialogue: Collaborative (work toward common understanding)",
        clue: "Debate vs. Dialogue Table (Row 2 — Posture): contrasts assuming the other side is wrong versus working together toward mutual understanding.",
        definition: "Contrast on posture: combative opposition (Debate) vs. collaborative understanding (Dialogue).",
        aliases: ["Combative vs Collaborative"],
      },
      {
        text: "Debate: About winning vs. Dialogue: About exploring common ground",
        clue: "Debate vs. Dialogue Table (Row 3 — Purpose): contrasts aiming for victory over an opponent versus seeking shared common ground.",
        definition: "Contrast on goal: winning (Debate) vs. exploring common ground (Dialogue).",
        aliases: ["About winning vs exploring common ground"],
      },
      {
        text: "Debate: Listening to find flaws and counterarguments vs. Dialogue: Listening to understand",
        clue: "Debate vs. Dialogue Table (Row 4 — Listening): contrasts hunting for mistakes/rebuttals versus listening purely to comprehend.",
        definition: "Contrast on listening style: finding flaws (Debate) vs. understanding (Dialogue).",
        aliases: ["Listening to find flaws vs listening to understand"],
      },
      {
        text: "Debate: Defending assumptions as truths vs. Dialogue: Revealing assumptions for reevaluation",
        clue: "Debate vs. Dialogue Table (Row 5 — Assumptions): contrasts guarding preconceptions as fixed fact versus exposing them for honest review.",
        definition: "Contrast on assumptions: defending truths (Debate) vs. reevaluating assumptions (Dialogue).",
        aliases: ["Defending assumptions vs revealing assumptions"],
      },
      {
        text: "Debate: Critiquing the other side's position vs. Dialogue: Re-examining all positions",
        clue: "Debate vs. Dialogue Table (Row 6 — Positions): contrasts attacking only the rival's view versus scrutinizing every position including one's own.",
        definition: "Contrast on critique: judging the opponent (Debate) vs. re-examining all positions (Dialogue).",
        aliases: ["Critiquing other side vs re-examining all positions"],
      },
      {
        text: "Debate: Defending own view against all others vs. Dialogue: Admitting others' thinking can improve own",
        clue: "Debate vs. Dialogue Table (Row 7 — Stance): contrasts shielding your view against all critics versus welcoming others' insights to improve yours.",
        definition: "Contrast on openness: defending own view (Debate) vs. letting others improve one's thinking (Dialogue).",
        aliases: ["Defending own view vs admitting others can improve own"],
      },
      {
        text: "Debate: Searching for flaws and weakness vs. Dialogue: Searching for strengths and values in other's position",
        clue: "Debate vs. Dialogue Table (Row 8 — Focus): contrasts hunting for defects versus actively seeking worth and strengths in the partner's view.",
        definition: "Contrast on focus: finding weakness (Debate) vs. finding strength and value (Dialogue).",
        aliases: ["Searching for flaws vs searching for strengths"],
      },
      {
        text: "Debate: Seeking a vote or ratification vs. Dialogue: Discovering options, not seeking closure",
        clue: "Debate vs. Dialogue Table (Row 9 — Outcome): contrasts pushing for a final vote/win versus keeping inquiry open to discover fresh options.",
        definition: "Contrast on closure: seeking ratification (Debate) vs. keeping options open (Dialogue).",
        aliases: ["Seeking a vote vs discovering options"],
      },
    ],
  },
  {
    title: "4 Caveats to Keep in Mind in Active Listening",
    module: "Module 4",
    ordered: true,
    context: "Module 4, Lesson 3 (p. 161)",
    items: [
      {
        text: "When overused, active listening can be irritating",
        clue: "Active Listening Caveat #1 of 4: warns that mechanical or excessive paraphrasing can annoy the speaker.",
        definition: "Caveat 1: Overusing active-listening techniques can feel robotic or irritating.",
      },
      {
        text: "Difficult in cross-cultural situations with divergent perceptions of content and emotion",
        clue: "Active Listening Caveat #2 of 4: warns that different cultural norms reshape how words and feelings are interpreted.",
        definition: "Caveat 2: Cross-cultural differences complicate interpretation of content and emotion.",
      },
      {
        text: "Both listener and speaker communicate verbally and non-verbally at all times",
        clue: "Active Listening Caveat #3 of 4: reminds listeners that body language and facial expressions speak continuously even when silent.",
        definition: "Caveat 3: Both parties send constant verbal and nonverbal signals throughout interaction.",
      },
      {
        text: "Don't be afraid of silence—maybe the speaker needs to reflect on what was discussed",
        clue: "Active Listening Caveat #4 of 4 (final caveat): urges comfort with quiet pauses so the speaker has room to think.",
        definition: "Caveat 4: Respect conversational silence as thinking time for the speaker.",
      },
    ],
  },
  {
    title: "Healing Strategy — Mind Yourself (5 Ways)",
    module: "Module 5",
    ordered: true,
    context: "Module 5, Lesson 2 (p. 182)",
    items: [
      {
        text: "Spend a quiet time",
        clue: "Mind Yourself Healing Step #1 of 5: stepping away into stillness and solitude to calm the mind.",
        definition: "Way 1: Carving out peaceful quiet time for inner stillness.",
      },
      {
        text: "Reflect on what happened",
        clue: "Mind Yourself Healing Step #2 of 5 (between quiet time and learning): looking back thoughtfully at the conflict events.",
        definition: "Way 2: Reviewing the experience calmly to understand what transpired.",
      },
      {
        text: "Learn from your mistakes",
        clue: "Mind Yourself Healing Step #3 of 5 (middle step): extracting personal growth lessons from where you fell short.",
        definition: "Way 3: Turning past errors into wisdom for better future conduct.",
      },
      {
        text: "Be positive-beautiful-healthy-joyful",
        clue: "Mind Yourself Healing Step #4 of 5: cultivating four uplifting personal qualities (optimism, inner beauty, health, and joy).",
        definition: "Way 4: Nurturing a positive, healthy, and joyful inner disposition.",
      },
      {
        text: "Know what you need",
        clue: "Mind Yourself Healing Step #5 of 5 (final step): clarifying your genuine emotional and practical requirements for recovery.",
        definition: "Way 5: Identifying your own real needs for healing.",
      },
    ],
  },
  {
    title: "Healing Strategy — Mind Others (6 Ways)",
    module: "Module 5",
    ordered: true,
    context: "Module 5, Lesson 2 (p. 182)",
    items: [
      {
        text: "Sympathize with other's feelings",
        clue: "Mind Others Healing Step #1 of 6: stepping into compassion for what the other person is enduring emotionally.",
        definition: "Way 1: Extending genuine sympathy toward others' feelings.",
      },
      {
        text: "Talk to someone you trust and who is encouraging",
        clue: "Mind Others Healing Step #2 of 6: opening up in confidence to a supportive, uplifting confidant.",
        definition: "Way 2: Sharing your burdens with a trusted, encouraging person.",
      },
      {
        text: "Discuss your present condition with an expert",
        clue: "Mind Others Healing Step #3 of 6: seeking professional guidance from a counselor, healer, or specialist.",
        definition: "Way 3: Consulting a qualified expert regarding your current healing needs.",
      },
      {
        text: "Recognize the need of a support group such as your family",
        clue: "Mind Others Healing Step #4 of 6: relying on a close circle of kin and supportive community.",
        definition: "Way 4: Embracing family or community support groups during recovery.",
      },
      {
        text: "Read inspirational books",
        clue: "Mind Others Healing Step #5 of 6: nourishing the spirit with uplifting written wisdom and literature.",
        definition: "Way 5: Drawing strength and perspective from inspirational reading.",
      },
      {
        text: "Watch joyful movies",
        clue: "Mind Others Healing Step #6 of 6 (final step): lifting spirits through lighthearted, joyful films.",
        definition: "Way 6: Restoring joy and emotional relief by watching uplifting films.",
      },
    ],
  },
  {
    title: "Healing Strategy — Talk to God (3 Ways) & Move On (4 Ways)",
    module: "Module 5",
    ordered: true,
    context: "Module 5, Lesson 2 (pp. 182–183)",
    items: [
      {
        text: "Offer constant prayer to God",
        clue: "Talk to God Step #1 of 3: maintaining steady, ongoing communication with the Creator through prayer.",
        definition: "Talk to God (1/3): Sustaining continual prayer.",
      },
      {
        text: "Ask mercy, forgiveness, and guidance",
        clue: "Talk to God Step #2 of 3: petitioning God humbly for three spiritual gifts (compassion, pardon, and direction).",
        definition: "Talk to God (2/3): Seeking divine mercy, forgiveness, and guidance.",
      },
      {
        text: "Thank Him",
        clue: "Talk to God Step #3 of 3: expressing sincere gratitude to God regardless of past hardship.",
        definition: "Talk to God (3/3): Offering heartfelt thanksgiving.",
      },
      {
        text: "Undo the things that destroy a relationship",
        clue: "Move On Step #1 of 4: actively reversing harmful habits, grudges, or actions that damage bonds.",
        definition: "Move On (1/4): Dismantling behaviors that erode relationships.",
      },
      {
        text: "Value life and affirm its vulnerability",
        clue: "Move On Step #2 of 4: cherishing human existence while humbly accepting its fragility.",
        definition: "Move On (2/4): Honoring the preciousness and fragility of life.",
      },
      {
        text: "Inspire others",
        clue: "Move On Step #3 of 4: letting your own recovery encourage and uplift people around you.",
        definition: "Move On (3/4): Turning personal healing into encouragement for others.",
      },
      {
        text: "Widen your perspective",
        clue: "Move On Step #4 of 4 (final step): broadening one's outlook beyond past injury toward a bigger future.",
        definition: "Move On (4/4): Expanding one's worldview beyond the wound.",
      },
    ],
  },
];

function buildFpe101Deck(): StudyDeck {
  const terms: StudyTerm[] = RAW_TERMS.map((t, idx) => ({
    id: `fpe101-term-${idx + 1}`,
    term: t.term,
    category: t.category,
    module: t.module,
    definition: t.definition,
    clue: t.clue,
    aliases: t.aliases,
    listGroup: t.listGroup,
    sourceExcerpt: t.sourceExcerpt,
    mastery: "unstudied",
    correctCount: 0,
    attemptCount: 0,
  }));

  const termLookup = new Map<string, StudyTerm>();
  terms.forEach((t) => {
    termLookup.set(t.term.toLowerCase(), t);
    t.aliases?.forEach((a) => {
      if (!termLookup.has(a.toLowerCase())) {
        termLookup.set(a.toLowerCase(), t);
      }
    });
  });

  const seenKeys = new Set(terms.map((t) => t.term.toLowerCase()));

  const enumerationLists: EnumerationList[] = RAW_LISTS.map((l, listIdx) => {
    l.items.forEach((item, itemIdx) => {
      const normalized = item.text.toLowerCase();
      if (item.skipTermCreation) {
        // Attach parent listGroup to matching canonical RAW_TERMS item if not already set
        const matched =
          termLookup.get(normalized) ||
          termLookup.get(normalized.replace(/\s*\(.*?\)\s*/g, "").trim());
        if (matched && !matched.listGroup) {
          matched.listGroup = l.title;
        }
        return;
      }

      if (!seenKeys.has(normalized)) {
        seenKeys.add(normalized);
        terms.push({
          id: `fpe101-list-${listIdx + 1}-item-${itemIdx + 1}`,
          term: item.text,
          category: "list_item",
          module: l.module,
          listGroup: l.title,
          definition: item.definition,
          clue: item.clue,
          aliases: item.aliases,
          sourceExcerpt: l.context,
          mastery: "unstudied",
          correctCount: 0,
          attemptCount: 0,
        });
      }
    });

    return {
      id: `fpe101-enum-${listIdx + 1}`,
      title: l.title,
      module: l.module,
      ordered: l.ordered,
      items: l.items.map((item) => item.text),
      context: l.context,
      mastery: "unstudied",
      correctCount: 0,
      attemptCount: 0,
    };
  });

  return {
    id: "fpe101-modules-3-to-5",
    deckTitle: "FPE 101: Fundamentals of Peace Education (Modules 3–5)",
    scopeSummary: "Modules 3 to 5 (Understanding Conflict & Violence, Resolving Conflict, Conflict Transformation)",
    sourceFileName: "Module for FPE 101 (2).pdf",
    createdAt: "2026-12-09T00:00:00.000Z",
    isSample: false,
    modulesFound: ["Module 3", "Module 4", "Module 5"],
    terms,
    enumerationLists,
  };
}

export const FPE101_DECK: StudyDeck = buildFpe101Deck();
