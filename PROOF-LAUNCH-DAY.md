# Draaiboek voor Proof op Launch Day

**Zaterdag 28 november 2026 · Parijs · Eugenia School.** Jullie doel is om vóór **17:25** een publieke versie van Proof en een launchvideo in te sturen. De officiële deadline is **17:45**. Alle tijden hieronder zijn Parijse tijd. Werkverdeling gaat uit van twee bouwers. De pitch en launchvideo zijn voorbereid in het Engels voor een internationaal publiek. [Officiële agenda en adres na inloggen op Luma](https://luma.com/fg1lny5k)

Proof laat founders een pre-orderpagina publiceren en een deelbare link sturen met het aantal accounts dat een bevestigde aanbetaling heeft gedaan. Voor zaterdag gebruikt Proof **Mollie-testbetalingen**. Die tonen een werkende checkout en telling. Deelnemende founders en echte feedback kun je apart noemen als eerste gebruikssignalen.

## Wat er bij de inzending werkt

- [ ] Een founder logt in, typt één zin, krijgt een bewerkbaar GPT-concept en publiceert een campagne. De founder kiest zelf prijs, aanbetaling en voorwaarden.
- [ ] De campagne opent op een telefoon via een QR-code. De supporter kan inloggen en naar Mollie Checkout.
- [ ] Een door Mollie bevestigde testbetaling telt één keer mee per ingelogd account per campagne. Een tweede aankoop door hetzelfde account geeft **You’ve already reserved** vóór de checkout.
- [ ] De publieke bewijslink opent zonder login. Hij toont de campagne, het bedrag, de meetperiode, de telling en de regel **One confirmed test reservation per signed-in account**. Campagne en bewijslink tonen zichtbaar **Test mode · No money charged**.
- [ ] De jury kan de publieke URL en launchvideo openen. De inzending legt uit wat er zaterdag is gebouwd en hoe jullie Codex, de OpenAI API en Mollie hebben gebruikt.

**Als bovenstaande werkt:** voeg het Demand Board toe met campagnes die toestemming geven om erop te staan. Laat het dezelfde cijfers ophalen als de bewijslink. Gebruik de labeltekst **Launch Day activity · Test mode**. De 100-accounttest, Artillery en de uitgebreide personatest staan in de techstack voor later. Op zaterdag volstaan de twee-accounttest en een korte test met iemand buiten het team.

## Voor zaterdag klaarzetten

| Wie | Voorbereiding | Controle |
| --- | --- | --- |
| Beiden | Bevestig deelname, bekijk het exacte adres in Luma en spreek af rond **09:45** bij de ingang. Neem laptop, oplader, telefoon, kabel en hotspot mee. | Deuren gaan om 10:00 open. Volgens de mail sluiten ze bij de kickoff of zodra er 100 aanwezigen zijn. |
| A · techniek | Regel toegang tot GitHub, Vercel, Supabase, Google OAuth en Mollie. Zet de testkey klaar en controleer dat beide bouwers bij de repo en de juiste dashboards kunnen. | Eén eigenaar kan deployen en de ander kan de laatste werkende deployment terugvinden. Deel sleutels via de bestaande secretopslag. |
| B · product | Regel toegang tot de OpenAI API. Kies één voorbeeldcampagne en vraag twee founders of ze zaterdag hun eigen campagnes willen proberen. | Leg de naam, doelgroep, prijs, aanbetaling en voorwaarden van de voorbeeldcampagne in één kaart vast. |
| Beiden | Zet Codex, de Mollie-skill en de gekozen browser-/Playwright-workflow klaar. Bepaal welke voorbereidingen al af zijn en noteer die met een commit of korte schermopname. | Je kunt bij de inzending laten zien wat er vóór de kickoff stond en wat er na 10:45 bij kwam. |

**Voorbeeldcampagne.** Gebruik jullie workshopvoorverkoop als eerste campagne. Bijvoorbeeld **Fix Your Favourite Jeans**, een workshop leren repareren met een **€1-testaanbetaling**. Als er geen echte workshopgever of datum is, label de campagne als voorbeeld en laat de datum open. Gebruik de echte namen en beelden van andere teams alleen nadat ze toestemming geven.

**Bericht voor een founder.** “We bouwen zaterdag Proof. Wil je in vijf minuten voor je eigen idee een pre-orderpagina maken en kijken of de bewijslink voor jou duidelijk is? Mollie draait in testmodus. We willen vooral weten waar je vastloopt.”

## Taakverdeling op de dag

| A · techniek en betalingen | B · product, gebruikers en launch |
| --- | --- |
| Beheert deploy, Supabase Auth, datamodel, Mollie, idempotency en productiecheck. | Bouwt de campagnepagina, GPT-formulier, bewijslink, QR-code en mobiele weergave. |
| Leest Mollie-status server-side en stelt de gedeelde telling beschikbaar. | Beheert de voorbeeldcampagne, haalt feedback op en maakt video, launchpost en inzending. |
| Houdt de laatste werkende deployment gereed voor podium en terugval. | Test als eerste gebruiker en leidt de pitch. A bedient tijdens de demo de laptop. |

Spreek om **10:45** de koppeling af. B geeft het campagne-ID door aan de checkout. A levert per campagne het aantal bevestigde accounts en per ingelogd account de reserveringsstatus. Spreek veldnamen af en integreer vóór lunch op dezelfde deployment. Gebruik voor elke volledige repetitie een aparte democampagne die op **0** begint. Leg grotere wijzigingen na **16:30** stil zodat één versie, één opname en één publieke link bij elkaar horen.

## Tijdschema zaterdag

| Tijd | A · techniek | B · product en launch | Wat klaar moet zijn |
| --- | --- | --- | --- |
| **09:45–10:30** | Binnenkomen, wifi, hotspot, sleutels en dashboards controleren. | Beide telefoons klaarzetten en de voorbeeldcampagne openen of klaarleggen. | Laptops en twee testaccounts staan klaar. |
| **10:30–10:45** | Kickoff volgen en bevestigen hoe testmodus bij de inzending moet worden aangegeven. | Inzendlink, velden, pitchduur, videovereisten en eventuele taalregels vastleggen. | Jullie gebruiken het format dat de host aanwijst. Claim de credits volgens de instructies van de host. |
| **10:45–11:20** | Publiceer de eerste versie, maak de Supabase-tabellen en sluit login aan. | Bouw het campagnescherm en de CTA. Maak de eerste campagnedata en de QR-code. | De publieke pagina opent op een telefoon. |
| **11:20–12:15** | Bouw checkout, webhook en ophalen van de Mollie-status. | Bouw de route terug van checkout en de zichtbare status **Waiting for confirmation / Confirmed / Already reserved**. | Eén testbetaling wordt door de backend bevestigd. |
| **12:15–12:45** | Voorkom dubbele betaalpogingen en publiceer het uitleespunt voor de teller. | Verbind de bewijslink met de teller en controleer de labels voor testmodus. | Eén publieke campagne en een correcte bewijslink. |
| **12:45–14:00** | Lunch. Los eventuele betaal- of deployproblemen op bij de eerste sessie na lunch. | Lunch. Gebruik optioneel het feedbackmoment om de pitch te testen of te vragen wat de jury wil zien. | Om 14:00 kiezen jullie op basis van het ochtendresultaat wat er nog haalbaar is. |
| **14:00–14:45** | Doorloop de drie stappen van de podiumdemo. Controleer de geannuleerde betaling en de tweede aankoop. | Sluit GPT-campagnetekst aan en test publiceren met iemand buiten het team. | Account A → **1**, A opnieuw → **1**, account B → **2**. |
| **14:45–15:40** | Los de fouten uit de externe test op. Maak het Demand Board als de betaalroute stabiel is. | Help de twee founders hun eigen campagnes te publiceren. Noteer drie observaties voor de pitch. | Minimaal één complete externe gebruikersronde als er een tester beschikbaar is. |
| **15:40–16:30** | Controleer de definitieve deploy, mobiele weergave, QR en bewijslink zonder login. | Neem de launchvideo op en maak de publieke aankondiging klaar. | Werkende URL en één goed leesbare opname van de kernflow. |
| **16:30–17:25** | Houd de laatste werkende deployment stabiel. Controleer de inzendlinks in een privévenster. | Zet de aankondiging publiek, vul de inzending in en lever die uiterlijk **17:25** in. | Inzendbevestiging vastgelegd. **17:45** blijft de officiële grens. |
| **17:45–18:45** | Houd een schone democampagne met twee accounts en de video klaar. | Oefen de pitch twee keer, één keer live en één keer met alleen de video. | Jullie kunnen direct presenteren als jullie finalist zijn. |
| **18:45–20:00** | Finalisten en pitches vanaf **18:45**, winnaars om **19:45** en einde om **20:00**. | Wissel contactgegevens uit met founders die een echte pilot willen proberen. | Noteer wie de pilot wil doen en welk probleem diegene ermee wil testen. |

De talk en het juryfeedbackmoment om **13:15** en de Mollie AI-plugin-demo om **14:30** zijn optioneel. Als jullie vastlopen op Mollie, kan één partner naar de demo of een gerichte vraag stellen terwijl de ander doorbouwt. [Officiële agenda](https://luma.com/fg1lny5k)

## Wanneer je versimpelt

| Moment of probleem | Beslissing |
| --- | --- |
| **12:45** en geen bevestigde testbetaling | Zet extra schermen stil. Controleer eerst testkey, publieke webhook-URL en wat Mollie teruggeeft. Bij terugkeer van checkout kan jullie server voor de eigen reservering van het ingelogde account de Mollie-status rechtstreeks ophalen en dezelfde update uitvoeren. Vraag zo nodig een Mollie-mentor om mee te kijken. |
| Google-login werkt alleen voor het team | Controleer Google OAuth-publicatiestatus, toegestane testers en callback-URL met een extern account. Houd twee bekende accounts klaar voor de podiumdemo en laat de publieke bewijslink zonder login werken. |
| **15:15** en de bewijslink telt nog verkeerd | Laat het Demand Board weg. Los de databaseregel en de gedeelde teller op. Toon altijd de bevestigde cijfers van de demo zoals ze zijn. |
| OpenAI API tijdelijk onbereikbaar | Laat de founder de tekst zelf invullen. Gebruik een opname van een eerdere werkende GPT-generatie als die er is en beschrijf eerlijk welke onderdelen op het podium live werken. |
| **16:30** en nog geen volledige video | Maak één korte schermopname met voice-over. Gebruik de al werkende stappen. Exporteer en controleer het bestand meteen. |
| Wifi of deploy valt uit op het podium | Schakel naar de vooraf opgenomen demo en noem dat het een opname van de werkende testflow is. Houd twee publieke links klaar, één naar de campagne en één naar de bewijslink. |

## Testlijst vóór publicatie

- [ ] Open QR en bewijslink vanuit een privévenster op een telefoon buiten jullie team.
- [ ] De campagne toont duidelijk wat iemand reserveert, voor welk bedrag en dat het om testmodus gaat.
- [ ] Een open of afgebroken checkout heeft geen effect op de teller. Na bevestiging telt de reservering één keer mee.
- [ ] Vernieuwen, teruggaan, dubbelklikken of opnieuw scannen met hetzelfde account levert geen tweede checkout of extra telling op.
- [ ] Een tweede account telt apart mee. De bewijslink en, indien gebouwd, het Demand Board tonen hetzelfde getal.
- [ ] De bewijslink toont alleen publieke campagnegegevens en totalen. De gegevens van testaccounts, individuele betaalgegevens en geheime sleutels blijven buiten beeld.
- [ ] Jullie kunnen benoemen wat er zaterdag is toegevoegd. Bewaar één screenshot van de uitgangssituatie en één van het eindresultaat.

**Noteer tegen 16:30:** hoeveel founders jullie spraken, hoeveel hun eigen campagne publiceerden, hoeveel accounts testbetaalden en welk probleem een tester vond. Gebruik alleen waargenomen aantallen. Houd de metingen van staging, het voorbeeld en andere deelnemers apart.

## Startopdrachten voor Codex

Geef Codex [de techstack](./PROOF-TECHSTACK.md) en dit draaiboek mee. Gebruik één opdracht per bouwblok en vraag om een controle op de relevante route.

- **A · checkout** — “Bouw de Mollie-testcheckout en webhook volgens de techstack. Verwerk alleen bevestigde betalingen. Controleer dat gelijktijdige aanvragen voor hetzelfde account dezelfde actieve betaalpoging gebruiken. Geef aan hoe ik de flow op de publieke URL verifieer.”
- **B · campagne en bewijslink** — “Bouw de mobiele campagnepagina en de publieke bewijslink. Toon aanbetaling, campagneperiode, testmodus en de telregel. Integreer met het afgesproken uitleespunt en controleer de pagina in een uitgelogde browsersessie.”
- **Beiden · podiumtest** — “Controleer Proof met twee accounts en een lege democampagne. Laat A één keer betalen, opnieuw reserveren en daarna B betalen. Controleer de standen 1, 1 en 2 en leg vast of een tweede checkout wordt aangemaakt.”

## Launchvideo en publieke post

Maak een Engelstalige video van **ongeveer 60 seconden**, tenzij de host een ander format vraagt. Gebruik grote tekst, leesbare schermbeelden en ondertitels. Laat de echte status **Test mode · No money charged** in beeld staan.

| Tijd in video | Beeld | Voice-over |
| --- | --- | --- |
| 0–8 s | Een wachtlijst met 500 inschrijvingen als duidelijk gelabeld voorbeeld. | “Five hundred people joined your waitlist. How many would actually put down a deposit?” |
| 8–21 s | Founder typt één zin. GPT stelt de tekst voor. Founder controleert en publiceert. | “Proof turns one sentence into a pre-order page you can put in front of people today.” |
| 21–38 s | QR-scan, Mollie-testcheckout en de teller van **0 naar 1**. | “Mollie confirms the test payment, and the shareable proof page updates.” |
| 38–50 s | Hetzelfde account probeert opnieuw. **You’ve already reserved.** Een tweede account brengt de teller naar **2**. | “The same account gets one reservation. A second account moves the count.” |
| 50–60 s | De bewijslink, eventueel het Demand Board, en de publieke URL. | “Open the proof page. You can see what was measured and how we counted it.” |

**Publieke post.** “A waitlist tells you who clicked. What happens when you ask for a deposit? We built Proof at Launch Day in Paris with Codex, OpenAI and Mollie. Create a pre-order page and share how many accounts reserved. Try the public demo in test mode. No money is charged. [PUBLIC DEMO URL]”

**Inzendpakket.** Publieke app-URL, directe link naar de campagne en bewijslink, video, teamnamen, één alinea over het probleem en één alinea over wat jullie zaterdag hebben gebouwd. Voeg de repo toe als het formulier erom vraagt. Controleer toegang tot links vanaf een uitgelogde telefoon en bewaar het scherm waarop de inzending is bevestigd.

## Podium en juryvragen

**Opening.** “Every founder has a waitlist number. Proof shows what happens when you ask for a deposit.” Open de campagne, toon kort de GPT-generatie en laat de Mollie-checkout en telling zien. Gebruik indien mogelijk twee vooraf ingelogde testaccounts op aparte apparaten. Laat de jury via de QR meekijken of zelf testen als de pitchtijd het toelaat. Eindig op de bewijslink en toon alleen het Demand Board als het stabiel werkt. Gebruik voor de demo een eigen campagne met een bekende beginstand.

| Vraag | Antwoord |
| --- | --- |
| Wat hebben jullie vandaag gebouwd? | Noem de stappen die na de kickoff werkend werden en hoe Codex concreet hielp, bijvoorbeeld bij de checkout of de dubbele betaalpoging. |
| Bewijst dit marktvraag? | Vandaag tonen we bevestigde testbetalingen en gebruik door founders voor zover dat is gemeten. De volgende test is een echte workshop met een echte aanbetaling. |
| Kan iemand meerdere keren meetellen? | Eén bevestigde reservering per account per campagne. Een persoon kan meerdere accounts hebben. Die telregel staat op de publieke pagina. |
| Wat is het verschil met bestaande pre-orderdiensten? | Onze eerste productkeuze is een deelbare bewijslink met zichtbaar bedrag, meetperiode en telmethode. Of founders die link vaker gebruiken, willen we in een pilot testen. |
| Wie betaalt straks voor Proof? | Eerste hypothese is dat een founder per campagne betaalt. We toetsen dat met één workshopgever met een geverifieerd Mollie-account. |

De technische keuzes, routes, omgevingsvariabelen en Codex-skills staan in [PROOF-TECHSTACK.md](./PROOF-TECHSTACK.md).
