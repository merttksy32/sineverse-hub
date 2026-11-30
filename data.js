// Curated bilingual data for Categories, Movies, Universe Guides, and Initial Forum Threads
window.APP_DATA = {
  CATEGORIES: [
    {
      id: "marvel",
      name: { tr: "Marvel", en: "Marvel" },
      color: "#e62429",
      isSystem: true
    },
    {
      id: "dc",
      name: { tr: "DC", en: "DC" },
      color: "#0476f2",
      isSystem: true
    },
    {
      id: "scifi",
      name: { tr: "Bilim Kurgu & Fantastik", en: "Sci-Fi & Fantasy" },
      color: "#8b5cf6",
      isSystem: true
    },
    {
      id: "crime",
      name: { tr: "Dram, Suç & Gerilim", en: "Drama, Crime & Thriller" },
      color: "#f59e0b",
      isSystem: true
    },
    {
      id: "animation",
      name: { tr: "Animasyon & Anime", en: "Animation & Anime" },
      color: "#14b8a6",
      isSystem: true
    }
  ],

  POSTER_PRESETS: [
    { id: "crimson", label: "Marvel Crimson", gradient: "linear-gradient(135deg, #4b0d16 0%, #8f1d2c 55%, #1c1026 100%)" },
    { id: "cobalt", label: "DC Cobalt", gradient: "linear-gradient(135deg, #0b1324 0%, #1d4e89 55%, #121826 100%)" },
    { id: "cosmic", label: "Cosmic Nebula", gradient: "linear-gradient(135deg, #1b1738 0%, #632b6c 50%, #d1495b 100%)" },
    { id: "dune", label: "Desert Gold", gradient: "linear-gradient(135deg, #3b2310 0%, #8f5722 50%, #1d1512 100%)" },
    { id: "emerald", label: "Emerald Noir", gradient: "linear-gradient(135deg, #0b2922 0%, #165e4d 55%, #0e131b 100%)" },
    { id: "obsidian", label: "Obsidian Drama", gradient: "linear-gradient(135deg, #17171f 0%, #373c4f 55%, #0c0d12 100%)" }
  ],

  MOVIES: [
    {
      id: "avengers-infinity-war",
      title: "Avengers: Infinity War",
      universe: "marvel",
      year: 2018,
      duration: 149,
      rating: 8.4,
      moods: ["epic", "emotional"],
      director: "Anthony & Joe Russo",
      gradient: "linear-gradient(135deg, #4b0d16 0%, #8f1d2c 50%, #241338 100%)",
      badge: "MCU • Faz 3",
      genres: {
        tr: ["Süper Kahraman", "Aksiyon", "Bilim Kurgu"],
        en: ["Superhero", "Action", "Sci-Fi"]
      },
      tagline: {
        tr: "Bütün evren tek bir şıklatma uzağında.",
        en: "An entire universe. Once and for all."
      },
      premise: {
        tr: "Marvel Sinematik Evreni'nin 10 yıllık hikayesini zirveye taşıyan filmde Avengers ve Galaksinin Koruyucuları, altı Sonsuzluk Taşı'nı toplayıp evrendeki yaşamın yarısını yok etmeyi hedefleyen Thanos'u durdurmak için güçlerini birleştirir.",
        en: "The Avengers and Guardians of the Galaxy must unite across Earth and space to stop the Mad Titan Thanos from collecting all six Infinity Stones and wiping out half of all life."
      },
      spoilerSummary: {
        tr: "Film doğrudan Thanos'un Xandar'dan Güç Taşı'nı alması ve Asgard gemisine saldırıp Loki'yi öldürerek Uzay Taşı'nı ele geçirmesiyle başlar. Ekip bölünür: Tony Stark, Doctor Strange ve Spider-Man, Ebony Maw'ın peşinden Titan gezegenine giderken; Thor, Rocket ve Groot, Nidavellir'de Stormbreaker baltasını dövmeye gider. Thanos, Ruh Taşı için Vormir'de kızı Gamora'yı feda eder. Wakanda savaşında Thor son anda yetişse de Thanos'un göğsüne vurur; Thanos 'Kafama vurmalıydın' diyerek parmaklarını şıklatır. Spider-Man, Doctor Strange, Black Panther ve kahramanların yarısı küle dönüşürken film şok edici bir sessizlikle biter.",
        en: "Opening immediately after Thor: Ragnarok, Thanos slaughters the Asgardian refugees and kills Loki to claim the Space Stone. The heroes split into squads: Iron Man, Doctor Strange, and Spider-Man battle on Titan alongside Guardians, while Captain America leads the defense of Vision in Wakanda and Thor forges Stormbreaker on Nidavellir. To obtain the Soul Stone on Vormir, Thanos sacrifices his adoptive daughter Gamora. Even after Thor strikes Thanos in the chest in Wakanda, Thanos snaps his fingers with the completed Gauntlet, turning half of all life—including Spider-Man, Black Panther, and Doctor Strange—to dust."
      },
      universeImpact: {
        tr: "MCU'nun Infinity Saga döneminin kırılma noktasıdır. 'Blip' olayını başlatır ve doğrudan Avengers: Endgame'e bağlanır.",
        en: "Defines the climax of the MCU's Infinity Saga, triggering 'The Blip' and leading directly into Avengers: Endgame."
      },
      watchOrderNote: {
        tr: "En iyi deneyim için Civil War, Doctor Strange ve Thor: Ragnarok sonrası izlenmeli.",
        en: "Best watched after Captain America: Civil War, Doctor Strange, and Thor: Ragnarok."
      },
      keyCharacters: ["Thanos", "Iron Man", "Thor", "Doctor Strange", "Spider-Man", "Gamora"],
      whyWatch: {
        tr: "Kötü karakterin (Thanos) başrolde olduğu, temposu bir an bile düşmeyen nadir çizgi roman uyarlamalarından biri.",
        en: "One of the rare comic-book films told from the villain's perspective with relentless pacing and iconic stakes."
      }
    },
    {
      id: "captain-america-winter-soldier",
      title: "Captain America: The Winter Soldier",
      universe: "marvel",
      year: 2014,
      duration: 136,
      rating: 7.8,
      moods: ["epic", "dark"],
      director: "Anthony & Joe Russo",
      gradient: "linear-gradient(135deg, #162238 0%, #2b4570 55%, #5b1d25 100%)",
      badge: "MCU • Faz 2",
      genres: {
        tr: ["Politik Gerilim", "Aksiyon", "Casusluk"],
        en: ["Political Thriller", "Action", "Spy"]
      },
      tagline: {
        tr: "Kimseye güvenme. Özellikle de sisteme.",
        en: "In heroes we trust — until the system breaks."
      },
      premise: {
        tr: "Steve Rogers modern dünyaya alışmaya çalışırken, S.H.I.E.L.D. içinde korkunç bir komplo ortaya çıkar. Black Widow ve Falcon ile birlikte hem örgütün içindeki karanlık sırlarla hem de efsanevi suikastçı Winter Soldier ile yüzleşir.",
        en: "While adapting to the modern world, Steve Rogers uncovers a conspiracy deep inside S.H.I.E.L.D. alongside Black Widow and Falcon, facing a lethal phantom assassin known as the Winter Soldier."
      },
      spoilerSummary: {
        tr: "Nick Fury'ye düzenlenen suikastın ardından Steve ve Natasha, S.H.I.E.L.D.'in kuruluşundan beri Hydra tarafından sızıldığını keşfeder. Alexander Pierce yönetimindeki Insight Projesi, milyonlarca potansiyel tehdidi önceden yok edecek dev Helicarrier'lar inşa etmektedir. Winter Soldier'ın aslında 1945'te öldüğü sanılan ve Hydra tarafından beyni yıkanan Steve'in en yakın dostu Bucky Barnes olduğu ortaya çıkar. Ekip Triskelion'daki hava savaşında Helicarrier'ları birbirine düşürür ve S.H.I.E.L.D. resmen çöker.",
        en: "After Nick Fury is ambushed, Steve and Natasha discover that Hydra secretly grew inside S.H.I.E.L.D. for decades. Alexander Pierce's Project Insight aims to deploy predictive Helicarriers to eliminate millions of future threats. Steve learns the Winter Soldier is his long-lost best friend Bucky Barnes, brainwashed by Hydra. With Sam Wilson (Falcon) and Maria Hill, they sabotage the Helicarriers at the Triskelion, dismantling S.H.I.E.L.D. completely."
      },
      universeImpact: {
        tr: "S.H.I.E.L.D.'i dağıtarak Avengers'ın dünyayı kendi başına savunmak zorunda kalacağı yeni dönemi ve Civil War çatışmasının temelini atar.",
        en: "Dissolves S.H.I.E.L.D., reshaping the entire MCU landscape and planting the seeds for Civil War."
      },
      watchOrderNote: {
        tr: "İlk Avengers filminden sonra izlenebilecek en iyi solo Marvel filmlerinden biridir.",
        en: "One of the strongest standalone MCU sequels right after The Avengers (2012)."
      },
      keyCharacters: ["Steve Rogers", "Natasha Romanoff", "Bucky Barnes", "Sam Wilson", "Nick Fury"],
      whyWatch: {
        tr: "70'ler politik gerilim sineması havasında, CGI yerine yakın dövüş koreografisiyle parlayan bir Marvel klasiği.",
        en: "Plays like a 1970s paranoid spy thriller with grounded, hard-hitting hand-to-hand choreography."
      }
    },
    {
      id: "spider-man-spider-verse",
      title: "Spider-Man: Into the Spider-Verse",
      universe: "marvel",
      year: 2018,
      duration: 117,
      rating: 8.4,
      moods: ["cosmic", "emotional", "epic"],
      director: "Bob Persichetti, Peter Ramsey, Rodney Rothman",
      gradient: "linear-gradient(135deg, #2d124d 0%, #c81d4e 55%, #0c7bb3 100%)",
      badge: "Marvel • Çoklu Evren",
      genres: {
        tr: ["Animasyon", "Aksiyon", "Çoklu Evren"],
        en: ["Animation", "Action", "Multiverse"]
      },
      tagline: {
        tr: "Maskeyi herkes takabilir.",
        en: "Anyone can wear the mask."
      },
      premise: {
        tr: "Brooklynli genç Miles Morales radyoaktif bir örümcek tarafından ısırılır. Kingpin'in boyutlar arası makinesini çalıştırmasıyla farklı evrenlerden gelen Örümcek Adamlar Miles'ın dünyasında buluşur.",
        en: "Brooklyn teen Miles Morales gains spider powers just as Kingpin opens a dimensional collider, pulling Spider-People from alternate realities into Miles's universe."
      },
      spoilerSummary: {
        tr: "Miles'ın evrenindeki Peter Parker, Kingpin tarafından öldürülür ve makineyi kapatacak anahtarı Miles'a emanet eder. Miles, alternatif bir evrenden gelen yorgun Peter B. Parker, Gwen Stacy (Spider-Gwen), Spider-Man Noir, Peni Parker ve Spider-Ham ile tanışır. Miles, amcası Aaron'un aslında Prowler olduğunu öğrenir ve Kingpin Aaron'u öldürür. Kendi içindeki korkuyu aşan Miles ('Leap of Faith' sahnesi) güçlerini kontrol eder, diğer Örümcek'leri evlerine gönderir ve Kingpin'i yenerek Brooklyn'in yeni Spider-Man'i olur.",
        en: "Miles witnesses his universe's Peter Parker die at Kingpin's hands and inherits the override key. He teams up with jaded Peter B. Parker, Gwen Stacy, Spider-Man Noir, Peni Parker, and Spider-Ham. After discovering his beloved Uncle Aaron is the Prowler—and losing him to Kingpin—Miles masters his invisibility and venom strike during the iconic 'Leap of Faith', sends the other Spider-heroes home, and defeats Kingpin."
      },
      universeImpact: {
        tr: "Sinema tarihine 'Çoklu Evren' kavramını en yaratıcı görsel dille yerleştiren ve animasyon standartlarını değiştiren başyapıt.",
        en: "Revolutionized modern animation and brought the Spider-Verse multiverse concept into mainstream cinema."
      },
      watchOrderNote: {
        tr: "Hiçbir ön hazırlık gerektirmeden tek başına harika izlenir; ardından Across the Spider-Verse gelir.",
        en: "Completely standalone and welcoming; follow it up with Across the Spider-Verse."
      },
      keyCharacters: ["Miles Morales", "Peter B. Parker", "Gwen Stacy", "Kingpin", "Uncle Aaron"],
      whyWatch: {
        tr: "Her karesi yaşayan bir çizgi roman sayfası gibi; müzikleri ve 'inanç sıçraması' sahnesiyle unutulmaz.",
        en: "Every frame looks like a living comic book, backed by an incredible soundtrack and heartfelt coming-of-age arc."
      }
    },
    {
      id: "guardians-vol-3",
      title: "Guardians of the Galaxy Vol. 3",
      universe: "marvel",
      year: 2023,
      duration: 150,
      rating: 7.9,
      moods: ["cosmic", "emotional"],
      director: "James Gunn",
      gradient: "linear-gradient(135deg, #271546 0%, #6d2e8b 50%, #d45b3b 100%)",
      badge: "MCU • Faz 5",
      genres: {
        tr: ["Bilim Kurgu", "Macera", "Komedi / Dram"],
        en: ["Sci-Fi", "Adventure", "Comedy / Drama"]
      },
      tagline: {
        tr: "Son bir kez daha gökyüzüne.",
        en: "Once more with feeling."
      },
      premise: {
        tr: "Knowhere'de yeni bir düzen kurmaya çalışan Koruyucular, Rocket'ın karanlık geçmişinden gelen Yüksek Evrimci'nin (High Evolutionary) saldırısına uğrar. Ekip Rocket'ı kurtarmak için zamana karşı yarışır.",
        en: "Settling into Knowhere, the Guardians are rocked when Rocket's past resurfaces via the ruthless High Evolutionary, forcing the team on a desperate mission to save Rocket's life."
      },
      spoilerSummary: {
        tr: "Adam Warlock'un saldırısında ağır yaralanan Rocket'ın göğsünde öldürücü bir kilit mekanizması olduğu ortaya çıkar. Ekip, Rocket'ın yaratıcısı Yüksek Evrimci'nin izini sürer. Geri dönüşlerde Rocket'ın Lylla, Teefs ve Floor adlı deney hayvanı arkadaşlarıyla kurduğu bağı ve onları kaybetme travmasını izleriz. Quill ve Gamora şifreyi ele geçirir; Rocket ölümden döner ve Yüksek Evrimci'nin gemisindeki tüm masum canlıları kurtarır. Finalde Koruyucular kendi yollarına ayrılır; Rocket yeni ekibin kaptanı olurken Quill Dünya'ya dedesinin yanına döner.",
        en: "After Adam Warlock critically wounds Rocket, a kill-switch blocks the team from healing him. As the Guardians infiltrate the High Evolutionary's bio-ship Orgoscope, flashbacks reveal Rocket's tragic youth alongside fellow test subjects Lylla, Teefs, and Floor. The team retrieves the override code, revives Rocket, rescues every captive creature aboard the High Evolutionary's ship, and goes their separate ways—with Rocket taking over as captain and Quill returning to Earth."
      },
      universeImpact: {
        tr: "Orijinal Koruyucular üçlemesine duygusal bir veda sunar ve kozmik Marvel tarafında yeni kadronun kapısını açar.",
        en: "Gives a heartfelt send-off to James Gunn's original Guardians roster and sets up a new cosmic team."
      },
      watchOrderNote: {
        tr: "Guardians Vol. 1 & 2 ve Endgame sonrası izlenmelidir.",
        en: "Watch after Guardians Vol. 1 & 2 and Avengers: Endgame."
      },
      keyCharacters: ["Rocket Raccoon", "Star-Lord", "Nebula", "Drax", "Mantis", "High Evolutionary"],
      whyWatch: {
        tr: "Sadece eğlenceli bir uzay macerası değil, MCU'nun en duygusal karakter köken hikayelerinden birine sahip.",
        en: "Delivers both cosmic humor and arguably the most emotionally devastating origin story in the MCU."
      }
    },
    {
      id: "logan",
      title: "Logan",
      universe: "marvel",
      year: 2017,
      duration: 137,
      rating: 8.1,
      moods: ["dark", "emotional"],
      director: "James Mangold",
      gradient: "linear-gradient(135deg, #2b1d12 0%, #5c381f 50%, #1c1917 100%)",
      badge: "X-Men • R-Rated",
      genres: {
        tr: ["Dram", "Western", "Süper Kahraman"],
        en: ["Drama", "Neo-Western", "Superhero"]
      },
      tagline: {
        tr: "Zamanı dolduğunda kahramanlar da yaşlanır.",
        en: "His time has come."
      },
      premise: {
        tr: "2029 yılında mutantların neredeyse yok olduğu bir dünyada yaşlanmış ve iyileşme gücü zayıflamış Wolverine (Logan), hasta Profesör X'e bakarken kendi DNA'sından üretilmiş genç mutant Laura (X-23) ile yolları kesişir.",
        en: "In a bleak 2029 where mutants are nearly extinct, an aging, weary Wolverine cares for an ailing Professor X until a mysterious young mutant named Laura forces him onto one last road trip."
      },
      spoilerSummary: {
        tr: "Logan, Transigen şirketinin elinden kaçan genç mutant Laura'yı Kuzey Dakota'daki güvenli bölge Eden'a götürmeyi kabul eder. Yolculuk sırasında Logan'ın genç ve vahşi bir klonu olan X-24, Profesör Charles Xavier'ı öldürür. Logan son bir kez mutant güçlendirici serumu kullanarak diğer çocukların Kanada sınırına geçmesini sağlar ve X-24 ile son bir ölümcül mücadeleye girer. Laura, X-24'ü adamantium mermiyle vurarak öldürür; ağır yaralı Logan ise Laura'nın kollarında huzurla ölür. Laura, Logan'ın mezarındaki haçı 'X' şeklinde yana yatırır.",
        en: "Logan reluctantly agrees to escort Laura—a child cloned from his own DNA—toward a mutant sanctuary called Eden near the Canadian border. Along the way, a feral younger clone of Logan (X-24) kills Professor Xavier. At the border, Logan injects an entire vial of mutant serum to protect the fleeing children, fighting X-24 to exhaustion until Laura shoots the clone with an adamantium bullet. Logan dies peacefully holding Laura's hand, and she tilts the wooden cross on his grave into an 'X'."
      },
      universeImpact: {
        tr: "Çizgi roman filmlerinin yetişkin, dramatik ve western tonunda Oscar adayı olabileceğini kanıtlayan mihenk taşı.",
        en: "Proved comic-book cinema can be an intimate, Oscar-nominated neo-Western drama."
      },
      watchOrderNote: {
        tr: "X-Men evrenine aşina olmak artı sağlar ama tek başına da güçlü bir dramdır.",
        en: "Works brilliantly even as a standalone neo-Western drama."
      },
      keyCharacters: ["Logan / Wolverine", "Laura (X-23)", "Charles Xavier", "Caliban"],
      whyWatch: {
        tr: "Süper kahraman klişelerinden arınmış, Hugh Jackman ve Patrick Stewart'ın kariyer performanslarını sunduğu bir veda.",
        en: "Stripped of flashy CGI tropes, anchored by career-best performances from Hugh Jackman and Patrick Stewart."
      }
    },
    {
      id: "the-dark-knight",
      title: "The Dark Knight",
      universe: "dc",
      year: 2008,
      duration: 152,
      rating: 9.0,
      moods: ["dark", "epic"],
      director: "Christopher Nolan",
      gradient: "linear-gradient(135deg, #0b1324 0%, #1d3557 55%, #16181f 100%)",
      badge: "DC • Nolan Üçlemesi",
      genres: {
        tr: ["Suç", "Gerilim", "Aksiyon"],
        en: ["Crime", "Thriller", "Action"]
      },
      tagline: {
        tr: "Neden bu kadar ciddisin?",
        en: "Why so serious?"
      },
      premise: {
        tr: "Batman, Teğmen Gordon ve Bölge Savcısı Harvey Dent Gotham'daki organize suçu neredeyse bitirmek üzeredir. Ancak kaostan beslenen anarşist suç dehası Joker ortaya çıkar ve şehrin ahlaki sınırlarını sınar.",
        en: "With help from Lt. Jim Gordon and DA Harvey Dent, Batman has Gotham's mob on the ropes—until a chaotic criminal mastermind known as the Joker turns the city into an ideological battlefield."
      },
      spoilerSummary: {
        tr: "Joker, Gotham'ı kendi kurallarına çekmek için şehrin umudu olan Harvey Dent'i hedef alır. Rachel Dawes ve Harvey'yi iki farklı depoya hapsedip Batman'i imkansız bir seçime zorlar; Rachel ölür, Harvey'nin yüzünün yarısı yanar ve Two-Face'e dönüşür. Joker iki feribotu patlayıcılarla doldurup sivilleri ve mahkumları birbirini yok etmeye zorlasa da kimse düğmeye basmaz. Batman Joker'i yakalar, ancak Dent Gordon'un ailesini tehdit edince Batman Dent'i durdurmak zorunda kalır ve Dent düşerek ölür. Gotham'ın umudunu korumak için Batman, Dent'in işlediği suçları üstlenir ve kaçak bir 'Kara Şövalye'ye dönüşür.",
        en: "The Joker traps Rachel Dawes and Harvey Dent in separate rigged buildings, forcing Batman into an impossible choice; Rachel dies and Dent is horribly scarred, becoming Two-Face. Joker then rigs two ferries—one carrying civilians, one prisoners—to test Gotham's soul, though neither boat detonates the other. After capturing Joker, Batman confronts Two-Face to save Gordon's family; Dent falls to his death. To preserve Dent's untarnished symbol of hope, Batman takes the blame for Dent's crimes and flees into the night."
      },
      universeImpact: {
        tr: "Modern süper kahraman sinemasının çıtasını belirleyen, Heath Ledger'a ölümünden sonra Oscar kazandıran başyapıt.",
        en: "Redefined superhero cinema forever and earned Heath Ledger a legendary posthumous Academy Award."
      },
      watchOrderNote: {
        tr: "Batman Begins (2005) sonrası izlenmeli, ardından The Dark Knight Rises (2012) gelir.",
        en: "Second chapter of Nolan's trilogy—watch after Batman Begins and before The Dark Knight Rises."
      },
      keyCharacters: ["Bruce Wayne / Batman", "Joker", "Harvey Dent / Two-Face", "Jim Gordon"],
      whyWatch: {
        tr: "Yalnızca en iyi DC filmi değil, sinema tarihinin en iyi suç gerilimlerinden biri.",
        en: "Not just a top DC movie, but one of the greatest crime thrillers in film history."
      }
    },
    {
      id: "the-batman-2022",
      title: "The Batman",
      universe: "dc",
      year: 2022,
      duration: 176,
      rating: 7.8,
      moods: ["dark", "mindbending"],
      director: "Matt Reeves",
      gradient: "linear-gradient(135deg, #2a0808 0%, #7c1414 48%, #0d0d12 100%)",
      badge: "DC • Elseworlds",
      genres: {
        tr: ["Dedektif Noir", "Suç", "Gizem"],
        en: ["Neo-Noir", "Crime", "Mystery"]
      },
      tagline: {
        tr: "Maskeyi indir. Gerçekle yüzleş.",
        en: "Unmask the truth."
      },
      premise: {
        tr: "Batman olarak ikinci yılını geçiren Bruce Wayne, Gotham'ın yozlaşmış elitlerini bilmeceler bırakarak avlayan Riddler'ın izini sürerken şehrin yeraltı dünyasına ve kendi ailesinin geçmişine dair karanlık sırlarla yüzleşir.",
        en: "In his second year of fighting crime, Batman tracks a sadistic serial killer called the Riddler who leaves cryptic clues targeting Gotham's corrupt elite—leading straight into Bruce Wayne's own family secrets."
      },
      spoilerSummary: {
        tr: "Riddler, belediye başkanı ve polis komiseri gibi yozlaşmış isimleri öldürerek 'Renewal' fonunun mafya babası Carmine Falcone tarafından ele geçirildiğini ifşa eder. Bruce, babası Thomas Wayne'in de istemeden bir gazetecinin ölümüne karıştığını öğrenir. Falcone, Selina Kyle'ın babası çıkar ve tam tutuklanacakken Riddler tarafından keskin nişancıyla vurulur. Riddler yakalansa da asıl planı şehrin su setlerini patlatıp Gotham'ı sular altında bırakmaktır. Batman, sel felaketinin ortasında insanları kurtararak 'intikam' sembolünden 'umut' sembolüne dönüşür.",
        en: "The Riddler murders corrupt Gotham officials to expose how mob boss Carmine Falcone hijacked the city's Renewal Fund—and reveals Thomas Wayne's buried mistake. Falcone, secretly Selina Kyle's father, is assassinated by Riddler right outside the Iceberg Lounge. Even behind bars, Riddler detonates bombs along Gotham's seawall, flooding the city. Batman battles Riddler's online followers at Gotham Square Garden and realizes he must become a beacon of hope rather than mere vengeance."
      },
      universeImpact: {
        tr: "DC Ana Evreni'nden bağımsız 'Elseworlds' çizgisinde ilerler; The Penguin dizisi ve The Batman Part II ile büyümektedir.",
        en: "Anchors Matt Reeves' grounded DC Elseworlds saga alongside The Penguin series and The Batman Part II."
      },
      watchOrderNote: {
        tr: "Önceki Batman filmleriyle bağlantısı yoktur; tek başına doğrudan izlenebilir.",
        en: "Completely standalone reboot—requires zero prior viewing."
      },
      keyCharacters: ["Bruce Wayne / Batman", "Selina Kyle / Catwoman", "The Riddler", "Oswald Cobblepot"],
      whyWatch: {
        tr: "Batman'i ilk kez gerçekten bir 'dedektif' gibi işleyen, Se7en ve Zodiac esintili yağmurlu Gotham atmosferi.",
        en: "Finally treats Batman as the World's Greatest Detective inside a rain-soaked Se7en-meets-Zodiac noir atmosphere."
      }
    },
    {
      id: "joker-2019",
      title: "Joker",
      universe: "dc",
      year: 2019,
      duration: 122,
      rating: 8.4,
      moods: ["dark", "emotional"],
      director: "Todd Phillips",
      gradient: "linear-gradient(135deg, #1b2d2a 0%, #6b2419 52%, #a67c2e 100%)",
      badge: "DC • Karakter İncelemesi",
      genres: {
        tr: ["Psikolojik Dram", "Suç"],
        en: ["Psychological Drama", "Crime"]
      },
      tagline: {
        tr: "Mutlu bir yüz takın.",
        en: "Put on a happy face."
      },
      premise: {
        tr: "1981 Gotham'ında toplum tarafından dışlanan, stand-up komedyeni olmayı hayal eden palyaço Arthur Fleck'in akıl sağlığını yitirip kaotik bir halk sembolüne dönüşmesinin rahatsız edici portresi.",
        en: "In 1981 Gotham City, a struggling party clown and aspiring stand-up comedian named Arthur Fleck descends into madness after relentless isolation and societal neglect."
      },
      spoilerSummary: {
        tr: "İşini kaybeden ve sosyal destekleri kesilen Arthur, metroda kendisine saldıran üç Wall Street çalışanını vurur ve farkında olmadan zengin karşıtı bir protesto dalgasını tetikler. Annesinin eski dosyalarını okurken çocukluğunda istismara uğradığını öğrenir ve hayal dünyasındaki komşu ilişkisinin de tamamen sanrı olduğunu fark eder. İdolü Murray Franklin'in canlı yayın şovuna 'Joker' adıyla çıkar, cinayetleri itiraf edip toplumu eleştirdikten sonra Murray'i canlı yayında vurur. Sokaklardaki isyanların ortasında bir polis arabasının üstünde kanlı gülümsemesini çizerken Thomas ve Martha Wayne bir ara sokakta öldürülür.",
        en: "After losing his job and psychiatric medication, Arthur shoots three abusive Wayne Enterprises employees on a subway, accidentally sparking anti-elite riots. He uncovers dark truths about his childhood abuse and realizes his romance with his neighbor was entirely imagined. Invited onto Murray Franklin's late-night show as a joke, Arthur comes out as 'Joker', confesses on live TV, and shoots Murray. While rioters hail him in the streets, Thomas and Martha Wayne are gunned down in an alley."
      },
      universeImpact: {
        tr: "Venedik Film Festivali'nde Altın Aslan kazanan ilk çizgi roman filmi olarak tarihe geçmiştir.",
        en: "Became the first comic-book film to win the Golden Lion at the Venice Film Festival and earned Joaquin Phoenix an Oscar."
      },
      watchOrderNote: {
        tr: "Taxi Driver ve The King of Comedy sevenler için mükemmel bağımsız DC filmi.",
        en: "A standalone psychological character study ideal for fans of Taxi Driver and The King of Comedy."
      },
      keyCharacters: ["Arthur Fleck / Joker", "Murray Franklin", "Sophie Dumond", "Thomas Wayne"],
      whyWatch: {
        tr: "Joaquin Phoenix'in hipnotik oyunculuğu ve Hildur Guðnadóttir'in çello ağırlıklı müzikleriyle tüyler ürpertici.",
        en: "Driven by Joaquin Phoenix's hypnotic performance and Hildur Guðnadóttir's haunting cello score."
      }
    },
    {
      id: "the-suicide-squad-2021",
      title: "The Suicide Squad",
      universe: "dc",
      year: 2021,
      duration: 132,
      rating: 7.2,
      moods: ["cosmic", "epic"],
      director: "James Gunn",
      gradient: "linear-gradient(135deg, #2d0b3a 0%, #b51756 50%, #e09f3e 100%)",
      badge: "DC • James Gunn",
      genres: {
        tr: ["Aksiyon", "Kara Komedi", "Bilim Kurgu"],
        en: ["Action", "Dark Comedy", "Sci-Fi"]
      },
      tagline: {
        tr: "Dünyayı kurtarmak için ölmeye hazırlar.",
        en: "They're dying to save the world."
      },
      premise: {
        tr: "Belle Reve hapishanesindeki en tehlikeli ve tuhaf DC kötüleri (Harley Quinn, Bloodsport, Peacemaker, King Shark), Corto Maltese adasındaki gizli bir uzaylı projesini yok etmek için intihar görevine gönderilir.",
        en: "Imprisoned DC supervillains including Bloodsport, Harley Quinn, Peacemaker, and King Shark are dropped onto a hostile island to destroy a secret Nazi-era laboratory housing an alien threat."
      },
      spoilerSummary: {
        tr: "İlk ekip plajda yem olarak feda edilirken asıl ekip adaya sızar. Jotunheim laboratuvarında ABD'nin yıllarca 'Starro the Conqueror' adlı dev bir uzaylı denizyıldızı üzerinde deney yaptığı ortaya çıkar. Peacemaker, gizli belgeleri yok etmek için Rick Flag'i öldürür ve Bloodsport tarafından vurulur. Starro serbest kalıp şehri zihin kontrolüyle ele geçirdiğinde ekip Amanda Waller'ın emrine karşı gelerek halka yardım eder. Ratcatcher 2'nin çağırdığı milyonlarca fare ve Harley'nin mızrağıyla Starro içeriden yok edilir.",
        en: "After a decoy team is wiped out on the beach, the main squad infiltrates Jotunheim and discovers Starro the Conqueror—a giant telepathic alien starfish secretly funded by the US government. Peacemaker kills Rick Flag to bury the evidence before Bloodsport shoots him down. Defying Amanda Waller's orders, the surviving misfits rally to save the island's citizens, defeating Starro with Ratcatcher 2's swarm of rats and Harley Quinn's javelin."
      },
      universeImpact: {
        tr: "James Gunn'ın DC Studios eş başkanı olmadan önce DC'deki tonunu gösterdiği film; Peacemaker dizisi buradan doğar.",
        en: "Showcased James Gunn's DC vision before taking over DC Studios and directly launched the Peacemaker series."
      },
      watchOrderNote: {
        tr: "2016 yapımı Suicide Squad'ı izlemenize gerek yok; taze ve çok daha iyi bir başlangıç.",
        en: "No need to watch the 2016 film—this works as a fresh, vastly superior soft reboot."
      },
      keyCharacters: ["Bloodsport", "Harley Quinn", "Peacemaker", "King Shark", "Ratcatcher 2"],
      whyWatch: {
        tr: "Çılgın aksiyon, sürpriz ölümler ve beklenmedik derecede sevimli bir takım dinamiği.",
        en: "Outrageous R-rated action, genuine stakes, and surprisingly lovable misfit chemistry."
      }
    },
    {
      id: "man-of-steel",
      title: "Man of Steel",
      universe: "dc",
      year: 2013,
      duration: 143,
      rating: 7.1,
      moods: ["epic", "cosmic"],
      director: "Zack Snyder",
      gradient: "linear-gradient(135deg, #0d213f 0%, #1d4e89 55%, #8b1e24 100%)",
      badge: "DC • Klasik Başlangıç",
      genres: {
        tr: ["Bilim Kurgu", "Aksiyon", "Süper Kahraman"],
        en: ["Sci-Fi", "Action", "Superhero"]
      },
      tagline: {
        tr: "Dünya için bir umut işareti.",
        en: "You will give the people of Earth an ideal to strive towards."
      },
      premise: {
        tr: "Yok olan Krypton gezegeninden Dünya'ya gönderilen Kal-El (Clark Kent), olağanüstü güçlerinin kökenini ararken Kryptonlu General Zod'un Dünya'yı yeni Krypton'a dönüştürme tehdidiyle karşılaşır.",
        en: "Raised in Kansas after escaping a dying Krypton, Clark Kent must embrace his heritage as Superman when ruthless Kryptonian General Zod arrives to terraform Earth."
      },
      spoilerSummary: {
        tr: "Kryptonlu bilgin Jor-El, gezegenin genetik kodeksini oğlu Kal-El'in hücrelerine saklayarak onu Dünya'ya yollar. Yıllar boyunca kimliğini gizleyen Clark, bir Kuzey Kutbu gemisinde kökenini öğrenir. General Zod Dünya'ya ulaşır ve Dünya motorunu çalıştırarak atmosferi değiştirmeye başlar. Clark ve ABD ordusu Dünya motorunu yok ederek Zod'un gemisini Hayalet Bölge'ye geri gönderir. Her şeyini kaybeden Zod, Metropolis'te kontrolsüz bir düelloda sivilleri yakmak üzereyken Clark onu durdurmak için Zod'un boynunu kırmak zorunda kalır.",
        en: "Jor-El infuses Krypton's genetic Codex into his infant son Kal-El before the planet explodes. Grown up as Clark Kent, he discovers an ancient scout ship and learns his true origin just as General Zod arrives to rebuild Krypton atop Earth's ashes. After destroying the World Engine over the Indian Ocean, Superman battles Zod across Metropolis. Forced to save a trapped family from Zod's heat vision, Clark makes the agonizing choice to snap Zod's neck."
      },
      universeImpact: {
        tr: "DC'nin önceki DCEU döneminin ilk filmi; 2025'te James Gunn'ın yeni Superman filmiyle bayrak değişimi yaşanıyor.",
        en: "Launched the DCEU era with monumental scale and Hans Zimmer's iconic score."
      },
      watchOrderNote: {
        tr: "DCEU dönemini merak edenler için ilk durak.",
        en: "The starting point if you want to explore the Snyder/DCEU era."
      },
      keyCharacters: ["Clark Kent / Superman", "General Zod", "Lois Lane", "Jor-El"],
      whyWatch: {
        tr: "İlk uçuş sahnesi ve Hans Zimmer'in efsanevi müziğiyle tanrısal ölçekte süper kahraman aksiyonu.",
        en: "Features the unforgettable 'First Flight' sequence and god-like superhero action scored by Hans Zimmer."
      }
    },
    {
      id: "interstellar",
      title: "Interstellar",
      universe: "scifi",
      year: 2014,
      duration: 169,
      rating: 8.7,
      moods: ["mindbending", "emotional", "cosmic"],
      director: "Christopher Nolan",
      gradient: "linear-gradient(135deg, #070d19 0%, #1a2c49 55%, #8c643b 100%)",
      badge: "Bilim Kurgu Başyapıtı",
      genres: {
        tr: ["Bilim Kurgu", "Dram", "Uzay"],
        en: ["Sci-Fi", "Drama", "Space"]
      },
      tagline: {
        tr: "İnsanlık Dünya'da doğdu. Ama burada ölmek zorunda değil.",
        en: "Mankind was born on Earth. It was never meant to die here."
      },
      premise: {
        tr: "Küresel kıtlığın Dünya'yı yaşanmaz hale getirdiği yakın gelecekte eski NASA pilotu Cooper, insanlığa yeni bir yuva bulmak için Satürn yakınlarındaki bir solucan deliğinden başka bir galaksiye yolculuk eder.",
        en: "With Earth facing agricultural collapse, former NASA pilot Cooper leaves his family behind to pilot a mission through a wormhole near Saturn in search of a habitable new home for humanity."
      },
      spoilerSummary: {
        tr: "Zaman genişlemesi yüzünden Miller gezegeninde geçirdikleri birkaç saat Dünya'da 23 yıla mal olur. Dr. Mann'in ihaneti sonrası Cooper, Brand'in Edmunds gezegenine ulaşabilmesi için kendini Gargantua kara deliğine feda eder. Kara deliğin içinde gelecekteki insanların oluşturduğu 5 boyutlu bir 'Tesseract' içine düşer ve kızı Murph'ün çocukluk odasındaki kitaplık üzerinden yerçekimi verilerini saatin yelkovanına Morse koduyla aktarır. Murph denklemi çözer, insanlığı kurtarır; Cooper ise yaşlı kızıyla son kez vedalaşıp Brand'in yanına doğru yola çıkar.",
        en: "Time dilation on Miller's ocean planet costs the crew 23 Earth years in mere hours. After Dr. Mann's betrayal, Cooper detaches into the black hole Gargantua so Brand can reach Edmunds' planet. Inside, Cooper enters a five-dimensional Tesseract built by future humans, transmitting quantum data to his grown daughter Murph through her watch's second hand. Murph solves the gravity equation to evacuate Earth, and Cooper awakens decades later on Cooper Station to reunite briefly with his elderly daughter before heading back to Brand."
      },
      universeImpact: {
        tr: "Gerçek fizik teorilerine dayalı kara delik görselleştirmesi ve baba-kız bağıyla modern bilim kurgu zirvelerinden biri.",
        en: "Renowned for scientifically grounded black-hole physics and an unforgettable father-daughter emotional core."
      },
      watchOrderNote: {
        tr: "Mümkünse büyük ekranda ve yüksek ses kalitesiyle izleyin.",
        en: "Best experienced on the biggest screen with full sound."
      },
      keyCharacters: ["Cooper", "Murph", "Amelia Brand", "TARS"],
      whyWatch: {
        tr: "Zaman, yerçekimi ve sevgi kavramlarını epik uzay sinemasıyla birleştiren başyapıt.",
        en: "Blends mind-bending relativity physics with towering Hans Zimmer organ music and raw emotion."
      }
    },
    {
      id: "dune-part-two",
      title: "Dune: Part Two",
      universe: "scifi",
      year: 2024,
      duration: 166,
      rating: 8.5,
      moods: ["epic", "cosmic", "dark"],
      director: "Denis Villeneuve",
      gradient: "linear-gradient(135deg, #3b2310 0%, #8f5722 50%, #1d1512 100%)",
      badge: "Modern Epik",
      genres: {
        tr: ["Bilim Kurgu", "Epik", "Macera"],
        en: ["Sci-Fi", "Epic", "Adventure"]
      },
      tagline: {
        tr: "Çok yaşa savaşçılar.",
        en: "Long live the fighters."
      },
      premise: {
        tr: "Ailesinin intikamını almak isteyen Paul Atreides, Arrakis çölünün yerli halkı Fremenler ile birleşir; ancak gördüğü korkunç gelecek vizyonları ile kaçınılmaz 'Lisan al-Gaib' kehaneti arasında sıkışır.",
        en: "Paul Atreides unites with Chani and the Fremen while seeking revenge against the conspirators who destroyed his family—torn between love and a terrifying galactic holy war."
      },
      spoilerSummary: {
        tr: "Paul, Fremen geleneklerini öğrenip dev kum solucanına binerek onların saygısını kazanır. Kendi ailesinin aslında Harkonnen kanı taşıdığını öğrendikten sonra Yaşam Suyu'nu içer ve tüm geçmiş-gelecek vizyonlarını açar. Güney Fremenlerini ordusunun arkasına alan Paul, Arrakeen'de İmparator ve Harkonnen güçlerine atom silahlarıyla saldırır. Feyd-Rautha Harkonnen'i düelloda öldürür, Baron'un işini bitirir ve tahtı ele geçirmek için Prenses Irulan ile evleneceğini ilan eder. Chani kalbi kırık halde çöle dönerken Büyük Evler Paul'ü tanımayı reddeder ve Kutsal Savaş başlar.",
        en: "Paul earns Fremen trust by riding a sandworm and falling deeply in love with Chani. After drinking the lethal Water of Life, he unlocks full prescience and discovers his Harkonnen lineage. Rallying the Southern Fremen, Paul assaults Arrakeen with atomics, defeats Feyd-Rautha in single combat, and forces the Emperor to yield the throne by agreeing to marry Princess Irulan—breaking Chani's heart as a galactic Holy War ignites."
      },
      universeImpact: {
        tr: "Yüzüklerin Efendisi'nden bu yana görülmüş en görkemli bilim kurgu/epik sinema olaylarından biri.",
        en: "Haunted, monumental sci-fi filmmaking frequently compared to The Lord of the Rings in scale."
      },
      watchOrderNote: {
        tr: "Mutlaka Dune: Part One (2021) hemen ardından izlenmeli.",
        en: "Watch immediately after Dune: Part One (2021)."
      },
      keyCharacters: ["Paul Atreides", "Chani", "Stilgar", "Feyd-Rautha", "Lady Jessica"],
      whyWatch: {
        tr: "Sinematografisi, ses tasarımı ve kahraman mitini tersyüz eden karanlık anlatımıyla büyüleyici.",
        en: "Astounding IMAX-scale visuals and sound design paired with a chilling subversion of the chosen-one myth."
      }
    },
    {
      id: "everything-everywhere",
      title: "Everything Everywhere All at Once",
      universe: "scifi",
      year: 2022,
      duration: 139,
      rating: 7.8,
      moods: ["mindbending", "cosmic", "emotional"],
      director: "Daniel Kwan & Daniel Scheinert",
      gradient: "linear-gradient(135deg, #1b1738 0%, #632b6c 50%, #d1495b 100%)",
      badge: "Oscar • Çoklu Evren",
      genres: {
        tr: ["Çoklu Evren", "Aksiyon", "Komedi / Dram"],
        en: ["Multiverse", "Action", "Comedy / Drama"]
      },
      tagline: {
        tr: "Her şey, her yerde, aynı anda.",
        en: "The universe is so much bigger than you realize."
      },
      premise: {
        tr: "Vergi denetimiyle boğuşan çamaşırhane sahibi Evelyn Wang, birdenbire çoklu evrendeki sonsuz paralel hayatlarının becerilerine erişip tuhaf bir kozmik tehdidi durdurmak zorunda kalır.",
        en: "An exhausted Chinese-American laundromat owner auditing her taxes is suddenly swept into an insane multiverse adventure where she must tap into parallel versions of herself to save existence."
      },
      spoilerSummary: {
        tr: "Çoklu evrenin her noktasına zıplayabilen kaotik varlık Jobu Tupaki'nin aslında Evelyn'in kızı Joy olduğu ortaya çıkar. Joy tüm olasılıkları aynı anda deneyimlediği için derin bir nihilizme (Her Şey Simidi / Everything Bagel) sürüklenmiştir. Başta dövüşerek çözüm arayan Evelyn, kocası Waymond'ın nezaket ve empati felsefesinden ilham alarak şiddet yerine koşulsuz sevgiyle Joy'u simidin çekiminden kurtarır ve ailesiyle barışır.",
        en: "Evelyn discovers the nihilistic omniverse villain Jobu Tupaki is actually an alternate version of her own daughter Joy, crushed by experiencing infinite realities simultaneously. Inspired by her husband Waymond's philosophy of kindness, Evelyn stops fighting with brute force and instead uses radical empathy and unconditional love to pull Joy back from the Everything Bagel, healing their family bond."
      },
      universeImpact: {
        tr: "Marvel ve DC'nin çoklu evren işlediği dönemde 7 Oscar kazanarak konuya en yaratıcı dokunuşu yapmıştır.",
        en: "Swept 7 Oscars by using multiverse madness as an intimate metaphor for family, generational trauma, and kindness."
      },
      watchOrderNote: {
        tr: "Spider-Verse veya Doctor Strange Multiverse temalarını sevdiyseniz kaçırmayın.",
        en: "A must-watch if you enjoy Spider-Verse or multiverse storytelling."
      },
      keyCharacters: ["Evelyn Wang", "Waymond Wang", "Joy / Jobu Tupaki", "Gong Gong"],
      whyWatch: {
        tr: "Aynı anda hem absürt kung-fu komedisi hem de gözyaşlarına boğan derin bir aile dramı.",
        en: "Simultaneously an absurd kung-fu comedy and a deeply moving story about choosing kindness."
      }
    },
    {
      id: "parasite-2019",
      title: "Parasite",
      universe: "crime",
      year: 2019,
      duration: 132,
      rating: 8.5,
      moods: ["dark", "mindbending"],
      director: "Bong Joon-ho",
      gradient: "linear-gradient(135deg, #0b2922 0%, #165e4d 55%, #0e131b 100%)",
      badge: "Oscar • En İyi Film",
      genres: {
        tr: ["Kara Komedi", "Gerilim", "Dram"],
        en: ["Dark Comedy", "Thriller", "Drama"]
      },
      tagline: {
        tr: "Hiçbir plan kusursuz değildir.",
        en: "Act like you own the place."
      },
      premise: {
        tr: "Yoksul Kim ailesi, kurnaz bir planla varlıklı Park ailesinin evine tek tek farklı görevlerle sızar. Ancak malikanenin altında saklı beklenmedik bir sır her şeyi kontrolden çıkarır.",
        en: "The struggling Kim family schemes its way into working for the ultra-wealthy Park household—until a shocking secret hidden beneath the mansion shatters their fragile plan."
      },
      spoilerSummary: {
        tr: "Kim ailesi sahte referanslarla özel öğretmen, şoför ve kahya olarak Park malikanesine yerleşir. Ev sahipleri kampa gittiğinde eski kahya Moon-gwang geri döner ve evin yeraltı sığınağında yıllardır gizlenen kocasını gösterir. İki yoksul aile arasındaki kavga kanlı bir hesaplaşmaya dönüşür; Parkların bahçe partisinde çıkan kaosun ardından baba Ki-taek, zengin Bay Park'ı öldürüp sığınağa saklanır. Oğlu Ki-woo ise babasını kurtarabilmek için bir gün evi satın almayı hayal eder.",
        en: "Posing as unrelated professionals, the Kims infiltrate the Park estate. When the Parks go camping, the ousted housekeeper returns to reveal her husband living secretly in an underground bunker. A frantic clash between the two desperate families erupts at the Parks' garden party, culminating in Ki-taek fatally stabbing Mr. Park before disappearing into the bunker himself while his son dreams of one day buying the house."
      },
      universeImpact: {
        tr: "En İyi Film Oscar'ını kazanan ilk İngilizce dışı yapım olarak sinema tarihine geçti.",
        en: "Made history as the first non-English language film to win the Academy Award for Best Picture."
      },
      watchOrderNote: {
        tr: "Mümkünse hiçbir fragman veya özet okumadan izlenmesi tavsiye edilir.",
        en: "Best experienced completely cold without reading spoilers beforehand."
      },
      keyCharacters: ["Ki-taek", "Ki-woo", "Yeon-kyo", "Moon-gwang"],
      whyWatch: {
        tr: "Türler arasında kusursuz geçiş yapan, temposu yüksek ve sınıf çatışmasını gerilime dönüştüren modern klasik.",
        en: "A razor-sharp genre-bending thriller turning class inequality into unforgettable suspense."
      }
    },
    {
      id: "spirited-away",
      title: "Spirited Away",
      universe: "animation",
      year: 2001,
      duration: 125,
      rating: 8.6,
      moods: ["cosmic", "emotional"],
      director: "Hayao Miyazaki",
      gradient: "linear-gradient(135deg, #1b2845 0%, #274060 55%, #7b2c3b 100%)",
      badge: "Studio Ghibli • Klasik",
      genres: {
        tr: ["Animasyon", "Fantastik", "Macera"],
        en: ["Animation", "Fantasy", "Adventure"]
      },
      tagline: {
        tr: "Adını asla unutma.",
        en: "The tunnel led Chihiro to a mysterious town."
      },
      premise: {
        tr: "Yeni evlerine taşınırken terk edilmiş bir tema parkına giren küçük Chihiro, anne ve babasının domuza dönüştüğü büyülü ruhlar dünyasında sıkışır ve onları kurtarmak için cadı Yubaba'nın hamamında çalışmak zorunda kalır.",
        en: "During a move to a new town, ten-year-old Chihiro wanders into a spirit realm where her parents are turned into pigs, forcing her to work in a mystical bathhouse to free them."
      },
      spoilerSummary: {
        tr: "Chihiro, gizemli çocuk Haku'nun yardımıyla adını 'Sen' olarak değiştirip Yubaba'nın hamamında çalışmaya başlar. Kaos çıkaran Yüzsüz (No-Face) ruhunu sakinleştirir ve Yubaba'nın ikiz kardeşi Zeniba'ya mühürü geri götürmek için okyanus treniyle yolculuğa çıkar. Dönüşte Chihiro, Haku'nun gerçek adının çocukken içine düştüğü Kohaku Nehri'nin ruhu olduğunu hatırlayıp onu özgür bırakır; Yubaba'nın son testini geçerek ailesiyle insan dünyasına döner.",
        en: "Aided by the enigmatic boy Haku, Chihiro surrenders her name to work for the witch Yubaba, tames the lonely spirit No-Face, and journeys by sea-train to Zeniba's cottage. On the flight back, Chihiro remembers Haku's true identity as the Kohaku River spirit, freeing him from Yubaba's spell before passing one final test to reunite with her parents."
      },
      universeImpact: {
        tr: "Studio Ghibli'nin dünya çapındaki başyapıtı; En İyi Animasyon Oscar'ını kazanan efsanevi anime.",
        en: "Studio Ghibli's landmark masterpiece and Academy Award winner for Best Animated Feature."
      },
      watchOrderNote: {
        tr: "Ailece veya tek başına, her yaşa hitap eden büyülü bir sinema deneyimi.",
        en: "A timeless, enchanting watch for every age."
      },
      keyCharacters: ["Chihiro", "Haku", "No-Face", "Yubaba"],
      whyWatch: {
        tr: "El çizimi görsel şöleni, büyülü atmosferi ve büyüme hikayesiyle eşsiz.",
        en: "Unmatched hand-drawn artistry, wondrous atmosphere, and a deeply moving coming-of-age journey."
      }
    }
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

  INITIAL_THREADS: [
    {
      id: "thread-batman-vs-dk",
      category: "dc",
      movieId: "the-batman-2022",
      title: {
        tr: "The Batman (2022) mi yoksa The Dark Knight (2008) mı daha iyi bir Batman filmi?",
        en: "Which is the better Batman film: The Batman (2022) or The Dark Knight (2008)?"
      },
      isSpoiler: false,
      createdAt: "2026-11-28T14:20:00Z",
      votes: 42,
      entries: [
        {
          id: "e1",
          author: "GothamDedektifi",
          badge: "Team DC",
          createdAt: "2026-11-28T14:20:00Z",
          votes: 31,
          isSpoiler: false,
          text: {
            tr: "Sinema filmi olarak The Dark Knight bir başyapıt ama 'Batman karakteri' açısından baktığımızda Robert Pattinson'ın Batman'i ilk kez gerçekten çizgi romanlardaki dedektif yönünü ve psikolojik yorgunluğunu ekrana taşıdı. Yağmurlu Gotham atmosferi başlı başına karakter gibiydi.",
            en: "As pure cinema The Dark Knight is untouchable, yet for Batman himself, Robert Pattinson finally brought the World's Greatest Detective and bruised psychological weight to the screen. That rain-soaked Gotham felt alive."
          }
        },
        {
          id: "e2",
          author: "SinemaKurdu",
          badge: "Sinefil",
          createdAt: "2026-11-28T15:05:00Z",
          votes: 19,
          isSpoiler: false,
          text: {
            tr: "Katılıyorum ama Heath Ledger'ın Joker'i karşısında sinema tarihinde durabilecek çok az şey var. Dark Knight bir süper kahraman filminden öte 10/10'luk bir suç gerilimi. Biri 'en iyi film', diğeri 'en iyi Batman uyarlaması' diyerek barışalım.",
            en: "True, though very few things in film history stand up against Heath Ledger's Joker. TDK transcends the genre as a 10/10 crime thriller. Let's call TDK the best film and 2022 the truest Batman adaptation."
          }
        },
        {
          id: "e3",
          author: "Vengeance07",
          badge: "Team DC",
          createdAt: "2026-11-28T16:12:00Z",
          votes: 12,
          isSpoiler: true,
          text: {
            tr: "Spoiler ama 2022 filminde finalde şehri sel bastığında Batman'in elinde meşaleyle insanları kurtarıp 'intikam'dan 'umut'a dönüşmesi beni çok etkiledi. Nolan üçlemesinde bile bu kadar net bir dönüşüm anı azdır.",
            en: "Spoiler alert, but in 2022 when Gotham floods and Batman leads civilians out with a flare—shifting from vengeance to hope—that single arc hit harder than almost anything else."
          }
        }
      ]
    },
    {
      id: "thread-mcu-prime",
      category: "marvel",
      movieId: "avengers-infinity-war",
      title: {
        tr: "MCU neden Infinity War seviyesindeki gerilimi bir daha yakalayamadı?",
        en: "Why hasn't the MCU recaptured the tension of Infinity War?"
      },
      isSpoiler: false,
      createdAt: "2026-11-29T11:30:00Z",
      votes: 36,
      entries: [
        {
          id: "e4",
          author: "StarkEndustri",
          badge: "Team Marvel",
          createdAt: "2026-11-29T11:30:00Z",
          votes: 24,
          isSpoiler: false,
          text: {
            tr: "Çünkü Infinity War'a giden yolda 10 yıl boyunca karakterlere duygusal yatırım yaptık ve Thanos gerçekten inandırıcı bir motivasyona sahipti. Sonraki fazlarda çoklu evren her şeyi geri döndürülebilir hissettirdiği için ölüm ve kayıp hissi zayıfladı.",
            en: "Because we spent 10 years investing in the core cast, and Thanos had an unshakeable conviction. Once the multiverse made every death feel reversible, the stakes naturally dropped."
          }
        },
        {
          id: "e5",
          author: "KozmikRoket",
          badge: "Team Marvel",
          createdAt: "2026-11-29T12:40:00Z",
          votes: 15,
          isSpoiler: false,
          text: {
            tr: "Yine de Guardians of the Galaxy Vol. 3 ve Loki 2. sezon bence çok güçlü işlerdi. Sorun evrenin büyüklüğü değil, odak dağınıklığıydı. Umarım yeni Avengers filmlerinde tekrar tek bir hedefe odaklanırlar.",
            en: "Still, Guardians Vol. 3 and Loki Season 2 were genuinely awesome. The issue wasn't scale, it was scattered focus. Hopefully the upcoming Avengers events pull the threads back together."
          }
        }
      ]
    },
    {
      id: "thread-recommender-night",
      category: "recommendation",
      movieId: "dune-part-two",
      title: {
        tr: "Hafta sonu art arda izlemelik sürükleyici bilim kurgu / aksiyon önerileri",
        en: "Weekend binge-worthy sci-fi & action movie recommendations"
      },
      isSpoiler: false,
      createdAt: "2026-11-29T19:00:00Z",
      votes: 28,
      entries: [
        {
          id: "e6",
          author: "SiberMert",
          badge: "Sinefil",
          createdAt: "2026-11-29T19:00:00Z",
          votes: 18,
          isSpoiler: false,
          text: {
            tr: "Benim üçlüm: Dune: Part Two + Interstellar + Spider-Man: Into the Spider-Verse. Üçü de hem görsel şölen hem de müzikleriyle insanı başka dünyaya ışınlıyor.",
            en: "My weekend trio: Dune: Part Two + Interstellar + Spider-Man: Into the Spider-Verse. All three feature jaw-dropping visuals and soundtracks that completely pull you in."
          }
        },
        {
          id: "e7",
          author: "Bucky1945",
          badge: "Team Marvel",
          createdAt: "2026-11-29T20:10:00Z",
          votes: 11,
          isSpoiler: false,
          text: {
            tr: "Daha gerçekçi aksiyon isteyenler için Captain America: The Winter Soldier + Logan ikilisini şiddetle tavsiye ederim. İkisi de süper kahraman filminden çok sert aksiyon/dram gibi hissettiriyor.",
            en: "If you prefer gritty, grounded action, pair Captain America: The Winter Soldier with Logan. Both feel like sharp spy/Western dramas first."
          }
        }
      ]
    },
    {
      id: "thread-dcu-future",
      category: "theory",
      movieId: "the-suicide-squad-2021",
      title: {
        tr: "Teori: James Gunn'ın yeni DCU'su Marvel'ın ilk fazından neyi farklı yapacak?",
        en: "Theory: How will James Gunn's new DCU differ from Marvel's Phase 1?"
      },
      isSpoiler: false,
      createdAt: "2026-11-30T09:15:00Z",
      votes: 21,
      entries: [
        {
          id: "e8",
          author: "MetropolisMuhabiri",
          badge: "Team DC",
          createdAt: "2026-11-30T09:15:00Z",
          votes: 16,
          isSpoiler: false,
          text: {
            tr: "Bence en büyük fark, her karakterin köken hikayesini baştan anlatmak yerine doğrudan kahramanların zaten var olduğu canlı bir çizgi roman dünyasına atlamamız. Ayrıca Elseworlds sayesinde karanlık Batman veya Joker filmlerinin özgürlüğü de korunacak.",
            en: "The biggest difference is dropping us straight into a lived-in comic world instead of repeating origin stories, while protecting Elseworlds freedom for standalone Batman and Joker projects."
          }
        }
      ]
    }
  ]
};
