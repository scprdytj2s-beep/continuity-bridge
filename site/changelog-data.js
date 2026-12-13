// ── Changelog data ───────────────────────────────────────────────────────────
// Nieuwe versie toevoegen? Plaats één object bovenaan deze array.
// Zet latest: true op de nieuwste; verwijder latest bij de vorige.
// kind: 'new' | 'improve' | 'fix'  →  label + kleur worden automatisch bepaald.

const RELEASES = [
  {
    version: 'v1.5.2',
    date: { nl: '13 december 2026', en: '13 December 2026', de: '13. Dezember 2026' },
    latest: true,
    title: {
      nl: 'Slatenummers vanaf 1000',
      en: 'Slate numbers from 1000 up',
      de: 'Slate-Nummern ab 1000',
    },
    groups: [
      {
        kind: 'fix',
        items: [
          {
            nl: 'Bij continuïteitsrapporten kwamen notities en sterren van slate <strong>1000 en hoger</strong> niet in de ALE terecht. Dat is opgelost',
            en: 'With continuity reports, notes and stars for slate <strong>1000 and up</strong> did not end up in the ALE. This is now fixed',
            de: 'Bei Continuity-Berichten landeten Notizen und Sterne von Slate <strong>1000 und höher</strong> nicht in der ALE. Das ist jetzt behoben',
          },
        ],
      },
    ],
  },

  {
    version: 'v1.5.1',
    date: { nl: '28 oktober 2026', en: '28 October 2026', de: '28. Oktober 2026' },
    title: {
      nl: 'Licentie verhuizen naar een andere computer',
      en: 'Move your license to another computer',
      de: 'Lizenz auf einen anderen Computer umziehen',
    },
    groups: [
      {
        kind: 'new',
        items: [
          {
            nl: 'Nieuwe computer? Via <strong>Help → Verwijder licentie</strong> geef je je licentie vrij, daarna activeer je hem gewoon op je nieuwe computer',
            en: 'New computer? Use <strong>Help → Remove License</strong> to release your license, then simply activate it on your new computer',
            de: 'Neuer Computer? Über <strong>Hilfe → Lizenz entfernen</strong> gibst du deine Lizenz frei und aktivierst sie dann einfach auf deinem neuen Computer',
          },
        ],
      },
    ],
  },

  {
    version: 'v1.5.0',
    date: { nl: '28 oktober 2026', en: '28 October 2026', de: '28. Oktober 2026' },
    title: {
      nl: 'Beter beveiligde licenties',
      en: 'Better protected licenses',
      de: 'Besser geschützte Lizenzen',
    },
    groups: [
      {
        kind: 'improve',
        items: [
          {
            nl: '<strong>Licenties zijn beter beveiligd</strong> tegen misbruik — de app bevestigt je licentie eenmalig online bij het activeren, daarna werkt alles weer volledig offline',
            en: '<strong>Licenses are better protected</strong> against misuse — the app confirms your license online once when you activate, after that everything works fully offline again',
            de: '<strong>Lizenzen sind besser geschützt</strong> gegen Missbrauch — die App bestätigt deine Lizenz beim Aktivieren einmalig online, danach funktioniert alles wieder vollständig offline',
          },
          {
            nl: 'Heb je al een licentie? Die wordt na de update <strong>automatisch</strong> bevestigd zodra je internet hebt — je hoeft niets opnieuw in te voeren',
            en: 'Already have a license? It is confirmed <strong>automatically</strong> after the update as soon as you are online — no need to enter anything again',
            de: 'Du hast schon eine Lizenz? Sie wird nach dem Update <strong>automatisch</strong> bestätigt, sobald du online bist — du musst nichts neu eingeben',
          },
          {
            nl: 'Geen internet bij het activeren? Dan kun je gewoon <strong>14 dagen</strong> verder werken; de app bevestigt de licentie vanzelf zodra er weer verbinding is',
            en: 'No internet when activating? You can simply keep working for <strong>14 days</strong>; the app confirms the license by itself once you are back online',
            de: 'Kein Internet beim Aktivieren? Dann kannst du einfach <strong>14 Tage</strong> weiterarbeiten; die App bestätigt die Lizenz von selbst, sobald wieder eine Verbindung besteht',
          },
        ],
      },
    ],
  },

  {
    version: 'v1.4.1',
    date: { nl: '28 oktober 2026', en: '28 October 2026', de: '28. Oktober 2026' },
    title: {
      nl: 'Beveiligingsupdate',
      en: 'Security update',
      de: 'Sicherheitsupdate',
    },
    groups: [
      {
        kind: 'improve',
        items: [
          {
            nl: '<strong>Veiliger updaten</strong> — de app controleert nu altijd of een update echt van ons komt en onbeschadigd is voordat hij wordt geïnstalleerd',
            en: '<strong>Safer updates</strong> — the app now always checks that an update really comes from us and is intact before installing it',
            de: '<strong>Sichereres Aktualisieren</strong> — die App prüft jetzt immer, ob ein Update wirklich von uns stammt und unbeschädigt ist, bevor es installiert wird',
          },
          {
            nl: 'Bij een update gaat de vorige versie naar de <strong>Prullenbak</strong> in plaats van direct gewist te worden — en lukt de update niet, dan blijft je oude versie gewoon werken',
            en: 'When updating, the previous version goes to the <strong>Trash</strong> instead of being deleted right away — and if the update fails, your old version keeps working',
            de: 'Beim Aktualisieren landet die vorherige Version im <strong>Papierkorb</strong>, statt sofort gelöscht zu werden — und schlägt das Update fehl, funktioniert deine alte Version einfach weiter',
          },
          {
            nl: 'Je licentiegegevens op je computer zijn nu alleen nog leesbaar voor jouw gebruikersaccount',
            en: 'Your license details on your computer can now only be read by your own user account',
            de: 'Deine Lizenzdaten auf deinem Computer sind jetzt nur noch für dein eigenes Benutzerkonto lesbar',
          },
          {
            nl: '<strong>Privacy</strong>: bij een melding via het feedbackformulier wordt je e-mailadres niet meer openbaar getoond, en screenshots worden privé bewaard',
            en: '<strong>Privacy</strong>: when you send feedback, your email address is no longer shown publicly, and screenshots are stored privately',
            de: '<strong>Datenschutz</strong>: Bei einer Meldung über das Feedbackformular wird deine E-Mail-Adresse nicht mehr öffentlich angezeigt, und Screenshots werden privat gespeichert',
          },
        ],
      },
    ],
  },

  {
    version: 'v1.4.0',
    date: { nl: '24 juli 2026', en: '24 July 2026', de: '24. Juli 2026' },
    title: {
      nl: '.avb-bin direct inslepen & duidelijkere PU/AFG',
      en: 'Direct .avb bin drop & clearer PU/AFG',
      de: 'Direktes .avb-Bin-Ziehen & klarere PU/AFG',
    },
    groups: [
      {
        kind: 'new',
        items: [
          {
            nl: 'Je kunt nu ook een Avid <strong>.avb-bin</strong>-bestand direct inslepen, naast de gebruikelijke ALE-export',
            en: 'You can now also drag in an Avid <strong>.avb bin</strong> file directly, alongside the usual ALE export',
            de: 'Du kannst jetzt auch eine Avid-<strong>.avb-Bin</strong>-Datei direkt hineinziehen, zusätzlich zum gewohnten ALE-Export',
          },
          {
            nl: 'Twijfelt het programma over een take (bijv. een onduidelijke scene of slate)? Dan zie je nu een duidelijk <strong>keuzevenster</strong>, met een knop om meteen de juiste pagina in je PDF te openen',
            en: 'If the app is unsure about a take (e.g. an unclear scene or slate), you now get a clear <strong>choice window</strong>, with a button to open the right page in your PDF straight away',
            de: 'Ist sich das Programm bei einem Take nicht sicher (z. B. unklare Szene oder Slate), erscheint jetzt ein klares <strong>Auswahlfenster</strong> mit einer Schaltfläche, um sofort die richtige PDF-Seite zu öffnen',
          },
          {
            nl: '<strong>AFG</strong> kan nu ook in een eigen kolom worden gezet, net als PU al kon',
            en: '<strong>AFG</strong> can now also be written to its own column, just like PU already could',
            de: '<strong>AFG</strong> kann jetzt ebenfalls in eine eigene Spalte geschrieben werden, so wie bisher schon PU',
          },
          {
            nl: 'Kies je "Naam" als bestemming voor PU/AFG? Dan komt dat direct achter de naam van de take, bijv. <em>01-46_064-05 (AFG)</em>',
            en: 'Choose "Name" as the target for PU/AFG and it\'s added right after the take name, e.g. <em>01-46_064-05 (AFG)</em>',
            de: 'Wählst du "Name" als Ziel für PU/AFG, wird es direkt an den Take-Namen angehängt, z. B. <em>01-46_064-05 (AFG)</em>',
          },
          {
            nl: 'Bij de PU/AFG-instellingen in Voorkeuren zie je nu <strong>uitleg</strong> zodra je er met je muis op blijft staan — ook wat "Auto" precies doet',
            en: 'Hover over the PU/AFG settings in Preferences and you now get a short <strong>explanation</strong> — including what "Auto" actually does',
            de: 'Wenn du bei den PU/AFG-Einstellungen in den Einstellungen mit der Maus verweilst, siehst du jetzt eine <strong>Erklärung</strong> — auch, was "Auto" genau macht',
          },
          {
            nl: '<strong>Strakkere, rustigere uitstraling</strong> van het programma',
            en: '<strong>A tighter, calmer look</strong> for the app',
            de: '<strong>Schlankeres, ruhigeres Erscheinungsbild</strong> der App',
          },
        ],
      },
      {
        kind: 'fix',
        items: [
          {
            nl: 'Bij bepaalde rapporten werd de <strong>AF-kolom</strong> (afgebroken take) niet gelezen — dat is nu opgelost',
            en: 'For certain reports, the <strong>AF column</strong> (aborted take) wasn\'t being read — this is now fixed',
            de: 'Bei bestimmten Berichten wurde die <strong>AF-Spalte</strong> (abgebrochener Take) nicht gelesen — das ist jetzt behoben',
          },
          {
            nl: 'Bij sommige rapporten met een liggend streepje (<em>_</em>) tussen scene en slate (bijv. <em>02-34_048-03</em>) ging de herkenning mis — dit werkt nu ook goed',
            en: 'For some reports with an underscore (<em>_</em>) between scene and slate (e.g. <em>02-34_048-03</em>), recognition failed — this now works correctly too',
            de: 'Bei manchen Berichten mit einem Unterstrich (<em>_</em>) zwischen Szene und Slate (z. B. <em>02-34_048-03</em>) schlug die Erkennung fehl — das funktioniert jetzt ebenfalls korrekt',
          },
          {
            nl: 'In één specifiek rapportformaat werden notities na slate 16 soms niet meegenomen — verholpen',
            en: 'In one specific report format, notes after slate 16 were sometimes missed — fixed',
            de: 'In einem bestimmten Berichtsformat wurden Notizen nach Slate 16 manchmal nicht übernommen — behoben',
          },
          {
            nl: 'Op Annuleren klikken bij het kiezen van een kolom liet soms per ongeluk een verkeerde kolomnaam achter — dat gebeurt nu niet meer',
            en: 'Clicking Cancel while choosing a column could accidentally leave behind the wrong column name — this no longer happens',
            de: 'Ein Klick auf Abbrechen bei der Spaltenauswahl konnte versehentlich einen falschen Spaltennamen hinterlassen — das passiert jetzt nicht mehr',
          },
          {
            nl: 'Een paar situaties waarin het programma per ongeluk crashte (o.a. een zwart scherm bij opstarten) zijn verholpen',
            en: 'A few situations where the app could crash unexpectedly (including a black screen on startup) have been fixed',
            de: 'Ein paar Situationen, in denen die App unerwartet abstürzte (u. a. ein schwarzer Bildschirm beim Start), wurden behoben',
          },
        ],
      },
    ],
  },

  {
    version: 'v1.3.9.2',
    date: { nl: '15 juli 2026', en: '15 July 2026', de: '15. Juli 2026' },
    title: {
      nl: 'Updater gerepareerd & ALE-codering',
      en: 'Updater fixed & ALE encoding',
      de: 'Updater repariert & ALE-Codierung',
    },
    groups: [
      {
        kind: 'fix',
        items: [
          {
            nl: '<strong>In-app updater gerepareerd</strong> — de "Update &amp; Herstart"-knop die bleef hangen (draaiend balletje, lege voortgangsbalk) is definitief opgelost. Let op: wie op een oudere versie zit moet deze update éénmalig nog handmatig downloaden; vanaf v1.3.9.2 werkt updaten voortaan direct vanuit de app.',
            en: '<strong>In-app updater fixed</strong> — the "Update &amp; Restart" button that hung (spinning wheel, empty progress bar) is now permanently resolved. Note: if you\'re on an older version you need to download this update manually once; from v1.3.9.2 onward updating works directly from the app.',
            de: '<strong>In-App-Updater repariert</strong> — die "Aktualisieren &amp; Neustarten"-Schaltfläche, die hängen blieb (drehendes Rädchen, leerer Fortschrittsbalken), ist jetzt endgültig behoben. Hinweis: Wer eine ältere Version nutzt, muss dieses Update einmalig manuell herunterladen; ab v1.3.9.2 funktioniert das Aktualisieren direkt aus der App.',
          },
          {
            nl: 'FAQ bijgewerkt met de juiste <strong>macOS Sequoia</strong>-instructies voor het openen van de app.',
            en: 'FAQ updated with the correct <strong>macOS Sequoia</strong> instructions for opening the app.',
            de: 'FAQ mit den richtigen <strong>macOS-Sequoia</strong>-Anweisungen zum Öffnen der App aktualisiert.',
          },
        ],
      },
      {
        kind: 'new',
        items: [
          {
            nl: '<strong>Nieuwe instelling "ALE-codering"</strong> (Auto / UTF-8 / Mac Roman) — lost het umlaut-probleem definitief op. Werk je met een oudere Avid (zonder UTF-8-optie bij ALE-export)? Zet \'m dan op Mac Roman.',
            en: '<strong>New "ALE encoding" setting</strong> (Auto / UTF-8 / Mac Roman) — permanently solves the umlaut issue. Using an older Avid (without a UTF-8 option on ALE export)? Set it to Mac Roman.',
            de: '<strong>Neue Einstellung "ALE-Codierung"</strong> (Auto / UTF-8 / Mac Roman) — behebt das Umlaut-Problem endgültig. Nutzt du ein älteres Avid (ohne UTF-8-Option beim ALE-Export)? Dann stelle sie auf Mac Roman.',
          },
        ],
      },
    ],
  },

  {
    version: 'v1.3.9.1',
    date: { nl: '6 juli 2026', en: '6 July 2026', de: '6. Juli 2026' },
    title: {
      nl: 'Take-herkenning LockitNetwork',
      en: 'Take recognition LockitNetwork',
      de: 'Take-Erkennung LockitNetwork',
    },
    groups: [
      {
        kind: 'fix',
        items: [
          {
            nl: 'Opgelost: in <strong>LockitNetwork</strong>-rapporten kon een take-regel de volgende take "opslokken", waardoor die take (inclusief rating) niet doorkwam. Alle takes worden nu correct herkend.',
            en: 'Fixed: in <strong>LockitNetwork</strong> reports a take line could "swallow" the next take, causing that take (including its rating) to be dropped. All takes are now recognized correctly.',
            de: 'Behoben: in <strong>LockitNetwork</strong>-Berichten konnte eine Take-Zeile den nächsten Take "verschlucken", sodass dieser Take (samt Bewertung) nicht übernommen wurde. Alle Takes werden jetzt korrekt erkannt.',
          },
          {
            nl: 'Tijdcodes in take-opmerkingen worden genegeerd; de eventuele tekst erna komt gewoon door.',
            en: 'Timecodes in take notes are ignored; any text after them still comes through.',
            de: 'Timecodes in Take-Notizen werden ignoriert; ein eventueller Text danach wird trotzdem übernommen.',
          },
        ],
      },
    ],
  },

  {
    version: 'v1.3.9',
    date: { nl: '6 juli 2026', en: '6 July 2026', de: '6. Juli 2026' },
    title: {
      nl: 'Uiterlijk-instellingen & Scene-kolom',
      en: 'Appearance settings & Scene column',
      de: 'Darstellungs-Einstellungen & Szenen-Spalte',
    },
    groups: [
      {
        kind: 'new',
        items: [
          {
            nl: '<strong>Scene-doelkolom instelbaar</strong> (Uit / Auto / eigen kolom) — behoud je originele Scene-data',
            en: '<strong>Configurable scene target column</strong> (Off / Auto / own column) — keep your original Scene data',
            de: '<strong>Einstellbare Szenen-Zielspalte</strong> (Aus / Auto / eigene Spalte) — behalte deine originalen Szenendaten',
          },
          {
            nl: '<strong>Nieuwe "Uiterlijk"-instellingen</strong> — interfacegrootte-schuif (10–200%), lettertypekeuze en accentkleur, passen direct toe',
            en: '<strong>New "Appearance" settings</strong> — interface size slider (10–200%), font choice and accent color, applied instantly',
            de: '<strong>Neue "Darstellung"-Einstellungen</strong> — Schieberegler für die Oberflächengröße (10–200%), Schriftwahl und Akzentfarbe, sofort angewendet',
          },
          {
            nl: '<strong>Optie map niet openen</strong> na verwerken; optionele umlaut-omzetting (ü→ue, ö→oe, ä→ae, ß→ss)',
            en: '<strong>Option to not open the folder</strong> after processing; optional umlaut conversion (ü→ue, ö→oe, ä→ae, ß→ss)',
            de: '<strong>Option, den Ordner nicht zu öffnen</strong> nach der Verarbeitung; optionale Umlaut-Umwandlung (ü→ue, ö→oe, ä→ae, ß→ss)',
          },
        ],
      },
      {
        kind: 'improve',
        items: [
          {
            nl: 'Duitse tekens/umlauten blijven correct bij import — ALE wordt in dezelfde codering teruggeschreven als de export',
            en: 'German characters/umlauts stay correct on import — the ALE is written back in the same encoding as the export',
            de: 'Deutsche Zeichen/Umlaute bleiben beim Import korrekt — die ALE wird in derselben Codierung zurückgeschrieben wie beim Export',
          },
          {
            nl: 'Overzichtelijkere Voorkeuren — in/uitklapbare secties met scrollbalk, apart "Uitvoer"-hoofdstuk',
            en: 'Clearer Preferences — collapsible sections with a scrollbar, a separate "Output" chapter',
            de: 'Übersichtlichere Einstellungen — ein-/ausklappbare Abschnitte mit Scrollbalken, ein separates Kapitel "Ausgabe"',
          },
        ],
      },
    ],
  },

  {
    version: 'v1.3.8',
    date: { nl: '12 juni 2026', en: '12 June 2026', de: '12. Juni 2026' },
    title: {
      nl: 'Scene-kolom & Duitse tekens',
      en: 'Scene column & German characters',
      de: 'Szenen-Spalte & deutsche Zeichen',
    },
    groups: [
      {
        kind: 'new',
        items: [
          {
            nl: '<strong>Scene-doelkolom instelbaar</strong> — kies of CB scene-info in bestaande Scene-kolom schrijft, in eigen kolom, of helemaal niet',
            en: '<strong>Configurable scene target column</strong> — choose whether CB writes scene info into the existing Scene column, into its own column, or not at all',
            de: '<strong>Einstellbare Szenen-Zielspalte</strong> — wähle, ob CB die Szeneninfo in die vorhandene Szenen-Spalte, in eine eigene Spalte oder gar nicht schreibt',
          },
          {
            nl: '<strong>Volledig meertalig label</strong> — het "{originele naam}"-veld bij Bestandsnaam volgt nu de gekozen taal (NL/EN/DE)',
            en: '<strong>Fully multilingual label</strong> — the "{original name}" field under Filename now follows the selected language (NL/EN/DE)',
            de: '<strong>Vollständig mehrsprachiges Label</strong> — das Feld "{Originalname}" beim Dateinamen folgt jetzt der gewählten Sprache (NL/EN/DE)',
          },
        ],
      },
      {
        kind: 'improve',
        items: [
          {
            nl: 'Correcte weergave van accenten en umlauten — Duitse en speciale tekens (ä ö ü Ä Ö Ü, etc.) blijven intact bij import in Avid (UTF-8 output)',
            en: 'Correct display of accents and umlauts — German and special characters (ä ö ü Ä Ö Ü, etc.) stay intact when imported into Avid (UTF-8 output)',
            de: 'Korrekte Darstellung von Akzenten und Umlauten — deutsche und Sonderzeichen (ä ö ü Ä Ö Ü usw.) bleiben beim Import in Avid erhalten (UTF-8-Ausgabe)',
          },
          {
            nl: 'Betrouwbaardere in-app update — "Update & Herstart" vervangt app nu veilig na afsluiten i.p.v. tijdens het draaien',
            en: 'More reliable in-app update — "Update & Restart" now safely replaces the app after closing instead of while running',
            de: 'Zuverlässigeres In-App-Update — "Aktualisieren & Neustarten" ersetzt die App jetzt sicher nach dem Beenden statt während des Betriebs',
          },
          {
            nl: 'Grotere lettergrootte in het hoofdvenster voor betere leesbaarheid',
            en: 'Larger font size in the main window for better readability',
            de: 'Größere Schriftgröße im Hauptfenster für bessere Lesbarkeit',
          },
        ],
      },
    ],
  },

  {
    version: 'v1.3.7',
    date: { nl: '9 juni 2026', en: '9 June 2026', de: '9. Juni 2026' },
    title: {
      nl: 'Schonere ALE-export & betere FAQ',
      en: 'Cleaner ALE export & better FAQ',
      de: 'Saubererer ALE-Export & bessere FAQ',
    },
    groups: [
      {
        kind: 'new',
        items: [
          {
            nl: '<strong>Ontbrekende Tracks-kolom</strong> wordt automatisch toegevoegd',
            en: '<strong>Missing Tracks column</strong> is added automatically',
            de: '<strong>Fehlende Tracks-Spalte</strong> wird automatisch hinzugefügt',
          },
          {
            nl: '<strong>Optie "Wissen na verwerken"</strong> — Uit / Vragen / Automatisch, met instelbare vertraging',
            en: '<strong>"Clear after processing" option</strong> — Off / Ask / Automatic, with adjustable delay',
            de: '<strong>Option "Nach Verarbeitung löschen"</strong> — Aus / Fragen / Automatisch, mit einstellbarer Verzögerung',
          },
          {
            nl: '<strong>Kolomnamen vrij invulbaar</strong> in Voorkeuren',
            en: '<strong>Freely editable column names</strong> in Preferences',
            de: '<strong>Frei editierbare Spaltennamen</strong> in den Einstellungen',
          },
          {
            nl: '<strong>Vernieuwde FAQ</strong> met nieuwe onderwerpen (ALE exporteren uit Avid, uitleg over "Merge?"-melding) en directe link naar bugrapport',
            en: '<strong>Revamped FAQ</strong> with new topics (exporting ALE from Avid, explanation of the "Merge?" prompt) and a direct link to the bug report',
            de: '<strong>Überarbeitete FAQ</strong> mit neuen Themen (ALE aus Avid exportieren, Erklärung zur "Merge?"-Meldung) und direktem Link zum Fehlerbericht',
          },
        ],
      },
      {
        kind: 'improve',
        items: [
          {
            nl: 'Lege camera- en metadatakolommen worden automatisch verwijderd — elimineert Avid-importfouten ("syntax error in timecode field" / "invalid tracks")',
            en: 'Empty camera and metadata columns are removed automatically — eliminates Avid import errors ("syntax error in timecode field" / "invalid tracks")',
            de: 'Leere Kamera- und Metadatenspalten werden automatisch entfernt — verhindert Avid-Importfehler ("syntax error in timecode field" / "invalid tracks")',
          },
          {
            nl: 'Rating-kolom wordt automatisch opgeschoond, alleen jouw V/X-waarden blijven',
            en: 'Rating column is cleaned up automatically, leaving only your V/X values',
            de: 'Bewertungsspalte wird automatisch bereinigt, nur deine V/X-Werte bleiben',
          },
          {
            nl: 'Notitiekolom wordt netjes afgehandeld — geen import-problemen meer met Take_notes',
            en: 'Notes column is handled cleanly — no more import issues with Take_notes',
            de: 'Notizspalte wird sauber verarbeitet — keine Importprobleme mehr mit Take_notes',
          },
          {
            nl: 'Diverse verbeteringen aan leesbaarheid en interface',
            en: 'Various readability and interface improvements',
            de: 'Verschiedene Verbesserungen an Lesbarkeit und Oberfläche',
          },
        ],
      },
    ],
  },

  {
    version: 'v1.3.6',
    date: { nl: '9 juni 2026', en: '9 June 2026', de: '9. Juni 2026' },
    title: {
      nl: 'Intel-Mac support & Unicode handling',
      en: 'Intel Mac support & Unicode handling',
      de: 'Intel-Mac-Unterstützung & Unicode-Handling',
    },
    groups: [
      {
        kind: 'new',
        items: [
          {
            nl: '<strong>PU als eigen kolom</strong> wegschrijven',
            en: 'Write <strong>PU as its own column</strong>',
            de: '<strong>PU als eigene Spalte</strong> schreiben',
          },
        ],
      },
      {
        kind: 'improve',
        items: [
          {
            nl: 'Drag-and-drop werkt nu ook op <strong>Intel-Macs</strong> (en Silicon)',
            en: 'Drag-and-drop now works on <strong>Intel Macs</strong> too (and Silicon)',
            de: 'Drag-and-drop funktioniert jetzt auch auf <strong>Intel-Macs</strong> (und Silicon)',
          },
          {
            nl: 'Veilige verwerking van speciale tekens (<strong>Unicode</strong>) in ALE\'s',
            en: 'Safe handling of special characters (<strong>Unicode</strong>) in ALEs',
            de: 'Sichere Verarbeitung von Sonderzeichen (<strong>Unicode</strong>) in ALEs',
          },
        ],
      },
    ],
  },

  {
    version: 'v1.3.5',
    date: { nl: '4 juni 2026', en: '4 June 2026', de: '4. Juni 2026' },
    title: {
      nl: 'Meertalig & Duitse editor-logs',
      en: 'Multilingual & German editor logs',
      de: 'Mehrsprachig & deutsche Editor-Logs',
    },
    groups: [
      {
        kind: 'new',
        items: [
          {
            nl: '<strong>Meertalig</strong> — Nederlands, Engels en Duits (instelbaar via Voorkeuren)',
            en: '<strong>Multilingual</strong> — Dutch, English and German (set in Preferences)',
            de: '<strong>Mehrsprachig</strong> — Niederländisch, Englisch und Deutsch (in den Einstellungen wählbar)',
          },
          {
            nl: '<strong>Duitse editors-log</strong> rapportformaat ondersteund',
            en: '<strong>German editor log</strong> report format supported',
            de: '<strong>Deutsches Editor-Log</strong>-Berichtsformat unterstützt',
          },
          {
            nl: '<strong>Rating als letters</strong> (A/B/C/D/E) als extra optie naast sterren',
            en: '<strong>Rating as letters</strong> (A/B/C/D/E) as an extra option alongside stars',
            de: '<strong>Bewertung als Buchstaben</strong> (A/B/C/D/E) als zusätzliche Option neben Sternen',
          },
        ],
      },
    ],
  },

  {
    version: 'v1.3.4',
    date: { nl: '4 juni 2026', en: '4 June 2026', de: '4. Juni 2026' },
    title: { nl: 'Update dialog fix', en: 'Update dialog fix', de: 'Update-Dialog-Fix' },
    groups: [
      {
        kind: 'fix',
        items: [
          {
            nl: 'Knop in update-dialoogvenster was niet klikbaar op <strong>Canvas</strong> — opgelost',
            en: 'Button in the update dialog was not clickable on <strong>Canvas</strong> — fixed',
            de: 'Schaltfläche im Update-Dialog war auf <strong>Canvas</strong> nicht klickbar — behoben',
          },
          {
            nl: 'Bevat alle fixes uit v1.3.3',
            en: 'Includes all fixes from v1.3.3',
            de: 'Enthält alle Fixes aus v1.3.3',
          },
        ],
      },
    ],
  },

  {
    version: 'v1.3.3',
    date: { nl: '4 juni 2026', en: '4 June 2026', de: '4. Juni 2026' },
    title: {
      nl: 'Stabiliteit & parsing fixes',
      en: 'Stability & parsing fixes',
      de: 'Stabilitäts- & Parsing-Fixes',
    },
    groups: [
      {
        kind: 'fix',
        items: [
          {
            nl: 'Crash in NSMenuItem bij bepaalde menu-interacties opgelost',
            en: 'Crash in NSMenuItem during certain menu interactions fixed',
            de: 'Absturz in NSMenuItem bei bestimmten Menü-Interaktionen behoben',
          },
          {
            nl: '<strong>Take 4-parsing</strong> met non-ASCII tekens werkt nu correct',
            en: '<strong>Take 4 parsing</strong> with non-ASCII characters now works correctly',
            de: '<strong>Take-4-Parsing</strong> mit Nicht-ASCII-Zeichen funktioniert jetzt korrekt',
          },
          {
            nl: 'Drag & drop toont nu een duidelijkere foutmelding als het bestand niet herkend wordt',
            en: 'Drag & drop now shows a clearer error message when a file is not recognized',
            de: 'Drag & Drop zeigt jetzt eine klarere Fehlermeldung, wenn eine Datei nicht erkannt wird',
          },
        ],
      },
    ],
  },

  {
    version: 'v1.3.2',
    date: { nl: '4 juni 2026', en: '4 June 2026', de: '4. Juni 2026' },
    title: { nl: 'Stabiliteitsfixes', en: 'Stability fixes', de: 'Stabilitäts-Fixes' },
    groups: [
      {
        kind: 'fix',
        items: [
          {
            nl: 'SSL-certificaatfout bij update-check op <strong>Intel Macs</strong> opgelost',
            en: 'SSL certificate error during update check on <strong>Intel Macs</strong> fixed',
            de: 'SSL-Zertifikatfehler bei der Update-Prüfung auf <strong>Intel-Macs</strong> behoben',
          },
          {
            nl: 'Extra continuïteitsrapport-formaten (o.a. <strong>D&N</strong>) worden nu correct herkend',
            en: 'Additional continuity report formats (including <strong>D&N</strong>) are now recognized correctly',
            de: 'Zusätzliche Continuity-Berichtsformate (u. a. <strong>D&N</strong>) werden jetzt korrekt erkannt',
          },
          {
            nl: 'Kolomnamen zijn niet meer hoofdlettergevoelig — <strong>Notes</strong> en <strong>notes</strong> worden nu als hetzelfde herkend',
            en: 'Column names are no longer case-sensitive — <strong>Notes</strong> and <strong>notes</strong> are now treated as the same',
            de: 'Spaltennamen sind nicht mehr von Groß-/Kleinschreibung abhängig — <strong>Notes</strong> und <strong>notes</strong> werden jetzt gleich behandelt',
          },
        ],
      },
    ],
  },

  {
    version: 'v1.3.1',
    date: { nl: '4 juni 2026', en: '4 June 2026', de: '4. Juni 2026' },
    title: { nl: 'Hotfix', en: 'Hotfix', de: 'Hotfix' },
    groups: [
      {
        kind: 'fix',
        items: [
          {
            nl: 'Crashfix bij opstarten op <strong>macOS 26</strong>',
            en: 'Crash fix on startup on <strong>macOS 26</strong>',
            de: 'Absturz-Fix beim Start unter <strong>macOS 26</strong>',
          },
        ],
      },
    ],
  },

  {
    version: 'v1.3',
    date: { nl: '29 mei 2026', en: '29 May 2026', de: '29. Mai 2026' },
    title: {
      nl: 'FAQ, layout mapper & macOS 26',
      en: 'FAQ, layout mapper & macOS 26',
      de: 'FAQ, Layout-Mapper & macOS 26',
    },
    groups: [
      {
        kind: 'new',
        items: [
          {
            nl: '<strong>FAQ in de app</strong> — Help → FAQ opent een venster met veelgestelde vragen',
            en: '<strong>FAQ in the app</strong> — Help → FAQ opens a window with frequently asked questions',
            de: '<strong>FAQ in der App</strong> — Hilfe → FAQ öffnet ein Fenster mit häufig gestellten Fragen',
          },
          {
            nl: '<strong>Layout mapper</strong> — onbekend PDF-formaat? Wijs zelf kolommen toe en sla de indeling lokaal op',
            en: '<strong>Layout mapper</strong> — unknown PDF format? Assign columns yourself and save the layout locally',
            de: '<strong>Layout-Mapper</strong> — unbekanntes PDF-Format? Spalten selbst zuweisen und das Layout lokal speichern',
          },
          {
            nl: '<strong>Uitleg Apple-beveiliging</strong> — stap-voor-stap screenshots in de FAQ voor de macOS-beveiligingswaarschuwing',
            en: '<strong>Apple security explanation</strong> — step-by-step screenshots in the FAQ for the macOS security warning',
            de: '<strong>Erklärung zur Apple-Sicherheit</strong> — Schritt-für-Schritt-Screenshots in der FAQ zur macOS-Sicherheitswarnung',
          },
        ],
      },
      {
        kind: 'fix',
        items: [
          {
            nl: 'Crash op <strong>macOS 26</strong> opgelost (NSAssertionHandler + NSString retain-fix)',
            en: 'Crash on <strong>macOS 26</strong> fixed (NSAssertionHandler + NSString retain fix)',
            de: 'Absturz unter <strong>macOS 26</strong> behoben (NSAssertionHandler + NSString-Retain-Fix)',
          },
          {
            nl: 'Drag & Drop werkt nu correct in de gebouwde app (pyobjc gebundeld)',
            en: 'Drag & Drop now works correctly in the built app (pyobjc bundled)',
            de: 'Drag & Drop funktioniert jetzt korrekt in der gebauten App (pyobjc gebündelt)',
          },
          {
            nl: 'Interne formaataanduiding verwijderd uit zichtbaar gebruikerslog',
            en: 'Internal format identifier removed from the visible user log',
            de: 'Interne Formatkennung aus dem sichtbaren Benutzerprotokoll entfernt',
          },
        ],
      },
    ],
  },

  {
    version: 'v1.2.1',
    date: { nl: '27 mei 2026', en: '27 May 2026', de: '27. Mai 2026' },
    title: {
      nl: 'In-app updater & activatiecheck',
      en: 'In-app updater & activation check',
      de: 'In-App-Updater & Aktivierungsprüfung',
    },
    groups: [
      {
        kind: 'new',
        items: [
          {
            nl: '<strong>In-app updater</strong> — update direct vanuit de app, inclusief voortgangsbalk en automatisch herstarten',
            en: '<strong>In-app updater</strong> — update directly from the app, including progress bar and automatic restart',
            de: '<strong>In-App-Updater</strong> — direkt aus der App aktualisieren, inklusive Fortschrittsbalken und automatischem Neustart',
          },
          {
            nl: '<strong>Server-side activatiecheck</strong> — een serial kan niet meer op meerdere machines tegelijk worden gebruikt',
            en: '<strong>Server-side activation check</strong> — a serial can no longer be used on multiple machines at once',
            de: '<strong>Serverseitige Aktivierungsprüfung</strong> — eine Seriennummer kann nicht mehr gleichzeitig auf mehreren Rechnern verwendet werden',
          },
        ],
      },
    ],
  },

  {
    version: 'v1.2',
    date: { nl: '27 mei 2026', en: '27 May 2026', de: '27. Mai 2026' },
    title: {
      nl: 'Automatische licentielevering',
      en: 'Automatic license delivery',
      de: 'Automatische Lizenzlieferung',
    },
    groups: [
      {
        kind: 'new',
        items: [
          {
            nl: '<strong>Automatische licentielevering via Mollie</strong> — serial direct per e-mail na betaling',
            en: '<strong>Automatic license delivery via Mollie</strong> — serial sent by email immediately after payment',
            de: '<strong>Automatische Lizenzlieferung über Mollie</strong> — Seriennummer direkt per E-Mail nach der Zahlung',
          },
        ],
      },
      {
        kind: 'fix',
        items: [
          {
            nl: 'Kolom-dropdown sluit nu correct wanneer je een bestand sleept',
            en: 'Column dropdown now closes correctly when you drag a file',
            de: 'Spalten-Dropdown schließt jetzt korrekt, wenn du eine Datei ziehst',
          },
        ],
      },
    ],
  },

  {
    version: 'v1.1',
    date: { nl: '26 mei 2026', en: '26 May 2026', de: '26. Mai 2026' },
    title: {
      nl: 'Multi-bestand & verbeterde stabiliteit',
      en: 'Multi-file & improved stability',
      de: 'Mehrere Dateien & verbesserte Stabilität',
    },
    groups: [
      {
        kind: 'new',
        items: [
          {
            nl: '<strong>Meerdere bestanden tegelijk</strong> uploaden via drag & drop',
            en: 'Upload <strong>multiple files at once</strong> via drag & drop',
            de: '<strong>Mehrere Dateien gleichzeitig</strong> per Drag & Drop hochladen',
          },
          {
            nl: 'Algemeen commentaar per slate nu ook invoerbaar',
            en: 'General comment per slate can now also be entered',
            de: 'Allgemeiner Kommentar pro Slate jetzt ebenfalls eingebbar',
          },
        ],
      },
      {
        kind: 'improve',
        items: [
          {
            nl: 'Drag & drop verbeterd en stabieler',
            en: 'Drag & drop improved and more stable',
            de: 'Drag & Drop verbessert und stabiler',
          },
          {
            nl: 'Update-check robuuster (timeout 10s, betere foutafhandeling)',
            en: 'Update check more robust (10s timeout, better error handling)',
            de: 'Update-Prüfung robuster (10s Timeout, bessere Fehlerbehandlung)',
          },
        ],
      },
      {
        kind: 'fix',
        items: [
          {
            nl: 'Laatste take ontving geen algemene opmerking (page_note) — opgelost',
            en: 'Last take did not receive the general note (page_note) — fixed',
            de: 'Letzter Take erhielt keinen allgemeinen Hinweis (page_note) — behoben',
          },
          {
            nl: 'Sound Notes en Camera Notes naar dezelfde kolom worden nu samengevoegd met <strong>/</strong> i.p.v. overschreven',
            en: 'Sound Notes and Camera Notes going to the same column are now merged with <strong>/</strong> instead of overwritten',
            de: 'Sound Notes und Camera Notes in derselben Spalte werden jetzt mit <strong>/</strong> zusammengeführt statt überschrieben',
          },
          {
            nl: 'Tijdcode-noten in rapport verstoren de rating niet meer',
            en: 'Timecode notes in the report no longer interfere with the rating',
            de: 'Timecode-Notizen im Bericht stören die Bewertung nicht mehr',
          },
          {
            nl: 'Foutmelding bij geen internet is vriendelijker en verstoort opstarten niet meer',
            en: 'The no-internet error message is friendlier and no longer interferes with startup',
            de: 'Die Fehlermeldung ohne Internet ist freundlicher und stört den Start nicht mehr',
          },
        ],
      },
    ],
  },

  {
    version: 'v1.0',
    date: { nl: '25 mei 2026', en: '25 May 2026', de: '25. Mai 2026' },
    title: { nl: 'Eerste release', en: 'First release', de: 'Erste Veröffentlichung' },
    note: {
      nl: 'De eerste publieke versie van Continuity Bridge.',
      en: 'The first public version of Continuity Bridge.',
      de: 'Die erste öffentliche Version von Continuity Bridge.',
    },
    groups: [],
  },
];
