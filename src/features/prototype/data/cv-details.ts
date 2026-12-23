// The source refers to the project example, not to the person's skill level.
type Background = {
  role: string;
  responsibilities: string;
  previous: string;
  skills: string;
};
type Details = Background &
  (
    | { source: "cv" }
    | { source: "answer" }
    | { source: "none"; answer: string; question: string; evidence: [string, string] }
  );

export const cvDetails: Record<string, Details> = {
  "application-iga": {
    source: "answer",
    role: "Product Manager · 2023–2026",
    responsibilities:
      "Prowadzę rozmowy z działami finansowymi, ustalam priorytety produktu i uzgadniam kryteria odbioru z inżynierami.",
    previous:
      "Analityczka biznesowa · 2019–2023 · Analiza procesów księgowych i zbieranie wymagań.",
    skills: "Wywiady, mapowanie procesów, SQL, analiza kosztów.",
  },
  "application-jan": {
    source: "none",
    evidence: [
      "Analizuje zgłoszenia i omawia potrzeby z zespołem UX.",
      "Przygotowuje scenariusze testów i ustala kryteria odbioru.",
    ],
    role: "Product Owner · 2022–2026",
    responsibilities:
      "Analizuję zgłoszenia konsultantów i omawiam ich potrzeby z zespołem UX. Odpowiadam za priorytety i planowanie pracy zespołu.",
    previous:
      "Analityk produktu · 2019–2022 · Raportowanie czasu obsługi i analiza opinii klientów.",
    skills: "Analiza wymagań, warsztaty, Jira, SQL, makiety w Figmie.",
    answer:
      "Pracuję przy produktach B2B dla działów obsługi klienta. Przygotowuję scenariusze testów i ustalam z zespołem kryteria odbioru. Chcę rozwijać się w obszarze automatyzacji.",
    question:
      "Opowiedz o jednej potrzebie konsultantów. Jakie rozwiązanie wybrałeś i co sprawdziłeś po wdrożeniu?",
  },
  "application-ewa": {
    source: "cv",
    role: "Product Manager · 2021–2026",
    responsibilities:
      "Odpowiadam za narzędzia dla działów operacyjnych, od rozpoznania problemu po wdrożenie i analizę jakości.",
    previous:
      "Specjalistka ds. procesów · 2018–2021 · Analiza reklamacji i prowadzenie warsztatów.",
    skills: "Analityka produktu, badania użytkowników, testy akceptacyjne, SQL.",
  },
  "application-lena": {
    source: "cv",
    role: "Staff Software Engineer · 2020–2026",
    responsibilities:
      "Odpowiadam za architekturę usług do przetwarzania dokumentów. Prowadzę przeglądy kodu i dyżury produkcyjne.",
    previous: "Backend Engineer · 2016–2020 · Rozwój usług wyszukiwania i testy integracji.",
    skills: "Python, FastAPI, PostgreSQL, ewaluacja modeli językowych.",
  },
  "application-olaf": {
    source: "answer",
    role: "ML Platform Lead · 2019–2026",
    responsibilities:
      "Koordynuję integracje z dostawcami modeli językowych. Ustalam standardy API, budżety opóźnień i zasady obsługi awarii.",
    previous: "Site Reliability Engineer · 2015–2019 · Monitoring usług i planowanie pojemności.",
    skills: "Python, Kubernetes, testy obciążeniowe, OpenTelemetry.",
  },
  "application-nina": {
    source: "cv",
    role: "Senior NLP Engineer · 2021–2026",
    responsibilities:
      "Pracuję nad jakością narzędzi do analizy rozmów. Uzgadniam z ekspertami zasady oznaczania danych.",
    previous: "NLP Engineer · 2018–2021 · Przetwarzanie transkrypcji i klasyfikacja tekstu.",
    skills: "Python, PyTorch, analiza błędów, przygotowanie zbiorów kontrolnych.",
  },
  "application-pawel": {
    source: "none",
    evidence: [
      "Deklaruje doświadczenie w integracji modeli z usługami API.",
      "Opisuje testy API. Brakuje danych o ocenie jakości treści.",
    ],
    role: "Backend Engineer · 2018–2026",
    responsibilities:
      "Tworzę i utrzymuję usługi API w Pythonie, integruję zewnętrzne modele i dokumentuję obsługę błędów.",
    previous: "Programista aplikacji webowych · 2015–2018 · Utrzymanie usług i baz danych.",
    skills: "Python, REST, PostgreSQL, Docker, pytest, monitoring.",
    answer:
      "Najwięcej doświadczenia mam w utrzymaniu usług. Piszę testy regresji dla odpowiedzi API i uczestniczę w przeglądach incydentów. Chciałbym poszerzyć warsztat o ocenę jakości generowanych treści.",
    question:
      "Opisz jedną integrację z modelem. Za co odpowiadałeś i jak sprawdziłeś poprawność odpowiedzi po zmianie wersji?",
  },
  "application-roza": {
    source: "cv",
    role: "Product Designer · 2020–2026",
    responsibilities:
      "Projektuję narzędzia do pracy z dokumentami. Prowadzę badania i sprawdzam dostępność interfejsów.",
    previous: "UX Researcher · 2017–2020 · Obserwacje pracy i moderowanie testów.",
    skills: "Figma, prototypowanie, testy użyteczności, WCAG.",
  },
  "application-kamil": {
    source: "none",
    evidence: [
      "Analizuje nagrania z badań prowadzonych w zespole.",
      "Tworzy warianty interfejsu. Nie opisuje zmian po testach.",
    ],
    role: "UX Designer · 2021–2026",
    responsibilities:
      "Analizuję nagrania z badań użytkowników i opracowuję ścieżki obsługi klienta. Współpracuję z badaczką UX i inżynierami.",
    previous:
      "Junior UX Designer · 2019–2021 · Makiety aplikacji biznesowych i dokumentacja komponentów.",
    skills: "Figma, FigJam, analiza jakościowa, prototypy interaktywne.",
    answer:
      "Specjalizuję się w narzędziach B2B. Przygotowuję warianty interfejsu i omawiam je z zespołem podczas przeglądów. W kolejnej roli chcę samodzielnie prowadzić więcej badań.",
    question:
      "Pokaż jeden przepływ, który zmieniłeś po badaniu. Co zaprojektowałeś samodzielnie i jak sprawdziłeś efekt?",
  },
  "application-lidia": {
    source: "answer",
    role: "Senior UX Designer · 2019–2026",
    responsibilities:
      "Prowadzę badania z zespołami zakupów i projektuję interfejsy do pracy z danymi. Wspieram programistów w testach dostępności.",
    previous: "Projektantka interfejsów · 2015–2019 · Projektowanie formularzy i zestawień.",
    skills: "Figma, prototypowanie, czytniki ekranu, facylitacja warsztatów.",
  },
  "application-dawid": {
    source: "cv",
    role: "UI Designer · 2022–2026",
    responsibilities:
      "Rozwijam bibliotekę komponentów i sprawdzam wdrożenia na telefonach oraz komputerach.",
    previous: "Grafik cyfrowy · 2020–2022 · Skład materiałów i tworzenie ikon.",
    skills: "Figma, warianty komponentów, projektowanie responsywne, CSS.",
  },
  "application-alicja": {
    source: "cv",
    role: "Specjalistka ds. automatyzacji · 2023–2026",
    responsibilities:
      "Wspieram księgowość w porządkowaniu danych i automatyzacji kontroli dokumentów. Prowadzę szkolenia.",
    previous: "Asystentka księgowości · 2020–2023 · Rejestracja i uzgadnianie faktur.",
    skills: "n8n, Excel, webhooki, JSON, mapowanie procesów.",
  },
  "application-bartek": {
    source: "none",
    evidence: [
      "Opisuje etapy i wyjątki wspólnie z konsultantami.",
      "Deklaruje konfigurację reguł w Make i kontrolę danych.",
    ],
    role: "Koordynator obsługi klienta · 2022–2026",
    responsibilities:
      "Rozpisuję z konsultantami etapy obsługi zgłoszeń, ustalam zasady przekazywania spraw i analizuję wyjątki.",
    previous: "Konsultant serwisowy · 2019–2022 · Weryfikacja zgłoszeń i kontakt z klientami.",
    skills: "Make, arkusze kalkulacyjne, obsługa CRM, podstawy API.",
    answer:
      "Łączę pracę z zespołem obsługi ze znajomością narzędzi do automatyzacji. Konfiguruję reguły w Make i sprawdzam poprawność danych w arkuszach. Zależy mi na dalszej pracy z użytkownikami.",
    question:
      "Opisz jedną automatyzację w Make. Co zrobiłeś sam, jak obsłużyłeś wyjątki i jak zmierzyłeś efekt?",
  },
  "application-daria": {
    source: "cv",
    role: "Analityczka operacyjna · 2021–2026",
    responsibilities:
      "Analizuję rozliczenia i niezgodności w danych sprzedażowych. Przygotowuję instrukcje dla zespołu finansów.",
    previous: "Specjalistka ds. rozliczeń · 2018–2021 · Obsługa zwrotów i uzgodnienia z bankami.",
    skills: "Excel, Power Query, SQL, kontrola jakości danych.",
  },
  "application-igor": {
    source: "answer",
    role: "Asystent działu zakupów · 2024–2026",
    responsibilities:
      "Prowadzę rejestr zamówień, opisuję kroki procesu zakupowego i przypominam dostawcom o terminach.",
    previous: "Staż w logistyce · 2023–2024 · Weryfikacja dokumentów i uzupełnianie danych.",
    skills: "Arkusze Google, korespondencja z dostawcami, podstawy Make.",
  },
  "application-marta": {
    source: "cv",
    role: "Growth Lead · 2020–2026",
    responsibilities:
      "Planuję eksperymenty sprzedażowe na rynku oprogramowania dla ochrony zdrowia. Nadzoruję budżet pozyskania klientów.",
    previous: "Product Marketing Manager · 2016–2020 · Badania klientów B2B i wsparcie sprzedaży.",
    skills: "CRM, segmentacja, testy A/B, analityka lejka, angielski C1.",
  },
  "application-filip": {
    source: "answer",
    role: "Performance Marketing Manager · 2021–2026",
    responsibilities:
      "Segmentuję odbiorców kampanii B2B, zarządzam budżetem reklamowym i analizuję konwersję formularzy.",
    previous: "Specjalista ds. marketingu · 2018–2021 · E-mail marketing i raportowanie ruchu.",
    skills: "GA4, Google Ads, testy stron docelowych, angielski B2.",
  },
  "application-zofia": {
    source: "none",
    evidence: [
      "Bada potrzeby organizacji i role w procesie zakupu.",
      "Planuje testy komunikacji. Brakuje kryteriów oceny wyników.",
    ],
    role: "Product Marketing Lead · 2019–2026",
    responsibilities:
      "Badam potrzeby organizacji i role osób uczestniczących w zakupach. Odpowiadam za komunikację produktów B2B na rynkach europejskich.",
    previous: "Content Manager · 2015–2019 · Redakcja treści i koordynacja tłumaczeń.",
    skills: "Wywiady z klientami, analiza CRM, copywriting, angielski C1, niemiecki B2.",
    answer:
      "Pracuję ze sprzedażą i działem zgodności. Planuję testy komunikacji, redaguję materiały po angielsku i analizuję przebieg rozmów w CRM. Dobrze znam specyfikę długiego procesu zakupu.",
    question:
      "Opowiedz o jednym teście komunikacji. Jak wybrałaś grupę odbiorców i po czym oceniłaś jakość kontaktów?",
  },
  "application-roman": {
    source: "cv",
    role: "B2B Marketing Manager · 2020–2026",
    responsibilities:
      "Rozwijam kanały partnerskie i oceniam opłacalność działań marketingowych wspólnie ze sprzedażą.",
    previous: "Opiekun partnerów · 2017–2020 · Współpraca z integratorami oprogramowania.",
    skills: "HubSpot, analiza kosztów, segmentacja, negocjacje, angielski C1.",
  },
  "application-klara": {
    source: "cv",
    role: "ML Engineer · 2023–2026",
    responsibilities:
      "Buduję modele do klasyfikacji tekstów. Odpowiadam za walidację, analizę błędów i monitorowanie jakości danych.",
    previous: "Analityczka danych · 2021–2023 · Raporty dla zespołu obsługi klienta.",
    skills: "Python, SQL, scikit-learn, pandas, Docker, Git.",
  },
  "application-michal": {
    source: "none",
    evidence: [
      "Przetwarza teksty i przygotowuje dane treningowe.",
      "Deklaruje kontrolę duplikatów i analizę błędów z ekspertami.",
    ],
    role: "Data Scientist · 2022–2026",
    responsibilities:
      "Przetwarzam teksty w Pythonie, przygotowuję dane treningowe i dobieram metody wyszukiwania informacji.",
    previous: "Analityk danych · 2020–2022 · Kontrola jakości danych i raportowanie w SQL.",
    skills: "Python, SQL, pandas, scikit-learn, Jupyter, Git.",
    answer:
      "Interesuje mnie praca z danymi tekstowymi. Przy walidacji sprawdzam duplikaty oraz analizuję błędy z osobami znającymi proces. Chciałbym częściej uczestniczyć we wdrożeniach.",
    question:
      "Opisz jeden eksperyment z tekstami. Jak podzieliłeś dane, jak wybrałeś metrykę i z czym porównałeś wynik?",
  },
  "application-pola": {
    source: "cv",
    role: "Data Analyst · 2023–2026",
    responsibilities:
      "Przygotowuję raporty sprzedażowe i prognozy dla sklepów. Kontroluję kompletność źródeł.",
    previous: "Młodsza analityczka · 2021–2023 · Obsługa hurtowni danych i raporty tygodniowe.",
    skills: "SQL, Python, pandas, szeregi czasowe, Power BI.",
  },
  "application-oskar": {
    source: "answer",
    role: "ML Engineer · 2022–2026",
    responsibilities:
      "Tworzę klasyfikatory w scikit-learn, integruję modele przez API w Pythonie i monitoruję usługi po wdrożeniu.",
    previous: "Python Developer · 2020–2022 · Testy usług i integracje z bazami danych.",
    skills: "Python, SQL, scikit-learn, FastAPI, Docker, Git.",
  },
};
