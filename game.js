const $ = (id) => document.getElementById(id),
  box = $("game"),
  rand = (n) => Math.floor(Math.random() * n),
  pick = (a) => a[rand(a.length)];
const btn = (label, action) =>
  '<button onclick="' + action + '">' + label + "</button>";
function show(html) {
  box.innerHTML = html;
}
let timer, frame;
function stop() {
  clearInterval(timer);
  cancelAnimationFrame(frame);
  document.onkeyup = document.onkeydown = null;
}
function finish(title, details) {
  stop();
  show("<h2>" + title + "</h2>" + details + btn("Noch einmal", "start()"));
}
// Begriff, verbotene Wörter und alternatives Wort.
const cards = [
  ["Noah", "Arche Tiere Flut Regenbogen Taube", "Mose"],
  ["Mose", "Ägypten Gesetz Tafeln Meer Pharao", "Aaron"],
  ["David", "Goliath Schleuder König Stein Harfe", "Saul"],
  ["Jona", "Fisch Ninive Prophet Meer Schiff", "Noah"],
  ["Daniel", "Löwen Grube Babylon beten König", "Josef"],
  ["Josef", "Träume Brüder Ägypten Mantel Korn", "Benjamin"],
  ["Abraham", "Isaak Vater Sterne Sara Zelt", "Jakob"],
  ["Sara", "Abraham Mutter Isaak alt lachen", "Rebekka"],
  ["Petrus", "Hahn Fischer Fels Jesus verleugnen", "Andreas"],
  ["Paulus", "Briefe Damaskus Reise Apostel Rom", "Barnabas"],
  ["Maria", "Mutter Jesus Engel Krippe Josef", "Elisabeth"],
  ["Zachäus", "Baum Zöllner klein Jesus klettern", "Matthäus"],
  ["Simson", "Haare stark Delila Kraft Säulen", "Goliath"],
  ["Rut", "Noomi Ähren Feld Boas Moab", "Ester"],
  ["Salomo", "Weisheit Tempel König David Urteil", "David"],
  ["Jerusalem", "Stadt Tempel Israel Mauer Zion", "Bethlehem"],
  ["Bethlehem", "Geburt Jesus Stall Stern Stadt", "Nazareth"],
  ["Jericho", "Mauer Trompeten Stadt Josua fallen", "Jerusalem"],
  ["Jordan", "Fluss Taufe Wasser Israel Johannes", "Nil"],
  ["Sinai", "Berg Mose Gebote Wüste Tafeln", "Karmel"],
  ["Arche", "Noah Schiff Tiere Flut Holz", "Fischerboot"],
  ["Krippe", "Jesus Stall Weihnachten Heu Baby", "Wiege"],
  ["Kreuz", "Jesus Holz Tod Golgatha Balken", "Dornenkrone"],
  ["Regenbogen", "Farben Himmel Noah Bund Regen", "Stern"],
  ["Taube", "Vogel Frieden Ölzweig Noah Geist", "Rabe"],
  ["Schaf", "Hirte Wolle Herde verloren Tier", "Ziege"],
  ["Esel", "reiten Jesus Tier Jerusalem Ohren", "Kamel"],
  ["Schlange", "Eva Garten Frucht Baum Eden", "Drache"],
  ["Manna", "Brot Himmel Wüste Mose essen", "Wachteln"],
  ["Abendmahl", "Brot Wein Jesus Jünger Kelch", "Passah"],
  ["Taufe", "Wasser Johannes Jordan untertauchen Kirche", "Abendmahl"],
  ["Gebet", "Gott Hände falten Amen reden", "Segen"],
  ["Engel", "Flügel Himmel Bote Gabriel weiß", "Hirte"],
  ["Hirte", "Schafe Stab Herde Weide hüten", "Fischer"],
  ["Tempel", "Jerusalem Salomo Gott Haus Priester", "Synagoge"],
  ["Harfe", "David Musik Saiten spielen Instrument", "Posaune"],
  ["Steinschleuder", "David Goliath werfen Waffe treffen", "Bogen"],
  [
    "Turmbau zu Babel",
    "Sprachen hoch bauen Himmel Verwirrung",
    "Stadtmauer von Jericho",
  ],
  ["Fußwaschung", "Wasser Jesus Jünger Handtuch sauber", "Taufe"],
  ["Auferstehung", "Ostern Grab Jesus Tod leben", "Himmelfahrt"],
  ["Pfingsten", "Geist Feuer Sprachen Apostel Fest", "Ostern"],
  ["Weihnachten", "Jesus Geburt Dezember Krippe Fest", "Ostern"],
  ["Fischfang", "Netz Boot Petrus See Wasser", "Sturmstillung"],
  ["Sturmstillung", "Wind Wellen Jesus Boot schlafen", "Gang auf dem Wasser"],
  ["Sämann", "Samen Feld Boden wachsen säen", "Weinbauer"],
  [
    "Barmherziger Samariter",
    "helfen verletzt Straße Priester Räuber",
    "Verlorener Sohn",
  ],
  [
    "Verlorener Sohn",
    "Vater Erbe Schweine Bruder Rückkehr",
    "Verlorenes Schaf",
  ],
  ["Senfkorn", "klein wachsen Baum Gleichnis Glaube", "Weizenkorn"],
];
let players, spy, index, word, other, hidden;
function start() {
  show(
    '<label>Personen <select id="players">' +
      Array.from(
        { length: 10 },
        (_, i) => "<option>" + (i + 3) + "</option>",
      ).join("") +
      '</select></label><label>Modus <select id="kind"><option>Imposter</option><option>Undercover</option></select></label>' +
      btn("Rollen verteilen", "setup()"),
  );
}
function setup() {
  players = +$("players").value;
  spy = rand(players);
  index = 0;
  const c = pick(cards);
  word = c[0];
  other = $("kind").selectedIndex ? c[2] : "Du bist der Spion";
  pass();
}
function pass() {
  hidden = true;
  if (index === players) {
    show(
      "<h2>Person " +
        (1 + rand(players)) +
        " beginnt</h2><p>Gebt reihum einen Hinweis und diskutiert anschließend. Wer ist euer gemeinsamer Verdacht?</p>" +
        btn("Zur Abstimmung", "vote()"),
    );
    return;
  }
  show(
    "<h2>Person " +
      (index + 1) +
      "</h2><p>Schau allein auf das Display.</p>" +
      btn("Anzeigen", "reveal()"),
  );
}
function reveal() {
  hidden = false;
  show(
    "<p>Person " +
      (index + 1) +
      "</p><article><h2>" +
      (index === spy ? other : word) +
      "</h2></article>" +
      btn("Verbergen und weiter", "index++;pass()"),
  );
}
document.onvisibilitychange = () => {
  if (document.hidden && hidden === false) pass();
};
function vote() {
  show(
    "<h2>Wen wählt die Gruppe?</h2>" +
      Array.from({ length: players }, (_, i) =>
        btn("Person " + (i + 1), "result(" + i + ")"),
      ).join(""),
  );
}
function result(i) {
  finish(
    i === spy ? "Die Gruppe gewinnt!" : "Der Spion gewinnt!",
    "Person " +
      (spy + 1) +
      " war der Spion.<p>Gruppenwort · " +
      word +
      "</p>Spionkarte · " +
      other +
      "<br>",
  );
}
