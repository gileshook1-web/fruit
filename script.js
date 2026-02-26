const fruitForm = document.querySelector('#inputSection form');
const fruitlist = document.querySelector('#fruitsection ul')
const fruitNutrition = document.querySelector('#nutritionSection p')
const fruitImage = document.querySelector('#fruitImage');

fruitForm.addEventListener('submit', extractFruit)

function extractFruit(e) {
    e.preventDefault();
    fetchFruit(e.target.fruitInput.value);
    e.target.fruitInput.value = '';

}

let cal = 0;

function addFruit(fruit) {
    const li = document.createElement('li');
    li.textContent = fruit.name;
    
    li.dataset.calories = fruit.nutritions.calories;

    li.addEventListener('click', removeFruit)
    fruitlist.appendChild(li)

    cal += fruit.nutritions.calories;
    fruitNutrition.textContent = cal;
}
    
async function fetchFruit(fruit) {
    try {
    const resp = await fetch(`https://fruit-api-5v0j.onrender.com/fruits/${fruit}`)

    if (resp.ok) {
        const data = await resp.json()
        addFruit(data);
        fetchImage(fruit);
    } else {
        throw `Error: http status code ${resp.status}`;
    }
   }   catch (err) {
        console.log(err);
    }
}

function removeFruit(e) {
const calories = Number(e.target.dataset.calories);
cal -= calories;
fruitNutrition.textContent = cal;
e.target.remove();
}
async function fetchImage(fruit) {
    try {
        const resp = await fetch(
            `https://pixabay.com/api/?key=54809863-eeee499d528d0d373d80cdafb&q=${fruit}&image_type=photo`
        );

        const data = await resp.json();

        if (data.hits.length > 0) {
            fruitImage.src = data.hits[0].webformatURL;
            fruitImage.alt = fruit;
        }

    } catch (err) {
        console.log(err);
    }
}