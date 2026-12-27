const addFishBTN = document.getElementById("Fish-btn")
const addAppleBTN = document.getElementById("Apple-btn")
const addEggBTN = document.getElementById("Egg-btn")

const CardDiv = document.getElementById("CardDiv")

addFishBTN.onclick = () => {
    CardDiv.innerHTML += `
        <div class="col">
        <div class="card h-100 text-center">
        <img src="./icons/Food_C205-128.png" class="mx-auto mt-4" style="max-width: 128px;" alt="Fish">
        <div class="card-body">
        <h5 class="card-title">Fish</h5>
        </div>
        </div>
        </div>`
}
addAppleBTN.onclick = () => {
    CardDiv.innerHTML += `
        <div class="col">
        <div class="card h-100 text-center">
        <img src="./icons/Food_C240-128.png" class="mx-auto mt-4" style="max-width: 128px;" alt="Apple">
        <div class="card-body">
        <h5 class="card-title">Apple</h5>
        </div>
        </div>
        </div>`
}
addEggBTN.onclick = () => {
    console.log("button clicked from JS");
    CardDiv.innerHTML += `
        <div class="col">
        <div class="card h-100 text-center">
        <img src="./icons/Food_C203-128.png" class="mx-auto mt-4" style="max-width: 128px;" alt="Eggs">
        <div class="card-body">
        <h5 class="card-title">Eggs</h5>
        </div>
        </div>
        </div>`
}
