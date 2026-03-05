function sellParts() {
    money += newValue;
    value = 0;
    newValue = 0;
    playerPickedUp.length = 0;
    updateShopView();
}

function buySound() {
    let price = 20;
    if (money >= price && isTurboOwned === false) {
        money -= price;
        coolMeter += 10;
        addedParts.push("Sound Pack")
        isTurboOwned = true;
        updateShopView()
    } else if (money < price) {
        return "Not enough funds";
    }
}

function buyTurbo() {
    let price = 30;
    if (money >= price && isSoundOwned === false) {
        money -= price;
        coolMeter += 30;
        addedParts.push("Turbo")
        isSoundOwned = true;
        updateShopView()
    } else if (money < price) {
        return "Not enough funds";
    }
}

function buyWunderbaum() {
    let price = 10;
    if (money >= price && isWunderbaumOwned === false) {
        money -= price;
        coolMeter += 5;
        addedParts.push("Wunderbaum")
        isWunderbaumOwned = true;
        updateShopView()
    } else if (money < price) {
        return "Not enough funds";
    }
}

function buyRims() {
    let price = 25;
    if (money >= price && isFelgerOwned === false) {
        money -= price;
        coolMeter += 25;
        addedParts.push("Felger")
        isFelgerOwned = true;
        updateShopView()
    } else if (money < price) {
        return "Not enough funds";
    }
}