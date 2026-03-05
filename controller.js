function swerve(index) {
    console.log(index)
    if (index == 0) { // bestemor
        coolMeter -= 10;
        bestemødreDrept++;
    } else if (index == 1) { // Ekkorn
        coolMeter -= 5
        ekkornDrept++;
    } else {
        swerveRisk();
    }
    valgView = "";
    encounterLore = "";
    updateView();
}

function swerveRisk() {
    let risk = rng();
    if (risk == 1) {
        coolMeter -= 5
        ekkornDrept++;
    } else {
        coolMeter += 5;
        swerveCount++;
    }
}

function addCarPart(index) {
    playerPickedUp.push(carParts[index]);
    console.log(playerPickedUp.length)
    for (let i = 0; i < playerPickedUp.length; i++) {
        value = i + 1;
        newValue = value * 10;
    }
    valgView = "";
    encounterLore = "";
    updateView();
}

function hilse(index) {
    let correct = rng();
    if (correct == index) {
        coolMeter += 10;
        console.log("Coolness:", coolMeter);
        kompisResponse();
    } else {
        kompisResponse();
        console.log("Coolness:", coolMeter);
        coolMeter -= 5;
    }
    console.log(correct)
    encounterLore = "";
    valgView = "";
    friendResponse = "";
    updateView()
}

function kompisResponse() {
    if (coolMeter >= 70) {
        friendResponse = coolResponse[rng()];
    } else if (coolMeter > 40 && coolMeter < 70) {
        friendResponse = aightResponse[rng()];
    } else {
        friendResponse = lameResponse[rng()];
    }
    updateView();
}

function backToHome() {
    startInterval();
    updateView();
}