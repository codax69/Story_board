/**
 * Central poetry content repository for "Ek Chhoti Si Kitaab".
 * Never hardcode Hindi text strings inside component files.
 */

export interface PoetryCouplet {
  text: string;
  hindi: string;
  subtext?: string;
  annotation?: string;
  highlightWords?: string[];
}

export interface ScenePoetry {
  id: string;
  title: string;
  titleHindi: string;
  lines: string[];
  linesHindi: string[];
  annotations?: string[];
  annotationsHindi?: string[];
  highlightWords?: string[];
  notes?: string;
}

export const poetry: Record<string, ScenePoetry> = {
  '01': {
    id: '01',
    title: 'The Cover',
    titleHindi: 'एक छोटी सी किताब',
    lines: [
      'Tumhe yaad karte hi na jaane kyu muskurane lagta hoon…',
      'Haan, har fikar se door jaane lagta hoon…'
    ],
    linesHindi: [
      'तुम्हें याद करते ही ना जाने क्यों मुस्कुराने लगता हूँ...',
      'हाँ, हर फ़िक्र से दूर जाने लगता हूँ...'
    ],
    annotations: ['Open the first page ↓'],
    annotationsHindi: ['पहला पन्ना खोलें ↓']
  },
  '02': {
    id: '02',
    title: 'Pehla Panna',
    titleHindi: 'पहला पन्ना',
    lines: [
      'Tumhe yaad karte hi na jaane kyu muskurane lagta hoon…',
      'Haan har fikar se door jaane lagta hoon…'
    ],
    linesHindi: [
      'तुम्हें याद करते ही ना जाने क्यों मुस्कुराने लगता हूँ...',
      'हाँ हर फ़िक्र से दूर जाने लगता हूँ...'
    ],
    annotations: ['Pata nahi kyun…'],
    annotationsHindi: ['पता नहीं क्यों...']
  },
  '03': {
    id: '03',
    title: 'Baarish',
    titleHindi: 'बारिश 🌧️',
    lines: [
      'Sochta hoon…',
      'Kitni haseen hoti hongi',
      'Baarish mein bheegi waadiyaan,',
      'Wo pahad, behti nadiyaan…',
      'Par ek tum ho jo bin baarish ke bhi kehar dha deti ho'
    ],
    linesHindi: [
      'सोचता हूँ...',
      'कितनी हसीन होती होंगी',
      'बारिश में भीगी वादियाँ,',
      'वो पहाड़, बहती नदियाँ...',
      'पर एक तुम हो जो बिन बारिश के भी कहर ढा देती हो'
    ],
    highlightWords: ['kehar dha deti ho', 'कहर ढा देती हो']
  },
  '04': {
    id: '04',
    title: 'Tum Kehti Ho…',
    titleHindi: 'तुम कहती हो…',
    lines: [
      'Tum kehti ho tum khaas nahi…',
      'Kabhi meri nazar se bhi khud ko dekho zara…',
      'Hai taare kya, tere aage chaand bhi kuch khaas nahi…'
    ],
    linesHindi: [
      'तुम कहती हो तुम ख़ास नहीं...',
      'कभी मेरी नज़र से भी खुद को देखो ज़रा...',
      'है तारे क्या, तेरे आगे चाँद भी कुछ ख़ास नहीं...'
    ],
    highlightWords: ['chaand bhi kuch khaas nahi', 'चाँद भी कुछ ख़ास नहीं']
  },
  '05': {
    id: '05',
    title: 'Tumhari Aankhein',
    titleHindi: 'तुम्हारी आँखें',
    lines: [
      'Tumhari aankhon mein ek alag sa noor…',
      'Hai subah ki pehli dhoop ka suroor jaise…',
      'Tumhare gaalon pe wo halki si laali…',
      'Naak pe chadha woh pyaara sa gussa…'
    ],
    linesHindi: [
      'तुम्हारी आँखों में एक अलग सा नूर...',
      'है सुबह की पहली धूप का सुरूर जैसे...',
      'तुम्हारे गालों पे वो हल्की सी लाली...',
      'नाक पे चढ़ा वो प्यारा सा गुस्सा...'
    ],
    annotations: ['Haan, ye wala 😶'],
    annotationsHindi: ['हाँ, ये वाला 😶']
  },
  '06': {
    id: '06',
    title: 'Woh Zulfein…',
    titleHindi: 'वो ज़ुल्फ़ें…',
    lines: [
      'Hawa se ulajhti hui wo zulfein…',
      'Dekhne wali har nazar ko khaas bana deti…',
      'Tumhara khoobsurat hona alag baat hai,',
      'Par mujhe to tumhara hona hi khoobsurat lagta hai…'
    ],
    linesHindi: [
      'हवा से उलझती हुई वो ज़ुल्फ़ें...',
      'देखने वाली हर नज़र को ख़ास बना देती हैं...',
      'तुम्हारा खूबसूरत होना अलग बात है,',
      'पर मुझे तो तुम्हारा होना ही खूबसूरत लगता है...'
    ],
    highlightWords: ['tumhara hona hi khoobsurat lagta hai', 'तुम्हारा होना ही खूबसूरत लगता है']
  },
  '07': {
    id: '07',
    title: 'Tumhari Maujoodgi',
    titleHindi: 'तुम्हारी मौजूदगी 🌊',
    lines: [
      'Tumhari maujoodgi jaise samandar ke liye ho chaand jaise…',
      'Tumhare saath woh khamoshi bhi kisi khoobsurat ghazal si lagti hai,',
      'Labz soch ke nahi, ehsaas se nikalte hain…'
    ],
    linesHindi: [
      'तुम्हारी मौजूदगी जैसे समंदर के लिए हो चाँद जैसे...',
      'तुम्हारे साथ वो खामोशी भी किसी खूबसूरत ग़ज़ल सी लगती है,',
      'लफ़्ज़ सोच के नहीं, एहसास से निकलते हैं...'
    ]
  },
  '08': {
    id: '08',
    title: 'Dooriyan',
    titleHindi: 'दूरियाँ',
    lines: [
      'Na jaane kaisa ehsaas hai tumhari maujoodgi ka,',
      'Tumhara na hona un lehron ki tarah bechain kar deta hai…',
      'Paas aana chaahun jitne tere, utne hi door kar deta hai…',
      'Par jab baat agar tumhari ho, to paas aate-aate doob jaana hi behtar lagta hai…'
    ],
    linesHindi: [
      'ना जाने कैसा एहसास है तुम्हारी मौजूदगी का,',
      'तुम्हारा ना होना उन लहरों की तरह बेचैन कर देता है...',
      'पास आना चाहूँ जितने तेरे, उतने ही दूर कर देता है...',
      'पर जब बात अगर तुम्हारी हो, तो पास आते-आते डूब जाना ही बेहतर लगता है...'
    ]
  },
  '09': {
    id: '09',
    title: 'Phir Bhi…',
    titleHindi: 'फिर भी…',
    lines: [
      'In chand alfaazon mein…',
      'Kaise bayaan kar doon tumhe…',
      'Tum to poori kitaab ki tarah ho…'
    ],
    linesHindi: [
      'इन चंद अल्फ़ाज़ों में...',
      'कैसे बयाँ कर दूँ तुम्हें...',
      'तुम तो पूरी किताब की तरह हो...'
    ]
  },
  '10': {
    id: '10',
    title: 'The Book',
    titleHindi: 'किताब 📖',
    lines: [
      'Hai arzoo aisi ki har panne par',
      'Mera naam tumhare saath ho…'
    ],
    linesHindi: [
      'है आरज़ू ऐसी कि हर पन्ने पर',
      'मेरा नाम तुम्हारे साथ हो...'
    ]
  },
  '11': {
    id: '11',
    title: 'Har Panna',
    titleHindi: 'हर पन्ना',
    lines: [
      'Ho saath safar mein tumhara,',
      'To har manzil khaas ho… 🐣'
    ],
    linesHindi: [
      'हो साथ सफ़र में तुम्हारा,',
      'तो हर मंज़िल ख़ास हो... 🐣'
    ]
  },
  '12': {
    id: '12',
    title: 'Ending',
    titleHindi: 'The End',
    lines: [
      'Ek Chhoti Si Kitaab',
      'Sirf tumhare liye.',
      '— R'
    ],
    linesHindi: [
      'एक छोटी सी किताब',
      'सिर्फ़ तुम्हारे लिए।',
      '— R'
    ],
    annotations: ['Close Book'],
    annotationsHindi: ['किताब बंद करें']
  }
};
