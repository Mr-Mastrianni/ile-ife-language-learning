import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export interface Flashcard {
  id: string;
  yoruba: string;
  english: string;
}

export const GREETINGS = [
  { yoruba: "Ẹ k'áàárọ̀", english: 'Good morning!', context: 'Morning' },
  { yoruba: "Ẹ k'asán", english: 'Good afternoon!', context: 'Afternoon' },
  { yoruba: "Ẹ k'aalẹ́", english: 'Good evening!', context: 'Evening' },
  { yoruba: "Ẹ k'ábọ̀", english: 'Welcome!', context: 'Greeting someone' },
  { yoruba: 'Báwo', english: 'Hi!', context: 'Informal' },
  { yoruba: 'Báwo ni?', english: 'How are you?', context: 'General' },
  { yoruba: 'Báwo ni Ọ̀rẹ́ mi', english: 'Hello my friend!', context: 'Friendly' },
  { yoruba: 'Báwo lówà', english: 'How are you?', context: 'Friendly' },
  { yoruba: 'Báwo lára', english: 'How are you?', context: 'Polite' },
  { yoruba: 'Báwo ni iṣẹ́', english: 'How is work?', context: 'Work' },
  { yoruba: 'Báwo ni alẹ́ rẹ', english: 'How was your night?', context: 'Morning inquiry' },
  { yoruba: 'Ṣé o sún dáadáa', english: 'Hope you slept well', context: 'Morning inquiry' },
  { yoruba: 'Ṣé dáadáa lo jí', english: 'Did you wake up well?', context: 'Morning inquiry' },
  { yoruba: 'Ẹ kú íkàlẹ́', english: 'Greeting to those seated', context: 'Respectful' },
  { yoruba: 'Ẹ kú jókòó', english: 'Greeting to those seated', context: 'Respectful' },
  { yoruba: 'Ẹ kú iṣẹ́', english: 'Greeting to those working', context: 'Respectful' },
  { yoruba: 'Aboru Aboye Abosise', english: 'May all your offerings to the orisha be accepted and you live long.', context: 'Traditional/Religious greeting' },
  { yoruba: 'Ogbo ato asure iworiwofun', english: 'You will live long and Ifa will bless you in every ramification', context: 'Traditional/Religious response' },
];

export const PHRASES = [
  { yoruba: 'Mo wà dáadáa', english: "I'm fine", context: 'Response' },
  { yoruba: 'Mò ń wá dadá, Ẹṣé', english: "I'm fine, thank you!", context: 'Response' },
  { yoruba: 'Ìwọ náà ńkọ́', english: 'And you?', context: 'Friendly response' },
  { yoruba: 'Ìwọ ńkọ́', english: 'And you?', context: 'Polite response' },
  { yoruba: 'Ó dá', english: 'Good', context: 'General' },
  { yoruba: 'Kò fì bẹ́ dá', english: 'Not so good', context: 'General' },
  { yoruba: 'Ọpẹ́ tí mo tí rí ẹ', english: 'Long time no see', context: 'General' },
  { yoruba: "Mò ń ṣ'árò ẹ", english: 'I missed you', context: 'General' },
  { yoruba: 'Kíni tuntun', english: "What's new?", context: 'General' },
  { yoruba: 'Kòsí tuntun', english: 'Nothing new', context: 'General' },
  { yoruba: 'Ẹṣé gan', english: 'Thank you (very much)!', context: 'Gratitude' },
  { yoruba: "Kò t'ọpẹ́", english: "You're welcome!", context: 'Response to thanks' },
  { yoruba: 'Inú mi dùn', english: 'My pleasure', context: 'General' },
  { yoruba: 'Wọlé wá', english: 'Come in!', context: 'Invitation' },
  { yoruba: "Ẹ f'ọkàn balẹ̀, Ilé lẹwà", english: 'Make yourself at home!', context: 'Invitation' },
  { yoruba: 'Pẹ̀lẹ́', english: 'Sorry', context: 'Empathy/Apology' },
  { yoruba: 'Jọ̀wọ́/Jọ̀ọ́', english: 'Please', context: 'Polite' },
  { yoruba: 'Má bínú', english: "Don't be angry", context: 'General' },
  { yoruba: 'Ó ti sú mi', english: "I'm tired", context: 'General' },
  { yoruba: 'Ó rẹ̀ mí', english: "I'm weak", context: 'General' },
  { yoruba: 'Ara mi ò yá', english: "I'm sick", context: 'General' },
  { yoruba: 'Ó wọ́n', english: "It's expensive", context: 'General' },
  { yoruba: 'òjò ń rọ̀', english: "It's raining", context: 'General' },
  { yoruba: 'Orúkọ mi ni "Ben"', english: 'My name is "Ben"', context: 'Introduction' },
  { yoruba: 'Inú mi dùn láti mọ̀ ọ́', english: "I'm pleased to meet you", context: 'Introduction' },
  { yoruba: 'Dáadáa ni, o ṣẹun, ìwọ ńkọ́?', english: 'Fine, thanks, and you?', context: 'Response' },
  { yoruba: 'mo fẹ́ oúnjẹ', english: 'I want food', context: 'General' },
  { yoruba: 'Mo fẹ́ràn rẹ', english: 'I like you', context: 'General' },
  { yoruba: 'Gbà mí gbọ́', english: 'Believe me', context: 'General' },
  { yoruba: 'Ó dáa', english: "It's okay", context: 'General' },
  { yoruba: 'Pè mí padà', english: 'Call me back', context: 'General' },
  { yoruba: 'Ó máa ń gba àsìkò', english: 'It takes time', context: 'General' },
  { yoruba: 'Ràn mí lọ́wọ́', english: 'Give me a hand', context: 'General' },
  { yoruba: 'Rárá, mi ò fẹ́', english: "No, I don't want", context: 'General' },
  { yoruba: 'Kò yé mi', english: 'I do not understand', context: 'General' },
  { yoruba: 'Màá rí ẹ lọ́la', english: 'I will see you tomorrow', context: 'Farewell' },
  { yoruba: 'Èló ni?', english: 'How much is it?', context: 'Shopping' },
  { yoruba: 'Ọmọ ọdún mélòó ni ọ́?', english: 'How old are you?', context: 'Inquiry' },
  { yoruba: 'A máa ríra lọ́la', english: 'We will see tomorrow', context: 'Farewell' },
  { yoruba: 'Mo gbà', english: 'I agree', context: 'General' },
  { yoruba: 'Mò kọ̀ / Mi ò gbà', english: 'I decline', context: 'General' },
  { yoruba: 'Kí lo rò?', english: 'What do you think?', context: 'Inquiry' },
  { yoruba: 'Kí lo fẹ́ ṣe?', english: 'What do you want to do?', context: 'Inquiry' },
  { yoruba: 'Má bínú, mi ò lè ṣèyẹn', english: "Sorry, I can't do that", context: 'General' },
  { yoruba: 'Kí ló ń ṣẹlẹ̀?', english: "What's going on?", context: 'Inquiry' },
  { yoruba: 'Ṣé kò sí wàhálà?', english: 'Is everything okay?', context: 'Inquiry' },
  { yoruba: 'Ibo lo ti wá?', english: 'Where are you from?', context: 'Inquiry' },
  { yoruba: 'Mi ò mọ̀', english: 'I have no idea', context: 'General' },
  { yoruba: 'Gbádùn ara ẹ', english: 'Enjoy yourself', context: 'General' },
  { yoruba: 'Tẹ̀lé mi', english: 'Follow me', context: 'General' },
  { yoruba: 'Mò wà nílé', english: "I'm at home", context: 'General' },
];

export const FAREWELLS = [
  { yoruba: 'Ó dàbò', english: 'Goodbye', context: 'Farewell' },
  { yoruba: "Ó d'ìgbà", english: 'Have a nice day!', context: 'Farewell' },
  { yoruba: "Ó d'árọ̀", english: 'Good night!', context: 'Farewell' },
  { yoruba: "Ó d'árọ̀ kòsí lá àlá tó dá", english: 'Good night and sweet dreams!', context: 'Farewell' },
];

export const GREETING_FORMULA = {
  prefix: 'Ẹ',
  verb: 'Kú',
  times: [
    { time: 'Àárọ̀', greeting: "Ẹ k'áàárọ̀", label: 'Morning' },
    { time: 'Ọ̀sán', greeting: "Ẹ k'asán", label: 'Afternoon' },
    { time: 'Ìrọ̀lẹ́', greeting: 'Ẹ kú ìrọ̀lẹ́', label: 'Evening' },
    { time: 'Alẹ́', greeting: "Ẹ k'aalẹ́", label: 'Night' },
  ]
};

export const NUMBERS = [
  { yoruba: 'Ení', english: 'One' },
  { yoruba: 'Èjì', english: 'Two' },
  { yoruba: 'Ẹ̀ta', english: 'Three' },
  { yoruba: 'Ẹ̀rin', english: 'Four' },
  { yoruba: 'Àrún', english: 'Five' },
  { yoruba: 'Ẹ̀fà', english: 'Six' },
  { yoruba: 'Èje', english: 'Seven' },
  { yoruba: 'Ẹ̀jọ', english: 'Eight' },
  { yoruba: 'Ẹ̀sán', english: 'Nine' },
  { yoruba: 'Ẹ̀wá', english: 'Ten' },
  { yoruba: 'Ọ̀kanlá', english: 'Eleven' },
  { yoruba: 'Èjìlá', english: 'Twelve' },
  { yoruba: 'Ẹ̀tàlá', english: 'Thirteen' },
  { yoruba: 'Ẹ̀rìnlá', english: 'Fourteen' },
  { yoruba: 'Ẹ̀ẹ́dógún', english: 'Fifteen' },
  { yoruba: 'Ẹ̀rìndínlógún', english: 'Sixteen' },
  { yoruba: 'Ẹ̀tàdínlógún', english: 'Seventeen' },
  { yoruba: 'Èjìdínlógún', english: 'Eighteen' },
  { yoruba: 'Ọ̀kàndínlógún', english: 'Nineteen' },
  { yoruba: 'Ògún', english: 'Twenty' },
  { yoruba: 'Ọ̀kanlélògún', english: 'Twenty-one' },
  { yoruba: 'Èjìlélògún', english: 'Twenty-two' },
  { yoruba: 'Ẹ̀tàlélògún', english: 'Twenty-three' },
  { yoruba: 'Òjìlélògún', english: 'Twenty-four' },
  { yoruba: 'Ẹ̀ẹ́dógúnlélògún', english: 'Twenty-five' },
  { yoruba: 'Òkàndínlójì', english: 'Twenty-six' },
  { yoruba: 'Èjìdínlójì', english: 'Twenty-seven' },
  { yoruba: 'Ẹ̀tàdínlójì', english: 'Twenty-eight' },
  { yoruba: 'Ẹ̀rìndínlójì', english: 'Twenty-nine' },
  { yoruba: 'Ọ̀gbọ̀n', english: 'Thirty' },
  { yoruba: 'Òjì', english: 'Forty' },
  { yoruba: 'Àádọ́ta', english: 'Fifty' },
  { yoruba: 'Ògọ́ta', english: 'Sixty' },
  { yoruba: 'Àádọ́rin', english: 'Seventy' },
  { yoruba: 'Ògọ́rin', english: 'Eighty' },
  { yoruba: 'Àádọ́rún', english: 'Ninety' },
  { yoruba: 'Ògọ́rún', english: 'One Hundred' },
];

export const NOUN_CLASSES = [
  {
    class: 'Humans (Singular)',
    pronoun: 'Ó',
    example: 'Olùkọ́ (Teacher)',
    usage: 'Ó ń kọ́ni (He/She is teaching)'
  },
  {
    class: 'Humans (Plural/Respectful)',
    pronoun: 'Wọ́n',
    example: 'Àwọn olùkọ́ (Teachers)',
    usage: 'Wọ́n ń kọ́ni (They are teaching)'
  },
  {
    class: 'Non-Humans / Objects',
    pronoun: 'Ó',
    example: 'Ajá (Dog)',
    usage: 'Ó ń bọ́ (It is barking)'
  }
];

export const THREE_LETTER_WORDS: Flashcard[] = [
  { id: 't1', yoruba: 'Ọṣẹ', english: 'Soap' },
  { id: 't2', yoruba: 'Ọjà', english: 'Market' },
  { id: 't3', yoruba: 'Ẹfọ́', english: 'Vegetables' },
  { id: 't4', yoruba: 'Ilá', english: 'Okro' },
  { id: 't5', yoruba: 'Igi', english: 'Tree' },
  { id: 't6', yoruba: 'Ewé', english: 'Leaf' },
  { id: 't7', yoruba: 'Aṣọ', english: 'Fabric' },
  { id: 't8', yoruba: 'Ajá', english: 'Dog' },
  { id: 't9', yoruba: 'Ara', english: 'Body' },
  { id: 't10', yoruba: 'Ìgò', english: 'Bottle' },
  { id: 't11', yoruba: 'Ìṣó', english: 'Nail' },
  { id: 't12', yoruba: 'Owó', english: 'Money' },
];

export const SHOPPING_PHRASES: Flashcard[] = [
  { id: 's1', yoruba: 'Mo fẹ́ ra ẹja', english: 'I want to buy fish' },
  { id: 's2', yoruba: 'Ṣé ẹ ní búrẹ́dì?', english: 'Do you have Bread?' },
  { id: 's3', yoruba: 'Èló ni?', english: 'How much is it?' },
  { id: 's4', yoruba: 'Ó wọ́n o', english: "It's expensive o" },
  { id: 's5', yoruba: 'Fún mi ní ìrẹsì', english: 'Give me rice' },
  { id: 's6', yoruba: 'Jọ̀ọ́ fún mi ní méjì', english: 'Please give me two' },
  { id: 's7', yoruba: 'Mélòó?', english: 'How many?' },
  { id: 's8', yoruba: 'Mo fẹ́ ìyẹn', english: 'I want that' },
  { id: 's9', yoruba: 'Mo fẹ́ èyí', english: 'I want this' },
  { id: 's10', yoruba: 'Èló ni jálẹ̀', english: 'How much is the last price?' },
];
export const ELEMENTS_UNIVERSE_WORDS: Flashcard[] = [
  { id: 'e1', yoruba: 'Òṣùpá', english: 'Moon' },
  { id: 'e2', yoruba: 'Òòrùn', english: 'Sun' },
  { id: 'e3', yoruba: 'Òfurufú', english: 'Sky' },
  { id: 'e4', yoruba: 'Ayé', english: 'World' },
  { id: 'e5', yoruba: 'Omi', english: 'Water' },
  { id: 'e6', yoruba: 'Iná', english: 'Fire' },
  { id: 'e7', yoruba: 'Afẹ́fẹ́', english: 'Air' },
  { id: 'e8', yoruba: 'Ilẹ̀', english: 'Earth' },
];

export const CONCEPTS = [
  {
    title: 'Same sentence. Different meanings.',
    description: 'In Yoruba, small changes in tone or letters can completely change the meaning of a sentence.',
    examples: [
      { yoruba: 'Ibo lo wà?', english: 'Where are you?' },
      { yoruba: 'Ibo ló wà?', english: 'Where is it?' },
      { yoruba: 'Ibo ló n wà?', english: 'Where are they?' },
      { yoruba: 'Ibo ló n wá?', english: 'Where are they looking for?' },
    ]
  }
];

export const ANIMALS: Flashcard[] = [
  { id: 'a1', yoruba: 'Ajá', english: 'Dog' },
  { id: 'a2', yoruba: 'Ológbò', english: 'Cat' },
  { id: 'a3', yoruba: 'Ẹran', english: 'Goat' },
  { id: 'a4', yoruba: 'Màlúù', english: 'Cow' },
  { id: 'a5', yoruba: 'Adìẹ', english: 'Chicken' },
  { id: 'a6', yoruba: 'Ẹja', english: 'Fish' },
  { id: 'a7', yoruba: 'Erin', english: 'Elephant' },
  { id: 'a8', yoruba: 'Kìnìún', english: 'Lion' },
];

export const BODY_PARTS: Flashcard[] = [
  { id: 'b1', yoruba: 'Orí', english: 'Head' },
  { id: 'b2', yoruba: 'Ojú', english: 'Eye' },
  { id: 'b3', yoruba: 'Imú', english: 'Nose' },
  { id: 'b4', yoruba: 'Ẹnu', english: 'Mouth' },
  { id: 'b5', yoruba: 'Etí', english: 'Ear' },
  { id: 'b6', yoruba: 'Ọwọ́', english: 'Hand' },
  { id: 'b7', yoruba: 'Ẹsẹ̀', english: 'Leg' },
  { id: 'b8', yoruba: 'Inú', english: 'Stomach' },
];

export const FOOD_DRINK: Flashcard[] = [
  { id: 'f1', yoruba: 'Omi', english: 'Water' },
  { id: 'f2', yoruba: 'Oúnjẹ', english: 'Food' },
  { id: 'f3', yoruba: 'Ìrẹsì', english: 'Rice' },
  { id: 'f4', yoruba: 'Ẹ̀wà', english: 'Beans' },
  { id: 'f5', yoruba: 'Iṣu', english: 'Yam' },
  { id: 'f6', yoruba: 'Ọ̀gẹ̀dẹ̀', english: 'Plantain' },
  { id: 'f7', yoruba: 'Ẹyin', english: 'Egg' },
  { id: 'f8', yoruba: 'Wàrà', english: 'Milk' },
];

export const GRAMMAR_QUIZ: Flashcard[] = [
  { id: 'g1', yoruba: 'Prefix for respectful greetings', english: 'Ẹ' },
  { id: 'g2', yoruba: 'Verb used in greetings', english: 'Kú' },
  { id: 'g3', yoruba: 'Pronoun for Humans (Singular)', english: 'Ó' },
  { id: 'g4', yoruba: 'Pronoun for Humans (Plural/Respectful)', english: 'Wọ́n' },
  { id: 'g5', yoruba: 'Pronoun for Non-Humans / Objects', english: 'Ó' },
  { id: 'g6', yoruba: 'Greeting for Morning (Àárọ̀)', english: "Ẹ k'áàárọ̀" },
  { id: 'g7', yoruba: 'Greeting for Afternoon (Ọ̀sán)', english: "Ẹ k'asán" },
  { id: 'g8', yoruba: 'Greeting for Evening (Ìrọ̀lẹ́)', english: 'Ẹ kú ìrọ̀lẹ́' },
  { id: 'g9', yoruba: 'Greeting for Night (Alẹ́)', english: "Ẹ k'aalẹ́" },
];

export const ALPHABET = [
  { letter: 'A a', name: 'a', ipa: '[ä]' },
  { letter: 'B b', name: 'bi', ipa: '[b]' },
  { letter: 'D d', name: 'di', ipa: '[d]' },
  { letter: 'E e', name: 'e', ipa: '[e]' },
  { letter: 'Ẹ ẹ', name: 'ẹ', ipa: '[ɛ]' },
  { letter: 'F f', name: 'fi', ipa: '[f]' },
  { letter: 'G g', name: 'gi', ipa: '[g]' },
  { letter: 'Gb gb', name: 'gbi', ipa: '[gb]' },
  { letter: 'H h', name: 'hi', ipa: '[h]' },
  { letter: 'I i', name: 'i', ipa: '[i]' },
  { letter: 'J j', name: 'ji', ipa: '[dʒ]' },
  { letter: 'K k', name: 'ki', ipa: '[k]' },
  { letter: 'L l', name: 'li', ipa: '[l]' },
  { letter: 'M m', name: 'mi', ipa: '[m]' },
  { letter: 'N n', name: 'ni', ipa: '[ŋ/n]' },
  { letter: 'O o', name: 'o', ipa: '[o]' },
  { letter: 'Ọ ọ', name: 'ọ', ipa: '[ɔ]' },
  { letter: 'P p', name: 'pi', ipa: '[kp/p]' },
  { letter: 'R r', name: 'ri', ipa: '[ɾ/ɹ]' },
  { letter: 'S s', name: 'si', ipa: '[s]' },
  { letter: 'Ṣ ṣ', name: 'ṣi', ipa: '[ʃ]' },
  { letter: 'T t', name: 'ti', ipa: '[t]' },
  { letter: 'U u', name: 'u', ipa: '[u]' },
  { letter: 'W w', name: 'wi', ipa: '[w]' },
  { letter: 'Y y', name: 'yi', ipa: '[j]' },
];

export const NASAL_VOWELS = [
  { letter: 'an', ipa: '[ã]' },
  { letter: 'ẹn', ipa: '[ɛ̃]' },
  { letter: 'in', ipa: '[ĩ]' },
  { letter: 'ọn', ipa: '[ɔ̃]' },
  { letter: 'un', ipa: '[ũ]' },
];

export const TONE_MARKS = [
  { mark: 'á', name: 'high tone' },
  { mark: 'a/ā', name: 'mid tone' },
  { mark: 'à', name: 'low tone' },
];

export const ORISHAS: Flashcard[] = [
  { id: 'o1', yoruba: 'Olódùmarè', english: 'The Supreme Being, Creator of all' },
  { id: 'o2', yoruba: 'Ọbàtálá', english: 'Orisha of Creation, Purity, and Wisdom' },
  { id: 'o3', yoruba: 'Ọ̀rúnmìlà', english: 'Orisha of Wisdom, Knowledge, and Divination' },
  { id: 'o4', yoruba: 'Èṣù', english: 'Orisha of the Crossroads, Messenger, and Choice' },
  { id: 'o5', yoruba: 'Ògún', english: 'Orisha of Iron, War, and Technology' },
  { id: 'o6', yoruba: 'Ṣàngó', english: 'Orisha of Thunder, Lightning, and Justice' },
  { id: 'o7', yoruba: 'Ọ̀ṣun', english: 'Orisha of Love, Beauty, Fertility, and Fresh Water' },
  { id: 'o8', yoruba: 'Yemọja', english: 'Orisha of the Ocean, Motherhood, and Protection' },
  { id: 'o9', yoruba: 'Ọya', english: 'Orisha of Winds, Storms, and Transformation' },
  { id: 'o10', yoruba: 'Ọ̀ṣọ́ọ̀sì', english: 'Orisha of the Hunt, Justice, and Focus' },
  { id: 'o11', yoruba: 'Babalú Ayé', english: 'Orisha of Healing, Earth, and Disease' },
  { id: 'o12', yoruba: 'Ọ̀sanyìn', english: 'Orisha of Herbs, Medicine, and Nature' },
];

export const FLASHCARDS: Flashcard[] = [
  { id: '1', yoruba: 'Ilé', english: 'House' },
  { id: '2', yoruba: 'Ọmọ', english: 'Child' },
  { id: '3', yoruba: 'Bàbá', english: 'Father' },
  { id: '4', yoruba: 'Ìyá', english: 'Mother' },
  { id: '5', yoruba: 'Ìwé', english: 'Book' },
  { id: '6', yoruba: 'Ọ̀rẹ́', english: 'Friend' },
  { id: '7', yoruba: 'Ìfẹ́', english: 'Love' },
  { id: '8', yoruba: 'Àlàáfíà', english: 'Peace' },
  { id: '9', yoruba: 'Ayọ̀', english: 'Joy' },
  { id: '10', yoruba: 'Òpópónà', english: 'Road' },
  { id: '11', yoruba: 'Ọkọ̀', english: 'Car' },
  { id: '12', yoruba: 'Iṣẹ́', english: 'Work' },
];
