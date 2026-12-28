import type { Messages } from "./types";

export const pl: Messages = {
  meta: {
    home: {
      title: "Monitoring InSAR terenu i infrastruktury | SAR Metrics",
      description:
        "Monitoring InSAR dla budownictwa, kolei, infrastruktury, górnictwa oraz ropy i gazu. Wykrywamy milimetrowe przemieszczenia terenu, zanim zamienią się w szkody.",
    },
    about: {
      title: "O nas, satelitarny monitoring InSAR | SAR Metrics",
      description:
        "SAR Metrics przetwarza dane z satelitów radarowych na pomiary przemieszczeń terenu i obiektów. Poznaj zespół wspierany przez ESA BIC Poland i nasze podejście.",
    },
    contact: {
      title: "Kontakt | SAR Metrics",
      description:
        "Wskaż obiekt lub obszar do monitorowania. Sprawdzimy dostępne dane satelitarne i pokażemy, jakie przemieszczenia da się tam zmierzyć metodą InSAR.",
    },
    technology: {
      title: "Jak działa InSAR, pomiar przemieszczeń z orbity | SAR Metrics",
      description:
        "Jak działa InSAR: zobrazowania radarowe SAR, interferometria, stabilne rozpraszacze (PS-InSAR) i szeregi czasowe przemieszczeń z dokładnością do 1mm.",
    },
    solutions: {
      title: "Rozwiązania InSAR dla branż | SAR Metrics",
      description:
        "Monitoring InSAR dla infrastruktury i kolei, górnictwa, budownictwa, ropy i gazu, ubezpieczeń oraz geozagrożeń. Pomiary przemieszczeń z dokładnością do 1mm.",
    },
    solutionTemplate: {
      titleSuffix: ", monitoring InSAR | SAR Metrics",
      descriptionTemplate: (title: string, tagline: string) =>
        `${tagline}. ${title}, satelitarny monitoring InSAR od SAR Metrics.`,
    },
    insarAnalytics: {
      title: "Analityka InSAR, mapy przemieszczeń i alerty | SAR Metrics",
      description:
        "Analityka InSAR: mapy przemieszczeń, szeregi czasowe, trendy i alerty dla infrastruktury, kolei, budownictwa, górnictwa i energetyki. Wyniki online i przez API.",
    },
    insarSolutions: {
      title: "Rozwiązania InSAR dla przemysłu i infrastruktury | SAR Metrics",
      description:
        "Monitoring InSAR dla branż: infrastruktura i kolej, górnictwo, budownictwo, ropa i gaz, ubezpieczenia, geozagrożenia. Wczesne ostrzeganie o przemieszczeniach.",
    },
    spaceMonitoring: {
      title: "Monitoring satelitarny SAR i InSAR | SAR Metrics",
      description:
        "Monitoring satelitarny z użyciem radaru SAR: regionalne i punktowe pomiary przemieszczeń terenu i obiektów, w dzień i w nocy, niezależnie od zachmurzenia.",
    },
    resources: {
      title: "Baza wiedzy InSAR, słownik i FAQ | SAR Metrics",
      description:
        "Słownik pojęć i odpowiedzi na najczęstsze pytania o InSAR, radar satelitarny SAR i monitoring przemieszczeń terenu.",
    },
    glossary: {
      title: "Słownik InSAR i monitoringu satelitarnego | SAR Metrics",
      description:
        "Słownik pojęć: InSAR, PS-InSAR, SAR, interferometria, deformacje terenu, stabilne rozpraszacze i monitoring satelitarny, wyjaśnione prostym językiem.",
    },
    glossaryTerm: {
      titleTemplate: (term: string) => `${term}, słownik InSAR | SAR Metrics`,
    },
    faq: {
      title: "InSAR, najczęstsze pytania (FAQ) | SAR Metrics",
      description:
        "Odpowiedzi na pytania o monitoring InSAR: dokładność, niezależność od pogody, koszty, zastosowania w branżach, forma wyników i początek współpracy.",
    },
    offer: {
      title: "Oferta monitoringu InSAR, koszt, korzyści i oszczędności | SAR Metrics",
      description:
        "Satelitarny InSAR mierzy przemieszczenia infrastruktury z dokładnością do 1mm, z historią od lat 90. Cena zależy od terenu, częstotliwości i dokładności. W najniższym wariancie wynosi około 100 zł za km², mniej na kilometr kwadratowy niż aparatura naziemna i drony.",
    },
    notFound: {
      title: "SAR Metrics, satelitarny monitoring InSAR",
      description:
        "Satelitarne pomiary przemieszczeń terenu i infrastruktury z dokładnością do 1mm. Monitoring InSAR dla budownictwa, kolei, górnictwa i energetyki.",
    },
  },

  nav: {
    solutions: "Rozwiązania",
    offer: "Oferta",
    technology: "Technologia",
    resources: "Baza wiedzy",
    about: "O nas",
    contact: "Kontakt",
  },

  footer: {
    tagline: "Mierzymy przemieszczenia. Ograniczamy ryzyko.",
    supportedBy: "Przy wsparciu",
    solutionsTitle: "Rozwiązania",
    solutions: {
      infrastructure: "Infrastruktura",
      mining: "Górnictwo",
      insurance: "Ubezpieczenia",
      oilGas: "Ropa i gaz",
      geohazards: "Geozagrożenia",
      structural: "Budownictwo i budynki",
    },
    capabilitiesTitle: "Oferta",
    capabilities: {
      insarAnalytics: "Analityka InSAR",
      insarSolutions: "Rozwiązania InSAR",
      spaceMonitoring: "Monitoring satelitarny",
      technology: "Technologia",
      offer: "Oferta",
    },
    resourcesTitle: "Baza wiedzy",
    resources: {
      overview: "Przegląd",
      glossary: "Słownik",
      faq: "FAQ",
      about: "O nas",
      contact: "Kontakt",
    },
    officeTitle: "Biuro",
    office: {
      city: "Warszawa",
      line1: "Chmielna II, 00-020",
      line2: "",
    },
    copyright: "© {year} SAR Metrics. Wszelkie prawa zastrzeżone.",
    footerTagline: "Satelitarne pomiary przemieszczeń z dokładnością do 1mm.",
  },

  cta: {
    defaultTitle: "Pokażemy, co InSAR zmierzy na Państwa terenie.",
    defaultBody:
      "Wskaż obiekt lub obszar. Ocenimy, jakie przemieszczenia da się tam zmierzyć.",
    defaultLabel: "Skontaktuj się z nami",
  },

  home: {
    hero: {
      eyebrow: "Satelitarny monitoring InSAR",
      title: "Mierzymy przemieszczenia. Ograniczamy ryzyko.",
      subtitle:
        "SAR Metrics mierzy z orbity przemieszczenia terenu, budowli i infrastruktury. Dokładność sięga 1mm. Radar działa w dzień i w nocy, niezależnie od pogody. Raportujemy małe zmiany, zanim zamienią się w szkody.",
      exploreDemo: "Zobacz demo",
      seeOffer: "Zobacz ofertę",
      insarSolutions: "Rozwiązania InSAR",
      howInsarWorks: "Jak działa InSAR",
    },
    supportedBy: {
      eyebrow: "Przy wsparciu",
      text: "SAR Metrics rozwija się przy wsparciu inkubatora Europejskiej Agencji Kosmicznej, ESA BIC Poland.",
    },
    solutions: {
      eyebrow: "Rozwiązania InSAR",
      title:
        "Mierzymy przemieszczenia gruntu i infrastruktury na jednym obiekcie albo w całym regionie. Ciągły monitoring pozwala nam szybko wykrywać zmiany i zapobiegać szkodom zanim powstaną.",
      readMore: "Zobacz rozwiązanie",
    },
    capabilities: {
      eyebrow: "Możliwości",
      title: "Dokładność metod naziemnych na obszarze całego regionu.",
      items: {
        millimetricPrecision: {
          title: "Dokładność do 1mm",
          body: "Mierzymy przemieszczenia terenu i obiektów w kierunku linii widzenia satelity (LOS). Dokładność do 1mm, w dobrych warunkach porównywalna z metodami naziemnymi.",
        },
        wideAreaCoverage: {
          title: "Zasięg regionalny",
          body: "Jedna analiza obejmuje całe miasto, zagłębie górnicze albo setki kilometrów dróg i linii kolejowych. W terenie nie rozstawiamy sprzętu.",
        },
        allWeatherSar: {
          title: "Pomiary 24/7",
          body: "Radar działa w dzień i w nocy, przez chmury i dym. Dane napływają niezależnie od pogody i pory roku.",
        },
        historicalArchive: {
          title: "Historia od lat 90.",
          body: "Archiwa satelitarne pozwalają odtworzyć przebieg przemieszczeń nawet od początku lat 90., także tam, gdzie nigdy nie prowadzono pomiarów.",
        },
      },
    },
  },

  about: {
    hero: {
      eyebrow: "O nas",
      title: "Mierzymy to, co się przemieszcza, żeby można było zareagować na czas.",
      subtitle:
        "Jesteśmy zespołem inżynierów radarowych, specjalistów od danych przestrzennych i programistów. Przetwarzamy satelitarne dane radarowe na pomiary, z których na co dzień korzystają osoby odpowiedzialne za bezpieczeństwo obiektów i terenu.",
    },
    valuesEyebrow: "Wartości",
    values: {
      measurementFirst: {
        title: "Najpierw pomiar",
        body: "Opieramy się na danych. Za każdym wnioskiem stoi sygnał, który sami przetworzyliśmy i zweryfikowaliśmy.",
      },
      operatorGrade: {
        title: "Jakość dla praktyków",
        body: "Tworzymy narzędzia dla geotechników, służb zarządzania kryzysowego i zarządców obiektów. Na podstawie naszych danych podejmują decyzje.",
      },
      openByDefault: {
        title: "Otwartość",
        body: "Używamy standardowych formatów danych, udokumentowanego API i powtarzalnego przetwarzania. Kroki przetwarzania są opisane.",
      },
    },
    timelineEyebrow: "Oś czasu",
    timeline: {
      seasat: {
        year: "1978",
        title: "Seasat",
        body: "NASA wynosi na orbitę pierwszego cywilnego satelitę z radarem SAR i dowodzi, że Ziemię można obrazować radarowo z kosmosu.",
      },
      ers: {
        year: "1992",
        title: "Początek archiwum ERS-1",
        body: "Misje ERS Europejskiej Agencji Kosmicznej zapoczątkowują ciągłe archiwum danych SAR. Do dziś jest ono podstawą analiz historycznych InSAR.",
      },
      psinsar: {
        year: "2002",
        title: "PS-InSAR",
        body: "Metoda stabilnych rozpraszaczy pozwala budować szeregi czasowe przemieszczeń o dokładności do 1mm.",
      },
      sentinel: {
        year: "2014",
        title: "Sentinel-1",
        body: "Bezpłatne, otwarte dane SAR z całego świata co 6 do 12 dni sprawiają, że InSAR staje się usługą operacyjną.",
      },
      commercial: {
        year: "po 2020",
        title: "Komercyjne konstelacje SAR",
        body: "Małe satelity komercyjne dostarczają zobrazowań o wysokiej rozdzielczości na tyle często, że możliwy jest codzienny monitoring wybranych obiektów.",
      },
      founded: {
        year: "2026",
        title: "Powstaje SAR Metrics",
        body: "Przekładamy cztery dekady rozwoju techniki SAR na system monitoringu dla przemysłu i infrastruktury.",
      },
      esaBic: {
        year: "2026",
        title: "Grant ESA BIC Poland",
        body: "SAR Metrics otrzymuje grant ESA BIC Poland na rozwój i komercjalizację technologii.",
      },
    },
    ctaTitle: "Porozmawiajmy o współpracy.",
    ctaLabel: "Skontaktuj się z nami",
  },

  contact: {
    hero: {
      eyebrow: "Kontakt",
      title: "Powiedz nam, co chcesz monitorować.",
      subtitle: "Wystarczy krótka wiadomość. Odezwiemy się z propozycją kolejnych kroków.",
    },
    form: {
      nameLabel: "Imię i nazwisko",
      emailLabel: "E-mail służbowy",
      companyLabel: "Firma",
      industryLabel: "Branża",
      industryPlaceholder: "Wybierz branżę",
      industries: {
        infrastructure: "Infrastruktura i kolej",
        mining: "Górnictwo",
        insurance: "Ubezpieczenia",
        oilGas: "Ropa i gaz",
        geohazards: "Geozagrożenia",
        structural: "Budownictwo",
        other: "Inna",
      },
      messageLabel: "Co chcesz monitorować?",
      submitIdle: "Wyślij wiadomość",
      submitSending: "Wysyłanie...",
      submitSuccess: "Dziękujemy. Wkrótce się odezwiemy.",
      errorMessage: "Nie udało się wysłać wiadomości. Spróbuj ponownie.",
    },
    officeEyebrow: "Biuro",
    generalEnquiries: "Kontakt ogólny",
    email: "kontakt@sarmetrics.pl",
  },

  technology: {
    hero: {
      eyebrow: "Technologia",
      title: "Z obrazu radarowego powstaje pomiar z dokładnością do 1mm.",
      subtitle:
        "Nasz łańcuch przetwarzania przekształca duże zbiory danych SAR w pomiary przemieszczeń terenu i obiektów do bieżącego monitoringu.",
    },
    howItWorks: {
      eyebrow: "Jak to działa",
      title:
        "Cztery etapy: surowe dane radarowe, potem informacja, na której można oprzeć decyzję.",
      steps: {
        acquisition: {
          title: "Pozyskanie danych",
          body: "Satelity z radarem SAR obrazują powierzchnię Ziemi w dzień i w nocy, także przez chmury i dym. Regularne przeloty nad tym samym obszarem tworzą materiał do pomiarów.",
        },
        interferometry: {
          title: "Interferometria",
          body: "Porównujemy zobrazowania tego samego obszaru wykonane w różnym czasie. Różnica fazy sygnału radarowego odpowiada zmianie odległości między satelitą a terenem. Ta zmiana to przemieszczenie.",
        },
        persistentScatterers: {
          title: "Stabilne rozpraszacze",
          body: "W długich seriach zobrazowań wyszukujemy punkty stabilnie odbijające sygnał, na przykład dachy, konstrukcje, elementy infrastruktury i odsłonięte skały. Dla każdego z nich wyznaczamy historię przemieszczeń z dokładnością do 1mm.",
        },
        analytics: {
          title: "Analityka i alerty",
          body: "W szeregach czasowych rozdzielamy trend, wahania sezonowe i anomalie. Wyniki trafiają na platformę internetową, do API i do alertów, więc zespół widzi, gdzie potrzebna jest reakcja.",
        },
      },
      footer: "Więcej wyjaśnień zawiera {glossary}. Zobacz też {analytics} i {solutions}.",
      footerLinks: {
        glossary: "słownik InSAR",
        analytics: "analitykę InSAR",
        solutions: "rozwiązania dla branż",
      },
    },
    dataProducts: {
      eyebrow: "Co dostarczamy",
      items: {
        wideArea: {
          title: "Mapa regionalna",
          body: "Mapy przemieszczeń dla całych regionów, aktualizowane z uzgodnioną częstotliwością.",
        },
        focused: {
          title: "Monitoring punktowy",
          body: "Zobrazowania o wysokiej rozdzielczości i częste pomiary nad obiektami o krytycznym znaczeniu.",
        },
        historical: {
          title: "Analiza historyczna",
          body: "Odtworzenie przemieszczeń z danych archiwalnych, nawet od początku lat 90.",
        },
        api: {
          title: "API i eksport danych",
          body: "Dane w formatach GeoJSON, rastrowych i tabelarycznych oraz API alertów.",
        },
      },
      footer:
        "Podejście regionalne i punktowe porównujemy na stronie o {spaceMonitoring}. Zobacz też {solutions}.",
      footerLinks: {
        spaceMonitoring: "monitoringu satelitarnym",
        solutions: "rozwiązania dla branż",
      },
    },
    ctaTitle: "Chcesz zobaczyć dane dla swojego obiektu?",
    ctaLabel: "Poproś o przykładową analizę",
  },

  offer: {
    hero: {
      eyebrow: "Monitoring infrastruktury",
      title: "Mierzymy przemieszczenia wcześnie i wskazujemy odcinki, które się ruszają.",
      subtitle:
        "Satelitarny InSAR mierzy przemieszczenia terenu i infrastruktury z dokładnością do 1mm. Radar działa w dzień i w nocy, także przez chmury. Mapy pokazują, gdzie reagować, zanim mały ruch stanie się szkodą.",
      primaryCta: "Sprawdź swój obiekt",
      secondaryCta: "Zobacz demo",
    },
    economics: {
      eyebrow: "Porównanie kosztów",
      title: "Wykolejenie albo przestój w kopalni kosztuje miliony. Monitoring zaczyna się od około 100 zł za km².",
      withoutLabel: "Bez monitoringu. Jedno zdarzenie.",
      withoutValue: "Miliony",
      withoutUnit: "złotych strat",
      withoutBody:
        "Wykolejenie przez zły stan toru albo przestój w kopalni odkrywkowej kosztuje miliony. W sumie są postoje, naprawy, odszkodowania i utracone kontrakty.",
      withLabel: "Monitoring SAR Metrics",
      withValue: "od 100 zł",
      withUnit: "za km² w najniższym wariancie",
      withBody:
        "Nie ma jednej stawki. Cena zależy od terenu, częstotliwości pomiarów i wymaganej dokładności. W najniższym wariancie wynosi około 100 zł za kilometr kwadratowy. Na kilometrze kwadratowym wychodzi mniej niż przy aparaturze naziemnej i dronach.",
      pointsTitle: "Gdzie monitoring obniża koszt",
      points: [
        {
          title: "Awarie, których da się uniknąć",
          body: "Ruch toru, skarpy albo nasypu widać przed awarią. Abonament pokrywa ten pomiar.",
        },
        {
          title: "Kontrole na odcinkach, które się ruszają",
          body: "Ludzie i budżet idą na odcinki, które się ruszają. Cała sieć nie wymaga stałego obchodu.",
        },
        {
          title: "Bez aparatury w terenie",
          body: "Na pojedynczym punkcie pomiar z ziemi bywa równie dokładny. InSAR obejmuje cały korytarz z orbity i nie trzeba niczego rozstawiać.",
        },
      ],
      note: "100 zł za km² to dolna granica, nie cennik. Wycena zmienia się razem z terenem, częstotliwością pomiarów i wymaganą dokładnością.",
    },
    proof: [
      { value: "mm", label: "Dokładność jak przy pomiarze z ziemi" },
      { value: "24/7", label: "Działa przez chmury, dym i w nocy" },
      { value: "od lat 90.", label: "Z archiwów da się odtworzyć historię ruchu" },
      { value: "od 100 zł", label: "Za km² w najniższym wariancie. Cena dalej zależy od terenu, częstotliwości i dokładności." },
    ],
    figures: {
      heroAlt: "Satelita nad Ziemią, monitoring infrastruktury",
      bridgeAlt: "Most w nocy, z punktami pokazującymi, gdzie rusza się pomost",
      bridgeCaption: "Ilustracja pomostu mostu. Punkty pokazują, gdzie rusza się pomost.",
      usesAlt: "Wiadukt z drogą i koleją w nocy",
      costCaption:
        "Aparatura i drony są policzone za kilometr infrastruktury. InSAR pokazujemy od 100 zł za km², czyli od najniższego wariantu. Na kilometrze kwadratowym wychodzi to mniej niż tamte metody. Cena dalej zależy od terenu, częstotliwości i dokładności.",
    },
    comparison: {
      areaLabel: "Jaki obszar obejmuje",
      costLabel: "Koszt pomiaru",
      ground: "Aparatura naziemna",
      drones: "Drony",
      insar: "InSAR (satelity)",
      groundCost: "20 000 zł / km",
      dronesCost: "82 500 zł / km",
      insarCost: "od 100 zł / km²",
      insarImageAlt: "Satelita nad ciemnym terenem skanuje obszar, z kolorową mapą pomiarów przemieszczeń InSAR",
    },
    explain: {
      eyebrow: "Usługa",
      isTitle: "Co mierzymy",
      isBody:
        "InSAR mierzy ruch z orbity. Satelita wraca nad ten sam teren, a porównanie kolejnych obrazów pokazuje, o ile przesunął się grunt albo obiekt, z dokładnością do 1mm. Radar działa w dzień i w nocy, przez chmury i dym. Z archiwów odtwarzamy historię od początku lat 90.",
      forTitle: "Do czego to służy",
      forBody:
        "SAR Metrics pokazuje, gdzie rusza się teren i infrastruktura, na dużym obszarze i bez wyjazdu w teren. Mapy wskazują odcinki i obiekty, które wymagają reakcji, więc kontrola i budżet idą tam, gdzie są potrzebne.",
    },
    benefits: {
      eyebrow: "Co otrzymujecie",
      title: "Co daje monitoring.",
      items: [
        {
          title: "Wczesne alerty",
          body: "Nietypowe przemieszczenie widać, kiedy jeszcze da się zareagować.",
        },
        {
          title: "Szkoda przed naprawą",
          body: "Reagujecie, zanim pęknięcie, osiadanie albo osuwisko stanie się naprawą.",
        },
        {
          title: "Trend z archiwum",
          body: "Z historii widać, czy ruch jest stały, zwalnia, czy przyspiesza.",
        },
        {
          title: "Obiekty inne niż reszta",
          body: "Widać, które obiekty i odcinki ruszają się inaczej niż reszta.",
        },
        {
          title: "Kolejność kontroli",
          body: "Raport podaje, co sprawdzić i w jakiej kolejności.",
        },
        {
          title: "Materiał dowodowy",
          body: "Niezależny pomiar do roszczeń, sporów i rozmów o gwarancji.",
        },
      ],
    },
    platform: {
      title: "Mapy, szeregi czasowe i alerty w jednej aplikacji.",
      body: "Monitorowany obszar jest dostępny online. Pomiarów bywa kilka w miesiącu. Mapy, szeregi czasowe i alerty są w jednym miejscu.",
      link: "Jak przetwarzamy dane",
    },
    uses: {
      eyebrow: "Infrastruktura",
      title: "Przemieszczenia wzdłuż dróg, kolei i innych obiektów.",
      items: [
        {
          title: "Wczesne uszkodzenie obiektu",
          body: "Dla właściciela, dewelopera albo wykonawcy, który odpowiada za drogę, kolej, most albo inny obiekt. Dane pokazują, gdzie problem się zaczyna i od kiedy.",
        },
        {
          title: "Zapory, skarpy, nasypy",
          body: "Ruch, który skończyłby się awarią, widać jeszcze wtedy, kiedy da się zareagować.",
        },
        {
          title: "Całe korytarze",
          body: "Mierzymy zmiany wzdłuż dróg, kolei i innej infrastruktury liniowej, a także na dużych obiektach.",
        },
        {
          title: "Obiekt zostaje czynny",
          body: "Mierzymy ruch terenu i konstrukcji, przez który trzeba by zamknąć linię, most albo plac.",
        },
      ],
    },
    sectors: {
      eyebrow: "Dla kogo",
      title: "Ten sam pomiar, z raportem napisanym pod decyzję danej branży.",
      intro:
        "Przetwarzanie zostaje takie samo. Zmienia się projekt monitoringu, zakres wyników i język raportu.",
      items: {
        critical: {
          title: "Infrastruktura krytyczna",
          body: "Kolejność kontroli według zmierzonych przemieszczeń. Mniej nieplanowanych przestojów.",
        },
        energy: {
          title: "Sieci energetyczne",
          body: "Osiadanie przy stacjach, słupach i fundamentach.",
        },
        roads: {
          title: "Drogi, autostrady, mosty",
          body: "Odcinki z nietypowymi trendami. Utrzymanie idzie tam, gdzie pomiary pokazują ruch.",
        },
        rail: {
          title: "Kolej",
          body: "Stateczność torowisk, nasypów i skarp, mierzona wzdłuż linii.",
        },
        construction: {
          title: "Budowy i inwestycje",
          body: "Monitoring przed budową, w trakcie i po oddaniu.",
        },
        generation: {
          title: "Elektrownie i farmy",
          body: "Przemieszczenia terenu przy elektrowniach, farmach fotowoltaicznych i wiatrowych.",
        },
        fuels: {
          title: "Paliwa i rurociągi",
          body: "Zbiorniki, rurociągi, terminale i bazy.",
        },
        mining: {
          title: "Górnictwo",
          body: "Deformacje terenu, zwałowiska i skarpy, także przy rekultywacji.",
        },
        insurance: {
          title: "Ubezpieczenia",
          body: "Zmierzone ryzyko ruchów terenu w portfelu, zanim wpłynie zgłoszenie szkody.",
        },
      },
    },
    faqEyebrow: "Pytania",
    faqTitle: "Pytania o koszt i dokładność",
    ctaTitle: "Sprawdzimy, jakie przemieszczenia InSAR zmierzy na waszym terenie.",
    ctaBody: "Wskażcie obiekt albo region. Ocenimy, jakie przemieszczenia da się tam zmierzyć.",
    ctaLabel: "Zacznijcie od swojego obiektu",
  },

  solutions: {
    hero: {
      eyebrow: "Rozwiązania InSAR",
      title: "Monitoring InSAR dla sześciu branż.",
      subtitle:
        "Radar satelitarny mierzy przemieszczenia na jednym obiekcie, w sieci albo w regionie. Każda usługa poniżej wymienia obiekty, pomiary i raporty dla danej branży.",
    },
    intro:
      "Szersze omówienie jest na stronach {insarSolutions} i {insarAnalytics}.",
    introLinks: {
      insarSolutions: "Rozwiązania InSAR",
      insarAnalytics: "Analityka InSAR",
    },
    open: "Zobacz",
  },

  solutionDetail: {
    eyebrow: "Rozwiązanie",
    challenge: "Wyzwanie",
    approach: "Jak mierzymy",
    outcome: "Efekt",
    includes: "Zakres usługi.",
    deliverablesEyebrow: "Wyniki",
    deliverables: "Co otrzymujesz.",
    useCasesEyebrow: "Zastosowania",
    useCases: "Kto z tego korzysta.",
    otherSolutionsEyebrow: "Pozostałe rozwiązania",
    open: "Zobacz",
    notFound: "Nie znaleziono rozwiązania",
    backToSolutions: "Wróć do rozwiązań",
  },

  offerings: {
    infrastructure: {
      title: "Infrastruktura",
      tagline: "Mierzymy przemieszczenia dróg, mostów, linii kolejowych i zapór na etapie projektu i utrzymania.",
      description:
        "Mierzymy milimetrowe przemieszczenia autostrad, mostów, torowisk, nasypów, zapór i rurociągów przez cały okres użytkowania obiektu. Mapy wskazują odcinki, które wymagają reakcji przed awarią.",
    },
    mining: {
      title: "Górnictwo",
      tagline: "Mierzymy deformacje terenu, zboczy i składowisk oraz ustalamy progi alarmowe.",
      description:
        "Monitorujemy zbocza wyrobisk, zwałowiska, obwałowania składowisk odpadów poflotacyjnych i osiadania nad eksploatacją podziemną. Progi alarmowe ustalamy dla każdego obiektu.",
    },
    insurance: {
      title: "Ubezpieczenia",
      tagline: "Dostarczamy niezależne dane o ruchach terenu do oceny ryzyka i likwidacji szkód.",
      description:
        "Analiza InSAR obejmuje całe portfele i pojedyncze lokalizacje. Mierzy osiadanie terenu, osuwiska i przemieszczenia budynków na potrzeby oceny ryzyka, przeglądu ekspozycji i weryfikacji roszczeń.",
    },
    "oil-gas": {
      title: "Ropa i gaz",
      tagline: "Mierzymy przemieszczenia powierzchni terenu nad złożami ropy i gazu.",
      description:
        "Mierzymy kompakcję i wypiętrzanie nad złożem, szczelność składowisk CO₂ oraz ruch terenu wokół odwiertów i instalacji. Ta sama metoda obowiązuje w każdym miejscu.",
    },
    geohazards: {
      title: "Geozagrożenia",
      tagline: "Wykrywamy osuwiska i osiadanie terenu na dużych obszarach.",
      description:
        "Przesiewowa analiza InSAR pokazuje aktywne osuwiska, osiadanie i ruchy tektoniczne w skali całych regionów, zanim zmiany staną się widoczne w terenie.",
    },
    structural: {
      title: "Budownictwo i budynki",
      tagline: "Mierzymy budynki i otoczenie inwestycji przed budową, w trakcie i po niej.",
      description:
        "Przygotowujemy historię przemieszczeń dla każdego budynku, dla pojedynczej elewacji albo całej dzielnicy, z danych archiwalnych i bieżących. Z tego zapisu korzystają inwestorzy, wykonawcy i zarządcy nieruchomości.",
    },
  },

  solutionPages: {
    geohazards: {
      intro:
        "Osuwiska i osiadanie terenu mogą zacząć się bez widocznego ostrzeżenia, w górach i na wybrzeżu. SAR Metrics przetwarza wieloletnie archiwa danych radarowych na aktualizowaną mapę tego, gdzie teren się przemieszcza. Służby zarządzania kryzysowego korzystają z tej mapy przed katastrofą.",
      challenge:
        "Osuwiska, osiadanie terenu i ruchy tektoniczne zagrażają ludziom i infrastrukturze na rozległych obszarach, których pomiary naziemne nie obejmują.",
      approach:
        "Analiza przesiewowa InSAR wskazuje w skali regionu obszary aktywnych deformacji. Tam, gdzie wykryjemy ruch, zagęszczamy pomiary zobrazowaniami o wyższej rozdzielczości.",
      outcome:
        "Służby zarządzania kryzysowego i ubezpieczyciele otrzymują aktualną mapę, uporządkowaną według priorytetów. Mapa pokazuje, gdzie teren się przemieszcza i jak szybko.",
      features: [
        {
          title: "Przegląd regionalny",
          body: "Wyjściowe mapy przemieszczeń terenu w skali regionu lub kraju.",
        },
        {
          title: "Analiza szczegółowa",
          body: "Pomiary o wysokiej rozdzielczości tam, gdzie wykryto ruch.",
        },
        {
          title: "Progi alarmowe",
          body: "Alerty prędkości i przyspieszenia przemieszczeń ustawiane dla każdej lokalizacji.",
        },
      ],
      metrics: [
        { value: "1 mm/rok", label: "Czułość pomiaru prędkości" },
        { value: "100 000 km²", label: "Typowy zasięg analizy przesiewowej" },
        { value: "od 1992", label: "Dostępne dane archiwalne" },
      ],
      deliverables: [
        "Regionalne mapy prędkości przemieszczeń w formatach GIS",
        "Wykaz obszarów aktywnych deformacji uszeregowany według priorytetu",
        "Szeregi czasowe dla poszczególnych lokalizacji i alerty o przyspieszeniu ruchu",
        "Kwartalne raporty z interpretacją pomiarów",
      ],
      useCases: [
        {
          title: "Zarządzanie kryzysowe",
          body: "Służby zarządzania kryzysowego ustalają kolejność kontroli terenowych i planują ewakuację w skali regionu.",
        },
        {
          title: "Zarządcy dróg i kolei",
          body: "Zarządcy dróg i kolei przeglądają korytarze pod kątem niestabilnych zboczy, zanim dojdzie do przerwy w ruchu.",
        },
        {
          title: "Ubezpieczyciele i reasekuratorzy",
          body: "Ubezpieczyciele i reasekuratorzy oceniają ekspozycję portfela na ryzyko osiadania terenu i osuwisk.",
        },
      ],
    },
    mining: {
      intro:
        "W kopalni przemieszczają się zbocza wyrobisk, zwałowiska, składowiska odpadów i teren nad eksploatacją podziemną. SAR Metrics łączy dane satelitarne, pomiary radarem naziemnym i dane z czujników w jeden zapis geotechniczny, na którym widać jak szybko przemieszcza się każdy monitorowany obiekt.",
      challenge:
        "Zbocza wyrobisk, obwałowania składowisk odpadów poflotacyjnych i zwałowiska mogą utracić stateczność bez widocznego ostrzeżenia. Awaria zagraża ludziom i środowisku.",
      approach:
        "Monitoring satelitarny SAR, uzupełniony danymi z radarów naziemnych, daje szeregi czasowe przemieszczeń dla poszczególnych pięter wyrobiska i kwater składowiska. Aktualizacje przychodzą po przetworzeniu nowych zobrazowań.",
      outcome:
        "Służby geotechniczne kopalni otrzymują pomiary przemieszczeń i alerty odniesione do progów stateczności ustalonych dla danego obiektu.",
      features: [
        {
          title: "Stateczność zboczy wyrobisk",
          body: "Szeregi czasowe przemieszczeń dla poszczególnych pięter, w wyrobiskach czynnych i wyłączonych z eksploatacji.",
        },
        {
          title: "Składowiska odpadów poflotacyjnych",
          body: "Pomiary przemieszczeń obwałowań kwatera po kwaterze, z progami alarmowymi.",
        },
        {
          title: "Monitoring po zakończeniu eksploatacji",
          body: "Wieloletnia obserwacja osiadania i wypiętrzania terenu po likwidacji zakładu.",
        },
      ],
      metrics: [
        { value: "Co tydzień", label: "Aktualizacja danych dla obiektów krytycznych" },
        { value: "do 1mm", label: "Precyzja w punkcie po uśrednieniu serii" },
        { value: "GISTM", label: "Raportowanie według wymagań GISTM" },
      ],
      deliverables: [
        "Mapy deformacji dla pięter wyrobisk i kwater składowisk",
        "Alerty prędkości i przyspieszenia przemieszczeń w panelach operacyjnych",
        "Niezależne raporty dla organów nadzoru i zarządu",
        "Wieloletnie trendy odniesienia na etapie likwidacji zakładu i po niej",
      ],
      useCases: [
        {
          title: "Geotechnika",
          body: "Geotechnicy porównują modele stateczności zboczy z ciągłymi pomiarami obejmującymi cały zakład.",
        },
        {
          title: "Gospodarka odpadami poflotacyjnymi",
          body: "Zarządcy składowisk raportują przemieszczenia obwałowań organom nadzoru i lokalnej społeczności, zgodnie z GISTM.",
        },
        {
          title: "Tereny pogórnicze",
          body: "Właściciele terenów mierzą osiadania resztkowe wiele lat po zakończeniu eksploatacji.",
        },
      ],
    },
    insurance: {
      intro:
        "Ubezpieczyciel potrzebuje niezależnych danych przy pojedynczej szkodzie i przy analizie całego portfela. SAR Metrics mierzy radarem satelitarnym przemieszczenia terenu i budynków w portfelach, na obszarach dotkniętych katastrofami i w lokalizacjach spornych.",
      challenge:
        "Underwriterzy i likwidatorzy szkód podejmują decyzje o dużej wartości na podstawie niepełnych, niespójnych albo spóźnionych informacji z terenu.",
      approach:
        "Analiza przesiewowa InSAR wskazuje w portfelu miejsca o podwyższonej ekspozycji. Analiza punktowa odtwarza historię przemieszczeń przed zdarzeniem, w jego trakcie i po nim.",
      outcome:
        "Zespoły ubezpieczeniowe otrzymują dane o przemieszczeniach na potrzeby oceny ryzyka, kontroli kumulacji, weryfikacji roszczeń i opinii eksperckich.",
      features: [
        {
          title: "Przegląd portfela",
          body: "Ranking ubezpieczonych obiektów i regionów według zaobserwowanego osiadania terenu, aktywności osuwisk i osiadania budynków.",
        },
        {
          title: "Rekonstrukcja zdarzenia",
          body: "Odtworzenie historii przemieszczeń wokół zgłoszonej szkody na podstawie archiwów SAR.",
        },
        {
          title: "Niezależne raporty",
          body: "Materiał dowodowy przygotowany dla likwidatorów, brokerów i działów prawnych.",
        },
      ],
      metrics: [
        { value: "od 1992", label: "Dane archiwalne do rekonstrukcji zdarzeń" },
        { value: "Cały portfel", label: "Analiza w skali portfela ubezpieczeń" },
        { value: "1 mm/rok", label: "Czułość na powolne przemieszczenia" },
      ],
      deliverables: [
        "Mapy ekspozycji portfela ze wskazaniem obszarów priorytetowych",
        "Szeregi czasowe przemieszczeń dla nieruchomości i korytarzy infrastruktury",
        "Rekonstrukcje przemieszczeń sprzed zdarzenia i po nim, na potrzeby likwidacji szkód",
        "Opinie eksperckie do oceny ryzyka i wyceny szkód",
      ],
      useCases: [
        {
          title: "Ocena ryzyka",
          body: "Underwriterzy sprawdzają nowe ryzyka pod kątem osiadania terenu, niestabilności zboczy i długotrwałych deformacji.",
        },
        {
          title: "Likwidacja szkód",
          body: "Likwidatorzy sprawdzają, czy zmierzone przemieszczenia odpowiadają dacie i charakterowi zgłoszonej szkody.",
        },
        {
          title: "Zarządzanie portfelem",
          body: "Zarządcy portfela znajdują kumulacje ekspozycji na ruchy terenu w regionach, sektorach i klasach obiektów.",
        },
      ],
    },
    infrastructure: {
      intro:
        "Infrastruktura przemieszcza się przez cały okres użytkowania. Osiada pod obciążeniem, reaguje na roboty prowadzone w sąsiedztwie i starzeje się. SAR Metrics dostarcza ciągły zapis przemieszczeń, który pozwala porównać założenia projektowe z rzeczywistym zachowaniem monitorowanego obiektu.",
      challenge:
        "Zapory, mosty, tunele, nasypy i torowiska degradują się bez widocznego sygnału. Sam przegląd wizualny nie wychwyci milimetrowych zmian, które zapowiadają poważne uszkodzenia.",
      approach:
        "Monitoring InSAR obejmuje cały cykl życia obiektu w jednym ciągłym zapisie: stan odniesienia przed budową, kontrolę w trakcie robót i pomiary w okresie eksploatacji.",
      outcome:
        "Właściciele i zarządcy planują utrzymanie na podstawie pomiarów. Kontrole są przeprowadzane tam, gdzie pomiary wykazują przemieszczenia, a budżet trafia tam, gdzie faktycznie jest potrzebny.",
      features: [
        {
          title: "Stan odniesienia przed budową",
          body: "Wieloletnia historia przemieszczeń terenu, zanim rozpoczną się roboty.",
        },
        {
          title: "Pomiary w trakcie budowy",
          body: "Przemieszczenia wywołane robotami, mierzone w miarę postępu prac.",
        },
        {
          title: "Monitoring w eksploatacji",
          body: "Powtarzane pomiary przez cały okres użytkowania obiektu.",
        },
      ],
      metrics: [
        { value: "30+ lat", label: "Historia dostępna jako stan odniesienia" },
        { value: "Co tydzień", label: "Częstotliwość pomiarów na czynnych obiektach" },
        { value: "BIM/GIS", label: "Integracja z systemami zarządzania obiektami" },
      ],
      deliverables: [
        "Panele przemieszczeń dla poszczególnych obiektów",
        "Raporty osiadań wywołanych robotami budowlanymi",
        "Przegląd całych korytarzy drogowych i linii kolejowych",
        "Niezależny materiał dowodowy na potrzeby pozwoleń, audytów i sporów",
      ],
      useCases: [
        {
          title: "Linie kolejowe",
          body: "Zarządcy kolei mierzą torowiska, nasypy i skarpy na całej długości linii.",
        },
        {
          title: "Drogi i autostrady",
          body: "Zarządcy dróg wskazują odcinki z nietypowymi trendami przemieszczeń i planują utrzymanie na podstawie tych pomiarów.",
        },
        {
          title: "Mosty i wiadukty",
          body: "Właściciele mostów prowadzą zapis przemieszczeń każdej podpory, zestawiony z natężeniem ruchu i porą roku.",
        },
        {
          title: "Zapory i zbiorniki",
          body: "Zarządcy zapór wykrywają przemieszczenia korony i przyczółków na całej długości obiektu.",
        },
        {
          title: "Tunele i metro",
          body: "Zarządcy tuneli mierzą reakcję powierzchni terenu na roboty podziemne i postęp tarczy TBM.",
        },
        {
          title: "Sieci energetyczne",
          body: "Zarządcy sieci mierzą osiadanie terenu wokół stacji, słupów i fundamentów.",
        },
      ],
    },
    "oil-gas": {
      intro:
        "Eksploatacja złoża, stan odwiertów i szczelność magazynów zmieniają powierzchnię terenu. SAR Metrics mierzy te przemieszczenia nad eksploatowanymi złożami, zlikwidowanymi odwiertami i składowiskami CO₂.",
      challenge:
        "Wydobycie i zatłaczanie płynów wywołują przemieszczenia powierzchni. Te przemieszczenia zapisują kompakcję złoża, stan odwiertów i zachowanie składowiska.",
      approach:
        "Regularne pomiary InSAR nad złożami i składowiskami dają mapy osiadania i wypiętrzania terenu powiązane z cyklami produkcyjnymi.",
      outcome:
        "Zespoły złożowe zestawiają przemieszczenia powierzchni z danymi otworowymi, aby planować wydobycie i raportować szczelność składowisk CO₂.",
      features: [
        {
          title: "Nadzór nad złożem",
          body: "Pomiary kompakcji i odprężenia nad eksploatowanymi złożami.",
        },
        {
          title: "Szczelność składowisk CO₂",
          body: "Reakcja powierzchni terenu na zatłaczanie w miejscach składowania.",
        },
        {
          title: "Wymogi koncesyjne",
          body: "Niezależne dane o przemieszczeniach dla organów nadzoru.",
        },
      ],
      metrics: [
        { value: "do 1mm", label: "Wykrywalne wypiętrzenie nad składowiskiem" },
        { value: "Co miesiąc", label: "Standardowa częstotliwość pomiarów" },
        { value: "Cały świat", label: "Obiekty mierzone z orbity" },
      ],
      deliverables: [
        "Mapy osiadania i wypiętrzania dla całego złoża",
        "Szeregi czasowe dla głowic odwiertów, placów wiertniczych i punktów zatłaczania",
        "Dane wejściowe do kalibracji modeli złożowych (history matching)",
        "Pakiety monitoringu, raportowania i weryfikacji (MRV) dla projektów CCS, gotowe do przekazania organom nadzoru",
      ],
      useCases: [
        {
          title: "Złoża w eksploatacji",
          body: "Zespoły złożowe wiążą kompakcję z tempem wydobycia i ciśnieniem złożowym.",
        },
        {
          title: "CCS i magazynowanie",
          body: "Operatorzy składowisk sprawdzają, czy zatłoczony CO₂ pozostaje w składowisku.",
        },
        {
          title: "Zlikwidowane odwierty",
          body: "Operatorzy przeglądają duże grupy nieczynnych odwiertów pod kątem anomalii na powierzchni.",
        },
      ],
    },
    structural: {
      intro:
        "Każda elewacja odbijająca sygnał radarowy jest punktem pomiarowym. SAR Metrics mapuje deformacje budynek po budynku, z historią od początku lat 90. Zapis pokazuje, jak teren i sąsiednie obiekty przemieszczały się przed inwestycją i jak reagują na budowę.",
      challenge:
        "Budynki osiadają, wychylają się i pękają pod wpływem głębokich wykopów w sąsiedztwie, zmian poziomu wód gruntowych i starych fundamentów. Bez danych sprzed budowy trudno ustalić przyczynę i odpowiedzialność.",
      approach:
        "Metoda stabilnych rozpraszaczy (PS-InSAR) wykorzystuje elewacje i dachy jako punkty pomiarowe. Archiwa SAR dają stan odniesienia sprzed inwestycji. Bieżące zobrazowania dają kontrolę w trakcie robót i po ich zakończeniu.",
      outcome:
        "Inwestorzy, wykonawcy, zarządcy nieruchomości, urzędy miast i rzeczoznawcy otrzymują historię przemieszczeń budynku, gdy o nią poproszą.",
      features: [
        {
          title: "Budynek po budynku",
          body: "Przemieszczenia poszczególnych obiektów mierzone na poziomie elewacji.",
        },
        {
          title: "Analiza archiwalna",
          body: "Historia przemieszczeń od 1992 roku, wszędzie tam, gdzie istnieją dane.",
        },
        {
          title: "Materiał dowodowy",
          body: "Dokumentacja osiadań przygotowana na potrzeby postępowań sądowych.",
        },
      ],
      metrics: [
        { value: "1992", label: "Najstarsze zobrazowania w archiwum" },
        { value: ">10 tys.", label: "Punktów pomiarowych na km² w gęstej zabudowie" },
        { value: "0,1 mm/rok", label: "Precyzja wyznaczenia prędkości długookresowej" },
      ],
      deliverables: [
        "Szeregi czasowe przemieszczeń dla każdego budynku",
        "Chmury punktów pomiarowych na elewacjach i dachach wraz z prędkością przemieszczeń",
        "Rekonstrukcje historyczne do analiz stanu sprzed zdarzenia",
        "Opinie eksperckie na potrzeby sporów sądowych, ubezpieczeniowych i majątkowych",
      ],
      useCases: [
        {
          title: "Deweloperzy i wykonawcy",
          body: "Deweloperzy i wykonawcy dokumentują stan terenu i sąsiedniej zabudowy przed budową, w jej trakcie i w okresie gwarancji.",
        },
        {
          title: "Właściciele i zarządcy nieruchomości",
          body: "Właściciele i zarządcy mierzą wychylenia i osiadania, zanim zagrożą konstrukcji.",
        },
        {
          title: "Ekspertyzy techniczne",
          body: "Rzeczoznawcy odtwarzają historię przemieszczeń budynku wokół zdarzenia, które spowodowało szkodę.",
        },
      ],
    },
  },

  landings: {
    insarAnalytics: {
      hero: {
        eyebrow: "Analityka InSAR",
        title: "Analityka InSAR: pomiar użyty w decyzji.",
        subtitle:
          "Mapy przemieszczeń, szeregi czasowe i alerty dla zespołów, które odpowiadają za bezpieczeństwo obiektów i terenu.",
      },
      sections: {
        problem: {
          title: "Jaki problem rozwiązuje analityka InSAR",
          paragraphs: [
            "Analityka InSAR to przetwarzanie satelitarnych pomiarów radarowych w mapy przemieszczeń, trendy i alerty. Pokazuje, gdzie teren i obiekty się przemieszczają, jak szybko i czy ruch przyspiesza.",
            "Obiekty krytyczne przez długi czas przemieszczają się powoli, aż do awarii. Osiadanie terenu, pełzanie zboczy czy osiadanie konstrukcji zwykle pozostają niezauważone do kolejnego przeglądu albo do chwili, gdy pojawią się uszkodzenia.",
            "Analityka InSAR daje ciągły pomiar na rozległych obszarach, bez instalowania czujników na każdym kilometrze. Kontrole i budżet można skierować tam, gdzie są potrzebne.",
          ],
        },
        howWeDeliver: {
          title: "Jak powstają wyniki",
          paragraphs: [
            "Zestawiamy serie zobrazowań SAR, tworzymy interferogramy, wybieramy stabilne rozpraszacze i przeliczamy zmianę fazy sygnału na przemieszczenia w kierunku linii widzenia satelity, z dokładnością do 1mm.",
            "Następnie nasze algorytmy rozdzielają trend, sezonowość i anomalie. Wyniki to mapy, historie punktów i alerty. Są dostępne na platformie internetowej i przez API. Cały proces opisujemy na stronie Technologia.",
          ],
        },
        whatYouReceive: {
          title: "Co otrzymujesz",
          paragraphs: [
            "Regionalny stan odniesienia do analiz przesiewowych, monitoring punktowy obiektów priorytetowych, analizę historyczną z archiwów oraz dane w formatach, z których Państwa inżynierowie korzystają na co dzień.",
            "Wyniki przygotowujemy dla geotechników, zarządców obiektów i zespołów ds. ryzyka. Obejmują wczesne ostrzeżenia o nietypowych przemieszczeniach, trendy wskazujące, czego się spodziewać, oraz rekomendacje, co i gdzie sprawdzić w pierwszej kolejności.",
          ],
        },
      },
      industries: {
        eyebrow: "Branże, które korzystają z analityki InSAR",
        title: "Branże, które korzystają z analityki InSAR",
      },
      footer: "Zobacz też: {insarSolutions}, {spaceMonitoring} i {glossary}.",
      footerLinks: {
        insarSolutions: "rozwiązania InSAR dla branż",
        spaceMonitoring: "monitoring satelitarny",
        glossary: "hasło InSAR w słowniku",
      },
      faqTitle: "Analityka InSAR, pytania i odpowiedzi",
      ctaTitle: "Zobacz analitykę InSAR dla swojego obszaru.",
      ctaLabel: "Skontaktuj się z nami",
    },
    insarSolutions: {
      hero: {
        eyebrow: "Rozwiązania InSAR",
        title: "Monitoring InSAR dla każdej branży.",
        subtitle:
          "Jedna metoda radarowa i sześć usług. Każda usługa wymienia pomiary i raporty, z których korzysta dana branża.",
      },
      whyDedicated: {
        title: "Dlaczego rozwiązania branżowe",
        paragraphs: [
          "Uniwersalna mapa przemieszczeń nie odpowiada na każde pytanie branży. Zarządca infrastruktury potrzebuje obrazu obiektu w całym cyklu życia. Kopalnia potrzebuje progów alarmowych. Wykonawca potrzebuje stanu odniesienia sprzed budowy. Ubezpieczyciel potrzebuje niezależnego materiału dowodowego. Operator złoża potrzebuje trendów w skali całego pola.",
          "SAR Metrics oferuje analitykę InSAR w postaci rozwiązań branżowych. Przetwarzanie zostaje takie samo. Zmienia się projekt monitoringu, zakres wyników i język raportów. Podstawy techniczne opisujemy na stronach {insarAnalytics} i {technology}.",
        ],
        links: {
          insarAnalytics: "Analityka InSAR",
          technology: "Technologia",
        },
      },
      footer:
        "Zobacz {allSolutions} albo sprawdź, jak {spaceMonitoring} obejmuje całe regiony i pojedyncze budynki.",
      footerLinks: {
        allSolutions: "wszystkie rozwiązania",
        spaceMonitoring: "monitoring satelitarny",
      },
      faqTitle: "Rozwiązania InSAR, pytania i odpowiedzi",
      ctaTitle: "Wskażcie obiekty, które trzeba monitorować.",
      ctaLabel: "Skontaktuj się z nami",
      open: "Zobacz",
    },
    spaceMonitoring: {
      hero: {
        eyebrow: "Monitoring satelitarny",
        title: "Monitoring satelitarny: przemieszczenia widoczne z orbity.",
        subtitle:
          "Satelity radarowe SAR obserwują obiekty i całe regiony w dzień i w nocy, także przez chmury. Analityka InSAR przetwarza te zobrazowania na dane o przemieszczeniach terenu do codziennej pracy.",
      },
      whyFromSpace: {
        title: "Dlaczego warto monitorować z orbity",
        paragraphs: [
          "Sieci pomiarów naziemnych są dokładne, ale punktowe i kosztowne w utrzymaniu. Satelity optyczne pokazują kontekst, lecz zawodzą przy zachmurzeniu i w nocy. Monitoring radarowy SAR korzysta z regularnych przelotów, działa niezależnie od pogody i obejmuje pojedynczą elewację albo cały region.",
          "SAR Metrics prowadzi cały proces jako usługę. Obejmuje to plan pozyskania zobrazowań, przetwarzanie InSAR, analitykę i dostarczenie wyników. Zespoły inżynierskie i zespoły ds. ryzyka otrzymują informacje, na podstawie których mogą działać. Więcej na stronach {insarAnalytics} i {insarSolutions}.",
        ],
        links: {
          insarAnalytics: "Analityka InSAR",
          insarSolutions: "Rozwiązania InSAR",
        },
      },
      modes: {
        eyebrow: "Tryby monitoringu",
        items: {
          wideArea: {
            title: "Przegląd regionalny",
            body: "Mapy przemieszczeń dla korytarzy transportowych, zagłębi i miast pozwalają znaleźć miejsca wymagające uwagi, zanim trzeba będzie instalować czujniki. To punkt wyjścia dla zarządców sieci, programów ochrony przed geozagrożeniami i oceny ryzyka w portfelu.",
          },
          focused: {
            title: "Monitoring punktowy obiektów",
            body: "Gdy priorytetowe lokalizacje są już znane, zwiększamy częstotliwość i szczegółowość pomiarów nad wyrobiskami, zaporami, zakładami, mostami i dzielnicami miast. Progi alarmowe ustalamy osobno dla każdego obiektu.",
          },
          historical: {
            title: "Analiza historyczna",
            body: "Z archiwów SAR odtwarzamy wieloletnią historię przemieszczeń, aby ustalić stan odniesienia, udokumentować roszczenia i zrozumieć, jak obszar zachowywał się, zanim pojawiły się na nim czujniki.",
          },
        },
      },
      fromOrbitToAction: {
        title: "Z orbity do decyzji",
        paragraphs: [
          "Monitoring satelitarny jest użyteczny wtedy, gdy wyniki docierają do osób podejmujących decyzje. Dostarczamy je jako pliki GeoJSON, rastry i tabele, na platformie internetowej i przez API alertów. Obszar zainteresowania (AOI) wyznaczamy zgodnie z tym, jak Państwa organizacja prowadzi przeglądy i zgłasza zagrożenia.",
          "Najprościej zacząć od obszaru pilotażowego. Sprawdzić historię z archiwów, a potem przejść na regularny monitoring. Poznaj {technology}, przeczytaj {glossary} albo {contact}.",
        ],
        links: {
          technology: "nasz łańcuch przetwarzania",
          glossary: "hasło w słowniku",
          contact: "skontaktuj się z nami",
        },
      },
      faqTitle: "Monitoring satelitarny, pytania i odpowiedzi",
      ctaTitle: "Obejmij swoje obiekty monitoringiem satelitarnym.",
      ctaBody: "Wskaż region lub obiekt. Pokażemy, co już dziś widać w danych SAR i InSAR.",
      ctaLabel: "Umów prezentację",
    },
  },

  resources: {
    hero: {
      eyebrow: "Baza wiedzy",
      title: "Poznaj InSAR, zanim podejmiesz decyzję.",
      subtitle:
        "Przystępne wyjaśnienia dotyczące analityki InSAR, monitoringu satelitarnego i pojęć, których używają inżynierowie.",
    },
    hubs: {
      glossary: {
        title: "Słownik",
        body: "Definicje pojęć: InSAR, PS-InSAR, SAR, interferometria, monitoring satelitarny i pokrewne.",
      },
      faq: {
        title: "FAQ",
        body: "Konkretne odpowiedzi: dokładność, niezależność od pogody, koszty, branże, forma wyników i początek współpracy.",
      },
      insarAnalytics: {
        title: "Analityka InSAR",
        body: "Jak powstają dane o przemieszczeniach i jak wykorzystuje się je przy obiektach o krytycznym znaczeniu.",
      },
      insarSolutions: {
        title: "Rozwiązania InSAR",
        body: "Monitoring radarem satelitarnym, z pomiarami i raportami wymienionymi dla każdej branży.",
      },
      spaceMonitoring: {
        title: "Monitoring satelitarny",
        body: "Monitoring regionalny i punktowy z orbity, tam gdzie ryzykiem są przemieszczenia.",
      },
      technology: {
        title: "Technologia",
        body: "Cztery etapy, od pozyskania danych SAR do analityki i alertów.",
      },
    },
    ctaTitle: "Masz jeszcze pytania?",
    ctaLabel: "Skontaktuj się z nami",
  },

  glossary: {
    index: {
      hero: {
        eyebrow: "Słownik",
        title: "Pojęcia z zakresu InSAR i monitoringu satelitarnego.",
        subtitle:
          "Krótkie definicje, które można przekazać współpracownikom i decydentom. Każde hasło prowadzi do pełnego wyjaśnienia.",
      },
      footer: "Szukasz odpowiedzi, a nie definicji? Zajrzyj do {faq}.",
      footerLink: "FAQ",
    },
    termPage: {
      notFound: "Nie znaleziono hasła",
      backToGlossary: "Wróć do słownika",
      relatedTerms: "Powiązane hasła",
      allTerms: "Wszystkie hasła słownika",
    },
    terms: {
      insar: {
        term: "InSAR",
        shortDefinition:
          "Satelitarna interferometria radarowa. Technika pomiaru przemieszczeń terenu i obiektów z dokładnością do 1mm.",
        body: [
          "InSAR (ang. Interferometric Synthetic Aperture Radar) polega na porównywaniu obrazów radarowych tego samego miejsca wykonanych w różnym czasie. Niewielkie zmiany fazy sygnału radarowego odpowiadają przemieszczeniu powierzchni w kierunku linii widzenia satelity.",
          "W odróżnieniu od zobrazowań optycznych InSAR działa przez chmury i dym oraz w nocy, ponieważ SAR jest aktywnym sensorem mikrofalowym. Dlatego stanowi podstawę stałego monitoringu satelitarnego infrastruktury, kopalń, złóż i geozagrożeń.",
          "SAR Metrics przetwarza pomiary InSAR w szeregi czasowe, mapy i alerty dostępne na platformie internetowej i przez API, tak aby można było zareagować, zanim przemieszczenia spowodują szkody.",
        ],
      },
      "ps-insar": {
        term: "PS-InSAR",
        shortDefinition:
          "Metoda stabilnych rozpraszaczy. Śledzi punkty trwale odbijające sygnał radarowy w długich seriach zobrazowań i wyznacza ich przemieszczenia z dokładnością do 1mm.",
        body: [
          "PS-InSAR (ang. Persistent Scatterer InSAR) wykorzystuje punkty, które zachowują koherencję w wielu kolejnych przelotach satelity: dachy, mosty, tory, odsłonięcia skalne oraz inne obiekty naturalne i inżynierskie.",
          "Długie szeregi czasowe dla takich punktów pozwalają wyznaczyć powolne trendy deformacji, cykle sezonowe i anomalie, które zniknęłyby w uśrednionych wynikach regionalnych.",
          "SAR Metrics stosuje przetwarzanie PS-InSAR tam, gdzie obiekt wymaga gęstej sieci punktów i historii przemieszczeń z dokładnością do 1mm, a następnie uzupełnia wyniki o analitykę i alerty.",
        ],
      },
      sar: {
        term: "SAR",
        shortDefinition:
          "Radar z syntetyczną aperturą. Aktywny sensor satelitarny, który obrazuje powierzchnię Ziemi w dzień i w nocy, niezależnie od pogody.",
        body: [
          "Radar z syntetyczną aperturą (SAR, ang. Synthetic Aperture Radar) wysyła impulsy mikrofalowe i rejestruje ich echo. Ruch satelity pozwala zsyntetyzować bardzo długą antenę i uzyskać obrazy o wysokiej rozdzielczości bez udziału światła słonecznego.",
          "Współczesne konstelacje, w tym Sentinel-1 i komercyjne małe satelity, regularnie wracają nad te same obszary. Powstają w ten sposób archiwa, na których opiera się analityka InSAR.",
          "SAR Metrics przetwarza serie zobrazowań SAR w dane o przemieszczeniach dla przemysłu, infrastruktury i ochrony ludności.",
        ],
      },
      interferometry: {
        term: "Interferometria",
        shortDefinition:
          "Porównanie dwóch obrazów SAR w celu wyznaczenia różnicy fazy, która odpowiada przemieszczeniu powierzchni.",
        body: [
          "Interferometria radarowa polega na utworzeniu interferogramu z dwóch zespolonych obrazów SAR tego samego obszaru. Różnica fazy niesie informację o zmianie odległości między satelitą a powierzchnią terenu.",
          "Po uwzględnieniu geometrii orbit, rzeźby terenu i wpływu atmosfery pozostałą zmianę fazy interpretuje się jako przemieszczenie terenu lub obiektu.",
          "Interferometria jest etapem między surowymi danymi SAR a analityką InSAR wykorzystywaną w monitoringu.",
        ],
      },
      "ground-deformation": {
        term: "Deformacje terenu",
        shortDefinition:
          "Zmiany położenia powierzchni Ziemi w czasie: osiadanie, wypiętrzanie, osuwiska i ruchy tektoniczne.",
        body: [
          "Deformacje terenu to wszelkie mierzalne przemieszczenia powierzchni: powolne osiadanie pod miastami, ruch zboczy wyrobisk w kopalniach, pełzanie osuwisk czy kompakcja nad złożami ropy i gazu.",
          "Satelitarny InSAR pozwala mapować deformacje na dużych obszarach i odtwarzać ich wieloletnią historię z archiwów SAR, często z okresu, zanim zainstalowano jakiekolwiek przyrządy naziemne.",
          "Znajomość przebiegu deformacji pomaga ustalić kolejność kontroli, zaplanować wzmocnienie obiektów i ograniczyć ryzyko.",
        ],
      },
      "persistent-scatterer": {
        term: "Stabilny rozpraszacz (PS)",
        shortDefinition:
          "Punkt, który stabilnie odbija sygnał radarowy, zachowuje koherencję w wielu zobrazowaniach SAR i dzięki temu może być śledzony w czasie.",
        body: [
          "Stabilny rozpraszacz (ang. persistent scatterer) to punkt na powierzchni terenu, który przy każdym przelocie satelity daje silne, powtarzalne echo radarowe. Zwykle są to konstrukcje metalowe, naroża budynków, mosty lub odsłonięte skały.",
          "Na takich punktach opierają się szeregi czasowe PS-InSAR. Pozwalają one mierzyć milimetrowe przemieszczenia nawet w złożonym otoczeniu miejskim lub przemysłowym.",
          "Gęsta sieć stabilnych rozpraszaczy daje miastom i korytarzom infrastruktury zestaw punktów pomiarowych.",
        ],
      },
      "space-monitoring": {
        term: "Monitoring satelitarny",
        shortDefinition:
          "Obserwacja obiektów i regionów z orbity za pomocą sensorów satelitarnych, takich jak SAR. Ciągła i obejmująca duże obszary.",
        body: [
          "Monitoring satelitarny wykorzystuje satelity obserwacji Ziemi do nadzoru nad obiektami i regionami o krytycznym znaczeniu, bez budowania wszędzie gęstych sieci naziemnych.",
          "Monitoring oparty na radarze SAR nadaje się do pomiarów przemieszczeń. Działa niezależnie od pogody i pory dnia. Obejmuje pojedynczy obiekt albo całe zagłębie.",
          "SAR Metrics prowadzi monitoring satelitarny w formie analityki InSAR: stan odniesienia, monitoring punktowy, analizy historyczne i alerty.",
        ],
      },
      "millimetric-displacement": {
        term: "Przemieszczenia milimetrowe",
        shortDefinition:
          "Przemieszczenia terenu lub obiektów rzędu milimetrów, mierzone metodą satelitarnej interferometrii radarowej.",
        body: [
          "O przemieszczeniach milimetrowych mówimy, gdy wykrywany i śledzony ruch ma wielkość rzędu milimetrów na rok lub między kolejnymi przelotami satelity. To znacznie poniżej progu, przy którym zmiany można wcześnie zauważyć gołym okiem.",
          "InSAR mierzy zmianę fazy sygnału radarowego w kierunku linii widzenia satelity i przelicza ją na szeregi czasowe przemieszczeń dla wybranych punktów i obszarów.",
          "Milimetrowe sygnały często wyprzedzają widoczne pęknięcia, wychylenia i awarie. Dają czas na reakcję.",
        ],
      },
      "satellite-radar": {
        term: "Radar satelitarny",
        shortDefinition:
          "Obserwacja radarowa z orbity, najczęściej za pomocą SAR. Służy do obrazowania terenu i pomiaru zmian niezależnie od światła dziennego i zachmurzenia.",
        body: [
          "Radar satelitarny to mikrofalowy system obrazujący umieszczony na pokładzie satelity. W zastosowaniach cywilnych dominuje radar z syntetyczną aperturą (SAR).",
          "Sensor sam oświetla powierzchnię terenu, dlatego obrazuje ją w dzień i w nocy, przy każdej pogodzie. To warunek stałego, regularnego monitoringu.",
          "SAR Metrics opiera analitykę InSAR na archiwach danych radarowych i na zobrazowaniach komercyjnych zamawianych nad wskazane obszary.",
        ],
      },
      "wide-area-monitoring": {
        term: "Monitoring regionalny",
        shortDefinition:
          "Przegląd dużych obszarów, takich jak korytarze transportowe, zagłębia i miasta, pod kątem przemieszczeń terenu, przy jednolitym pokryciu danymi satelitarnymi.",
        body: [
          "Monitoring regionalny (wielkoobszarowy) wykorzystuje serie zobrazowań SAR do tworzenia map przemieszczeń i wskazywania miejsc wymagających uwagi, bez wcześniejszych pomiarów każdego obiektu z osobna.",
          "To zwykle pierwszy krok w rozpoznaniu geozagrożeń, w analizie portfeli ubezpieczeniowych i w programach monitoringu sieci infrastruktury.",
          "Po wskazaniu miejsc podwyższonego ryzyka monitoring punktowy zwiększa rozdzielczość i częstotliwość pomiarów nad lokalizacjami krytycznymi.",
        ],
      },
    },
  },

  faqs: {
    site: [
      {
        question: "Czym jest analityka InSAR?",
        answer:
          "Analityka InSAR przetwarza satelitarne pomiary interferometryczne na mapy przemieszczeń, szeregi czasowe, trendy i alerty. SAR Metrics przetwarza serie zobrazowań SAR i udostępnia wyniki na platformie internetowej, w plikach i przez API, aby zespoły mogły zarządzać ryzykiem związanym z ruchami terenu i obiektów.",
      },
      {
        question: "Jak dokładny jest satelitarny pomiar przemieszczeń?",
        answer:
          "Przy odpowiedniej geometrii obserwacji i koherencji sygnału technika InSAR mierzy przemieszczenia stabilnych rozpraszaczy w kierunku linii widzenia satelity z dokładnością do 1mm, w dobrych warunkach porównywalną z metodami naziemnymi. Dokładność zależy od geometrii obserwacji, stanu atmosfery, pokrycia terenu i metody przetwarzania. Zakres analizy dobieramy do obiektu i regionu.",
      },
      {
        question: "Czy monitoring satelitarny działa przy zachmurzeniu i w nocy?",
        answer:
          "Tak. Radar z syntetyczną aperturą (SAR) jest aktywnym sensorem mikrofalowym, więc obrazuje teren przez chmury i dym, także w nocy. Ta niezawodność to jeden z głównych powodów, dla których do stałego monitoringu wybiera się radar, a nie same zobrazowania optyczne.",
      },
      {
        question: "Dla jakich branż przeznaczone są rozwiązania InSAR SAR Metrics?",
        answer:
          "Nasze rozwiązania są przeznaczone dla zarządców infrastruktury drogowej i kolejowej, firm budowlanych i deweloperów, kopalń, sektora ropy i gazu, ubezpieczycieli oraz służb zarządzania kryzysowego. Stosuje się je tam, gdzie wiedza o milimetrowych przemieszczeniach ogranicza ryzyko albo pomaga ustalić odpowiedzialność.",
      },
      {
        question: "Czy można odtworzyć przemieszczenia z przeszłości?",
        answer:
          "Tak. Archiwa SAR pozwalają odtworzyć historię przemieszczeń często nawet od początku lat 90., zależnie od pokrycia danego obszaru. Analizy archiwalne pomagają ustalić przyczyny uszkodzeń, wyznaczyć stan odniesienia i ocenić zasadność roszczeń.",
      },
      {
        question: "W jakiej formie otrzymuję wyniki?",
        answer:
          "Wyniki obejmują mapy przemieszczeń, szeregi czasowe dla punktów, eksport do formatów GeoJSON, rastrowych i tabelarycznych, platformę internetową oraz API alertów. Formę dopasowujemy do tego, jak pracują Państwa inżynierowie i zespoły ds. ryzyka.",
      },
      {
        question: "Czym różni się monitoring regionalny od punktowego?",
        answer:
          "Monitoring regionalny to szybki przegląd całych regionów i portfeli, który wskazuje miejsca wymagające uwagi. Monitoring punktowy zwiększa szczegółowość i częstotliwość pomiarów nad obiektami krytycznymi, gdy lokalizacje ryzyka są już znane. Wiele programów łączy oba podejścia.",
      },
      {
        question: "Ile kosztuje monitoring InSAR?",
        answer:
          "Cena zależy od terenu, od częstotliwości pomiarów i od dokładności. W najniższym wariancie schodzi do około 100 zł za kilometr kwadratowy. Na kilometrze kwadratowym wychodzi to mniej niż przy aparaturze naziemnej i dronach. Wycenę układamy po tym, jak wskażecie obiekt albo obszar.",
      },
      {
        question: "Jak zacząć współpracę?",
        answer:
          "Wystarczy wskazać obiekt lub obszar. Sprawdzimy dostępne dane SAR, zaproponujemy projekt monitoringu i w wielu przypadkach pokażemy wstępne wyniki z danych archiwalnych, jeszcze zanim zdecydują się Państwo na stały monitoring.",
      },
    ],
    insarAnalytics: [
      {
        question: "Czym analityka InSAR różni się od surowych obrazów SAR?",
        answer:
          "Surowy obraz SAR pokazuje, jak powierzchnia odbija sygnał radarowy. Analityka InSAR wyznacza przemieszczenia na podstawie zmian fazy w czasie i przedstawia je jako mapy, trendy i alerty, na podstawie których można podejmować decyzje.",
      },
      {
        question: "Jakie decyzje wspiera analityka InSAR?",
        answer:
          "Najczęściej: gdzie skierować kontrolę, kiedy ograniczyć eksploatację, czy ruch zbocza przyspiesza, jak obiekt przemieszczał się od zakończenia budowy oraz jak ocenić ryzyko związane z ruchami terenu, na przykład przy zawieraniu ubezpieczenia.",
      },
      {
        question: "Czy potrzebne są przyrządy pomiarowe w terenie?",
        answer:
          "Nie są konieczne, ale pozostają przydatne. Służą do kalibracji i lokalnego potwierdzenia wyników. Analityka InSAR uzupełnia je o szeroki zasięg i wieloletnią historię także tam, gdzie nigdy nie zainstalowano czujników.",
      },
    ],
    insarSolutions: [
      {
        question: "Jakie rozwiązania InSAR oferuje SAR Metrics?",
        answer:
          "Monitoring dla branż: infrastruktury i kolei, górnictwa, budownictwa, ropy i gazu, ubezpieczeń oraz ochrony przed geozagrożeniami. Wszystkie rozwiązania korzystają z tej samej technologii radaru satelitarnego.",
      },
      {
        question: "Czy jeden program może objąć różne typy obiektów?",
        answer:
          "Tak. Typowy program zaczyna się od regionalnego stanu odniesienia, a potem obejmuje monitoringiem punktowym obiekty priorytetowe. Wspólne przetwarzanie i jedna forma dostarczania wyników zapewniają spójność takiego programu.",
      },
      {
        question: "Jak szybko można uruchomić monitoring?",
        answer:
          "Analizę opartą na danych archiwalnych można zwykle rozpocząć w ciągu kilku dni lub tygodni, zależnie od wielkości obszaru i zakresu wyników. Częstotliwość bieżących pomiarów wynika z dostępności satelitów i harmonogramu zobrazowań.",
      },
    ],
    spaceMonitoring: [
      {
        question: "Co monitoring satelitarny daje właścicielom i zarządcom obiektów?",
        answer:
          "Możliwość obserwowania z orbity przemieszczeń terenu i obiektów na dużą skalę, bez instalowania czujników na każdym kilometrze trasy i w każdym obiekcie z portfela.",
      },
      {
        question: "Czy monitoring satelitarny sprawdza się tylko na dużych obszarach?",
        answer:
          "Nie. Te same dane SAR służą do przeglądu całych regionów i do wyznaczania szeregów czasowych dla pojedynczych budynków. Programy zwykle łączą kontekst regionalny z monitoringiem wybranych obiektów.",
      },
      {
        question: "Jak monitoring satelitarny SAR Metrics wiąże się z InSAR?",
        answer:
          "Nasz monitoring satelitarny opiera się na InSAR. Obejmuje pozyskanie zobrazowań radarowych, przetwarzanie interferometryczne, analitykę i alerty, w formie gotowej do codziennego użytku.",
      },
    ],
    offer: [
      {
        question: "Ile to kosztuje?",
        answer:
          "Nie ma jednej stawki. Cena zależy od terenu, częstotliwości pomiarów oraz oczekiwanej dokładności. W najniższym wariancie wynosi około 100 zł za kilometr kwadratowy. Na kilometrze kwadratowym jest to mniej niż aparatura naziemna albo drony.",
      },
      {
        question: "Ile kosztuje jedna awaria?",
        answer:
          "Wykolejenie przez stan toru albo postój kopalni odkrywkowej kosztuje miliony. W sumie są przestój, naprawy, odszkodowania i utracone kontrakty. Monitoring pokazuje, że rusza się tor, skarpa albo nasyp, zanim do tego dojdzie. Jedna uniknięta awaria pokrywa wiele lat abonamentu.",
      },
      {
        question: "Co jest w abonamencie?",
        answer:
          "Mapy przemieszczeń, szeregi czasowe, trendy, alert gdy ruch jest nietypowy, historia z archiwum tam, gdzie satelita już latał, i wskazanie, co sprawdzić najpierw. Wyniki są w aplikacji. Pomiarów bywa kilka w miesiącu.",
      },
      {
        question: "Czy to tak dokładne jak pomiar naziemny?",
        answer:
          "Mierzymy przesunięcie wzdłuż linii widzenia satelity z dokładnością do 1mm, w tej samej klasie co metody naziemne. Różnica jest w zasięgu. Satelita obejmuje korytarz albo cały region, bez rozstawiania sprzętu, w dzień, w nocy i przez chmury.",
      },
      {
        question: "Jak zacząć?",
        answer:
          "Wskażcie obiekt albo region. Sprawdzimy dostępne dane satelitarne i pokażemy, co da się zmierzyć. Wiele programów zaczyna się od archiwum, a potem przechodzi na stały monitoring.",
      },
    ],
  },

  faqPage: {
    hero: {
      eyebrow: "FAQ",
      title: "Pytania, które warto zadać przed wdrożeniem InSAR.",
      subtitle:
        "Konkretne odpowiedzi o możliwościach, zasięgu, kosztach i formie wyników, z odnośnikami do szczegółów.",
    },
    sectionEyebrow: "Odpowiedzi",
    sectionTitle: "Najczęściej zadawane pytania",
    footer:
      "Szukasz definicji? Zajrzyj do {glossary}. Ofertę handlową, wraz z orientacyjnymi cenami, opisujemy na stronie {offer}. Usługi są też na stronach {insarAnalytics}, {insarSolutions} i {spaceMonitoring}.",
    footerLinks: {
      glossary: "słownika",
      offer: "Oferta",
      insarAnalytics: "Analityka InSAR",
      insarSolutions: "Rozwiązania InSAR",
      spaceMonitoring: "Monitoring satelitarny",
    },
    ctaTitle: "Masz inne pytanie?",
    ctaLabel: "Napisz do nas",
  },

  common: {
    home: "Strona główna",
    supportedBy: "Przy wsparciu",
    readMore: "Czytaj więcej",
    open: "Zobacz",
    language: "Język",
    backToSolutions: "Wróć do rozwiązań",
  },

  errors: {
    notFound: {
      title: "404",
      subtitle: "Nie znaleziono strony",
      description: "Strona, której szukasz, nie istnieje lub została przeniesiona.",
      homeButton: "Strona główna",
    },
    error: {
      title: "Nie udało się wczytać strony",
      description:
        "Coś poszło nie tak po naszej stronie. Odśwież stronę albo wróć na stronę główną.",
      tryAgain: "Spróbuj ponownie",
      goHome: "Strona główna",
    },
  },
};
