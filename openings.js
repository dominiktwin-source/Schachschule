// Eröffnungen: Züge in SAN; notes[i] erklärt den Zug mit Index i (0 = erster Halbzug)
export const OPENINGS = [
  {
    id: 'italienisch', name: 'Italienische Partie', side: 'w', eco: 'C50–C54',
    idea: 'Schnelle Entwicklung, Läufer zielt auf f7, ruhiger Aufbau mit c3 und d3 und spätem d4.',
    moves: ['e4','e5','Nf3','Nc6','Bc4','Bc5','c3','Nf6','d3','d6','O-O','O-O','Re1','a6','Bb3','Ba7'],
    notes: {
      0: 'Der Königsbauer besetzt das Zentrum und öffnet Linien für Dame und Läufer.',
      1: 'Schwarz hält spiegelbildlich dagegen.',
      2: 'Entwickelt eine Figur und greift sofort e5 an.',
      3: 'Der Springer deckt e5 – die natürlichste Antwort.',
      4: 'Der Läufer kommt auf die aktive Diagonale und zielt auf f7, den schwächsten Punkt im schwarzen Lager.',
      5: 'Schwarz stellt seinen Läufer ebenso aktiv auf: die „Giuoco Piano“.',
      6: 'Bereitet d4 vor und gibt dem Läufer auf c4 später einen Rückzug nach c2.',
      7: 'Schwarz entwickelt und greift e4 an.',
      8: 'Deckt e4 ruhig. Moderne Spieler bevorzugen diesen langsamen, soliden Plan.',
      9: 'Schwarz festigt e5 und öffnet die Diagonale für den c8-Läufer.',
      10: 'Erst den König in Sicherheit bringen, dann Pläne schmieden.',
      12: 'Der Turm geht auf die halboffene e-Linie und stützt den späteren Vorstoß d4.',
      13: 'Gibt dem Läufer ein Rückzugsfeld, falls Weiß mit b4 oder d4 kommt.',
      14: 'Vorbeugend: Der Läufer weicht einem ...Na5 oder ...d5 mit Tempo aus.',
      15: 'Der Läufer steht auf a7 sicher und zielt weiter auf f2.'
    }
  },
  {
    id: 'spanisch', name: 'Spanische Partie', side: 'w', eco: 'C60–C99',
    idea: 'Druck auf den Springer c6, der e5 verteidigt. Langfristiger Zentrumsdruck statt schneller Angriff.',
    moves: ['e4','e5','Nf3','Nc6','Bb5','a6','Ba4','Nf6','O-O','Be7','Re1','b5','Bb3','d6','c3','O-O','h3'],
    notes: {
      4: 'Der Läufer greift den Verteidiger von e5 an. Nicht sofort eine Drohung, aber dauerhafter Druck.',
      5: 'Die Morphy-Verteidigung: Schwarz stellt den Läufer zur Rede.',
      6: 'Weiß behält das Läuferpaar und den Druck auf c6.',
      7: 'Schwarz entwickelt und greift e4 an.',
      8: 'e4 ist indirekt gedeckt: Nach ...Sxe4 gewinnt Weiß den Bauern mit Te1 oder d4 zurück.',
      9: 'Ruhige Entwicklung, Vorbereitung der Rochade.',
      10: 'Deckt e4 endgültig – jetzt droht Lxc6 nebst Sxe5.',
      11: 'Vertreibt den Läufer und gewinnt Raum am Damenflügel.',
      13: 'Deckt e5 zusätzlich, öffnet den c8-Läufer.',
      14: 'Ein Rückzugsfeld für den Läufer (c2) und Vorbereitung von d4.',
      16: 'Verhindert ...Lg4, das den Springer f3 fesseln würde. Erst dann folgt d4.'
    }
  },
  {
    id: 'schottisch', name: 'Schottische Partie', side: 'w', eco: 'C44–C45',
    idea: 'Sofortiges Öffnen des Zentrums mit d4. Klare, offene Stellungen mit aktivem Figurenspiel.',
    moves: ['e4','e5','Nf3','Nc6','d4','exd4','Nxd4','Bc5','Be3','Qf6','c3','Nge7','Bc4','O-O','O-O'],
    notes: {
      4: 'Weiß öffnet sofort das Zentrum, statt mit Lc4 oder Lb5 zu manövrieren.',
      5: 'Schwarz muss schlagen, sonst verliert er Raum im Zentrum.',
      6: 'Der Springer steht im Zentrum ideal.',
      7: 'Schwarz greift den Springer an.',
      8: 'Deckt den Springer mit Entwicklung.',
      9: 'Schwarz baut Druck auf d4 und f2 auf.',
      10: 'Stützt den Springer d4 mit einem Bauern.',
      11: 'Der Springer geht nach e7, damit die Dame auf f6 nicht im Weg steht.',
      12: 'Aktive Entwicklung auf die starke Diagonale.'
    }
  },
  {
    id: 'fried-liver', name: 'Zweispringerspiel: Fegatello', side: 'w', eco: 'C57',
    idea: 'Ein scharfer Angriff auf f7, der zeigt, wie gefährlich ein offener König ist. Schwarz sollte 5...Na5 spielen – hier lernst du die Falle.',
    moves: ['e4','e5','Nf3','Nc6','Bc4','Nf6','Ng5','d5','exd5','Nxd5','Nxf7','Kxf7','Qf3+','Ke6','Nc3'],
    notes: {
      5: 'Das Zweispringerspiel: Schwarz greift e4 an, statt sich passiv zu verteidigen.',
      6: 'Weiß zieht den Springer ein zweites Mal und greift f7 doppelt an.',
      7: 'Die beste Antwort: Schwarz blockiert die Läuferdiagonale.',
      8: 'Weiß nimmt den Bauern.',
      9: 'Ein Fehler! Richtig ist 5...Sa5. Jetzt opfert Weiß.',
      10: 'Das Fegatello-Opfer: Weiß gibt den Springer, um den König herauszuziehen.',
      11: 'Schwarz nimmt an, der König steht jetzt offen.',
      12: 'Schach und Doppelangriff auf den Springer d5.',
      13: 'Der König muss den Springer decken und läuft ins Zentrum.',
      14: 'Weiß greift den gefesselten Springer weiter an. Der schwarze König bleibt dauerhaft in Gefahr.'
    }
  },
  {
    id: 'damengambit', name: 'Abgelehntes Damengambit', side: 'w', eco: 'D30–D69',
    idea: 'Weiß bietet den c-Bauern an, um das schwarze Zentrum zu schwächen. Solides Spiel, viel Raum für Weiß.',
    moves: ['d4','d5','c4','e6','Nc3','Nf6','Bg5','Be7','e3','O-O','Nf3','h6','Bh4','b6','cxd5','Nxd5'],
    notes: {
      0: 'Der Damenbauer ist gedeckt (durch die Dame) und kontrolliert e5 und c5.',
      2: 'Das Damengambit: Weiß greift d5 von der Seite an.',
      3: 'Schwarz lehnt ab und hält d5 stabil, schließt aber vorerst den c8-Läufer ein.',
      4: 'Erhöht den Druck auf d5.',
      6: 'Fesselt den Springer f6, der d5 verteidigt.',
      7: 'Hebt die Fesselung auf.',
      8: 'Öffnet den Läufer f1 und stützt d4.',
      11: 'Stellt den Läufer zur Rede.',
      12: 'Weiß hält die Fesselung aufrecht.',
      13: 'Bereitet ...Lb7 vor: Der Problemläufer c8 bekommt eine Diagonale (Tartakower-Variante).',
      14: 'Weiß klärt das Zentrum.'
    }
  },
  {
    id: 'london', name: 'Londoner System', side: 'w', eco: 'D02',
    idea: 'Ein Aufbau, den du fast gegen alles spielen kannst: d4, Lf4, e3, Sf3, c3, Ld3. Wenig Theorie, solide Struktur.',
    moves: ['d4','d5','Bf4','Nf6','e3','e6','Nf3','c5','c3','Nc6','Nbd2','Bd6','Bg3','O-O','Bd3'],
    notes: {
      2: 'Der Läufer kommt heraus, bevor e3 die Diagonale schließt – das Herzstück des Londoners.',
      4: 'Baut die Bauernkette auf und öffnet den Läufer f1.',
      6: 'Natürliche Entwicklung.',
      7: 'Schwarz greift d4 an – der typische Plan gegen das London.',
      8: 'Die Pyramide c3-d4-e3 steht felsenfest.',
      10: 'Der Springer geht nach d2, damit der Bauer c3 nicht blockiert wird.',
      11: 'Schwarz bietet den Läufertausch an.',
      12: 'Weiß weicht aus und behält die gute Diagonale.',
      14: 'Der Läufer zielt auf h7 – mit Se5 und Df3 entsteht oft ein Königsangriff.'
    }
  },
  {
    id: 'englisch', name: 'Englische Eröffnung', side: 'w', eco: 'A20–A29',
    idea: 'Weiß kontrolliert d5 von der Seite und spielt eine Art „umgekehrtes Sizilianisch“ mit einem Tempo mehr.',
    moves: ['c4','e5','Nc3','Nf6','g3','d5','cxd5','Nxd5','Bg2','Nb6','Nf3','Nc6','O-O','Be7'],
    notes: {
      0: 'Flankenangriff auf das Feld d5.',
      1: 'Schwarz besetzt das Zentrum.',
      4: 'Bereitet das Fianchetto vor: Der Läufer auf g2 wird zur stärksten Figur.',
      5: 'Schwarz spielt ein umgekehrtes Drachen-Sizilianisch.',
      6: 'Weiß tauscht den Flügelbauern gegen einen Zentrumsbauern.',
      8: 'Der Läufer drückt auf die lange Diagonale bis b7.',
      9: 'Der Springer weicht dem Druck aus.'
    }
  },
  {
    id: 'sizilianisch', name: 'Sizilianisch: Najdorf', side: 'b', eco: 'B90',
    idea: 'Schwarz kämpft asymmetrisch um d4. Das flexible ...a6 verhindert Sb5 und bereitet ...e5 oder ...b5 vor.',
    moves: ['e4','c5','Nf3','d6','d4','cxd4','Nxd4','Nf6','Nc3','a6','Be3','e5','Nb3','Be6','f3','Be7'],
    notes: {
      1: 'Die Sizilianische Verteidigung: Schwarz kämpft mit einem Flügelbauern um d4.',
      3: 'Kontrolliert e5, öffnet den Läufer c8.',
      5: 'Schwarz tauscht einen Flügelbauern gegen einen Zentrumsbauern – langfristig ein Vorteil.',
      7: 'Greift e4 an und zwingt Weiß, Sc3 zu spielen.',
      9: 'Der Najdorf-Zug: verhindert Sb5 und Lb5 und bereitet ...e5 vor.',
      11: 'Vertreibt den Springer aus dem Zentrum. Das Loch auf d5 ist der Preis.',
      13: 'Der Läufer kontrolliert d5 – das wichtigste Feld der Stellung.',
      15: 'Schwarz entwickelt und rochiert bald kurz.'
    }
  },
  {
    id: 'franzoesisch', name: 'Französisch: Vorstoßvariante', side: 'b', eco: 'C02',
    idea: 'Schwarz greift die weiße Bauernkette an ihrer Basis an: ...c5 und ...Db6 gegen d4.',
    moves: ['e4','e6','d4','d5','e5','c5','c3','Nc6','Nf3','Qb6','a3','c4','Nbd2','Na5'],
    notes: {
      1: 'Die Französische Verteidigung bereitet ...d5 vor.',
      3: 'Schwarz greift e4 an.',
      4: 'Weiß gewinnt Raum. Die Kette d4–e5 schneidet den schwarzen Königsflügel ab.',
      5: 'Angriff auf die Basis der Kette – die wichtigste Regel gegen Bauernketten.',
      7: 'Mehr Druck auf d4.',
      9: 'Die Dame greift d4 und b2 an.',
      10: 'Weiß plant b4, um Raum zu gewinnen.',
      11: 'Schwarz schließt den Damenflügel und verhindert b4 mit Tempo.',
      13: 'Der Springer zielt auf b3 – ein starkes Feld im weißen Lager.'
    }
  },
  {
    id: 'carokann', name: 'Caro-Kann: Klassisch', side: 'b', eco: 'B18–B19',
    idea: 'Sehr solide: Schwarz unterstützt ...d5 mit ...c6 und entwickelt den Damenläufer vor ...e6.',
    moves: ['e4','c6','d4','d5','Nc3','dxe4','Nxe4','Bf5','Ng3','Bg6','h4','h6','Nf3','Nd7','h5','Bh7'],
    notes: {
      1: 'Bereitet ...d5 vor, ohne den Läufer c8 einzusperren.',
      3: 'Schwarz greift das Zentrum an.',
      5: 'Schwarz gibt das Zentrum auf, aber nicht die Solidität.',
      7: 'Der Läufer kommt aktiv heraus – der große Vorteil gegenüber Französisch.',
      8: 'Weiß gewinnt ein Tempo durch den Angriff auf den Läufer.',
      10: 'Droht h5 mit Läuferfang. Schwarz muss reagieren.',
      11: 'Gibt dem Läufer das Feld h7.',
      13: 'Bereitet ...Sgf6 vor, ohne einen Damentausch auf d1 zuzulassen.',
      15: 'Der Läufer zieht sich zurück und bleibt auf der Diagonale b1–h7.'
    }
  },
  {
    id: 'skandinavisch', name: 'Skandinavische Verteidigung', side: 'b', eco: 'B01',
    idea: 'Schwarz greift e4 sofort an. Die Dame kommt früh heraus, steht aber auf a5 sicher und aktiv.',
    moves: ['e4','d5','exd5','Qxd5','Nc3','Qa5','d4','Nf6','Nf3','Bf5','Bc4','e6','Bd2','c6'],
    notes: {
      1: 'Sofortiger Angriff auf e4.',
      3: 'Die Dame schlägt zurück – Weiß wird mit Tempo angreifen.',
      5: 'Die Dame geht auf a5: Sie fesselt den Springer c3, wenn der d-Bauer zieht.',
      7: 'Normale Entwicklung.',
      9: 'Der Läufer kommt vor ...e6 heraus.',
      11: 'Schwarz baut eine sichere Bauernstruktur.',
      13: 'Gibt der Dame ein Rückzugsfeld auf c7 und festigt d5.'
    }
  },
  {
    id: 'koenigsindisch', name: 'Königsindische Verteidigung', side: 'b', eco: 'E90–E99',
    idea: 'Schwarz überlässt Weiß zunächst das Zentrum und greift es später mit ...e5 an. Danach folgt oft ein Angriff am Königsflügel.',
    moves: ['d4','Nf6','c4','g6','Nc3','Bg7','e4','d6','Nf3','O-O','Be2','e5','O-O','Nc6','d5','Ne7'],
    notes: {
      1: 'Ein flexibler Entwicklungszug, der e4 verhindert.',
      3: 'Vorbereitung des Fianchettos.',
      5: 'Der Läufer auf g7 drückt auf die lange Diagonale.',
      7: 'Schwarz verzichtet auf ...d5 und plant ...e5.',
      9: 'Erst rochieren, dann im Zentrum angreifen.',
      11: 'Der typische Gegenstoß im Zentrum.',
      13: 'Mehr Druck auf d4.',
      14: 'Weiß schließt das Zentrum. Jetzt greift Weiß am Damenflügel an, Schwarz am Königsflügel.',
      15: 'Der Springer geht Richtung Königsflügel, um ...f5 zu unterstützen.'
    }
  },
  {
    id: 'slawisch', name: 'Slawische Verteidigung', side: 'b', eco: 'D10–D19',
    idea: 'Schwarz hält d5 mit ...c6 und kann den Damenläufer aktiv entwickeln.',
    moves: ['d4','d5','c4','c6','Nf3','Nf6','Nc3','dxc4','a4','Bf5','e3','e6','Bxc4','Bb4','O-O','O-O'],
    notes: {
      3: 'Stützt d5, ohne den c8-Läufer einzuschließen.',
      7: 'Jetzt nimmt Schwarz den Bauern: Weiß muss Zeit für den Rückgewinn aufwenden.',
      8: 'Verhindert ...b5, mit dem Schwarz den Bauern halten würde.',
      9: 'Der Läufer kommt vor ...e6 heraus.',
      11: 'Öffnet den Läufer f8.',
      13: 'Fesselt den Springer c3 und kontrolliert e4.'
    }
  },
  {
    id: 'nimzo', name: 'Nimzo-Indische Verteidigung', side: 'b', eco: 'E20–E59',
    idea: 'Schwarz fesselt den Springer c3, um e4 zu verhindern. Oft gibt Schwarz das Läuferpaar für eine schlechtere weiße Bauernstruktur.',
    moves: ['d4','Nf6','c4','e6','Nc3','Bb4','e3','O-O','Bd3','d5','Nf3','c5','O-O','Nc6'],
    notes: {
      5: 'Die Fesselung verhindert e4, weil der Springer e4 nicht mehr deckt.',
      7: 'Erst die Rochade, dann entscheidet Schwarz über die Struktur.',
      9: 'Schwarz besetzt das Zentrum.',
      11: 'Greift d4 an.',
      13: 'Mehr Druck auf d4.'
    }
  }
];

// Endspiel-Training
export const ENDGAMES = [
  { id: 'dame', name: 'Damenmatt', fen: '8/8/8/4k3/8/8/8/3QK3 w - - 0 1', goal: 'mate',
    tip: 'Drücke den König mit der Dame an den Rand (Springerabstand halten!), dann hole deinen König zur Hilfe. Achte auf Patt.' },
  { id: 'turm', name: 'Turmmatt', fen: '8/8/8/4k3/8/8/8/R3K3 w - - 0 1', goal: 'mate',
    tip: 'Der Turm schneidet den König ab, dein König stellt die Opposition her. Dann Schach geben – Reihe für Reihe.' },
  { id: 'zweitürme', name: 'Treppenmatt mit zwei Türmen', fen: '8/8/3k4/8/8/8/4K3/R6R w - - 0 1', goal: 'mate',
    tip: 'Ein Turm sperrt eine Reihe, der andere gibt Schach. Abwechselnd ziehen – wie eine Treppe.' },
  { id: 'laeufer', name: 'Matt mit zwei Läufern', fen: '8/8/8/4k3/8/8/8/2B1KB2 w - - 0 1', goal: 'mate',
    tip: 'Die Läufer nebeneinander bilden eine Mauer. Treibe den König in eine Ecke; dein König muss mithelfen.' },
  { id: 'opposition', name: 'Bauernendspiel: Opposition', fen: '4k3/8/8/8/8/4K3/4P3/8 w - - 0 1', goal: 'promote',
    tip: 'Der König geht vor dem Bauern her. Gewinne die Opposition (Könige gegenüber, Gegner am Zug).' },
  { id: 'quadrat', name: 'Wettlauf: Regel des Quadrats', fen: '8/8/8/8/1P6/8/6k1/K7 w - - 0 1', goal: 'promote',
    tip: 'Erreicht der gegnerische König das Quadrat des Bauern nicht, läuft der Bauer allein durch.' },
  { id: 'lucena', name: 'Lucena-Stellung', fen: '1K1k4/1P6/8/8/8/8/r7/2R5 w - - 0 1', goal: 'promote',
    tip: 'Turm auf die 4. Reihe („Brückenbau“), dann mit dem König heraus. Der Turm schirmt später die Schachs ab.' },
  { id: 'dameturm', name: 'Dame gegen Turm', fen: '8/8/8/3k4/8/3r4/8/4K2Q w - - 0 1', goal: 'mate',
    tip: 'Schwierig! Trenne Turm und König, nutze Gabeln mit Schach, um den Turm zu gewinnen.' }
];
