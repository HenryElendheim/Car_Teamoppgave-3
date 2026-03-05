updateView()
function updateView() {
    if (checkWin()) {
        if (coolMeter >= 100) {
            winView();
        } else {
            lossView();
        }
    } else {
        app.innerHTML = /*HTML*/ `
        <!-- 
        <button onclick="eventHappens('møttKompis')">Møt kompis</button>
        <button onclick="eventHappens('funnetBildel')">Finn bildel</button>
        <button onclick="eventHappens('randomEncounterHappens')">Random Encounter</button>
        -->
        <button onclick="updateShopView()">Shop</button>
        <p>Kulhet-o-meter: ${coolMeter}%</p>
        <p>Penger: ${money}kr</p>
        <p>Verdi av funnet deler: ${newValue}kr</p>
        <p>Du har drept ${bestemødreDrept} bestemødre</p>
        <p>Du har drept ${ekkornDrept} ekkorn</p>
        <p>Du har svinget unna ${swerveCount} ganger</p>
        <div>
        
        <img src="images/scrapheap.png" width:='150px' height='150px'>
            <p>${encounterLore}</p>
            <p>${friendResponse}</p>
            <p>${valgView}</p>
        </div>
    `;
    }
}

function updateShopView() {
    stopInterval();
    app.innerHTML = /*HTML*/ `
        <p>Penger: ${money}kr</p>
        <p>Verdi av funnet deler: ${newValue}kr</p>
        <p>Innhold i butikk: ${shopStock}</p>
        
        <div class="carParts">
            <button onclick="buyTurbo()"><img src="images/turbo.png" width:='70px' height='70px'>Kjøp Turbo - 30kr</button>
            <button onclick="buySound()"><img src="images/lydAnlegg.png" width:='70px' height='70px'>Kjøp Sound pack - 20kr</button>
            <button onclick="buyWunderbaum()"><img src="images/wunderbaum.png" width:='70px' height='70px'>Kjøp Wunderbaum - 10kr</button>
            <button onclick="buyRims()"><img src="images/felge.png" width:='70px' height='70px'>Kjøp kulere Felger - 25kr</button>
        </div>
        <br>
        <p>Dine monterte deler: ${addedParts}</p>
        <br>
        <button onclick="sellParts()">Selg alle deler</button>
        <button onclick="backToHome()">Back</button>
        `;
}

function winView() {
    app.innerHTML = /*HTML*/ `
    <p>Gratulerer, du vant! Kjempe bra, kompis!</p>
    <img src = "images/win.png">
    `;
}

function checkWin() {
    if (coolMeter >= 100) {
        stopInterval();
        return true;
    } else if (coolMeter < 0) {
        lossView();
        stopInterval();
        return true;
    }
    return false;
}

function lossView() {
    app.innerHTML = /*HTML*/ `
    <p>Ukult, kompis...
    <img src = "images/loss.png">`
}