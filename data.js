// Curated bilingual data for Poster Presets, Universe Guides, and Characters
window.APP_DATA = {
  POSTER_PRESETS: [
    { id: "crimson", label: "Marvel Crimson", gradient: "linear-gradient(135deg, #4b0d16 0%, #8f1d2c 55%, #1c1026 100%)" },
    { id: "cobalt", label: "DC Cobalt", gradient: "linear-gradient(135deg, #0b1324 0%, #1d4e89 55%, #121826 100%)" },
    { id: "cosmic", label: "Cosmic Nebula", gradient: "linear-gradient(135deg, #1b1738 0%, #632b6c 50%, #d1495b 100%)" },
    { id: "dune", label: "Desert Gold", gradient: "linear-gradient(135deg, #3b2310 0%, #8f5722 50%, #1d1512 100%)" },
    { id: "emerald", label: "Emerald Noir", gradient: "linear-gradient(135deg, #0b2922 0%, #165e4d 55%, #0e131b 100%)" },
    { id: "obsidian", label: "Obsidian Drama", gradient: "linear-gradient(135deg, #17171f 0%, #373c4f 55%, #0c0d12 100%)" }
  ],

  UNIVERSE_GUIDES: {
    marvel: {
      title: {
        tr: "Marvel Sinematik Evreni (MCU) & Çoklu Evren",
        en: "Marvel Cinematic Universe (MCU) & Multiverse"
      },
      tagline: {
        tr: "Birbirine bağlı 30+ film, Infinity Saga mirası ve çoklu evren kaosu.",
        en: "An interconnected tapestry of 30+ films, the Infinity Saga legacy, and multiverse expansion."
      },
      overview: {
        tr: "2008'de Iron Man ile başlayan Marvel Sinematik Evreni, tüm filmlerin aynı evrende geçtiği ve birbirini doğrudan etkilediği ilk dev sinema evrenidir. Mizah, karakter kimyası ve uzun soluklu hikaye örgüleriyle tanınır. Faz 1-3 'Infinity Saga' adını taşırken, Faz 4-6 'Multiverse Saga' olarak evreni alternatif gerçekliklere, X-Men ve Fantastic Four kökenlerine açmaktadır.",
        en: "Kicking off with Iron Man in 2008, the MCU pioneered the interconnected shared cinematic universe. Known for character chemistry, humor, and serialized payoff across phases, Phases 1–3 formed the 'Infinity Saga', while Phases 4–6 chart the 'Multiverse Saga', weaving in alternate realities, Spider-Verse threads, Fantastic Four, and mutants."
      },
      phases: [
        {
          name: "Phase 1–3: The Infinity Saga (2008–2019)",
          desc: {
            tr: "Iron Man, Captain America ve Thor'un tanışması; Avengers'ın kurulması, S.H.I.E.L.D.'in çöküşü, Kozmik taşların ortaya çıkışı ve Thanos'a karşı Endgame finali.",
            en: "Introduces the original Avengers, expands into space with Guardians & Doctor Strange, and culminates in Infinity War and Endgame."
          }
        },
        {
          name: "Phase 4–6: The Multiverse Saga (2021–Günümüz)",
          desc: {
            tr: "Blip sonrası dünya, WandaVision ve Loki ile zaman/çoklu evren kırılmaları, Spider-Man: No Way Home nostaljisi, Deadpool & Wolverine ve yaklaşan Avengers: Doomsday / Secret Wars.",
            en: "Explores grief and multiversal fractures through WandaVision, Loki, No Way Home, Deadpool & Wolverine, building toward Avengers: Doomsday & Secret Wars."
          }
        },
        {
          name: "Street-Level & Mutant Köşesi",
          desc: {
            tr: "Daredevil, Spider-Man ve Punisher gibi sokak seviyesi hikayeler ile X-Men/Logan mirası evrene daha karanlık ve olgun tonlar katar.",
            en: "Street-level stories (Daredevil, Spider-Man) and X-Men/Logan legacy bring grittier, grounded stakes."
          }
        }
      ],
      starterOrder: {
        tr: [
          "1. Iron Man (2008) – Evrenin tonunu ve başlangıç kıvılcımını görmek için.",
          "2. The Avengers (2012) – İlk büyük takım buluşması.",
          "3. Captain America: The Winter Soldier (2014) – Politik gerilim ve kırılma anı.",
          "4. Guardians of the Galaxy (2014) – Kozmik tarafa açılan eğlenceli kapı.",
          "5. Avengers: Infinity War & Endgame (2018-2019) – Büyük zirve.",
          "6. Spider-Man: Into the Spider-Verse (2018) – Çoklu evrenin en iyi görsel anlatımı."
        ],
        en: [
          "1. Iron Man (2008) – Sets the tone and launches the entire MCU.",
          "2. The Avengers (2012) – The iconic first crossover event.",
          "3. Captain America: The Winter Soldier (2014) – The spy-thriller turning point.",
          "4. Guardians of the Galaxy (2014) – Opens up the cosmic side with heart and humor.",
          "5. Avengers: Infinity War & Endgame (2018–2019) – The grand finale of the Infinity Saga.",
          "6. Spider-Man: Into the Spider-Verse (2018) – Essential animated multiverse masterpiece."
        ]
      },
      characters: [
        {
          name: "Iron Man (Tony Stark)",
          role: { tr: "Kurucu Dahi", en: "Founding Genius" },
          bio: {
            tr: "Bencil bir silah üreticisinden kendini evren için feda eden kahramana dönüşen MCU'nun kalbi.",
            en: "Evolved from a reckless weapons billionaire into the self-sacrificing heart of the Avengers."
          }
        },
        {
          name: "Spider-Man (Peter Parker / Miles)",
          role: { tr: "Mahalle Kahramanı", en: "Friendly Neighborhood Hero" },
          bio: {
            tr: "Büyük güçle gelen büyük sorumluluğu omuzlayan, genç ve duygusal açıdan en yakın hissedilen kahraman.",
            en: "Relatable, resilient, and defined by the timeless weight of great power and responsibility."
          }
        },
        {
          name: "Thanos",
          role: { tr: "Deli Titan", en: "The Mad Titan" },
          bio: {
            tr: "Kendi çarpık mantığıyla evreni kurtardığına inanan, çizgi roman sinemasının en ikonik kötü karakterlerinden biri.",
            en: "An unforgettable antagonist convinced his genocide is mercy for a starving universe."
          }
        },
        {
          name: "Wanda Maximoff (Scarlet Witch)",
          role: { tr: "Kaos Büyüsü", en: "Chaos Magic" },
          bio: {
            tr: "Yaşadığı kayıplar sonrası gerçekliği bükebilen güce kavuşan hem trajik hem korkutucu figür.",
            en: "Grief-stricken reality-warper torn between motherhood, trauma, and cosmic power."
          }
        }
      ]
    },
    dc: {
      title: {
        tr: "DC Evreni (Elseworlds, Dark Knight & Yeni DCU)",
        en: "DC Universe (Elseworlds, Dark Knight & New DCU)"
      },
      tagline: {
        tr: "Mitolojik tanrılar, gotik dedektif hikayeleri ve cesur bağımsız yönetmen filmleri.",
        en: "Mythic icons, gothic detective noir, and bold director-driven standalone masterpieces."
      },
      overview: {
        tr: "DC sineması tarih boyunca birbirine sıkı sıkıya bağlı tek bir formül yerine, yönetmen vizyonuna alan tanıyan başyapıtlarıyla öne çıkmıştır. The Dark Knight, Joker ve The Batman gibi karanlık psikolojik başyapıtlar 'Elseworlds' çatısı altında bağımsız parlar. Şimdi ise James Gunn ve Peter Safran liderliğinde 'Chapter 1: Gods and Monsters' ile sıfırdan, tutarlı yeni DCU evreni kuruluyor.",
        en: "DC cinema thrives on mythic weight and bold auteur visions—from Christopher Nolan's The Dark Knight trilogy to Matt Reeves' noir The Batman and Joaquin Phoenix's Joker under the 'Elseworlds' banner. Meanwhile, James Gunn and Peter Safran are launching a unified new DCU starting with 'Chapter 1: Gods and Monsters'."
      },
      phases: [
        {
          name: "The Dark Knight & Nolan Dönemi (2005–2012)",
          desc: {
            tr: "Gerçekçi Gotham suç dünyasını IMAX ölçeğiyle birleştiren, süper kahraman sinemasını ciddiye aldıran efsane üçleme.",
            en: "Grounded realism meets IMAX crime epic, redefining what comic-book films could achieve critically."
          }
        },
        {
          name: "DC Elseworlds (Joker, The Batman)",
          desc: {
            tr: "Ana evren sürekliliğine bağlı kalmadan özgürce anlatılan karanlık, yetişkin ve sanat odaklı DC filmleri.",
            en: "Standalone stories outside main canon, allowing darker R-rated or neo-noir creative freedom."
          }
        },
        {
          name: "Yeni DCU: Gods and Monsters (2025+)",
          desc: {
            tr: "Creature Commandos ve yeni Superman filmiyle başlayan; film, dizi ve oyunları tek bir çatı altında birleştiren yeni DC evreni.",
            en: "The fresh reboot kicked off by Creature Commandos and James Gunn's Superman, uniting film, TV, and animation."
          }
        }
      ],
      starterOrder: {
        tr: [
          "1. Batman Begins & The Dark Knight (2005–2008) – Efsanevi Gotham başlangıcı.",
          "2. Joker (2019) – Saf psikolojik karakter incelemesi.",
          "3. The Suicide Squad (2021) – James Gunn'ın eğlenceli ve vahşi DC tarzı.",
          "4. The Batman (2022) – Dedektif noir tarzında modern başlangıç.",
          "5. Man of Steel (2013) – Epik Krypton & Superman ölçeğini görmek için."
        ],
        en: [
          "1. Batman Begins & The Dark Knight (2005–2008) – The gold standard of Gotham cinema.",
          "2. Joker (2019) – An intense psychological character portrait.",
          "3. The Suicide Squad (2021) – James Gunn's wild, heartfelt R-rated DC ride.",
          "4. The Batman (2022) – Modern detective noir masterpiece.",
          "5. Man of Steel (2013) – Monumental Kryptonian spectacle."
        ]
      },
      characters: [
        {
          name: "Batman (Bruce Wayne)",
          role: { tr: "Dünyanın En İyi Dedektifi", en: "World's Greatest Detective" },
          bio: {
            tr: "Hiçbir süper gücü olmadan zekası, disiplini ve travmasıyla Gotham'ın karanlığına kafa tutan ikon.",
            en: "No superpowers—driven purely by intellect, trauma, relentless discipline, and Gotham's shadows."
          }
        },
        {
          name: "Superman (Clark Kent)",
          role: { tr: "Umudun Sembolü", en: "Symbol of Hope" },
          bio: {
            tr: "Tanrısal güçlere sahip olmasına rağmen Kansas'ta büyümüş insanlığıyla iyiliği seçen ilk süper kahraman.",
            en: "Possessing god-like power yet anchored by small-town humanity and unshakeable optimism."
          }
        },
        {
          name: "Joker",
          role: { tr: "Kaosun Prensi", en: "Clown Prince of Crime" },
          bio: {
            tr: "Batman'in kusursuz karşıtı; kuralları, düzeni ve toplumun ikiyüzlülüğünü hedef alan saf kaos.",
            en: "Batman's ultimate philosophical foil—an agent of pure chaos testing society's breaking point."
          }
        },
        {
          name: "Harley Quinn",
          role: { tr: "Öngörülemez Anti-Kahraman", en: "Chaotic Anti-Hero" },
          bio: {
            tr: "Psikiyatrdan özgürlüğüne kavuşan renkli, tehlikeli ve enerjik DC yıldızı.",
            en: "From Arkham psychiatrist to unpredictable, fiercely independent fan-favorite anti-hero."
          }
        }
      ]
    },
    comparison: [
      {
        aspect: { tr: "Hikaye Yapısı", en: "Storytelling Structure" },
        marvel: {
          tr: "Tek bir büyük yapbozun parçaları gibi; filmler birbirine ve büyük 'Avengers' finallerine bağlanır.",
          en: "Highly serialized puzzle pieces connecting toward massive ensemble crossover events."
        },
        dc: {
          tr: "Tekil filmlerde çok güçlü yönetmen imzası (Nolan, Reeves, Phillips); bağımsız başyapıtlar üretmekte usta.",
          en: "Shines in director-driven standalone epics (Nolan, Reeves, Phillips) alongside the fresh DCU."
        }
      },
      {
        aspect: { tr: "Atmosfer & Ton", en: "Atmosphere & Tone" },
        marvel: {
          tr: "Renkli, tempolu, aile dostu mizah ile duygusal takım bağlarını harmanlar.",
          en: "Vibrant, brisk, balancing witty banter with heartfelt found-family dynamics."
        },
        dc: {
          tr: "Daha karanlık, mitolojik, noir ve psikolojik çatışmalara odaklanan ağır bir atmosfer.",
          en: "Darker, mythic, neo-noir, leaning heavily into psychological and philosophical tension."
        }
      },
      {
        aspect: { tr: "Kahraman Arketipi", en: "Hero Archetype" },
        marvel: {
          tr: "'Süper kahraman olmaya çalışan sıradan insanlar' (Peter Parker, Tony Stark).",
          en: "'Humans trying to be gods'—flawed everyday people coping with extraordinary powers."
        },
        dc: {
          tr: "'İnsanların arasında yürüyen tanrılar' ve karanlık şehir efsaneleri (Superman, Wonder Woman, Batman).",
          en: "'Gods walking among humans' and gothic urban legends defending mythic cities like Gotham."
        }
      }
    ]
  },

  CHARACTERS: [
    // MARVEL CHARACTERS
    {
      id: "iron-man",
      universe: "marvel",
      name: "Iron Man",
      realName: "Tony Stark",
      alignment: "hero",
      gradient: "linear-gradient(135deg, #6b0f1a 0%, #b91c1c 55%, #d97706 100%)",
      role: { tr: "Kurucu Dahi & Zırhlı Yenilmez", en: "Founding Genius & Armored Avenger" },
      powers: {
        tr: ["Nanoteknoloji Mark Zırhları", "Dahi Düzeyde Mühendislik", "Uçuş & Repulsor Işınları", "Yapay Zeka (JARVIS / FRIDAY)"],
        en: ["Nanotech Mark Armors", "Genius-Level Engineering", "Flight & Repulsor Beams", "AI Tactical Support (JARVIS / FRIDAY)"]
      },
      origin: {
        tr: "Milyarder silah üreticisi Tony Stark, Afganistan'da kaçırıldığında kalbine şarapnel batmasını engelleyen Ark Reaktörü'nü ve ilk zırhını yapar. Bu travma onu egoist bir iş insanından evreni kurtarmak için kendi canını feda eden Avengers liderine dönüştürür.",
        en: "Captured by terrorists, billionaire arms magnate Tony Stark builds a miniature Arc Reactor and the first armored suit to escape. That turning point transforms him from a selfish playboy into the self-sacrificing heart of the Avengers."
      },
      quote: {
        tr: "Ben Iron Man'im.",
        en: "I am Iron Man."
      },
      notableFilms: ["avengers-infinity-war", "Iron Man (2008)", "Avengers: Endgame (2019)"]
    },
    {
      id: "spider-man",
      universe: "marvel",
      name: "Spider-Man",
      realName: "Peter Parker / Miles Morales",
      alignment: "hero",
      gradient: "linear-gradient(135deg, #7f1d1d 0%, #dc2626 50%, #1d4ed8 100%)",
      role: { tr: "Mahalle Kahramanı & Çoklu Evren Yıldızı", en: "Friendly Neighborhood & Multiverse Icon" },
      powers: {
        tr: ["Örümcek Hissi (Tehlike Sezgisi)", "Duvarlara Tırmanma & Süper Çeviklik", "Ağ Atıcılar", "Miles: Biyo-Elektrik & Görünmezlik"],
        en: ["Spider-Sense Danger Alert", "Wall-Crawling & Super Agility", "Web-Shooters", "Miles: Bio-Electric Venom & Camouflage"]
      },
      origin: {
        tr: "Radyoaktif bir örümcek tarafından ısırılan genç Peter Parker (ve alternatif evrende Miles Morales), sevdiklerini kaybettikten sonra 'Büyük güç, büyük sorumluluk getirir' ilkesini hayatının merkezine koyar. Marvel'ın en insani ve en çok empati kurulan kahramanıdır.",
        en: "Bitten by a radioactive spider, teen Peter Parker (and Miles Morales in Earth-1610) learns through devastating personal loss that with great power comes great responsibility—becoming Marvel's most relatable hero."
      },
      quote: {
        tr: "Büyük güç, büyük sorumluluk getirir.",
        en: "With great power, there must also come great responsibility."
      },
      notableFilms: ["spider-man-spider-verse", "avengers-infinity-war", "Spider-Man: No Way Home (2021)"]
    },
    {
      id: "captain-america",
      universe: "marvel",
      name: "Captain America",
      realName: "Steve Rogers",
      alignment: "hero",
      gradient: "linear-gradient(135deg, #172554 0%, #1d4ed8 55%, #991b1b 100%)",
      role: { tr: "İlk Yenilmez & Stratejik Lider", en: "The First Avenger & Tactical Leader" },
      powers: {
        tr: ["Süper Asker Serumu (Zirve İnsan Gücü)", "Vibranyum Kalkan Ustası", "Sarsılmaz İrade & Liderlik", "Yakın Dövüş Uzmanlığı"],
        en: ["Super-Soldier Serum Peak Physique", "Vibranium Shield Mastery", "Unbreakable Will & Tactics", "Master Hand-to-Hand Combatant"]
      },
      origin: {
        tr: "1940'larda çelimsiz ama yürekli bir genç olan Steve Rogers, Süper Asker projesiyle Captain America'ya dönüşür. 70 yıl buzda donduktan sonra modern dünyada uyanır ve değerlerinden asla ödün vermeden Avengers'ın ahlaki pusulası olur.",
        en: "A frail yet fearless 1940s youth transformed by the Super-Soldier Serum, Steve Rogers awakens after 70 years in ice to become the Avengers' unwavering moral compass in a cynical modern world."
      },
      quote: {
        tr: "Bunu bütün gün yapabilirim.",
        en: "I can do this all day."
      },
      notableFilms: ["captain-america-winter-soldier", "avengers-infinity-war", "Captain America: Civil War (2016)"]
    },
    {
      id: "scarlet-witch",
      universe: "marvel",
      name: "Scarlet Witch",
      realName: "Wanda Maximoff",
      alignment: "antihero",
      gradient: "linear-gradient(135deg, #450a0a 0%, #991b1b 55%, #581c87 100%)",
      role: { tr: "Kaos Büyüsü & Gerçeklik Bükücü", en: "Chaos Magic & Reality Warper" },
      powers: {
        tr: ["Kaos Büyüsü (Chaos Magic)", "Zihin Kontrolü & Telekinezi", "Gerçekliği Yeniden Yazma", "Darkhold Bilgeliği"],
        en: ["Chaos Magic", "Telepathy & Telekinesis", "Reality Alteration", "Darkhold Sorcery"]
      },
      origin: {
        tr: "Sokovia'daki savaşta ailesini, ardından kardeşi Pietro'yu ve sevdiği Vision'ı kaybeden Wanda, MCU'nun en güçlü ama en trajik figürlerinden biridir. Kederi onu hem kahramanlığa hem de çoklu evreni sarsan karanlık yollara sürükler.",
        en: "Marked by grief after losing her parents, twin brother Pietro, and Vision, Wanda evolves into one of the MCU's mightiest and most tragic beings—capable of rewriting reality itself."
      },
      quote: {
        tr: "Kuralı çiğneyen sen olunca kahraman oluyorsun, ben olunca düşman.",
        en: "You break the rules and become a hero. I do it and I become the enemy."
      },
      notableFilms: ["avengers-infinity-war", "WandaVision (2021)", "Doctor Strange: Multiverse of Madness (2022)"]
    },
    {
      id: "wolverine",
      universe: "marvel",
      name: "Wolverine",
      realName: "James 'Logan' Howlett",
      alignment: "antihero",
      gradient: "linear-gradient(135deg, #271a0c 0%, #92400e 55%, #1c1917 100%)",
      role: { tr: "Ölümsüz Mutant & X-Men Efsanesi", en: "Immortal Mutant & X-Men Legend" },
      powers: {
        tr: ["Hücresel İyileşme Faktörü", "Adamantium İskelet & Pençeler", "Hayvani İçgüdü & Koku Alma", "Yüzyıllık Savaş Deneyimi"],
        en: ["Accelerated Healing Factor", "Adamantium Skeleton & Claws", "Hyper-Keen Senses", "Centuries of Combat Mastery"]
      },
      origin: {
        tr: "Yüzyılı aşkın süredir yaşayan mutant Logan, Weapon X deneyinde kemikleri yok edilemez Adamantium ile kaplandıktan sonra geçmişinin acılarıyla boğuşan sert ama koruyucu bir savaşçıya dönüşür.",
        en: "A centuries-old mutant whose bones were bonded with indestructible Adamantium in the Weapon X program, Logan hides a fiercely protective heart beneath a gruff, haunted exterior."
      },
      quote: {
        tr: "Demek böyle hissettiriyormuş...",
        en: "So this is what it feels like."
      },
      notableFilms: ["logan", "X-Men: Days of Future Past (2014)", "Deadpool & Wolverine (2024)"]
    },
    {
      id: "doctor-strange",
      universe: "marvel",
      name: "Doctor Strange",
      realName: "Stephen Strange",
      alignment: "hero",
      gradient: "linear-gradient(135deg, #1e1b4b 0%, #4338ca 55%, #9f1239 100%)",
      role: { tr: "Mistik Sanatlar Ustası", en: "Master of the Mystic Arts" },
      powers: {
        tr: ["Boyut Kapıları (Sling Ring)", "Zaman Manipülasyonu & Ayna Boyutu", "Astral Projeksiyon", "Levitation Pelerini"],
        en: ["Dimensional Portals", "Mirror Dimension & Time Manipulation", "Astral Projection", "Cloak of Levitation"]
      },
      origin: {
        tr: "Kibirli ama dahi beyin cerrahı Stephen Strange, geçirdiği trafik kazasında ellerini kullanamaz hale gelince şifa ararken Kamar-Taj'da mistik sanatları keşfeder ve Dünya'yı boyutlar arası tehditlerden korur.",
        en: "After a car crash ruins his surgical career, brilliant yet arrogant Dr. Stephen Strange journeys to Kamar-Taj seeking healing—only to become Earth's foremost mystic defender."
      },
      quote: {
        tr: "14 milyon 605 olasılık gördüm. Sadece birinde kazanıyoruz.",
        en: "I saw 14,000,605 futures. We win in only one."
      },
      notableFilms: ["avengers-infinity-war", "Doctor Strange (2016)", "Spider-Man: No Way Home (2021)"]
    },
    {
      id: "thanos",
      universe: "marvel",
      name: "Thanos",
      realName: "Titanlı Thanos",
      alignment: "villain",
      gradient: "linear-gradient(135deg, #2e1065 0%, #6b21a8 55%, #a16207 100%)",
      role: { tr: "Deli Titan & Infinity Saga Baş Kötüsü", en: "The Mad Titan" },
      powers: {
        tr: ["Tanrısal Fiziksel Güç & Dayanıklılık", "Sonsuzluk Eldiveni (6 Taş)", "Kozmik Strateji Dehası", "Çift Taraflı Kılıç Ustalığı"],
        en: ["Titan-Class Strength & Durability", "Infinity Gauntlet Mastery", "Cosmic Warlord Tactics", "Master Combatant"]
      },
      origin: {
        tr: "Kendi gezegeni Titan'ın aşırı nüfus ve kaynak tükenmesi yüzünden yok oluşuna tanık olan Thanos, tüm evrendeki yaşamın yarısını rastgele yok ederek denge kurabileceğine saplantılı şekilde inanır.",
        en: "Having watched his homeworld Titan collapse from overpopulation, Thanos becomes fanatically convinced that wiping out half of all life is the universe's only salvation."
      },
      quote: {
        tr: "En zor seçimler, en güçlü iradeleri gerektirir.",
        en: "The hardest choices require the strongest wills."
      },
      notableFilms: ["avengers-infinity-war", "Avengers: Endgame (2019)"]
    },

    // DC CHARACTERS
    {
      id: "batman",
      universe: "dc",
      name: "Batman",
      realName: "Bruce Wayne",
      alignment: "hero",
      gradient: "linear-gradient(135deg, #090d16 0%, #1e293b 55%, #475569 100%)",
      role: { tr: "Kara Şövalye & Dünyanın En İyi Dedektifi", en: "The Dark Knight & World's Greatest Detective" },
      powers: {
        tr: ["Dahi Dedektif Zekası & Adli Bilim", "127+ Dövüş Sanatı Ustalığı", "WayneTech Zırh & Batmobile", "Korku Psikolojisi"],
        en: ["Genius Detective Intellect", "Peak Martial Arts Mastery", "WayneTech Gadgets & Batmobile", "Psychological Fear Tactics"]
      },
      origin: {
        tr: "Çocuk yaşta anne ve babasının gözleri önünde öldürülmesinin ardından Bruce Wayne, hayatını suçla savaşmaya adar. Hiçbir süper gücü olmamasına rağmen disiplini, zekası ve Gotham'ın gölgeleriyle en tehlikeli tanrılarla bile aşık atar.",
        en: "Witnessing his parents' murder in Crime Alley forged Bruce Wayne's lifelong vow against crime. With zero superpowers, his intellect, discipline, and mastery of shadows make him Gotham's eternal protector."
      },
      quote: {
        tr: "Ben intikamım. Ben geceyim. Ben Batman'im.",
        en: "I am vengeance. I am the night. I am Batman."
      },
      notableFilms: ["the-dark-knight", "the-batman-2022", "Batman Begins (2005)"]
    },
    {
      id: "superman",
      universe: "dc",
      name: "Superman",
      realName: "Kal-El / Clark Kent",
      alignment: "hero",
      gradient: "linear-gradient(135deg, #0c244d 0%, #1d4ed8 55%, #b91c1c 100%)",
      role: { tr: "Çelik Adam & Umudun Sembolü", en: "Man of Steel & Symbol of Hope" },
      powers: {
        tr: ["Süper Güç & Uçuş", "Isı Görüşü & Buz Nefesi", "X-Ray Görüşü & Süper Hız", "Sarı Güneş Enerjisiyle Yenilenme"],
        en: ["God-Like Strength & Flight", "Heat Vision & Freeze Breath", "X-Ray Vision & Super Speed", "Yellow Sun Empowerment"]
      },
      origin: {
        tr: "Yok olan Krypton'dan Dünya'ya gönderilen Kal-El, Kansaslı Kent ailesi tarafından sevgiyle büyütülür. Sınırsız gücünü insanlığa hükmetmek için değil, sıradan insanlara ilham ve umut vermek için kullanır.",
        en: "Sent from a dying Krypton and raised with warmth on a Kansas farm, Clark Kent chooses to use his god-like powers not to rule humanity, but to inspire hope and compassion."
      },
      quote: {
        tr: "Göğsümdeki 'S' harfi bizim dünyamızda umut anlamına gelir.",
        en: "On my world, it means hope."
      },
      notableFilms: ["man-of-steel", "Superman (1978)", "Superman (2025)"]
    },
    {
      id: "joker",
      universe: "dc",
      name: "Joker",
      realName: "Bilinmiyor / Arthur Fleck",
      alignment: "villain",
      gradient: "linear-gradient(135deg, #1a2e1a 0%, #4c1d95 55%, #991b1b 100%)",
      role: { tr: "Suçun Palyaço Prensi", en: "Clown Prince of Crime" },
      powers: {
        tr: ["Öngörülemez Kaos Stratejisi", "Kimyasal Zehirler (Joker Gazı)", "Manipülasyon & Psikolojik Savaş", "Sıfır Korku"],
        en: ["Unpredictable Chaotic Mastermind", "Chemical Weapons & Toxins", "Psychological Manipulation", "Fearless Improvisation"]
      },
      origin: {
        tr: "Kesin bir köken hikayesi olmayan Joker, toplumun ve düzenin ne kadar kırılgan olduğunu kanıtlamaya çalışan saf kaostur. Batman'in düzen ve adalet takıntısının tam zıttı olarak onun en büyük psikolojik sınavıdır.",
        en: "Lacking any single definitive origin, the Joker embodies pure anarchy—testing Gotham's morality and serving as the ultimate philosophical mirror to Batman's order."
      },
      quote: {
        tr: "Delilik, bildiğin gibi yerçekimi gibidir; sadece küçük bir itme gerekir.",
        en: "Madness, as you know, is like gravity. All it takes is a little push."
      },
      notableFilms: ["the-dark-knight", "joker-2019"]
    },
    {
      id: "wonder-woman",
      universe: "dc",
      name: "Wonder Woman",
      realName: "Prenses Diana",
      alignment: "hero",
      gradient: "linear-gradient(135deg, #7c2d12 0%, #b91c1c 50%, #ca8a04 100%)",
      role: { tr: "Themyscira Savaşçısı & Adalet Elçisi", en: "Amazon Warrior & Justice Icon" },
      powers: {
        tr: ["Yarı-Tanrıça Gücü & Dayanıklılık", "Gerçeklik Kementi (Lasso of Truth)", "Kırılmaz Bileklikler", "Uçuş & Kılıç/Kalkan Ustalığı"],
        en: ["Demigod Strength & Speed", "Lasso of Truth", "Indestructible Bracelets", "Master Sword & Shield Warrior"]
      },
      origin: {
        tr: "Amazon kadınlarının gizli adası Themyscira'da büyüyen Prenses Diana, insanlığın dünyasına adım atarak savaşın ortasında merhameti ve adaleti savunur. DC üçlüsünün (Trinity) kalbidir.",
        en: "Raised on the hidden Amazon island of Themyscira, Princess Diana enters the world of mortals to defend peace, truth, and compassion alongside Batman and Superman."
      },
      quote: {
        tr: "Önemli olan neyi hak ettiğin değil, neye inandığındır.",
        en: "It's not about deserve. It's about what you believe."
      },
      notableFilms: ["Wonder Woman (2017)", "Zack Snyder's Justice League (2021)"]
    },
    {
      id: "harley-quinn",
      universe: "dc",
      name: "Harley Quinn",
      realName: "Dr. Harleen Quinzel",
      alignment: "antihero",
      gradient: "linear-gradient(135deg, #831843 0%, #db2777 50%, #1d4ed8 100%)",
      role: { tr: "Öngörülemez Anti-Kahraman", en: "Chaotic Anti-Hero" },
      powers: {
        tr: ["Olimpik Düzey Akrobasi", "Yakın Dövüş & Çekiç/Sopa", "Psikiyatrist Analiz Yeteneği", "Zehir Bağışıklığı"],
        en: ["Olympic-Level Acrobatics", "Weapon & Mallet Combat", "Psychiatric Profiling", "Toxin Immunity"]
      },
      origin: {
        tr: "Arkham Akıl Hastanesi'nde parlak bir psikiyatristken Joker'i tedavi etmeye çalışırken onun etkisine kapılan Harleen, zamanla Joker'in gölgesinden kurtulup kendi başına korkusuz bir anti-kahramana dönüşür.",
        en: "Once a brilliant Arkham psychiatrist who fell under the Joker's spell, Harley eventually breaks free to become an unpredictable, fiercely independent fan-favorite anti-hero."
      },
      quote: {
        tr: "Biz kötüyüz, yaptığımız iş bu!",
        en: "We're bad guys, it's what we do!"
      },
      notableFilms: ["the-suicide-squad-2021", "Birds of Prey (2020)"]
    },
    {
      id: "the-flash",
      universe: "dc",
      name: "The Flash",
      realName: "Barry Allen",
      alignment: "hero",
      gradient: "linear-gradient(135deg, #7f1d1d 0%, #dc2626 55%, #eab308 100%)",
      role: { tr: "Dünyanın En Hızlı Adamı", en: "The Fastest Man Alive" },
      powers: {
        tr: ["Speed Force Bağlantısı", "Işık Hızının Ötesinde Koşma", "Zaman Yolculuğu & Çoklu Evren Geçişi", "Titreşimle Duvarlardan Geçme"],
        en: ["Speed Force Conduit", "Beyond-Light-Speed Movement", "Time Travel & Multiverse Crossing", "Molecular Phasing"]
      },
      origin: {
        tr: "Adli tıp uzmanı Barry Allen, kimyasallar ve yıldırımın aynı anda çarpmasıyla Speed Force'a bağlanır. Hızı sayesinde DC evreninde zaman kırılmalarının (Flashpoint) ve çoklu evrenlerin kilit ismidir.",
        en: "Struck by lightning amid lab chemicals, forensic scientist Barry Allen taps into the Speed Force—making him the fastest hero alive and the catalyst for DC's Flashpoint multiverse shifts."
      },
      quote: {
        tr: "Geçmişi değiştirmeye çalıştığında, kırılan tek şey zaman değildir.",
        en: "When you try to fix the past, you can break the future."
      },
      notableFilms: ["Zack Snyder's Justice League (2021)", "The Flash (2023)"]
    },
    {
      id: "lex-luthor",
      universe: "dc",
      name: "Lex Luthor",
      realName: "Alexander Joseph Luthor",
      alignment: "villain",
      gradient: "linear-gradient(135deg, #14532d 0%, #15803d 55%, #3f3f46 100%)",
      role: { tr: "Metropolis'in Dahi Milyarderi", en: "Metropolis's Genius Antagonist" },
      powers: {
        tr: ["Üstün Bilimsel & Stratejik Zeka", "Kryptonite Silahları & Warsuit", "Sınırsız Kurumsal Güç", "Medya & Politik Manipülasyon"],
        en: ["Peerless Scientific Intellect", "Kryptonite Tech & Warsuit", "LexCorp Global Influence", "Political Manipulation"]
      },
      origin: {
        tr: "İnsanlığın zirvesini temsil ettiğine inanan LexCorp patronu Lex Luthor, uzaylı Superman'in varlığını insan potansiyeline hakaret olarak görür. Güçsüz bir insanın zekasıyla bir tanrıyı alt etmeye çalışır.",
        en: "Believing himself the pinnacle of human achievement, LexCorp CEO Lex Luthor views the alien Superman as an insult to humanity—waging war through sheer intellect, wealth, and Kryptonite."
      },
      quote: {
        tr: "Tanrı mutlak güçlüyse, mutlak iyi olamaz.",
        en: "If God is all-powerful, He cannot be all-good."
      },
      notableFilms: ["Batman v Superman (2016)", "Superman (2025)"]
    }
  ],
};
