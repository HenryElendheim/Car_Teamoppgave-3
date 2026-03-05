function eventHappens() {
    let html = "";
    let string = rng();
    friendResponse = "";
    encounterLore = "";
    if (string == 0) {
        encounterLore = "Du møter på en kompis på veien. Hvordan hilser du?"
        for (let i = 0; i < friendEncounter.length; i++) {
            html += /*HTML*/ `
            <button onclick="hilse(${i})">${friendEncounter[i]}</button>
            `;
        }
        html += /*HTML*/ `
        <br><br>
        <img class="eventImage" src="images/kompis.png" width:='150px' height='150px'>
        `;
    } else if (string == 1) {
        encounterLore = "Du finner en hæv med gamle bil deler. Hvilken velger du?"
        for (let i = 0; i < carParts.length; i++) {
            html += /*HTML*/ `
            <button onclick="addCarPart(${i})">${carParts[i]}</button>
            `;
        }
        html += /*HTML*/ `
        <br><br>
        <img class="eventImage" src="images/randomScrap.png" width:='150px' height='150px'>`;
    } else if (string == 2) {
        encounterLore = "En gamlis går i veien, og det er et ekkorn hvor du kan svinge for å unngå hun. Hvem treffer du?"
        for (let i = 0; i < randomEncounter.length; i++) {
            html += /*HTML*/ `
            <button onclick="swerve(${i})">${randomEncounter[i]}</button>
            `; //Ikke ferdig, kan velge mellom å treffe enten bestemor eller ekkorn.
        }
        html += /*HTML*/ `
        <br><br>
        <img class="eventImage" src="images/granny.png" width:='150px' height='150px'>
        <img class="eventImage" src="images/mort.png" width:='150px' height='150px'>
        `;
    }
    else {
        console.log("Nei");
    }
    eventRngNumber = rngTimer();
    valgView = html;
    updateView();
}

function timerFunc() {
    console.log("Seconds until random event: ", eventRngNumber)
    if (seconds >= eventRngNumber) {
        eventHappens();
        seconds = 0;
    }
}

function startInterval() {
    intervalVar = setInterval(() => {
        timerFunc()
        seconds++;
    }, 1000);
}
startInterval()

function stopInterval() {
    clearInterval(intervalVar);
}

function rng() {
    return Math.floor(Math.random() * 3);
}

function rngTimer() {
    return Math.floor(Math.random() * 10) +5;
}

