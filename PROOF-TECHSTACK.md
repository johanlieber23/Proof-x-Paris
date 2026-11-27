# Proof — techstack en Codex-skills

Proof helpt founders een pre-ordercampagne te publiceren en het resultaat te delen. Een founder maakt een campagne aan, een supporter reserveert via Mollie en de publieke bewijslink toont het aantal bevestigde reserveringen. Tijdens Launch Day draait de betaalflow in testmodus.

## Techstack

| Onderdeel | Keuze | Toepassing in Proof |
| --- | --- | --- |
| Frontend | Next.js App Router, React, TypeScript en Tailwind CSS | Mobiele pre-orderpagina, formulier voor founders, bewijslink en Demand Board. De QR-code verwijst naar de publieke campagnepagina. [Next.js App Router](https://nextjs.org/docs/app) |
| Backend | Next.js Route Handlers op Node.js | Serverroutes voor campagnetekst, checkout, betaalstatus en publieke totalen. [Route Handlers](https://nextjs.org/docs/app/getting-started/route-handlers) |
| Hosting en versiebeheer | Vercel en GitHub | Eén repo en één publieke HTTPS-URL voor de campagnepagina’s, OAuth-callback en Mollie-webhook. [Vercel-omgevingsvariabelen](https://vercel.com/docs/environment-variables) |
| Login | Supabase Auth, Google OAuth en `@supabase/ssr` | Iedereen kan gepubliceerde campagnes bekijken. Founders en supporters loggen in om te publiceren of te reserveren. [Supabase Google-login](https://supabase.com/docs/guides/auth/social-sign-in/auth-google) |
| Database | Supabase Postgres, SQL-migraties en Row Level Security | Projectgegevens, reserveringen en betaalpogingen. De publieke routes geven uitsluitend gepubliceerde campagnegegevens en totalen terug. [Supabase RLS](https://supabase.com/docs/guides/database/postgres/row-level-security) |
| Betalingen | Mollie Payments API en gehoste testcheckout | Mollie verwerkt de checkout. De server haalt de betaalstatus bij Mollie op en werkt de reservering bij. [Mollie-betaalflow](https://docs.mollie.com/docs/accepting-payments) · [Testmodus](https://docs.mollie.com/reference/testing) |
| Campagnetekst | OpenAI Responses API, `gpt-5-mini`, Structured Outputs en Zod | GPT stelt een titel, korte pitch en knoptekst voor. De founder bevestigt de inhoud, prijs, aanbetaling en voorwaarden. Handmatig publiceren blijft mogelijk bij een API-fout. [GPT-5 mini](https://developers.openai.com/api/docs/models/gpt-5-mini) · [Structured Outputs](https://developers.openai.com/api/docs/guides/structured-outputs) |
| Demand Board | Publieke API die om de drie seconden wordt opgevraagd | Het bord en de bewijslink gebruiken dezelfde telling. Campagnes verschijnen op het bord als de founder daarvoor kiest. |
| Testen en diagnose | Playwright, Vercel-logs en de Mollie-testcheckout | Test de browserflow met twee accounts. Gebruik Mollie-betaal-ID’s en statussen om betaalproblemen terug te vinden. [Playwright](https://playwright.dev/docs/getting-started-cli) |
| Gebruikstesten | `persona-product-tester` | Laat 8–12 synthetische persona’s Proof doorlopen en achterhaal waar ze vastlopen. [Persona Product Tester](https://github.com/cskwork/persona-product-tester) |
| Test met 100 accounts | Playwright Test en Supabase-testaccounts | Test het gedrag van Proof met 100 afzonderlijke accounts in staging. [Playwright-authenticatie](https://playwright.dev/docs/auth) · [Supabase Admin API](https://supabase.com/docs/reference/javascript/auth-admin-createuser) |
| Optionele belastingtest | Artillery met Playwright | Laat virtuele gebruikers gelijktijdig Proof gebruiken en meet de reactiesnelheid van checkout en Demand Board. [Artillery met Playwright](https://www.artillery.io/docs/playwright) |
| Launchvideo | Schermopname, eventueel Remotion | Laat de QR-scan, eerste bevestiging, geblokkeerde tweede aankoop en deelbare bewijslink zien. [Remotion](https://www.remotion.dev/docs/agents/skills) |

## Pagina’s en serverroutes

| Route | Functie |
| --- | --- |
| `/new` | Campagne opstellen, tekst genereren en publiceren. |
| `/c/[slug]` | Publieke pre-orderpagina met prijs, aanbetaling en reserveringsknop. |
| `/proof/[slug]` | Deelbare bewijslink met campagneperiode, aanbetaling, aantal bevestigde reserveringen en telregel. |
| `/board` | Groot scherm met deelnemende campagnes en actuele aantallen. |
| `/auth/callback` | Google OAuth afhandelen en de gebruiker terugbrengen naar de juiste pagina. |
| `POST /api/campaigns/generate` | Campagnetekst genereren voor een ingelogde founder. |
| `POST /api/checkout` | Een reservering aanmaken of hervatten en de Mollie-checkout teruggeven. |
| `POST /api/mollie/webhook` | Een Mollie-betaal-ID ontvangen, de status bij Mollie ophalen en de bijbehorende poging bijwerken. |
| `GET /api/public/stats` | Publieke totalen ophalen voor een campagne of het Demand Board. |

## Datamodel en betaalregels

| Tabel | Wat erin staat |
| --- | --- |
| `campaigns` | Founder-ID, publieke slug, tekst, beoogde prijs, aanbetaling in centen, publicatiestatus en deelname aan het bord. |
| `reservations` | Campagne-ID en geverifieerd account-ID. Voor Launch Day dwingt `UNIQUE (campaign_id, user_id)` één reservering per account per campagne af. |
| `payment_attempts` | Reserverings-ID, verwacht bedrag, valuta, test- of livemodus, betaalstatus, Mollie-betaal-ID en idempotency key. Mollie-betaal-ID en idempotency key zijn elk uniek. |

1. De server leidt het account-ID af uit de sessie en haalt het bedrag op uit de campagne. Hij maakt de reservering en de actieve betaalpoging atomair aan of hergebruikt die. Gelijktijdige verzoeken gebruiken zo dezelfde poging.
2. De server bewaart de idempotency key vóór het aanmaken van de Mollie-betaling. Bij een technische retry stuurt hij dezelfde key voor dezelfde poging. Bij een open checkout krijgt de gebruiker dezelfde link terug. Bij een geslaagde betaling verschijnt **Je hebt al gereserveerd**. Na een definitief mislukte, geannuleerde of verlopen poging mag een nieuwe poging starten. [Mollie-idempotency](https://docs.mollie.com/reference/api-idempotency) · [Mollie-betaalstatussen](https://docs.mollie.com/docs/handling-payment-status)
3. Bij een webhook haalt de server de betaalstatus op bij Mollie. Hij controleert de koppeling met de betaalpoging, het verwachte bedrag, de valuta en de modus. Hetzelfde Mollie-betaal-ID werkt hetzelfde record bij. De terugkeerredirect toont de voortgang van de reservering. [Mollie-webhooks](https://docs.mollie.com/reference/webhooks)
4. De bewijslink telt bevestigde reserveringen per geverifieerd account. Het publieke cijfer heet **Geverifieerde accounts met een bevestigde testbetaling**. Zet **Testmodus · geen geld afgeschreven** zichtbaar op de campagnepagina, de bewijslink en het bord. GPT kan de telregel uitleggen. De database levert de cijfers. [Mollie-testmodus](https://docs.mollie.com/reference/testing)

Voor een livepilot zijn een geverifieerde verkoper, verwerking van terugbetalingen en chargebacks en een afzonderlijke livetelling nodig. Als meerdere founders via Proof hun eigen aanbetalingen willen ontvangen, onderzoek dan Mollie Connect. [Mollie Connect](https://docs.mollie.com/docs/connect-getting-started)

## Omgevingsvariabelen

| Variabele | Waarvoor |
| --- | --- |
| `NEXT_PUBLIC_SUPABASE_URL` | URL van het Supabase-project. |
| `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` | Publieke sleutel voor de Supabase-client. |
| `SUPABASE_SECRET_KEY` | Server-side sleutel voor gecontroleerde database-updates, bijvoorbeeld vanuit de webhook. |
| `MOLLIE_API_KEY` | Server-side Mollie-testkey. |
| `OPENAI_API_KEY` | Server-side sleutel voor campagnetekst. |
| `APP_URL` | Publieke basis-URL voor redirects, webhooks en QR-links. |

De Google OAuth-clientgegevens configureer je in Supabase. Test vóór de hackathon met een Google-account buiten het projectteam en vanaf een telefoon. Als jullie toch magic links kiezen, configureer eigen SMTP voor publieke aanmeldingen. [Supabase Google-login](https://supabase.com/docs/guides/auth/social-sign-in/auth-google) · [Supabase SMTP](https://supabase.com/docs/guides/auth/auth-smtp)

## Codex-skills

| Prioriteit | Skill | Wanneer gebruiken |
| --- | --- | --- |
| 1 | `mollie-payments` | Neem deze erbij voor de testcheckout, webhook en betaalstatussen. [Officiële Mollie-skill](https://github.com/mollie/ai/tree/main/skills/mollie-payments) |
| 2 | `supabase` | Gebruik deze voor Google OAuth, sessies en Supabase-clients in Next.js. [Officiële Supabase-skills](https://github.com/supabase/agent-skills#available-skills) |
| 2 | `supabase-postgres-best-practices` | Gebruik deze voor de migraties, unieke reserveringsregel, gelijktijdige aanvragen en toegangsregels. [Officiële Supabase-skills](https://github.com/supabase/agent-skills#available-skills) |
| 3 | `playwright` | Test de mobiele flow en herhaal de podiumdemo met twee gescheiden browsersessies. [OpenAI Playwright-skill](https://github.com/openai/skills/tree/main/skills/.curated/playwright) |
| 3 | `persona-product-tester` | Community-skill voor synthetische gebruikstesten in de browser. Gebruik de panelmodus voor gescheiden sessies en herhaal een scenario na een verbetering met dezelfde persona. [Persona Product Tester](https://github.com/cskwork/persona-product-tester) |
| 4 | `frontend-app-builder` | Werk de mobiele campagnepagina en het bord voor het grote scherm uit. [OpenAI Frontend App Builder](https://github.com/openai/plugins/blob/main/plugins/build-web-apps/skills/frontend-app-builder/SKILL.md) |
| Optioneel | `remotion-best-practices` | Monteer echte schermopnames tot een korte launchvideo. [Officiële Remotion-skills](https://www.remotion.dev/docs/agents/skills) |

## Codex-plugins

- **Mollie** geeft toegang tot de integratieskills. De applicatie gebruikt zelf een test-API-sleutel. Voor de demo is toegang tot een Mollie-account via MCP optioneel. [Mollie Agent Skills](https://docs.mollie.com/docs/mollie-agent-skills)
- **Supabase** is handig voor migraties, schema’s en auth-debugging vanuit Codex. **Vercel** is handig voor deployments en deploylogs. Beide zijn beschikbaar om te installeren.
- **GitHub** staat als geïnstalleerd vermeld en is bruikbaar voor de repo, reviews en het volgen van wijzigingen.

## Testplan voor persona’s en 100 accounts

**Gebruiksgemak.** Laat 8–12 persona’s elk een concrete taak uitvoeren. Kan een beginnende founder een campagne publiceren? Begrijpt een supporter op zijn telefoon wat de aanbetaling betekent? Kan een kritische investeerder uit de bewijslink afleiden wie meetelt? Noteer per taak waar de persona vastloopt en herhaal de taak na een verbetering. Deze resultaten zijn synthetische UX-bevindingen. [Persona Product Tester](https://github.com/cskwork/persona-product-tester)

**Functionele test.** Maak via de Supabase Admin API 100 afzonderlijke testaccounts in staging en geef elk account een eigen browsersessie of opgeslagen inlogsessie. Gebruik gesimuleerde betaaluitkomsten voor de bulkproef en een paar aparte Mollie-testcheckouts om de integratie zelf te controleren. Gebruik een eigen testcampagne, zodat de testreserveringen buiten de publieke demo blijven. [Supabase Admin API](https://supabase.com/docs/reference/javascript/auth-admin-createuser) · [Playwright-authenticatie](https://playwright.dev/docs/auth) · [Mollie-testmodus](https://docs.mollie.com/reference/testing)

| Accounts | Scenario | Bijdrage aan de teller |
| --- | --- | --- |
| 70 | Betalen één keer. | 70 |
| 15 | Betalen één keer en proberen daarna opnieuw te reserveren. | 15 |
| 10 | Verlaten de checkout zonder betaling. | 0 |
| 5 | Bekijken alleen de bewijslink. | 0 |

**Slagingscriterium.** De bewijslink en het Demand Board tonen allebei **85 bevestigde accounts**. De 15 herhaalde pogingen maken geen nieuwe checkout aan.

**Optionele belastingtest.** Gebruik Artillery als jullie ook 100 gelijktijdige sessies willen testen. Meet responstijden, fouten en de tijd tussen een bevestiging en de update op het Demand Board. Laat gesimuleerde betalingen tegen de eigen staging-app lopen. [Artillery met Playwright](https://www.artillery.io/docs/playwright)

## Bouwvolgorde en podiumtest

1. Zet een minimale versie op de publieke URL en controleer OAuth vanaf een externe telefoon.
2. Publiceer één campagne en doorloop de Mollie-testbetaling tot de server die bevestigt.
3. Blokkeer een tweede aankoop met hetzelfde account en maak de bewijslink publiek.
4. Voeg GPT-campagnetekst toe en laat twee of drie teams hun eigen campagne publiceren.
5. Bouw het Demand Board en neem de launchvideo op. De bewijslink is voldoende om de telling te demonstreren als de bouwtijd krap wordt.

**Podiumtest.** Account A voltooit een testbetaling en de teller gaat naar **1**. A probeert opnieuw en ziet **Je hebt al gereserveerd**. De teller blijft op **1**. Account B voltooit een testbetaling en de teller gaat naar **2**. Controleer dat de bewijslink dezelfde cijfers toont en vanaf een telefoon zonder login opent. Leg vóór de aftrap vast wat al klaar is, zodat jullie vóór de inzending om **17:45 Parijse tijd** kunnen laten zien wat er zaterdag bij is gekomen.
