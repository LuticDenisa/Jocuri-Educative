/*
 * Catalogul de conținut al jocului.
 * Pentru o literă nouă: adaug-o în letters și adaugă cel puțin două cuvinte
 * în words, cu imaginea (sheet + cell) potrivită din planșele assets/phonics-N.png.
 */
window.PHONICS_DATA = {
  letters: {
    'A': {}, 'Ă': {}, 'Â': { mode: 'inside', hint: 'Litera Â apare în interiorul cuvintelor.' },
    'B': {}, 'C': {}, 'D': {}, 'E': {}, 'F': {}, 'G': {}, 'H': {}, 'I': {}, 'Î': {},
    'J': {}, 'K': { hint: 'Literă folosită mai ales în cuvinte împrumutate.' }, 'L': {}, 'M': {},
    'N': {}, 'O': {}, 'P': {}, 'Q': { hint: 'Literă rară, întâlnită în cuvinte împrumutate.' }, 'R': {},
    'S': {}, 'Ș': {}, 'T': {}, 'Ț': {}, 'U': {}, 'V': {},
    'W': { hint: 'Literă rară, întâlnită în cuvinte împrumutate.' },
    'X': { hint: 'Literă întâlnită adesea în cuvinte de origine străină.' },
    'Y': { hint: 'Literă rară, întâlnită în cuvinte împrumutate.' }, 'Z': {}
  },
  words: [
    { word:'albină', letter:'A', sheet:1, cell:0 }, { word:'avion', letter:'A', sheet:5, cell:0 },
    { word:'ăsta', letter:'Ă', sheet:1, cell:1 }, { word:'ăla', letter:'Ă', sheet:5, cell:1 },
    { word:'pâine', letter:'Â', sheet:1, cell:2 }, { word:'câine', letter:'Â', sheet:5, cell:2 },
    { word:'balon', letter:'B', sheet:1, cell:3 }, { word:'broască', letter:'B', sheet:5, cell:3 },
    { word:'casă', letter:'C', sheet:1, cell:4 }, { word:'cană', letter:'C', sheet:5, cell:4 },
    { word:'dinozaur', letter:'D', sheet:1, cell:5 }, { word:'dovleac', letter:'D', sheet:5, cell:5 },
    { word:'elefant', letter:'E', sheet:1, cell:6 }, { word:'elicopter', letter:'E', sheet:5, cell:6 },
    { word:'floare', letter:'F', sheet:1, cell:7 }, { word:'fluture', letter:'F', sheet:5, cell:7 },
    { word:'găină', letter:'G', sheet:1, cell:8 }, { word:'gogoșă', letter:'G', sheet:5, cell:8 },
    { word:'hartă', letter:'H', sheet:1, cell:9 }, { word:'hipopotam', letter:'H', sheet:5, cell:9 },
    { word:'iepure', letter:'I', sheet:1, cell:10 }, { word:'inimă', letter:'I', sheet:5, cell:10 },
    { word:'înger', letter:'Î', sheet:1, cell:11 }, { word:'înghețată', letter:'Î', sheet:5, cell:11 },
    { word:'jucărie', letter:'J', sheet:1, cell:12 }, { word:'jaguar', letter:'J', sheet:5, cell:12 },
    { word:'koala', letter:'K', sheet:1, cell:13 }, { word:'kiwi', letter:'K', sheet:5, cell:13 },
    { word:'leu', letter:'L', sheet:1, cell:14 }, { word:'lalea', letter:'L', sheet:5, cell:14 },
    { word:'măr', letter:'M', sheet:1, cell:15 }, { word:'minge', letter:'M', sheet:5, cell:15 },
    { word:'nor', letter:'N', sheet:2, cell:0 }, { word:'nucă', letter:'N', sheet:2, cell:1 },
    { word:'oaie', letter:'O', sheet:2, cell:2 }, { word:'ochelari', letter:'O', sheet:2, cell:3 },
    { word:'pisică', letter:'P', sheet:2, cell:4 }, { word:'pește', letter:'P', sheet:2, cell:5 },
    { word:'quinoa', letter:'Q', sheet:2, cell:6 }, { word:'quiche', letter:'Q', sheet:2, cell:7 },
    { word:'rac', letter:'R', sheet:2, cell:8 }, { word:'roată', letter:'R', sheet:2, cell:9 },
    { word:'soare', letter:'S', sheet:2, cell:10 }, { word:'sac', letter:'S', sheet:2, cell:11 },
    { word:'șarpe', letter:'Ș', sheet:2, cell:12 }, { word:'șapcă', letter:'Ș', sheet:2, cell:13 },
    { word:'tren', letter:'T', sheet:2, cell:14 }, { word:'tigru', letter:'T', sheet:2, cell:15 },
    { word:'țestoasă', letter:'Ț', sheet:3, cell:8 }, { word:'țap', letter:'Ț', sheet:3, cell:9 },
    { word:'urs', letter:'U', sheet:3, cell:10 }, { word:'umbrelă', letter:'U', sheet:3, cell:11 },
    { word:'vulpe', letter:'V', sheet:3, cell:12 }, { word:'vapor', letter:'V', sheet:3, cell:13 },
    { word:'waffle', letter:'W', sheet:3, cell:14 }, { word:'weekend', letter:'W', sheet:3, cell:15 },
    { word:'xilofon', letter:'X', sheet:4, cell:0 }, { word:'xerox', letter:'X', sheet:4, cell:1 },
    { word:'yo-yo', letter:'Y', sheet:4, cell:2 }, { word:'yoga', letter:'Y', sheet:4, cell:3 },
    { word:'zebră', letter:'Z', sheet:4, cell:4 }, { word:'zmeu', letter:'Z', sheet:4, cell:5 }
  ]
};
