// Each excerpt pairs a candidate's own words with the corresponding employer-facing summary.
type Excerpt = [quote: string, contribution: string];
type Profile = {
  id: string;
  name: string;
  location: string;
  score: number;
  project: string;
  cv: Excerpt;
  work: Excerpt;
  followUp?: Excerpt;
  result: string;
  scope: string;
  gap: string;
  question: string;
};

type Role = {
  slug: string;
  criteria: [string, string, string];
  requirements: [string, string, string];
  profiles: Profile[];
};

export const roles: Role[] = [
  {
    slug: "staff-ai-engineer",
    criteria: ["Integracje modeli", "Ocena jakości", "Utrzymanie usługi"],
    requirements: [
      "Integracje modeli językowych: przygotowanie kontekstu, kontrakty API, walidacja wyników i obsługa niedostępności dostawcy.",
      "Oceniać systemy wykorzystujące modele na reprezentatywnych przykładach i rozpoznawać regresje jakości.",
      "Projektować i utrzymywać usługi produkcyjne; wyjaśnić ich zachowanie przy awarii i wzroście obciążenia.",
    ],
    profiles: [
      {
        id: "application-lena",
        name: "Lena Bielska",
        location: "Gdańsk",
        score: 88,
        project: "Kontrola źródeł w podsumowaniach dokumentów",
        cv: [
          "W Pythonie zbudowałam API, które sprawdza wersję dokumentu przy każdym cytacie modelu.",
          "Sprawdzała wersje źródeł w API.",
        ],
        work: [
          "Z archiwistkami oznaczyłam 240 par dokumentów. W teście porównałam odwołania do nieaktualnych wersji przed zmianą i po niej.",
          "Z ekspertkami przygotowała zestaw testowy i porównała błędy wskazań.",
        ],
        followUp: [
          "Po awarii dostawcy dodałam tryb ręczny i przećwiczyłam powrót do usługi na dyżurze.",
          "Wdrożyła i sprawdziła tryb awaryjny.",
        ],
        result: "Liczba odwołań do starych wersji spadła z 19 do 4.",
        scope: "Test obejmował 240 par dokumentów po polsku.",
        gap: "Brakuje pomiaru opóźnienia po dodaniu kontroli.",
        question: "Jak sprawdzałaś wpływ weryfikacji cytatów na czas odpowiedzi przy dużym ruchu?",
      },
      {
        id: "application-olaf",
        name: "Olaf Mazur",
        location: "Poznań",
        score: 74,
        project: "Wspólna brama do modeli językowych",
        cv: [
          "Uzgodniłem format odpowiedzi i limity czasu dla trzech zespołów korzystających z modeli.",
          "Ujednolicił kontrakt odpowiedzi i limity czasu.",
        ],
        work: [
          "Napisałem testy zgodności odpowiedzi ze schematem JSON. Poprawność treści sprawdzały zespoły produktowe.",
          "Sprawdzał strukturę odpowiedzi. Ocenę treści prowadziły inne zespoły.",
        ],
        followUp: [
          "W teście przeciążenia ograniczyłem ponowne próby i wydzieliłem kolejkę dla długich dokumentów.",
          "Rozdzielił ruch i ograniczył ponawianie żądań.",
        ],
        result: "Przy podwójnym ruchu odsetek przekroczeń czasu spadł z 8% do 2%.",
        scope: "Próbę wykonaliśmy w środowisku testowym.",
        gap: "Nie wiadomo, jak wykrywano spadki jakości treści po zmianie modelu.",
        question: "Które wyniki testów treści pozwalały Ci zatrzymać wdrożenie?",
      },
      {
        id: "application-nina",
        name: "Nina Bednarek",
        location: "Kraków",
        score: 82,
        project: "Wykrywanie pominięć w notatkach",
        cv: [
          "Przygotowywałam kontekst dla modelu z fragmentów rozmowy i słownika skrótów.",
          "Dobierała fragmenty źródeł i słownik do zapytań.",
        ],
        work: [
          "Z dwiema ekspertkami opisałam typy pominięć. Odłożyłam 80 rozmów do niezależnego testu i porównałam na nich dwa modele.",
          "Zdefiniowała błędy i porównała modele na osobnej próbie.",
        ],
        result: "Drugi model pominął ustalenia w 5 z 80 rozmów, pierwszy w 12.",
        scope: "Do testu wybraliśmy rozmowy krótsze niż 10 minut.",
        gap: "Opis kończy się na teście krótkich rozmów. Brakuje danych o pracy usługi.",
        question: "Jak wykrywałabyś pominięcia w dłuższych rozmowach po uruchomieniu usługi?",
      },
      {
        id: "application-pawel",
        name: "Paweł Kania",
        location: "Łódź",
        score: 57,
        project: "Obsługa przerw w generowaniu raportów",
        cv: [
          "Dodałem do klienta API dostawcy modelu walidację pustych odpowiedzi i obsługę przerw w połączeniu.",
          "Obsługiwał puste odpowiedzi i błędy połączenia.",
        ],
        work: [
          "Odtworzyłem 30 błędów z logów i napisałem testy regresji dla urwanych odpowiedzi. Nie oceniałem sensu raportów.",
          "Testował kompletność transmisji, bez oceny merytorycznej.",
        ],
        followUp: [
          "Na dyżurze wycofałem wadliwą wersję i opisałem procedurę dla zespołu.",
          "Wycofał wersję i przygotował instrukcję.",
        ],
        result: "Testy wykryły wszystkie 30 znanych przerw.",
        scope: "Próba zawierała wyłącznie wcześniejsze awarie.",
        gap: "Nie sprawdzono odsetka poprawnych raportów odrzuconych przez walidację.",
        question: "Jak odróżnisz poprawny krótki raport od przerwanej odpowiedzi?",
      },
    ],
  },
  {
    slug: "senior-product-designer-ai",
    criteria: ["Badania", "Prototypowanie", "Kontrola wdrożenia"],
    requirements: [
      "Szukamy doświadczenia we wdrożonych produktach, samodzielnym prowadzeniu badań i współpracy z zespołem technicznym.",
      "W portfolio chcemy zobaczyć kontekst, Twój wkład, odrzucone opcje i to, co zmieniło się po testach.",
      "Po oddaniu projektu sprawdzisz wdrożenie z inżynierami, w tym dostępność i zachowanie na różnych urządzeniach.",
    ],
    profiles: [
      {
        id: "application-roza",
        name: "Róża Lis",
        location: "Wrocław",
        score: 85,
        project: "Akceptacja poprawek w umowach",
        cv: [
          "Obserwowałam pracę ośmiu prawniczek i prowadziłam testy edytora umów.",
          "Prowadziła obserwacje i testy edytora.",
        ],
        work: [
          "Po testach usunęłam zbiorcze zatwierdzanie. W Figmie pokazałam różnice przy każdym akapicie i dodałam cofanie pojedynczej zmiany.",
          "Zastąpiła zbiorczą akceptację podglądem różnic i cofaniem zmian.",
        ],
        followUp: [
          "Z programistką przeszłam cały proces klawiaturą i poprawiłam kolejność fokusu po odrzuceniu sugestii.",
          "Sprawdziła nawigację klawiaturą z programistką.",
        ],
        result: "W drugiej rundzie 7 z 8 osób samodzielnie cofnęło zmianę.",
        scope: "Obie rundy odbyły się na laptopach z udziałem tych samych osób.",
        gap: "Powtórzenie zadania mogło ułatwić drugą próbę.",
        question:
          "Jak sprawdziłabyś zrozumiałość cofania zmian z osobami, które pierwszy raz widzą edytor?",
      },
      {
        id: "application-kamil",
        name: "Kamil Stępień",
        location: "Warszawa",
        score: 69,
        project: "Podpowiedzi podczas rozmowy z klientem",
        cv: [
          "Analizowałem nagrania z badań prowadzonych przez badaczkę UX w centrum obsługi.",
          "Analizował nagrania z badań innej osoby.",
        ],
        work: [
          "Zaprojektowałem dwa warianty podpowiedzi. Po uwagach konsultantów zamieniłem wyskakujące okno na panel obok skryptu rozmowy.",
          "Porównał dwa warianty i przeniósł podpowiedzi do panelu.",
        ],
        result: "Pięć z sześciu osób wybrało panel boczny.",
        scope: "Porównanie odbyło się na klikalnym prototypie.",
        gap: "Znamy preferencje uczestników. Brakuje obserwacji podczas rzeczywistych rozmów.",
        question: "Jak sprawdzisz, czy panel rozprasza konsultantów podczas pracy?",
      },
      {
        id: "application-lidia",
        name: "Lidia Zając",
        location: "Wrocław",
        score: 81,
        project: "Porównywarka ofert przetargowych",
        cv: [
          "Prowadziłam wywiady z kupcami i wspólnie z inżynierami wdrożyłam porównywarkę ofert.",
          "Prowadziła wywiady i uczestniczyła we wdrożeniu.",
        ],
        work: [
          "W testach kupcy mylili brak danych z zerową ceną. Zastąpiłam kreskę opisem i dodałam link do miejsca w dokumencie.",
          "Rozróżniła brak danych od zera i udostępniła źródło ceny.",
        ],
        followUp: [
          "Sprawdziłam tabelę z czytnikiem ekranu i zleciłam poprawkę nagłówków kolumn.",
          "Sprawdziła dostępność tabeli i zgłosiła błąd.",
        ],
        result: "W 12 zadaniach po zmianie nikt nie pomylił braku ceny z zerem.",
        scope: "Zadania wykonało trzech kupców z jednego zespołu.",
        gap: "Mała próba obejmowała tylko jeden zespół.",
        question: "Jak dobrałaś dokumenty i uczestników do kolejnej rundy badań?",
      },
      {
        id: "application-dawid",
        name: "Dawid Urban",
        location: "Warszawa",
        score: 54,
        project: "Stany oczekiwania na analizę dokumentu",
        cv: [
          "Zbierałem od zespołu wsparcia zgłoszenia o przerwanych analizach.",
          "Korzystał z relacji zespołu wsparcia.",
        ],
        work: [
          "Zbudowałem w Figmie komponent postępu z opcją powrotu do dokumentu. Animację zastąpiłem opisem aktualnego kroku po przeglądzie z zespołem.",
          "Przygotował komponent i zmienił sposób komunikowania postępu.",
        ],
        followUp: [
          "Na telefonie wykryłem, że komunikat zasłania przycisk powrotu. Z programistą poprawiliśmy układ.",
          "Sprawdził wersję mobilną i współpracował przy poprawce.",
        ],
        result: "Komponent trafił do trzech widoków aplikacji.",
        scope: "W portfolio pokazałem wersję mobilną i komputerową.",
        gap: "Nie wiadomo, czy użytkownicy rzadziej przerywali analizę.",
        question: "Jak sprawdziłbyś z użytkownikami, czy rozumieją, że mogą wrócić później?",
      },
    ],
  },
  {
    slug: "ai-operations-specialist",
    criteria: ["Opis procesu", "Automatyzacja i wyjątki", "Wsparcie zespołu"],
    requirements: [
      "Rozpiszesz proces razem z użytkownikami: kroki, wyjątki, dane i miejsca wymagające decyzji.",
      "Zbudujesz małe automatyzacje, sprawdzisz ich wyniki i zostawisz ręczną ścieżkę obsługi błędów.",
      "Pomożesz zespołowi zacząć z nich korzystać: instrukcja, demonstracja, poprawki po pierwszych dniach pracy.",
    ],
    profiles: [
      {
        id: "application-alicja",
        name: "Alicja Wilk",
        location: "Warszawa",
        score: 86,
        project: "Sprawdzanie załączników do faktur",
        cv: [
          "Z księgowymi rozpisałam obieg faktur i wyjątki dla korekt oraz zaliczek.",
          "Opisała obieg i wyjątki wspólnie z księgowymi.",
        ],
        work: [
          "W n8n porównałam listę załączników z arkuszem zamówień. Przy braku numeru zamówienia kierowałam sprawę do ręcznej kontroli.",
          "Połączyła n8n z arkuszem i wydzieliła sprawy do kontroli.",
        ],
        followUp: [
          "Po szkoleniu zmieniłam instrukcję, bo zespół mylił brak numeru z brakiem załącznika.",
          "Po szkoleniu doprecyzowała instrukcję.",
        ],
        result: "Mediana czasu kontroli spadła ze 110 do 65 sekund.",
        scope: "Pomiar objął 90 faktur z kompletem danych.",
        gap: "Pomiar pomija faktury wymagające ręcznej kontroli.",
        question: "Jak często brakowało numeru zamówienia i ile czasu zajmowała wtedy obsługa?",
      },
      {
        id: "application-bartek",
        name: "Bartek Górski",
        location: "Piaseczno",
        score: 71,
        project: "Rozdzielanie zgłoszeń serwisowych",
        cv: [
          "Z konsultantami przypisałem typy zgłoszeń do zespołów i opisałem sporne przypadki.",
          "Wspólnie z konsultantami określił reguły przekierowań.",
        ],
        work: [
          "Skonfigurowałem w Make podpowiedzi kategorii na podstawie treści zgłoszenia. Każdy wybór zatwierdzał konsultant.",
          "Skonfigurował podpowiedzi z obowiązkowym zatwierdzeniem.",
        ],
        result: "Konsultanci zaakceptowali bez zmian 164 z 200 podpowiedzi.",
        scope: "Do pilotażu wybraliśmy wyłącznie zgłoszenia po polsku.",
        gap: "Nie sprawdzono, ile zaakceptowanych kategorii było poprawnych.",
        question:
          "Jak zweryfikujesz poprawność zaakceptowanych podpowiedzi i przekażesz uwagi zespołowi?",
      },
      {
        id: "application-daria",
        name: "Daria Biel",
        location: "Warszawa",
        score: 79,
        project: "Wykrywanie powtórzonych zwrotów",
        cv: [
          "Prześledziłam z działem rozliczeń 50 zwrotów, w tym częściowe zwroty do jednego zamówienia.",
          "Przeanalizowała z zespołem zwroty częściowe.",
        ],
        work: [
          "Napisałam reguły w arkuszu i przetestowałam je na zamkniętym miesiącu. Podejrzane pary sprawdzała osoba z rozliczeń.",
          "Opracowała i przetestowała reguły kierujące pary do sprawdzenia.",
        ],
        followUp: [
          "Nagrałam instrukcję i po tygodniu dodałam wyjątek dla płatności dzielonych.",
          "Przygotowała instrukcję i poprawiła reguły.",
        ],
        result: "Z 26 oznaczonych par 9 było duplikatami.",
        scope: "Zespół sprawdził tylko pozycje oznaczone przez arkusz.",
        gap: "Nie znamy liczby duplikatów pominiętych przez reguły.",
        question: "Jak wybrałabyś próbę nieoznaczonych zwrotów do kontroli?",
      },
      {
        id: "application-igor",
        name: "Igor Rudy",
        location: "Warszawa",
        score: 38,
        project: "Przypomnienia o terminach dostaw",
        cv: [
          "Na podstawie gotowej procedury wypisałem kroki od zamówienia do potwierdzenia dostawy.",
          "Odtworzył proces z istniejącej procedury.",
        ],
        work: [
          "Przygotowałem szablon wiadomości i ręcznie przetestowałem go na dziesięciu zamówieniach. Wysyłkę w Make skonfigurował kolega.",
          "Przygotował i sprawdził szablon. Integrację wykonała inna osoba.",
        ],
        followUp: [
          "Pokazałem dwóm osobom, jak zmienić termin w szablonie.",
          "Przeprowadził krótką demonstrację.",
        ],
        result: "Szablon wykorzystano do 34 przypomnień w pierwszym tygodniu.",
        scope: "Liczbę wysyłek odczytałem z raportu Make.",
        gap: "Nie opisano samodzielnego tworzenia automatyzacji ani obsługi błędów.",
        question: "Jak zapobiegłbyś ponownej wysyłce po zmianie terminu dostawy?",
      },
    ],
  },
  {
    slug: "growth-lead-ai-products",
    criteria: ["Wybór segmentu", "Eksperymenty", "Jakość kontaktów"],
    requirements: [
      "Wybierzesz z zespołem segment do sprawdzenia, poznasz jego problemy i sposób zakupu.",
      "Zaplanujesz eksperymenty dotyczące komunikacji, kanałów dotarcia i aktywacji po pierwszym kontakcie.",
      "Uzgodnisz definicję kwalifikowanego kontaktu i sposób zbierania informacji o dalszym przebiegu rozmów.",
    ],
    profiles: [
      {
        id: "application-marta",
        name: "Marta Kozak",
        location: "Kraków",
        score: 89,
        project: "Pilotaż oprogramowania dla sieci poradni",
        cv: [
          "Po rozmowach z 14 kierownikami placówek wybrałam sieci z centralnym działem zakupów.",
          "Wybrała segment na podstawie rozmów z kierownikami.",
        ],
        work: [
          "Porównałam zaproszenie na pokaz z zaproszeniem na warsztat o obiegu dokumentów. Losowałam wariant dla całej sieci.",
          "Porównała dwa zaproszenia, losując wariant na poziomie sieci.",
        ],
        followUp: [
          "Ze sprzedażą uzgodniłam, że w CRM odnotujemy osobę decyzyjną i termin pilotażu. Co tydzień sprawdzałam oba pola.",
          "Wprowadziła i kontrolowała kryteria kwalifikacji w CRM.",
        ],
        result: "Warunki pilotażu uzgodniło 6 z 30 sieci po warsztacie i 3 z 30 po pokazie.",
        scope: "Raport obejmuje pierwszych sześć tygodni.",
        gap: "Mała próba i krótki okres obserwacji utrudniają wybór skuteczniejszego wariantu.",
        question: "Co sprawdziłabyś po pełnym cyklu zakupowym przed zwiększeniem budżetu?",
      },
      {
        id: "application-filip",
        name: "Filip Borek",
        location: "Gdynia",
        score: 63,
        project: "Webinar dla właścicieli gabinetów",
        cv: [
          "Wybrałem odbiorców kampanii na podstawie stanowisk w bazie newslettera.",
          "Segmentował kontakty według stanowiska.",
        ],
        work: [
          "Przy stałym budżecie przetestowałem dwie strony zapisu. Na jednej pokazałem program, na drugiej krótki film z produktu.",
          "Porównał stronę z programem i stronę z filmem.",
        ],
        result: "Na stronie z filmem zapisało się 48 z 400 osób, na stronie z programem 32 z 400.",
        scope: "Raport kończy się na rejestracji na webinar.",
        gap: "Brakuje informacji o frekwencji i dalszych rozmowach.",
        question:
          "Jak połączysz dane o zapisach z informacją od sprzedaży o gotowości do pilotażu?",
      },
      {
        id: "application-zofia",
        name: "Zofia Sowa",
        location: "Berlin",
        score: 80,
        project: "Materiały dla komisji zakupowych",
        cv: [
          "W wywiadach po utraconych transakcjach ustaliłam, kto w szpitalu ocenia bezpieczeństwo produktu.",
          "Rozpoznała rolę osób oceniających ryzyko w zakupach.",
        ],
        work: [
          "Przygotowałam z działem zgodności angielski opis przepływu danych i sprawdziłam, kiedy warto wysłać go po prezentacji.",
          "Opracowała z działem zgodności materiał i sprawdziła termin wysyłki.",
        ],
        followUp: [
          "Uzgodniłam ze sprzedażą, że mierzymy przejście do oceny technicznej, i dodałam datę tego etapu do CRM.",
          "Ustaliła mierzalny etap i sposób jego zapisu.",
        ],
        result:
          "Do oceny technicznej przeszło 11 z 20 organizacji wobec 7 z 20 w poprzednim kwartale.",
        scope: "W drugim kwartale zmienił się również skład zespołu sprzedaży.",
        gap: "Porównanie kwartałów nie oddziela wpływu materiału od zmiany zespołu.",
        question:
          "Jak zaplanowałabyś kolejny test, żeby oddzielić wpływ materiału od pracy handlowców?",
      },
      {
        id: "application-roman",
        name: "Roman Król",
        location: "Poznań",
        score: 72,
        project: "Program poleceń dla integratorów",
        cv: [
          "Z sześcioma integratorami opisałem, kiedy ich klienci szukają nowego systemu obiegu dokumentów.",
          "Rozpoznał moment zakupu w rozmowach z partnerami.",
        ],
        work: [
          "Uruchomiłem test poleceń od partnerów i porównałem koszt pierwszej rozmowy z kampanią płatną.",
          "Porównał koszt rozmowy w dwóch kanałach.",
        ],
        followUp: [
          "Do raportu włączałem tylko firmy z potwierdzonym budżetem i właścicielem projektu.",
          "Ustalił dwa warunki kwalifikacji do raportu.",
        ],
        result: "Koszt rozmowy wyniósł 410 zł z polecenia i 620 zł z kampanii.",
        scope: "Zestawienie nie uwzględnia czasu opiekunów partnerów.",
        gap: "Koszty obsługi programu mogą zmienić porównanie kanałów.",
        question: "Jak zmienią się koszty po uwzględnieniu pracy opiekunów i dalszych spotkań?",
      },
    ],
  },
  {
    slug: "machine-learning-engineer",
    criteria: ["Dane i narzędzia", "Walidacja modelu", "Monitoring i wycofanie"],
    requirements: [
      "Python i SQL, przetwarzanie danych oraz biblioteki ML, np. pandas i scikit-learn.",
      "Walidacja bez wycieku informacji, analiza błędów i dobór metryk do kosztu pomyłki.",
      "Obserwujesz jakość danych wejściowych, czas działania i zmiany wyników. Przygotowujesz możliwość wycofania wersji.",
    ],
    profiles: [
      {
        id: "application-klara",
        name: "Klara Wrona",
        location: "Wrocław",
        score: 87,
        project: "Wykrywanie pilnych zgłoszeń",
        cv: [
          "W SQL połączyłam historię zgłoszeń z etykietami i w scikit-learn przygotowałam model porównawczy.",
          "Przygotowała dane w SQL i model odniesienia.",
        ],
        work: [
          "Podzieliłam dane według czasu, trzymając cały wątek w jednym zbiorze. Dobrałam próg tak, by ograniczyć pomijanie pilnych spraw.",
          "Rozdzieliła wątki między zbiory i dobrała próg do kosztu przeoczenia.",
        ],
        followUp: [
          "Dodałam alert na wzrost liczby pustych opisów i przetestowałam powrót do reguł słownikowych.",
          "Wdrożyła kontrolę danych i sprawdziła powrót do reguł.",
        ],
        result: "Na 100 pilnych spraw model pominął 6, a reguły słownikowe 17.",
        scope: "Zbiór testowy pochodził z ostatniego miesiąca.",
        gap: "Brakuje liczby fałszywych alarmów przy wybranym progu.",
        question: "Ile dodatkowych zgłoszeń trafiało do pilnej kolejki przy tym progu?",
      },
      {
        id: "application-michal",
        name: "Michał Kot",
        location: "Opole",
        score: 75,
        project: "Wyszukiwanie podobnych reklamacji",
        cv: [
          "W Pythonie oczyściłem opisy reklamacji i zbudowałem indeks podobieństwa tekstów.",
          "Przygotował teksty i indeks podobieństwa.",
        ],
        work: [
          "Usunąłem kopie tych samych reklamacji przed podziałem danych. Z konsultantami oceniłem pierwsze trzy wyniki dla 150 zapytań.",
          "Usunął duplikaty i sprawdził trafność pierwszych wyników.",
        ],
        result:
          "Dla 119 ze 150 zapytań konsultanci znaleźli przydatny przykład w pierwszej trójce.",
        scope: "Eksperyment działał w lokalnym notebooku.",
        gap: "Brakuje porównania z dotychczasową wyszukiwarką i pomiaru czasu odpowiedzi.",
        question: "Jak porównasz oba rozwiązania przed udostępnieniem wyszukiwania konsultantom?",
      },
      {
        id: "application-pola",
        name: "Pola Maj",
        location: "Wrocław",
        score: 49,
        project: "Prognoza liczby zamówień",
        cv: [
          "Pobierałam historię zamówień w SQL i przygotowywałam tygodniowe zestawienia w pandas.",
          "Tworzyła zestawienia w SQL i pandas.",
        ],
        work: [
          "Porównałam w Pythonie regresję ze średnią ruchomą. Do testu wylosowałam dni z całego roku.",
          "Porównała dwie metody na losowej próbie dni.",
        ],
        followUp: [
          "Po uruchomieniu raportu sprawdzałam codziennie, czy dotarły dane ze wszystkich sklepów.",
          "Monitorowała kompletność danych wejściowych.",
        ],
        result: "Średni błąd bezwzględny wyniósł 12 zamówień dla regresji i 15 dla średniej.",
        scope: "Do uczenia trafiły też dni późniejsze niż część dni testowych.",
        gap: "Losowy podział nie odtwarza prognozowania przyszłych dni.",
        question:
          "Jak ułożyłabyś zbiory treningowe i testowe, gdy prognoza powstaje co poniedziałek?",
      },
      {
        id: "application-oskar",
        name: "Oskar Leśny",
        location: "Wrocław",
        score: 83,
        project: "Przypisywanie dokumentów do działów",
        cv: [
          "Zbudowałem w scikit-learn klasyfikator dokumentów i udostępniłem go przez API w Pythonie.",
          "Zintegrował klasyfikator z API.",
        ],
        work: [
          "Rozdzieliłem dokumenty według nadawcy. Po analizie pomyłek ustawiłem osobny próg kierowania umów do ręcznej oceny.",
          "Oddzielił nadawców w walidacji i ustalił próg dla umów.",
        ],
        followUp: [
          "Śledziłem czas odpowiedzi i rozkład klas. Po zmianie skanera przywróciłem poprzednią wersję przetwarzania obrazów.",
          "Monitorował usługę i wycofał zmianę przetwarzania.",
        ],
        result: "Odsetek umów wysłanych do złego działu spadł z 7% do 3%.",
        scope: "Raport obejmuje dwa tygodnie po ustawieniu progu.",
        gap: "Nie podano, ile dokumentów wymagało ręcznej oceny.",
        question: "Jak zmieniał się nakład pracy zespołu przy różnych progach dla umów?",
      },
    ],
  },
];
