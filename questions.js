const QUESTIONNAIRE_DATA = {
  English: {
    heading: "PRECEPTORS WORKSHOP – SELF-REFLECTION QUESTIONNAIRE",
    participantLabels: {
      name: "Preceptor Name",
      email: "Email Address",
      centre: "Centre / Zone",
      years: "Years as Preceptor",
      date: "Date of Reflection"
    },
    sections: [
      {
        id: "1",
        title: "Simple Heartfulness Practices",
        reference: "Reference: Ready Reckoner Card – https://hfn.link/hfnglance",
        introduction: "In preparation for the upcoming Preceptors Seminar, let us reflect on our understanding and practice of the following aspects of Heartfulness.",
        options: [
          "I need to improve this aspect immediately.",
          "I am able to follow this, but need to refine it further.",
          "I need proper guidance in this aspect.",
          "I have developed significant clarity in this aspect."
        ],
        questions: [
          { id: "1.1", title: "Sincerity in Practice", text: "How sincerely are we following the specific practices prescribed in Heartfulness?" },
          { id: "1.2", title: "Regularity in Practice", text: "How regularly are we following the specific practices prescribed in Heartfulness?" },
          { id: "1.3", title: "Point A & Point B", text: "To what extent are we observing the benefits and impact of the Point A and Point B techniques in our daily practice?" },
          { id: "1.4", title: "In-depth Knowledge of the Practices", text: "How well do we understand the efficacy of Heartfulness techniques, including why and how these methods help, based on the knowledge available in our books?" },
          { id: "1.5", title: "Role Modelling", text: "To what extent are we demonstrating the qualities mentioned in the Ready Reckoner Card through our own practice and inspiring practitioners and newcomers?" }
        ]
      },
      {
        id: "2",
        title: "Preceptor Work",
        introduction: "In preparation for the upcoming seminar, let us reflect on our responsibilities and the various aspects of preceptor work.",
        options: [
          "I need to improve this aspect immediately.",
          "I am able to follow this, but need to refine it further.",
          "I need proper guidance in this aspect.",
          "I have developed significant clarity in this aspect."
        ],
        questions: [
          { id: "2.1", title: "In-depth Knowledge of Techniques", text: "How well do we understand the efficacy of Heartfulness techniques to guide and support others in their spiritual practice?" },
          { id: "2.2", title: "Absentia Work", text: "How regularly and sincerely are we performing absentia work, as outlined in the Basic Guide for Preceptors, to support the progress of abhyasis?" },
          { id: "2.3", title: "Special Spiritual Sittings", text: "How regularly and sincerely are we participating in and conducting special spiritual sittings, as referred to in Bulletin No. 2021.2, dated Monday, 15 March 2021?" },
          { id: "2.4", title: "Individual Sittings", text: "How regularly are we making ourselves available to offer individual sittings, both at home and at the centre?" },
          { id: "2.5", title: "Participation in HFN Events", text: "How regularly are we making ourselves available for Heartfulness events in our locality and contributing towards maintaining unity and harmony?" }
        ]
      },
      {
        id: "3",
        title: "Preceptors – Qualities & Work",
        reference: "Reference: A Basic Guide for Preceptors – Volume 1",
        introduction: "Let us reflect on the five major themes covered in the guidebook and assess our knowledge, application and understanding of the qualities and responsibilities of a preceptor.",
        options: [
          "I have read and have a good understanding of this topic.",
          "I need to re-read this topic for a finer understanding.",
          "I need to put this understanding into practice for further improvement.",
          "I need additional assistance and guidance on this topic.",
          "I can guide others based on my understanding of this topic."
        ],
        questions: [
          { id: "3.1", title: "Behaviours, Attitudes and Qualities", text: "How well have we understood and applied the behaviours, attitudes and qualities expected of a preceptor?" },
          { id: "3.2", title: "Giving Sittings", text: "How well have we understood the principles and practices involved in giving sittings, as explained in the guidebook?" },
          { id: "3.3", title: "Sensitivity", text: "How well have we understood and developed the sensitivity required in carrying out our responsibilities as preceptors?" },
          { id: "3.4", title: "Spiritual Journey", text: "How clearly do we understand the different aspects of the spiritual journey and our role as preceptors in supporting abhyasis?" },
          { id: "3.5", title: "Covenant", text: "How well have we understood the concept of the Covenant and its significance in our responsibilities as preceptors?" }
        ]
      },
      {
        id: "4",
        title: "2026 Bhandara Messages – Daily Reading",
        reference: "Reference: Daaji's Wisdom Messages – https://www.daaji.org/wisdom/messages",
        introduction: "Rev. Daaji has shared inspiring insights through the Bhandara messages from January to September 2026. These messages cover seven major obstacles (fear, desire, doubt, pride, prejudice, jealousy and laziness) and three divine qualities (faith, love and devotion).",
        options: [
          "I have read all 14 articles.",
          "I need to re-read the articles for better understanding and preparation."
        ],
        questions: [
          { id: "4.1", title: "Daily Reading and Reflection", text: "As I prepare for the upcoming Preceptors Seminar, how sincerely am I engaging with these messages and reflecting on their teachings?" }
        ]
      },
      {
        id: "5",
        title: "Regular Practice of Point A and Point B",
        references: [
          "Point B: https://hfn.link/pointb",
          "Point A: https://hfn.link/pointa"
        ],
        introduction: "Rev. Daaji has advised us to practise Point A and Point B sincerely and regularly.",
        questions: [
          { id: "5.1", title: "Point B Practice", text: "How sincerely and regularly am I practising the Point B technique, as advised by Rev. Daaji?", answerType: "text" },
          { id: "5.2", title: "Point A Practice", text: "How sincerely and regularly am I practising the Point A technique, as advised by Rev. Daaji?", answerType: "text" }
        ]
      }
    ]
  },

  Telugu: {
    heading: "ప్రీసెప్టర్స్ వర్క్‌షాప్ – స్వీయ పరిశీలన ప్రశ్నావళి",
    participantLabels: {
      name: "ప్రీసెప్టర్ పేరు",
      email: "ఈమెయిల్ చిరునామా",
      centre: "కేంద్రం / జోన్",
      years: "ప్రీసెప్టర్‌గా ఉన్న సంవత్సరాలు",
      date: "స్వీయ పరిశీలన తేదీ"
    },
    sections: [
      {
        id: "1",
        title: "సరళమైన హార్ట్‌ఫుల్‌నెస్ అభ్యాసాలు",
        reference: "సూచన: Ready Reckoner Card – https://hfn.link/hfnglance",
        introduction: "రాబోయే ప్రీసెప్టర్స్ సెమినార్‌కు సిద్ధమవుతూ, హార్ట్‌ఫుల్‌నెస్‌లోని క్రింది అంశాలపై మన అవగాహన మరియు అభ్యాసాన్ని పరిశీలిద్దాం.",
        options: [
          "ఈ అంశంలో నేను వెంటనే మెరుగుపడాలి.",
          "నేను దీన్ని అనుసరిస్తున్నాను, అయితే మరింత మెరుగుపరచుకోవాలి.",
          "ఈ అంశంలో నాకు సరైన మార్గదర్శకత్వం అవసరం.",
          "ఈ అంశంపై నాకు గణనీయమైన స్పష్టత ఉంది."
        ],
        questions: [
          { id: "1.1", title: "అభ్యాసంలో నిష్ఠ", text: "హార్ట్‌ఫుల్‌నెస్‌లో సూచించిన అభ్యాసాలను మనం ఎంత నిష్ఠతో అనుసరిస్తున్నాము?" },
          { id: "1.2", title: "అభ్యాసంలో క్రమబద్ధత", text: "హార్ట్‌ఫుల్‌నెస్‌లో సూచించిన అభ్యాసాలను మనం ఎంత క్రమం తప్పకుండా చేస్తున్నాము?" },
          { id: "1.3", title: "పాయింట్ A మరియు పాయింట్ B", text: "మన దైనందిన అభ్యాసంలో పాయింట్ A మరియు పాయింట్ B పద్ధతుల ప్రయోజనాలను ఎంతవరకు గమనిస్తున్నాము?" },
          { id: "1.4", title: "అభ్యాసాలపై లోతైన అవగాహన", text: "హార్ట్‌ఫుల్‌నెస్ పద్ధతులు ఎందుకు, ఎలా సహాయపడతాయో, మన పుస్తకాలలోని జ్ఞానం ఆధారంగా ఎంతవరకు అర్థం చేసుకున్నాము?" },
          { id: "1.5", title: "ఆదర్శంగా నిలవడం", text: "Ready Reckoner Card లో పేర్కొన్న గుణాలను మన స్వంత అభ్యాసం ద్వారా ఎంతవరకు ప్రదర్శిస్తూ, ఇతరులకు ప్రేరణగా నిలుస్తున్నాము?" }
        ]
      },
      {
        id: "2",
        title: "ప్రీసెప్టర్ బాధ్యతలు",
        introduction: "రాబోయే సెమినార్‌కు సిద్ధమవుతూ, ప్రీసెప్టర్‌గా మన బాధ్యతలు మరియు పనిలోని వివిధ అంశాలను పరిశీలిద్దాం.",
        options: [
          "ఈ అంశంలో నేను వెంటనే మెరుగుపడాలి.",
          "నేను దీన్ని అనుసరిస్తున్నాను, అయితే మరింత మెరుగుపరచుకోవాలి.",
          "ఈ అంశంలో నాకు సరైన మార్గదర్శకత్వం అవసరం.",
          "ఈ అంశంపై నాకు గణనీయమైన స్పష్టత ఉంది."
        ],
        questions: [
          { id: "2.1", title: "పద్ధతులపై లోతైన అవగాహన", text: "ఇతరుల ఆధ్యాత్మిక అభ్యాసానికి మార్గనిర్దేశం చేయడానికి హార్ట్‌ఫుల్‌నెస్ పద్ధతుల ప్రభావాన్ని మనం ఎంతవరకు అర్థం చేసుకున్నాము?" },
          { id: "2.2", title: "అబ్సెంటియా సేవ", text: "అబ్యాసీల ఆధ్యాత్మిక పురోగతికి సహాయపడేందుకు ప్రీసెప్టర్స్ గైడ్‌లో సూచించిన విధంగా అబ్సెంటియా సేవను ఎంత క్రమబద్ధంగా, నిష్ఠతో చేస్తున్నాము?" },
          { id: "2.3", title: "ప్రత్యేక ఆధ్యాత్మిక సిట్టింగ్స్", text: "ప్రత్యేక ఆధ్యాత్మిక సిట్టింగ్స్‌లో ఎంత క్రమబద్ధంగా, నిష్ఠతో పాల్గొంటున్నాము మరియు నిర్వహిస్తున్నాము?" },
          { id: "2.4", title: "వ్యక్తిగత సిట్టింగ్స్", text: "ఇంటివద్ద మరియు కేంద్రంలో వ్యక్తిగత సిట్టింగ్స్ అందించడానికి మనం ఎంత క్రమం తప్పకుండా అందుబాటులో ఉంటున్నాము?" },
          { id: "2.5", title: "HFN కార్యక్రమాల్లో పాల్గొనడం", text: "మన ప్రాంతంలోని హార్ట్‌ఫుల్‌నెస్ కార్యక్రమాలకు ఎంత తరచుగా అందుబాటులో ఉంటూ, ఐక్యత మరియు సామరస్యాన్ని కాపాడేందుకు సహకరిస్తున్నాము?" }
        ]
      },
      {
        id: "3",
        title: "ప్రీసెప్టర్స్ – గుణాలు మరియు బాధ్యతలు",
        reference: "సూచన: A Basic Guide for Preceptors – Volume 1",
        introduction: "గైడ్‌బుక్‌లోని ఐదు ప్రధాన అంశాలపై మన జ్ఞానం, ఆచరణ మరియు అవగాహనను పరిశీలిద్దాం.",
        options: [
          "నేను ఈ అంశాన్ని చదివాను మరియు బాగా అర్థం చేసుకున్నాను.",
          "మరింత లోతైన అవగాహన కోసం ఈ అంశాన్ని మళ్లీ చదవాలి.",
          "మరింత మెరుగుదల కోసం ఈ అవగాహనను ఆచరణలో పెట్టాలి.",
          "ఈ అంశంపై నాకు అదనపు సహాయం మరియు మార్గదర్శకత్వం అవసరం.",
          "నా అవగాహన ఆధారంగా ఇతరులకు మార్గదర్శనం చేయగలను."
        ],
        questions: [
          { id: "3.1", title: "ప్రవర్తన, వైఖరి మరియు గుణాలు", text: "ప్రీసెప్టర్‌కు అవసరమైన ప్రవర్తన, వైఖరి మరియు గుణాలను ఎంతవరకు అర్థం చేసుకుని ఆచరిస్తున్నాము?" },
          { id: "3.2", title: "సిట్టింగ్స్ ఇవ్వడం", text: "గైడ్‌బుక్‌లో వివరించిన సిట్టింగ్స్ ఇచ్చే సూత్రాలు మరియు పద్ధతులను ఎంతవరకు అర్థం చేసుకున్నాము?" },
          { id: "3.3", title: "సున్నితత్వం", text: "ప్రీసెప్టర్ బాధ్యతలను నిర్వహించడంలో అవసరమైన సున్నితత్వాన్ని ఎంతవరకు అర్థం చేసుకుని అభివృద్ధి చేసుకున్నాము?" },
          { id: "3.4", title: "ఆధ్యాత్మిక ప్రయాణం", text: "ఆధ్యాత్మిక ప్రయాణంలోని వివిధ అంశాలను మరియు అబ్యాసీలకు సహాయపడటంలో మన పాత్రను ఎంత స్పష్టంగా అర్థం చేసుకున్నాము?" },
          { id: "3.5", title: "కోవెనెంట్", text: "కోవెనెంట్ భావనను మరియు ప్రీసెప్టర్ బాధ్యతల్లో దాని ప్రాముఖ్యతను ఎంతవరకు అర్థం చేసుకున్నాము?" }
        ]
      },
      {
        id: "4",
        title: "2026 భండారా సందేశాలు – రోజువారీ పఠనం",
        reference: "సూచన: Daaji's Wisdom Messages – https://www.daaji.org/wisdom/messages",
        introduction: "రెవ. దాజీ 2026 జనవరి నుండి సెప్టెంబర్ వరకు భండారా సందేశాల ద్వారా ప్రేరణాత్మకమైన విషయాలను పంచుకున్నారు. వీటిలో ఏడు ప్రధాన అవరోధాలు మరియు మూడు దైవిక గుణాలు వివరించబడ్డాయి.",
        options: [
          "నేను మొత్తం 14 వ్యాసాలను చదివాను.",
          "మరింత మెరుగైన అవగాహన మరియు సిద్ధత కోసం వ్యాసాలను మళ్లీ చదవాలి."
        ],
        questions: [
          { id: "4.1", title: "రోజువారీ పఠనం మరియు మననం", text: "రాబోయే ప్రీసెప్టర్స్ సెమినార్‌కు సిద్ధమవుతున్నప్పుడు, ఈ సందేశాలను ఎంత నిష్ఠతో చదువుతూ, వాటి బోధనలపై మననం చేస్తున్నాను?" }
        ]
      },
      {
        id: "5",
        title: "పాయింట్ A మరియు పాయింట్ B క్రమబద్ధమైన అభ్యాసం",
        references: [
          "పాయింట్ B: https://hfn.link/pointb",
          "పాయింట్ A: https://hfn.link/pointa"
        ],
        introduction: "రెవ. దాజీ పాయింట్ A మరియు పాయింట్ B అభ్యాసాలను నిష్ఠతో మరియు క్రమం తప్పకుండా చేయాలని సూచించారు.",
        questions: [
          { id: "5.1", title: "పాయింట్ B అభ్యాసం", text: "రెవ. దాజీ సూచించిన విధంగా పాయింట్ B పద్ధతిని ఎంత నిష్ఠతో మరియు క్రమం తప్పకుండా అభ్యసిస్తున్నాను?", answerType: "text" },
          { id: "5.2", title: "పాయింట్ A అభ్యాసం", text: "రెవ. దాజీ సూచించిన విధంగా పాయింట్ A పద్ధతిని ఎంత నిష్ఠతో మరియు క్రమం తప్పకుండా అభ్యసిస్తున్నాను?", answerType: "text" }
        ]
      }
    ]
  },

  Hindi: {
    heading: "प्रीसेप्टर्स कार्यशाला – आत्म-चिंतन प्रश्नावली",
    participantLabels: {
      name: "प्रीसेप्टर का नाम",
      email: "ईमेल पता",
      centre: "केंद्र / ज़ोन",
      years: "प्रीसेप्टर के रूप में वर्ष",
      date: "आत्म-चिंतन की तिथि"
    },
    sections: [
      {
        id: "1",
        title: "सरल हार्टफुलनेस अभ्यास",
        reference: "संदर्भ: Ready Reckoner Card – https://hfn.link/hfnglance",
        introduction: "आगामी प्रीसेप्टर्स सेमिनार की तैयारी में, आइए हार्टफुलनेस के निम्नलिखित पहलुओं के प्रति अपनी समझ और अभ्यास पर चिंतन करें।",
        options: [
          "मुझे इस पहलू में तुरंत सुधार करने की आवश्यकता है।",
          "मैं इसका पालन कर रहा/रही हूँ, लेकिन इसे और बेहतर बनाने की आवश्यकता है।",
          "मुझे इस पहलू में उचित मार्गदर्शन की आवश्यकता है।",
          "मुझे इस पहलू की पर्याप्त स्पष्टता प्राप्त हुई है।"
        ],
        questions: [
          { id: "1.1", title: "अभ्यास में निष्ठा", text: "हम हार्टफुलनेस में बताए गए विशिष्ट अभ्यासों का कितनी निष्ठा से पालन कर रहे हैं?" },
          { id: "1.2", title: "अभ्यास में नियमितता", text: "हम हार्टफुलनेस में बताए गए विशिष्ट अभ्यास कितनी नियमितता से कर रहे हैं?" },
          { id: "1.3", title: "पॉइंट A और पॉइंट B", text: "हम अपने दैनिक अभ्यास में पॉइंट A और पॉइंट B तकनीकों के लाभों और प्रभावों को किस सीमा तक अनुभव कर रहे हैं?" },
          { id: "1.4", title: "अभ्यासों का गहन ज्ञान", text: "हम हार्टफुलनेस तकनीकों की प्रभावशीलता और उनके कार्य करने के कारणों को अपनी पुस्तकों में उपलब्ध ज्ञान के आधार पर कितनी अच्छी तरह समझते हैं?" },
          { id: "1.5", title: "आदर्श प्रस्तुत करना", text: "हम Ready Reckoner Card में बताए गए गुणों को अपने अभ्यास के माध्यम से किस सीमा तक प्रदर्शित करते हुए दूसरों को प्रेरित कर रहे हैं?" }
        ]
      },
      {
        id: "2",
        title: "प्रीसेप्टर के कार्य",
        introduction: "आगामी सेमिनार की तैयारी में, आइए अपनी जिम्मेदारियों और प्रीसेप्टर के कार्यों के विभिन्न पहलुओं पर चिंतन करें।",
        options: [
          "मुझे इस पहलू में तुरंत सुधार करने की आवश्यकता है।",
          "मैं इसका पालन कर रहा/रही हूँ, लेकिन इसे और बेहतर बनाने की आवश्यकता है।",
          "मुझे इस पहलू में उचित मार्गदर्शन की आवश्यकता है।",
          "मुझे इस पहलू की पर्याप्त स्पष्टता प्राप्त हुई है।"
        ],
        questions: [
          { id: "2.1", title: "तकनीकों का गहन ज्ञान", text: "दूसरों को उनके आध्यात्मिक अभ्यास में मार्गदर्शन और सहयोग देने के लिए हम हार्टफुलनेस तकनीकों की प्रभावशीलता को कितनी अच्छी तरह समझते हैं?" },
          { id: "2.2", title: "अनुपस्थिति में कार्य", text: "अभ्यासियों की प्रगति में सहयोग देने के लिए हम प्रीसेप्टर्स की बेसिक गाइड में बताए अनुसार अनुपस्थिति में कार्य कितनी नियमितता और निष्ठा से कर रहे हैं?" },
          { id: "2.3", title: "विशेष आध्यात्मिक सिटिंग्स", text: "हम विशेष आध्यात्मिक सिटिंग्स में कितनी नियमितता और निष्ठा से भाग लेते हैं और उनका संचालन करते हैं?" },
          { id: "2.4", title: "व्यक्तिगत सिटिंग्स", text: "हम घर और केंद्र दोनों जगह व्यक्तिगत सिटिंग्स देने के लिए कितनी नियमितता से उपलब्ध रहते हैं?" },
          { id: "2.5", title: "HFN कार्यक्रमों में सहभागिता", text: "हम अपने क्षेत्र में हार्टफुलनेस कार्यक्रमों के लिए कितनी नियमितता से उपलब्ध रहते हैं और एकता एवं सद्भाव बनाए रखने में योगदान देते हैं?" }
        ]
      },
      {
        id: "3",
        title: "प्रीसेप्टर्स – गुण और कार्य",
        reference: "संदर्भ: A Basic Guide for Preceptors – Volume 1",
        introduction: "आइए इस मार्गदर्शिका में दिए गए पाँच प्रमुख विषयों के बारे में अपने ज्ञान, समझ और व्यवहार में उनके उपयोग पर चिंतन करें।",
        options: [
          "मैंने इस विषय को पढ़ा है और इसे अच्छी तरह समझा है।",
          "अधिक गहरी समझ के लिए मुझे इस विषय को दोबारा पढ़ना चाहिए।",
          "और सुधार के लिए मुझे इस समझ को अपने व्यवहार में लागू करना चाहिए।",
          "मुझे इस विषय पर अतिरिक्त सहायता और मार्गदर्शन की आवश्यकता है।",
          "मैं अपनी समझ के आधार पर दूसरों का मार्गदर्शन कर सकता/सकती हूँ।"
        ],
        questions: [
          { id: "3.1", title: "व्यवहार, दृष्टिकोण और गुण", text: "एक प्रीसेप्टर से अपेक्षित व्यवहार, दृष्टिकोण और गुणों को हमने कितनी अच्छी तरह समझा और अपनाया है?" },
          { id: "3.2", title: "सिटिंग्स देना", text: "मार्गदर्शिका में बताए गए सिटिंग्स देने के सिद्धांतों और अभ्यासों को हमने कितनी अच्छी तरह समझा है?" },
          { id: "3.3", title: "संवेदनशीलता", text: "प्रीसेप्टर के रूप में अपनी जिम्मेदारियों को निभाने के लिए आवश्यक संवेदनशीलता को हमने कितनी अच्छी तरह समझा और विकसित किया है?" },
          { id: "3.4", title: "आध्यात्मिक यात्रा", text: "आध्यात्मिक यात्रा के विभिन्न पहलुओं और अभ्यासियों की सहायता करने में अपनी भूमिका को हम कितनी स्पष्टता से समझते हैं?" },
          { id: "3.5", title: "कवेनेंट", text: "कवेनेंट की अवधारणा और प्रीसेप्टर की जिम्मेदारियों में इसके महत्व को हमने कितनी अच्छी तरह समझा है?" }
        ]
      },
      {
        id: "4",
        title: "2026 भंडारा संदेश – दैनिक पठन",
        reference: "संदर्भ: Daaji's Wisdom Messages – https://www.daaji.org/wisdom/messages",
        introduction: "रेव. दाजी ने जनवरी से सितंबर 2026 तक भंडारा संदेशों के माध्यम से प्रेरणादायक विचार साझा किए हैं। इनमें सात प्रमुख बाधाओं और तीन दिव्य गुणों का वर्णन है।",
        options: [
          "मैंने सभी 14 लेख पढ़ लिए हैं।",
          "बेहतर समझ और तैयारी के लिए मुझे इन लेखों को दोबारा पढ़ना चाहिए।"
        ],
        questions: [
          { id: "4.1", title: "दैनिक पठन और चिंतन", text: "आगामी प्रीसेप्टर्स सेमिनार की तैयारी में, मैं इन संदेशों को कितनी निष्ठा से पढ़ रहा/रही हूँ और उनकी शिक्षाओं पर चिंतन कर रहा/रही हूँ?" }
        ]
      },
      {
        id: "5",
        title: "पॉइंट A और पॉइंट B का नियमित अभ्यास",
        references: [
          "पॉइंट B: https://hfn.link/pointb",
          "पॉइंट A: https://hfn.link/pointa"
        ],
        introduction: "रेव. दाजी ने हमें पॉइंट A और पॉइंट B का अभ्यास निष्ठा और नियमितता से करने की सलाह दी है।",
        questions: [
          { id: "5.1", title: "पॉइंट B अभ्यास", text: "रेव. दाजी की सलाह के अनुसार, मैं पॉइंट B तकनीक का कितनी निष्ठा और नियमितता से अभ्यास कर रहा/रही हूँ?", answerType: "text" },
          { id: "5.2", title: "पॉइंट A अभ्यास", text: "रेव. दाजी की सलाह के अनुसार, मैं पॉइंट A तकनीक का कितनी निष्ठा और नियमितता से अभ्यास कर रहा/रही हूँ?", answerType: "text" }
        ]
      }
    ]
  }
};

function getQuestionnaire(language) {
  const selectedLanguage = normalizeLanguage(language);
  return QUESTIONNAIRE_DATA[selectedLanguage] || QUESTIONNAIRE_DATA.English;
}