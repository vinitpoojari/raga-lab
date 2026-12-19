// Listening shelf: titles and video IDs point directly to the corresponding performances or lessons.
const recordings = {
  "Kanakangi": [
    [
      "Sri Gananatham · Ranjani–Gayatri",
      "wvhca5eGl9Q"
    ],
    [
      "Kanakangi Raga Introduction",
      "RncnfQKhLzY"
    ],
    [
      "Raga Kanakangi : Melakartha #1",
      "v4bZbK-0ZGA"
    ],
    [
      "Know A Raga Series | Melakartha Raga 1 | Kanakangi",
      "Nayh9Zd_Q0k"
    ]
  ],
  "Ratnangi": [
    [
      "Melakarta 02 - Ratnangi (जननी आश्रितपालिनी  Janani asritapalini)",
      "yEtYuckBBG8"
    ],
    [
      "Know A Raga Series | Melakartha Raga 2 | Ratnangi",
      "uz58PTBP_r8"
    ]
  ],
  "Ganamurti": [
    [
      "Gaanamurthe - Priyadarshini - Mahesh Mahadev - Saint Thyagaraja in Ganamurti Raga - (Unplugged)",
      "PGxvwBAq230"
    ],
    [
      "గాన మూర్తే - Ganamurte (Melakarta 03 - Ganamurti)",
      "X2UORRf8xoU"
    ],
    [
      "\"Ganamurti\" - 3rd Melakartha Raga - Explained on Keyboard",
      "9ocv3qgUxCQ"
    ]
  ],
  "Vanaspati": [
    [
      "Vanadurge | Vanaspati  | Vivek Sadasivam | Manorama Music | Navarathri Festival 2023 Live",
      "cC2XDW8zEVA"
    ],
    [
      "Melakarta 04  - Vanaspati (Vanadurge - Harikesanallur Muthiah Bhagavatar)",
      "vZsk5Nb-rSg"
    ]
  ],
  "Manavati": [
    [
      "Know A Raga Series | Melakartha Raga 5 | Manavati",
      "wv6koOsE87A"
    ]
  ],
  "Tanarupi": [
    [
      "Vaa Velava | Sri Koteeshwar Iyer | Kandha Gaanaamudham | Raksha Ravi | Tanarupi",
      "DQ9B_G3Oq7U"
    ],
    [
      "\"Tanarupi\" - 6th Melakartha Raga - Explained on Keyboard",
      "J-uqMxcwdak"
    ]
  ],
  "Senavati": [
    [
      "Melakarta 7 - Vandarul, Senavati, Praapthi Events 'Kanda Gaanamutham' series",
      "2EUtX9zvAIc"
    ],
    [
      "Know A Raga Series | Melakartha Raga 7 |  Senavati",
      "LYCRvEHPpyA"
    ]
  ],
  "Hanumatodi": [
    [
      "Know A Raga Series | Melakartha Raga 8 | Hanumatodi",
      "AfZXBIexY1M"
    ]
  ],
  "Dhenuka": [
    [
      "Karunai Kadale",
      "JB77sS0C9ek"
    ],
    [
      "Karunai Kadale New Tamil Sahaja Yoga Bhajan",
      "LMs73Q_uRvY"
    ],
    [
      "Teliyaleru Rama - Dhenuka - Tyagaraja Swamy | Gayathri Venkataraghavan",
      "g_EkuUqh-q4"
    ],
    [
      "9 | Dhenuka | Nethra Chakra | Melakarta Ragas | Listen Learn Sing | Indian Classical | G Srikanth |",
      "2TazGoCDaas"
    ]
  ],
  "Natakapriya": [
    [
      "Gita Vadya Natana / Natakapriya /  Adi / Thanjavur Shankara Iyer / Vasundhara Rajagopalan",
      "jtUjHfAVMKA"
    ],
    [
      "Melakarta 10 - Natakapriya (ఇది సమయము Idi samayamu - Mysore Vasudevachar)",
      "yc8lyr13EgE"
    ],
    [
      "NATAKAPRIYA RAGAM - IDI SAMAYAMU - SREERANJINI KODAMPALLY - Mysore Vasudevachar Kriti",
      "qIypOhj8dCI"
    ]
  ],
  "Kokilapriya": [
    [
      "11 | Kokilapriya | Nethra Chakra | Melakarta Ragas | Listen Learn Sing | Classical | G Srikanth |",
      "41JDWlo4yqg"
    ]
  ],
  "Rupavati": [
    [
      "Mela Raga Vyjayanthi: 12 Rupavati",
      "Bb11sV5VpUA"
    ],
    [
      "Melakarta 12 - Rupavati (Shri Krishnam - Muthuswami Dikshitar)",
      "kForyey_Yy4"
    ]
  ],
  "Gayakapriya": [
    [
      "Mela Raga Vyjayanthi: 13 Gayakapriya",
      "xfXLz8gj8H0"
    ],
    [
      "Know A Raga Series | Melakartha Raga 13 | Gayakapriya",
      "ges-a-MCu6o"
    ]
  ],
  "Vakulabharanam": [
    [
      "E Ramuni Nammitino / Vakulabharanam / Adi / Thyagaraja / Lalitha Sivakumar",
      "fFIs1vGMO_w"
    ],
    [
      "Know A Raga Series |  Melakartha Raga 14 | Vakulabharanam",
      "_WwtRnTaiKU"
    ]
  ],
  "Mayamalavagowla": [
    [
      "Learn a Kriti in Mayamalavagowla ragam | Carnatic Music | Gaayak",
      "enno8rEX-N4"
    ],
    [
      "Mayatheetha Swaroopini / Mayamalavagowla / Rupakam / Ponnaiah Pillai / Prince Rama Varma",
      "_2MM145xfkU"
    ],
    [
      "Mayamalavagowla Ragam |  Swararaaga Sangeetham |  Vikku Vinayakaram | Vikku TV",
      "giwIjF_bZnc"
    ]
  ],
  "Chakravakam": [
    [
      "KaanaKankodi  Vendum Kaabhavai | Nagoor E. M. Hanifa |  Islamic Devotional Song |  Ultimate Music |",
      "29uxeZvZ_FY"
    ],
    [
      "Gajananayutham | Chakravakam | Adi | Deekshitar | Carnatic Flute | Krishna Mohan Bhagavatula",
      "weSA0Lo1zC0"
    ],
    [
      "Chakravakam |Raga Basics|",
      "VW1N7SgNUi4"
    ],
    [
      "Chakravakam Raga Explanation | சக்ரவாகம் ராக விளக்கம் | Carnatic Music",
      "MeKbWP-39MA"
    ]
  ],
  "Suryakantam": [
    [
      "Know A Raga Series |  Melakartha Raga 17 | Suryakantam",
      "ROM079qvdK8"
    ],
    [
      "Melakarta 17 - Suryakantam (ముద్దు మోము - Muddumomu)",
      "D-VjMSp4l8M"
    ]
  ],
  "Hatakambari": [
    [
      "Know A Raga Series |  Melakartha Raga 18 | Hatakambari",
      "_cBMosSzazo"
    ]
  ],
  "Jhankaradhvani": [
    [
      "Melakarta 19 - Jhankaradhwani (ఫణి పతి శాయి Panipati - Tyagaraja)",
      "LxF6ylUGY3w"
    ]
  ],
  "Natabhairavi": [
    [
      "Sri Valli Devasena Pathe / Natabhairavi / Adi / Papanasam Sivan / Shubashree Ramachandran",
      "o4BkKwLTRd4"
    ],
    [
      "Natabhairavi | Full Raga Alapana Rendition | Melakarta Ragam",
      "XHnDR44vqfs"
    ],
    [
      "Mela Raga Vyjayanthi: 20 Natabhairavi",
      "boJx9y-BXaw"
    ]
  ],
  "Keeravani": [
    [
      "Vaa Velava | Sri Koteeshwar Iyer | Kandha Gaanaamudham | Raksha Ravi | Tanarupi",
      "DQ9B_G3Oq7U"
    ],
    [
      "ML Vasanthakumari -Velava Va Vinai  - Keeravani",
      "VEulYpahgds"
    ],
    [
      "Varamulosagi / Keeravani / Rupakam / Patnam Subramanya Iyer / Nirmala Sundararajan",
      "99KOuc_evQU"
    ],
    [
      "Ambavani  |  Keeravani | Adi | Harikesanallur Muthiah Bhagavathar",
      "C7A-1BAS03Y"
    ]
  ],
  "Kharaharapriya": [
    [
      "Chakkani Raja Margamu / Kharaharapriya / Adi / Thyagaraja / Madurai Mani Iyer",
      "C8EuCb1fTHE"
    ],
    [
      "Kori Sevimparare / Kharaharapriya / Adi / Thyagaraja / S Sowmya",
      "mIkDwA-7lTg"
    ],
    [
      "Kharaharapriya Melakartha-22 *Smt Lavanya Tadinada *Smt Meena Malladi *VVV Prasada Rao",
      "R9kiMh4bRqQ"
    ]
  ],
  "Gaurimanohari": [
    [
      "Guruleka Etuvanti · Shani Harikrishnan",
      "XFlFF4Ja2bk"
    ]
  ],
  "Varunapriya": [
    [
      "Sringara Kumara / Varunapriya / Adi / Koteeswara Iyer / T R Subramaniam",
      "Mr5Ly87urZc"
    ],
    [
      "Singaara Kumara (Raga Varunapriya) | Vijayalakshmy Subramaniam | Carnatic Classical Music",
      "KP4jugMsGY8"
    ],
    [
      "24 | Varunapriya | Veda Chakra | Melakarta Ragas | Listen Learn Sing | Classical | G Srikanth |",
      "TgGuQz8uxZc"
    ]
  ],
  "Mararanjani": [
    [
      "25 | Mararanjani | Bana  Chakra | Melakarta Ragas | Listen Learn Sing | Classical | G Srikanth |",
      "f5Y0vDGkn5M"
    ]
  ],
  "Charukesi": [
    [
      "Charukesi Raga at Royal Albert Hall | Dr L Subramaniam",
      "IIMIFlE0MGE"
    ],
    [
      "Charukesi | Rajhesh Vaidhya | Classical Veena Instrumental | Carnatic Music Video",
      "CQfjULWBaos"
    ]
  ],
  "Sarasangi": [
    [
      "Hanuma Anuma / Sarasangi / Adi / Dr M Balamuralikrishna",
      "P84kxC5lVJo"
    ],
    [
      "Sarasangi │By  Dr.K.J .Yesudas Garu │Thayagaraja Samaranosthava Sabha Nellore │",
      "FIzG6acp3oM"
    ],
    [
      "Healing Ragas Raga Sarasangi | Dr. M Lalitha | Times Music Spiritual",
      "3tM0IDuTWRs"
    ],
    [
      "Sarasangi |Raga Basics|",
      "mJTT5Q6UIMs"
    ]
  ],
  "Harikambhoji": [
    [
      "Undedi Ramudu okadu / Harikambhoji / Rupakam / Thyagaraja / R Vedavalli",
      "lZ3N0Q68i3g"
    ],
    [
      "Lali Lali Yani - Harikambhoji -  Tyagaraja utsava sampradaya kirtana - M Balamuralikrishna",
      "19LsBKhrW9E"
    ],
    [
      "Swarajathi  : Ragam : Harikambhoji ( Learning Mode )",
      "OF3jiDPEDOc"
    ],
    [
      "Swarajathi :  Harikambhoji Raag ( Singalong )",
      "HUrw41-pq2o"
    ]
  ],
  "Dheerasankarabharanam": [
    [
      "Dheerasankarabharanam Raga Arohana Avarohana | 29th Melakarta | Carnatic Music Shorts",
      "DfgDOQ16uF8"
    ],
    [
      "MELAKARTHA RAGAM 29 | Dheerashankarabharanam/Shankarabharanam",
      "q_d3yFZ01n0"
    ]
  ],
  "Naganandini": [
    [
      "The 30th Melakarta Raaga Naganandini |Divine Carnatic Music for Inner Peace, Focus & Positive Energy",
      "oflLmeN_B5w"
    ]
  ],
  "Yagapriya": [
    [
      "Entha Cheluvake Magalanu YAGAPRIYA (31 Melakartha Raga) Purandaradasa Sanjay Subrahmanyan",
      "9iJoVoQjBdk"
    ],
    [
      "ಎಂಥಾ ಚೆಲುವಗೆ - Enta cheluvage (Melakarta 31 - Yagapriya)",
      "Vlz9ThJ4X-0"
    ]
  ],
  "Ragavardhini": [
    [
      "Ganasudharasame - Ragavardhini l ft Dr. K. Krishnakumar l Balamuralikrishna kriti",
      "Kz64PApOEMo"
    ],
    [
      "Know A Raga Series |  Melakartha Raga 32 | Ragavardhini",
      "Ho4r3a3aOQo"
    ]
  ],
  "Gangeyabhushani": [
    [
      "Gangeyabhushani & Dhatuvardhani | Alankar Duets on Veena 09 | Vidushi Bhagyalakshmi Chandrasekharan",
      "yCzeGt04FRs"
    ],
    [
      "Gangeyabhushani Raga Arohana Avarohana | Melakarta 33 | Carnatic Raga | #Shorts",
      "ESJ10tSpQxc"
    ]
  ],
  "Vagadheeshwari": [
    [
      "Know A Raga Series |  Melakartha Raga 34 | Vagadheeswari",
      "GQijfQdGZm0"
    ]
  ],
  "Shulini": [
    [
      "35 | Shulini | Rutu Chakra | Melakarta Ragas | Listen Learn Sing |  Indian Classical | G Srikanth |",
      "JtiONAdXJOo"
    ]
  ],
  "Chalanata": [
    [
      "Edaiyya Gathi-Chalanata Ragam-Adi Thalam-Koteeshwara Iyer-Smt Pushpa Anand-Vocal",
      "QA1m0plZl0s"
    ],
    [
      "EdaiyyaGathi-Chalanata-Adi-Koteshwara Iyer-M A Krishnaswamy ,Usha Rajagopalan,Meera Sivaramakrishnan",
      "AdZEPnpgmik"
    ],
    [
      "Chalanata Jam - Ep4: The Raga Jam Experiment | Carnatic Aalapane",
      "iefKdAzek-c"
    ],
    [
      "Know A Raga Series |  Melakartha Raga 36 | Chalanattai",
      "U-AXUGRsTxc"
    ]
  ],
  "Salagam": [
    [
      "ഗാനാമൃതം | ദാസേട്ടന്റെ പാട്ടുകൾ | K J Yesudas | Gaanamutham | Selected Hits of Tharangini",
      "PCEJi0i0C6E"
    ],
    [
      "Varana Vadanam – Salagam – Janaka Raga Kriti Manjari – Dr. M Balamuralikrishna – Video 37",
      "_eJvXhHQZbo"
    ]
  ],
  "Jalarnavam": [
    [
      "38 | Jalarnavam | Rishi Chakra | Melakarta Ragas | Listen Learn Sing | Indian Classical |  Srikanth",
      "Vma4c5X-Eyg"
    ]
  ],
  "Jhalavarali": [
    [
      "Know A Raga Series |  Melakartha Raga 39 | Jhalavarali",
      "pVRz8Inrgzk"
    ]
  ],
  "Navaneetam": [
    [
      "40 | Navaneetam | Rishi Chakra | Melakarta Ragas | Listen Learn Sing | Indian Classical |  Srikanth",
      "RMHH8V06cBI"
    ]
  ],
  "Pavani": [
    [
      "கண்ணதாசன் காரைக்குடி  - Kannadasan Karaikudi - HD Video Song | Anjathe | Naren | Mysskin  | Ayngaran",
      "5jEfqht9k6o"
    ],
    [
      "anjAdE nenjamE-pAvani - Koteeswara Iyer - S Rajam",
      "l_T7XvjSL9s"
    ],
    [
      "41 | Pavani | Rishi Chakra | Melakarta Ragas | Listen Learn Sing | Indian Classical | Srikanth",
      "_Cl_vfIJxZQ"
    ],
    [
      "41st Melakartha ragam Pavani(Instrumental Trumpet) Carnatic music",
      "Tdl9UY5gxHE"
    ]
  ],
  "Raghupriya": [
    [
      "Raghupriya Ragam",
      "Pf8xVjtS6LQ"
    ],
    [
      "RAMA GANAM 7 | Khatilaka vamsa - Raghupriya | Ft Dr.K.KRISHNAKUMAR",
      "D6qQ0TlnJoQ"
    ]
  ],
  "Gavambodhi": [
    [
      "Janaka Raga Krithi Manjari · Gavambodhi",
      "O4nYKYh_H4w"
    ]
  ],
  "Bhavapriya": [
    [
      "RTP / Bhavapriya / Sanjay Subrahmanyan",
      "ML0RPBVECvo"
    ],
    [
      "Srikantha Nee Yada |  Bhavapriya | Sunil Gargyan | Manorama Music | Navarathri Festival 2023 Live",
      "FYjkDJq5Ktk"
    ],
    [
      "44 | Bhavapriya | Vasu Chakra | Melakarta Ragas | Listen Learn Sing | Indian Classical | G Srikanth",
      "GXbmQszWPmk"
    ]
  ],
  "Subhapantuvarali": [
    [
      "Bombay Jayashri - Velane Shivabalane (Official Audio) | Neela Ramamurthy |  S.Sabesh",
      "Phf2a1gXySE"
    ],
    [
      "श्री सत्यनारायणं - Sri Satyanarayanam (Melakarta 45 - Subhapantuvarali)",
      "quGJu7sshhA"
    ]
  ],
  "Shadvidamargini": [
    [
      "46 | Shadvidamargini | Vasu Chakra | Melakarta Ragas | Listen Learn Sing | Classical | G Srikanth",
      "zENtC9Pprto"
    ]
  ],
  "Suvarnangi": [
    [
      "47 | Suvarnangi | Vasu Chakra | Melakarta Ragas | Listen Learn Sing | Indian Classical | G Srikanth",
      "jnI0cYX6304"
    ]
  ],
  "Divyamani": [
    [
      "72 Melakartha rare raga - Divyamani",
      "SaVcmS1Dgj0"
    ],
    [
      "48 | Divyamani | Vasu Chakra | Melakarta Ragas | Listen Learn Sing | Indian Classical | G Srikanth",
      "w7cz946ITnU"
    ]
  ],
  "Dhavalambari": [
    [
      "Kannada Songs | Kaarunya Murthy Kannada Song | Surya Puthra Kannada Movie",
      "1ETLINM-v6U"
    ],
    [
      "Sri Vani Pustaka Pani – Dhavalambari– Janaka Raga Kriti Manjari – Dr. M Balamuralikrishna – Video 49",
      "LNA2ymqzWag"
    ]
  ],
  "Namanarayani": [
    [
      "50 | Namanarayani | Brahma Chakra | Melakarta Ragas | Listen Learn Sing | Classical | G Srikanth",
      "wLAxJ-IlEM0"
    ]
  ],
  "Kamavardhini": [
    [
      "Shiva Shiva Shiva Yanarada / Kamavardhini / Adi / Thyagaraja / D Pasupathi",
      "BZvBC7SWY6g"
    ],
    [
      "Know A Raga Series |  Melakartha Raga  51 | Kamavardhini",
      "Qz-OumR18qU"
    ],
    [
      "KAMAVARDHINI RAGA - 51st MELAKARTA - Brahma Chakra #shorts",
      "2KAK8Rb5c4s"
    ]
  ],
  "Ramapriya": [
    [
      "Korina vara mosagumayya / Ramapriya / Rupakam / Patnam Subramanya Iyer / Nisha Rajagopalan",
      "wBYPOr3lyaM"
    ]
  ],
  "Gamanashrama": [
    [
      "Gopi Gopala Bala |Gamanashrama|T S Pattabhirama Pandit |Manorama Music Kalpathi Sangeetholsavam 2021",
      "oyYcpFSz8Hs"
    ],
    [
      "Know A Raga Series |   Melakartha Raga  53 | Gamanasrama",
      "mhHxdvocLRw"
    ]
  ],
  "Vishwambari": [
    ["Vijayatam Sri Rajarajeshwari", "mAHdR-GySzk"],
    ["Engengum Unnarul · M. Balamuralikrishna", "dH7lpKfH4no"]
  ],
  "Shamalangi": [
    [
      "Kanda Ganamutham - S Rajam | 72 Melakarta compositions of Koteeswara Iyer",
      "fGuqPbrthxU"
    ],
    [
      "kandha sashti kavasam full (original 2020) | Kantha sasti kavasam ( not by ms Subbulakshmi)",
      "WQxGwAmJYu8"
    ],
    [
      "கந்த சஷ்டி கவசம் | Kandha Sashti Kavacham | Soolamangalam Sisters |Murugan powerful Tamil devotional",
      "rOZQrWufwpA"
    ]
  ],
  "Shanmukhapriya": [
    [
      "Amazing Carnatic Music | Raga Shanmukhapriya | Aruna Sairam | Music of India",
      "spRQEectgB8"
    ],
    [
      "Day 26 - Season of Carnatic with Dr. Jayanthi Kumaresh - Shanmukhapriya and Simhendramadhyamam",
      "o_nM_nlil-M"
    ],
    [
      "Shanmukhapriya - A Glimpse by RAAGA METRO",
      "4VK5Vm3xAIY"
    ]
  ],
  "Simhendramadhyamam": [
    [
      "Unnaiyallal",
      "BaZgE42UjDo"
    ],
    [
      "Ninne Nammithi / Simhendramadhyamam / Misra Chapu / Mysore Vasudevacharya / Maharajapuram Santhanam",
      "YH9lET_kqF0"
    ],
    [
      "Ninne Nammithi / Simhendramadhyamam / Misra Chapu / Mysore Vasudevacharya / Chinmaya Sisters",
      "33S1GonDf4Q"
    ],
    [
      "57 | Simhendramadhyamam | Disi Chakra | Melakarta Ragas | Listen Learn Sing | Classical | G Srikanth",
      "1nPdBoBsPZo"
    ]
  ],
  "Hemavati": [
    [
      "Manathe Video Song | Full HD | Mammootty | Jayasurya | Bhavana | Rimi Tomy | Madhu Balakrishnan",
      "c-KdeJN-YcI"
    ],
    [
      "മാനത്തെ മാരിക്കുറുമ്പേ | Manathe Marikurumbe | Pulimurugan Hit Video Song | Mohanlal | GopiSundar HD",
      "ju-bUMcB1s8"
    ],
    [
      "Sri Kanthimathim | Dikshitar Krithi | Hemavati | Live Carnatic Violin Concert | Devi Vilamba Krithi",
      "XswJN51DVQM"
    ],
    [
      "Srikanthimati Raga Hemavati - U. Srinivas (Album: Dikshitar Masterpieces)",
      "cwFUD8aVhhc"
    ]
  ],
  "Dharmavati": [
    [
      "Vaggeya Vaibhavam | Learn Carnatic Kriti |  Param dhamavathi| Dharmavati Raga | Episode 30",
      "XO0KE97ERu8"
    ],
    [
      "Dharmavati |Raga Basics|",
      "T-82bc6HEDQ"
    ]
  ],
  "Neetimati": [
    [
      "Mohanakara Mutukumara by Aruna Sairam | Koteeswara Iyer | Kanda Shashti",
      "xo5K8vzuTYU"
    ],
    [
      "மோஹனகர முத்துகுமர (Mohanakara Muthukumara)",
      "XsNwnBs-9To"
    ],
    [
      "Mela Raga Vyjayanthi: 60 Neetimati",
      "rmEcFJjUKXU"
    ],
    [
      "Know A Raga Series | Melakartha Raga  60 |  Neetimati",
      "OhtnD0knssE"
    ]
  ],
  "Kantamani": [
    [
      "Kantamani [Raga Basics]",
      "zDXy2UGuAR4"
    ],
    [
      "Know A Raga Series | Melakartha Raga  61 | Kantamani",
      "dkIuhXO-JCo"
    ]
  ],
  "Rishabhapriya": [
    [
      "Sanjay Subrahmanyan - ghananaya - rishabhapriyA - koTESwara Iyer",
      "MZ8YafHxkHE"
    ],
    [
      "Rishabhapriya |Raga Basics|",
      "8Hqyc6JEKH4"
    ]
  ],
  "Latangi": [
    [
      "Full Raga |  Latangi |  P. Unnikrishnan",
      "Dx-WA_Vt-Us"
    ],
    [
      "Raga Latangi | P. Unnikrishnan | Music of India",
      "OekBrXX2l0Y"
    ],
    [
      "Know A Raga Series | Melakartha Raga  63 | Latangi",
      "QlWVxB9NJoE"
    ]
  ],
  "Vachaspati": [
    [
      "Paratpara Parameshwara | Papanasam Sivan Shiva Kriti | Vachaspati | Deepika Varadarajan | Lord Shiva",
      "kzX36i47_-w"
    ],
    [
      "Vachaspati Ragam | Swara Raaga Sangeetham | Vikku Vinayakaram | Vikku TV",
      "z1MKVNfD1vc"
    ]
  ],
  "Mechakalyani": [
    [
      "Raga Vaibhavam (10) Melam-65 Mechakalyani",
      "zVdt2UjSH7Y"
    ],
    [
      "65 | Mechakalyani | Rudra Chakra | Melakarta Ragas | Listen Learn Sing | Indian Classical | Srikanth",
      "7-VvaWK10F8"
    ]
  ],
  "Chitrambari": [
    [
      "SamaganaLola - in Chitrambari raga, Mishra chapu talam - the concert for Fine Arts Society, Chembur",
      "1TlZmSPnBiY"
    ],
    [
      "#Chitrambari#Mylaikarthikeyan#66Melakartha Mylai M Karthikeyan Nagaswaram",
      "1Oj03eUzpG4"
    ],
    [
      "Sri Rama Noumi 🔸 Chitrambari 🔹 Janaka Raga Kriti Manjari 🔸 Dr. M Balamuralikrishna 📽️ Video 66",
      "nnjjcdzfOVE"
    ]
  ],
  "Sucharitra": [
    [
      "67 | Sucharitra | Aditya Chakra | Melakarta Ragas | Listen Learn Sing | Indian Classical | Srikanth",
      "_8g_pEnx8is"
    ]
  ],
  "Jyotiswarupini": [
    [
      "Melakarta 68 - Jyotiswaroopini (கானாமுத பானம் Gaanamudha Paanam)",
      "CVxzGogUs-g"
    ]
  ],
  "Dhatuvardhini": [
    [
      "Mela Raga Vyjayanthi : 69 Dhatuvardhani",
      "-IoTBUC1L0Y"
    ]
  ],
  "Nasikabhushani": [
    [
      "Nasikabhushani |Raga Basics|",
      "SfpOvzsUotI"
    ]
  ],
  "Kosalam": [
    [
      "Ka Guha Shanmukha - Raagam Kosalam",
      "umwEJFzP5WU"
    ],
    [
      "Ka Guha Shanmukha  || Madrasil Margazhi - 2006 (Live) || GJR Krishnan &Vijalakshmi (Full Verson)",
      "mXFiwP2W4PU"
    ],
    [
      "Kosalam - Melakarta Ragas- Samskrtasangitam School of Music",
      "epLuyfxc1vI"
    ]
  ],
  "Rasikapriya": [
    [
      "Arul Seyya (Raga - Rasikapriya) | Vijayalakshmy Subramaniam | Koteeswara Iyer | Carnatic Music",
      "iNn6Okrfv5M"
    ],
    [
      "Mela Rasikapriya Musical Scale/Raga (72)",
      "WWCEHv4onkI"
    ],
    [
      "72 | Rasikapriya | Aditya Chakra | Melakarta Ragas | Listen Learn Sing | Indian Classical | Srikanth",
      "d5rA-usQdCU"
    ]
  ],
  "Mohanam": [
    [
      "Nannu Palimpa",
      "94KumuZk4uo"
    ],
    [
      "Ninnukori · slow varnam",
      "6lFlgpV2-EI"
    ],
    [
      "Sada Palaya",
      "3LJDwI5GY2Y"
    ],
    [
      "Mohanam | Maharajapuram Vishwanathan Iyer | Carnatic Classical Music",
      "Pac7QRNyrA4"
    ]
  ],
  "Hamsadhwani": [
    [
      "Gam Ganapathe | Hamsadhwani | Soulful Carnatic Violin | Sumedha Mahesh | Bhargava Simhadri | SS S2",
      "RDYvMUkFTw4"
    ],
    [
      "Jai Jai Devi | Carnatic Kriti in Raga Hamsadhwani | Ft. Madhu Iyer",
      "-o-iPIiOuJA"
    ]
  ],
  "Bilahari": [
    [
      "Kanukontini | Bilahari Rāgam | Tyagaraja Kriti | TM Krishna",
      "A1dJyxcvT6k"
    ],
    [
      "Kanugontini Sriramuni, Bilahari, Adi, Thyagaraja Kriti, Carnatic Flute, Krishna mohan Bhagavatula",
      "K7dBC6wS09o"
    ]
  ],
  "Arabhi": [
    [
      "Sreesaraswathi | Arabhi |Muthuswami Deekshithar | Harish Sivaramakrishnan | Classical | Carnatic",
      "cQZ0zdizo60"
    ],
    [
      "Aarabhi Featuring Hariprasad Subramanian & V S Gokul | MadRasana Duet",
      "7N-RXAZSg2g"
    ]
  ],
  "Shuddha Saveri": [
    [
      "Darini Telusukonti · Madurai Mani Iyer",
      "qupVexcIJvU"
    ],
    [
      "Learn to play Shuddha Saveri Ragam (Geetham 5) in Carnatic Flute, Penatonic or Five note scale",
      "t6HtmxBbolg"
    ]
  ],
  "Kamboji": [
    [
      "Kamalambikayai Kanakamsukayai / Kamboji / Ata / Dikshidar / Neyveli R Santhanagopalan",
      "As1BSWEx2Xc"
    ],
    [
      "Marakata Vallim manasasmarami / Kamboji / Adi / Dikshidar / Vasundhara Rajagopalan",
      "tckpHkVxUXw"
    ]
  ],
  "Sahana": [
    [
      "Sahana | Abhishek Raghuram  | Carnatic Vocal",
      "M0wj-CM4N6I"
    ]
  ],
  "Malahari": [
    [
      "Pancha Matanga Mukha / Malahari / Rupakam / Dikshidar / Dr M Balamuralikrishna",
      "GvEHzEgpMMM"
    ],
    [
      "Vaggeya Vaibhavam | Learn Carnatic Kriti | Lesson 1| Malahari Raga",
      "BxkjCMaOLlg"
    ]
  ],
  "Saveri": [
    [
      "Shankari Shankuru",
      "rHiBvf7V5Sw"
    ],
    [
      "Kanna Thalli Neevu | Saveri | Tyagaraja | Tripurasundari of Tiruvottiyur| Kalyanapuram Aravind",
      "fiBCujdcOYU"
    ]
  ],
  "Bhoopalam": [
    [
      "Gopalaka Pahimam | Bhoopalam | Swathi Thirunal |Sangeetha Kala Sagaram Delhi P Sunder Rajan|Carnatic",
      "PN0hhZyvZHw"
    ],
    [
      "Sadachaleshwaram - Bhoopalam - Adi - Dikshitar",
      "VVB-7sXmiCQ"
    ]
  ],
  "Dhanyasi": [
    [
      "Raga Dhanyasi | Malladi Brothers | Carnatic Vocal",
      "DEBTTqomUqU"
    ],
    [
      "Kanaka sabhapathi / Dhanyasi / Adi / Gopalakrishna  Bharathi / Savitha Narasimhan",
      "Pu7IlkGEeSM"
    ]
  ],
  "Hindolam": [
    [
      "🎶 Samaja Varagamana – Thyagaraja Krithi | Sudha Ragunathan | Hindolam | Carnatic Classical Vocal",
      "ApLVs0gf9gw"
    ],
    [
      "Padmanabha Pahi - Hindolam - Swathi Thirunal - Adi - Kalyanapuram S Aravind | Carnatic Music",
      "ygj8ca1jUXw"
    ]
  ],
  "Abhogi": [
    [
      "Varnam : Evvari bodhana - Ragm : Abhogi (SingAlong)",
      "xpNun1ktiBs"
    ],
    [
      "Hindustani-Carnatic Jugalbandi in Kalavati and Abhogi",
      "U1cM_fYohIo"
    ]
  ],
  "Madhyamavati": [
    [
      "🕉️🎶 Nagumomu Galavani – Tyagaraja Kriti (Ragam: Madhyamavati) 🎶🕉️",
      "_WNQRDXDuos"
    ],
    [
      "Nagumomugalavani | Madhyamavati | Utsava sampradaya kritis | Carnatic kritis for beginners",
      "DWzDDc9Xk6M"
    ]
  ],
  "Shuddha Dhanyasi": [
    [
      "Subramanyena · vocal lesson",
      "yqUIK2yhhWk"
    ]
  ]
};
