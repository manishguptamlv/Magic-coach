import { MagicTrick } from '../types';

export const PREPOPULATED_TRICKS: MagicTrick[] = [
  {
    id: '1',
    title: 'Coin Vanish',
    description: 'Make a coin disappear right before their eyes using a simple sleight of hand.',
    difficulty: 'Beginner',
    requiredItems: ['A coin'],
    setup: 'No setup required.',
    performanceSteps: [
      'Hold the coin in your right hand between your thumb and index finger.',
      'Pretend to grab the coin with your left hand, but actually let it drop into your right palm (the French Drop).',
      'Close your left hand into a fist as if holding the coin.',
      'Blow on your left hand, open it slowly, and show that the coin has vanished.'
    ],
    secretMethod: 'The French Drop: You never actually transfer the coin. It remains hidden in your right hand.',
    presentationTips: 'Keep your eyes on the hand that supposedly has the coin. Your audience will look where you look.',
    iconName: 'Coins'
  },
  {
    id: '2',
    title: 'Rubber Band Jump',
    description: 'A rubber band magically jumps from your index and middle fingers to your ring and pinky fingers.',
    difficulty: 'Beginner',
    requiredItems: ['One rubber band'],
    setup: 'Place the rubber band around your index and middle fingers.',
    performanceSteps: [
      'Show the audience the rubber band on your two fingers.',
      'Pull the rubber band towards you, stretching it.',
      'Fold all four fingers into the stretched rubber band and close your hand into a fist.',
      'When you open your hand, the rubber band will snap over to your ring and pinky fingers.'
    ],
    secretMethod: 'By folding all fingers into the band, opening the hand naturally forces the band to slide onto the other two fingers.',
    presentationTips: 'Do it quickly and act surprised when it jumps.',
    iconName: 'Activity'
  },
  {
    id: '3',
    title: 'Floating Card',
    description: 'Make a playing card appear to float between your hands.',
    difficulty: 'Intermediate',
    requiredItems: ['A playing card', 'Clear tape', 'Invisible thread or fine dark hair'],
    setup: 'Tape one end of the thread to the back of the card and the other end to a button on your shirt.',
    performanceSteps: [
      'Hold the card in front of you.',
      'Slowly move your hands away from the card, keeping tension on the thread.',
      'Move your hands around the card to prove there are no strings attached.'
    ],
    secretMethod: 'The invisible thread supports the card. Moving your body slightly controls the height.',
    presentationTips: 'Dim lighting helps hide the thread. Practice in a mirror to ensure the thread is truly invisible.',
    iconName: 'Layers'
  },
  {
    id: '4',
    title: 'Mind Reading Number',
    description: 'Predict the final number after a series of mathematical operations.',
    difficulty: 'Beginner',
    requiredItems: ['Paper', 'Pen'],
    setup: 'Write the number 3 on a piece of paper and fold it up.',
    performanceSteps: [
      'Ask a volunteer to think of a number between 1 and 10.',
      'Tell them to multiply it by 2.',
      'Add 6 to the result.',
      'Divide that number by 2.',
      'Subtract their original number from the current number.',
      'Reveal your folded paper with the number 3.'
    ],
    secretMethod: 'The math formula (((2x + 6) / 2) - x) always equals 3, regardless of the starting number.',
    presentationTips: 'Act as if you are struggling to read their mind before revealing the prediction.',
    iconName: 'Brain'
  },
  {
    id: '5',
    title: 'Invisible Deck',
    description: 'A spectator names any card, and it is the only face-down card in the deck.',
    difficulty: 'Advanced',
    requiredItems: ['An Invisible Deck (a specially prepared deck of cards)'],
    setup: 'Have the Invisible Deck ready in its box.',
    performanceSteps: [
      'Ask a spectator to imagine an invisible deck of cards.',
      'Have them shuffle it, pick a card, turn it face down, and put it back.',
      'Ask them to name their card.',
      'Pull out your real deck, fan the cards, and show that their named card is the only one face down.'
    ],
    secretMethod: 'The deck consists of pairs of cards stuck back-to-back with roughing fluid. You fan the deck from the appropriate side and separate the pair containing their card.',
    presentationTips: 'The presentation of the "invisible" deck is key. Make them mime the actions to build suspense.',
    iconName: 'EyeOff'
  }
];
