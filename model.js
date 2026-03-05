const app = document.getElementById("app");

//Stats
let coolMeter = 15;
let maxCoolMeter = 100;
let money = 0;

let ekkornDrept = 0;
let bestemødreDrept = 0;
let swerveCount = 0;


// Timer
let seconds = 0;
let eventRngNumber = null;


//Encounter
let encounterLore = "";


//Arrays
let carParts = ["Spoiler", "Terninger", "Senkesett", "Sota ruter", "Sjalusi", "Wunderbaum i speilet", "Basskasse"];
let brokenParts = ["Punga dekk", "Sprekt bakrute", "Rådebank", "Knekt fjør", "Ødelagt AC"];
let friendEncounter = ["Yo, bro!", "As-salamu alaikum ", "Hva skjer, brusjan?"];
let randomEncounter = ["Bestemor", "Ekkorn", "Prøv å sving unna? (Høy risiko)"];

let playerPickedUp = []; //Skal være tom som standard


//responses
let friendResponse = "";
let coolResponse = ["Yo, bro!", "Sup homie?", "Wallah brosjan", "Wa alaikum salam"];
let aightResponse = ["Halla", "Yo", "Sup?", "Hva skjer'a?"];
let lameResponse = ["Jo, hei", "God dag", "Hei på deg!", "Hei!"];


//buttons
let btn = null;
let tekst = null;
let valgView = "";
let value = 0;
let newValue = value * 10;


//Shop / array
let shopStock = ["Turbo", "Sound Pack", "Wunderbaum", "Felger"];
let addedParts = []; // skal også være tom som standard


//Upgrades owned vars
let isTurboOwned = false;
let isSoundOwned = false;
let isWunderbaumOwned = false;
let isFelgerOwned = false;


//Interval
let intervalVar = null;