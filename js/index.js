// Food options with recipes
const foodOptions = [
    {
        name: "Empanadas",
        color: "#F4A261",
        recipe: {
            title: "Empanadas Salteñas de Carne",
            ingredients: [
                "Tapas para empanadas",
                "500 g de carne picada (nalga o cuadril)",
                "2 cebollas grandes",
                "1 papa",
                "1 huevo duro",
                "Aceitunas verdes",
                "Comino, pimentón, ají molido",
                "Sal y pimienta",
                "Aceite o grasa para freír"
            ],
            steps: [
                "Cocinar la papa cortada en cubitos hasta que esté tierna.",
                "Rehogar cebolla en aceite, agregar la carne y condimentar.",
                "Sumar la papa cocida, aceitunas picadas y huevo duro picado.",
                "Dejar enfriar el relleno.",
                "Rellenar las tapas, cerrar con repulgue y freír en aceite caliente o cocinar al horno a 200°C por 15-20 min."
            ]
        }
    },
    {
        name: "Asado",
        color: "#D62828",
        recipe: {
            title: "Asado Argentino Clásico",
            ingredients: [
                "Costillas de res, vacío o chorizo",
                "Sal gruesa",
                "Carbón o leña"
            ],
            steps: [
                "Encender el fuego con tiempo hasta tener brasas rojas.",
                "Colocar la carne con la grasa hacia abajo primero.",
                "Cocinar lentamente (1 a 2 horas según el corte).",
                "Dar vuelta una sola vez y salar.",
                "Servir con chimichurri o salsa criolla."
            ]
        }
    },
    {
        name: "Milanesas",
        color: "#E9C46A",
        recipe: {
            title: "Milanesas de Carne Clásicas",
            ingredients: [
                "Bifes de nalga o cuadrada",
                "Huevos",
                "Pan rallado",
                "Perejil y ajo picados",
                "Sal y pimienta",
                "Aceite para freír"
            ],
            steps: [
                "Batir huevos con ajo, perejil, sal y pimienta.",
                "Pasar los bifes por la mezcla de huevo y luego por pan rallado.",
                "Freír en aceite caliente hasta que estén doradas o cocinar al horno.",
                "Servir con papas fritas o puré."
            ]
        }
    },
    {
        name: "Lomito",
        color: "#F94144",
        recipe: {
            title: "Lomito Completo Argentino",
            ingredients: [
                "Pan tipo pebete o francés",
                "Bife de lomo o cuadril fino",
                "Jamón",
                "Queso",
                "Huevo frito",
                "Lechuga",
                "Tomate",
                "Mayonesa y chimichurri"
            ],
            steps: [
                "Cocinar el bife en plancha o sartén con un poco de sal.",
                "Freír un huevo a gusto.",
                "Tostar el pan y untarlo con mayonesa.",
                "Armar el sándwich con carne, jamón, queso, lechuga, tomate y huevo frito.",
                "Agregar chimichurri o salsa criolla y servir caliente."
            ]
        }
    },
    {
        name: "Choripán",
        color: "#6A4C93",
        recipe: {
            title: "Choripán con Chimichurri",
            ingredients: [
                "Chorizos parrilleros",
                "Pan francés o mignon",
                "Chimichurri (ajo, perejil, vinagre, aceite, ají molido)"
            ],
            steps: [
                "Cocinar los chorizos a la parrilla hasta que estén dorados.",
                "Cortar el pan al medio y colocar el chorizo.",
                "Agregar chimichurri o salsa criolla y servir caliente."
            ]
        }
    },
    {
        name: "Humita",
        color: "#F1C40F",
        recipe: {
            title: "Humita en Olla",
            ingredients: [
                "Choclos frescos",
                "Cebolla",
                "Pimientos",
                "Leche",
                "Manteca",
                "Sal, pimienta y azúcar"
            ],
            steps: [
                "Rallar los choclos o procesarlos.",
                "Rehogar cebolla y pimientos en manteca.",
                "Agregar el choclo rallado y la leche.",
                "Condimentar con sal, pimienta y una pizca de azúcar.",
                "Cocinar revolviendo hasta que espese (15-20 minutos)."
            ]
        }
    },
    {
        name: "Hamburguesas",
        color: "#E76F51",
        recipe: {
            title: "Hamburguesas Caseras Argentinas",
            ingredients: [
                "500 g de carne picada (mix de roast beef y nalga)",
                "Sal y pimienta",
                "Pan de hamburguesa",
                "Queso cheddar o cremoso",
                "Lechuga",
                "Tomate",
                "Cebolla",
                "Huevo frito (opcional)",
                "Papas fritas para acompañar"
            ],
            steps: [
                "Formar las hamburguesas y condimentar con sal y pimienta.",
                "Cocinarlas en plancha o parrilla por ambos lados.",
                "Agregar queso sobre la carne caliente para que se derrita.",
                "Tostar los panes y armar con lechuga, tomate y cebolla.",
                "Servir con huevo frito y papas fritas al costado."
            ]
        }
    },
    {
        name: "Matambre a la Pizza",
        color: "#FF6B6B",
        recipe: {
            title: "Matambre a la Pizza",
            ingredients: [
                "Matambre de vaca",
                "Salsa de tomate",
                "Mozzarella",
                "Jamón",
                "Orégano y aceitunas"
            ],
            steps: [
                "Hervir el matambre en agua con sal por 45 minutos.",
                "Colocarlo en una bandeja y cubrir con salsa, jamón y queso.",
                "Agregar orégano y aceitunas.",
                "Gratinar al horno hasta que el queso se derrita."
            ]
        }
    },
    {
        name: "Tarta Pascualina",
        color: "#81B29A",
        recipe: {
            title: "Tarta Pascualina de Espinaca y Huevo",
            ingredients: [
                "Tapas para tarta",
                "Espinaca o acelga cocida",
                "Cebolla",
                "Queso rallado",
                "Huevos",
                "Sal, pimienta y nuez moscada"
            ],
            steps: [
                "Rehogar cebolla y agregar la espinaca cocida.",
                "Mezclar con queso y condimentos.",
                "Forrar el molde con una tapa, colocar el relleno y hacer huecos para los huevos.",
                "Tapar con la otra masa y cerrar los bordes.",
                "Hornear a 180°C por 40 minutos."
            ]
        }
    },
    {
        name: "Pizza",
        color: "#F3722C",
        recipe: {
            title: "Pizza Argentina Clásica (al molde)",
            ingredients: [
                "500 g de harina 000",
                "25 g de levadura fresca",
                "300 ml de agua tibia",
                "1 cda de aceite de oliva",
                "1 cdita de sal",
                "Salsa de tomate",
                "Mozzarella",
                "Orégano y aceitunas verdes"
            ],
            steps: [
                "Disolver la levadura en agua tibia y dejar espumar.",
                "Mezclar con harina, sal y aceite hasta formar una masa.",
                "Dejar leudar 1 hora.",
                "Estirar y colocar en fuente aceitada.",
                "Cubrir con salsa de tomate y hornear 10 min a 200°C.",
                "Agregar mozzarella, orégano y aceitunas.",
                "Hornear hasta que el queso se derrita y el borde esté dorado."
            ]
        }
    },
    {
        name: "Ñoquis",
        color: "#F6BD60",
        recipe: {
            title: "Ñoquis Caseros",
            ingredients: [
                "500 g de papa cocida",
                "200 g de harina",
                "1 huevo",
                "Sal",
                "Salsa de tomate y queso rallado para servir"
            ],
            steps: [
                "Hacer un puré con las papas cocidas.",
                "Agregar huevo, sal y harina hasta formar una masa suave.",
                "Formar cilindros y cortar los ñoquis.",
                "Hervir en agua con sal hasta que floten.",
                "Servir con salsa de tomate y queso rallado."
            ]
        }
    },
    {
        name: "Ravioles",
        color: "#F28C28",
        recipe: {
            title: "Ravioles Rellenos de Ricota",
            ingredients: [
                "Masa para pasta fresca",
                "Ricota",
                "Espinaca cocida",
                "Sal, pimienta y nuez moscada",
                "Salsa de tomate"
            ],
            steps: [
                "Mezclar ricota con espinaca y condimentos.",
                "Estirar la masa y cortar círculos o cuadrados.",
                "Rellenar con la mezcla y cerrar los ravioles.",
                "Hervir en agua con sal hasta que suban a la superficie.",
                "Servir con salsa de tomate."
            ]
        }
    },
    {
        name: "Fideos",
        color: "#FFD166",
        recipe: {
            title: "Fideos con Tuco",
            ingredients: [
                "Fideos secos o frescos",
                "Salsa de tomate casera",
                "Aceite de oliva",
                "Ajo y cebolla",
                "Sal, pimienta y orégano",
                "Queso rallado"
            ],
            steps: [
                "Cocinar los fideos según instrucciones del paquete.",
                "Rehogar ajo y cebolla, agregar salsa de tomate y condimentar.",
                "Mezclar los fideos con la salsa.",
                "Servir caliente con queso rallado."
            ]
        }
    },
    {
        name: "Pollo con Papas",
        color: "#FFADAD",
        recipe: {
            title: "Pollo al Horno con Papas",
            ingredients: [
                "1 pollo entero o en presas",
                "Papas cortadas en cubos",
                "Aceite de oliva",
                "Ajo, romero, sal y pimienta"
            ],
            steps: [
                "Precalentar horno a 200°C.",
                "Condimentar el pollo con sal, pimienta, ajo y romero.",
                "Colocar las papas en la bandeja y rociar con aceite.",
                "Hornear pollo y papas 45-60 min hasta que esté dorado y cocido.",
                "Servir caliente."
            ]
        }
    },
    {
        name: "Milanesas con Puré",
        color: "#E9C46A",
        recipe: {
            title: "Milanesas con Puré de Papas",
            ingredients: [
                "Milanesas de carne o pollo",
                "Papás",
                "Manteca y leche",
                "Sal y pimienta"
            ],
            steps: [
                "Freír las milanesas hasta dorarlas.",
                "Hervir las papas y hacer puré con manteca y leche.",
                "Servir las milanesas acompañadas del puré."
            ]
        }
    },
    {
        name: "Pastelitos",
        color: "#F1948A",
        recipe: {
            title: "Pastelitos Argentinos",
            ingredients: [
                "Masa de hojaldre",
                "Dulce de membrillo o batata",
                "Aceite para freír",
                "Azúcar impalpable"
            ],
            steps: [
                "Cortar la masa en rectángulos y colocar el dulce en el centro.",
                "Doblar y sellar los bordes con un tenedor.",
                "Freír en aceite caliente hasta dorar.",
                "Espolvorear con azúcar impalpable y servir."
            ]
        }
    }
];


let isSpinning = false;
let currentRotation = 0;
let selectedFood = null;

// Initialize the wheel
function initWheel() {
    const wheel = document.getElementById('wheel');
    wheel.innerHTML = '';

    const segmentAngle = 360 / foodOptions.length;

    foodOptions.forEach((food, index) => {
        const segment = document.createElement('div');
        segment.className = 'wheel-segment';
        segment.style.transform = `rotate(${index * segmentAngle}deg)`;

        const segmentInner = document.createElement('div');
        segmentInner.className = 'wheel-segment-inner';
        segmentInner.style.background = food.color;
        segmentInner.style.transform = `rotate(${segmentAngle / 2}deg) skewY(${90 - segmentAngle}deg)`;

        const segmentText = document.createElement('div');
        segmentText.className = 'wheel-segment-text';
        segmentText.textContent = food.name;

        segmentInner.appendChild(segmentText);
        segment.appendChild(segmentInner);
        wheel.appendChild(segment);
    });
}

// Spin the wheel
function spinWheel() {
    if (isSpinning) return;

    isSpinning = true;
    const spinButton = document.getElementById('spinButton');
    spinButton.disabled = true;

    // Hide previous result
    const resultContainer = document.getElementById('resultContainer');
    resultContainer.classList.remove('show');

    // Hide recipe button and container
    document.getElementById('recipeButton').style.display = 'none';
    document.getElementById('recipeContainer').classList.remove('show');

    // Calculate random spin
    const minSpins = 5;
    const maxSpins = 8;
    const spins = minSpins + Math.random() * (maxSpins - minSpins);
    const finalAngle = Math.random() * 360;
    const totalRotation = spins * 360 + finalAngle;

    currentRotation += totalRotation;

    const wheel = document.getElementById('wheel');
    wheel.style.transform = `rotate(${currentRotation}deg)`;

    // Calculate which segment won
    setTimeout(() => {
        const normalizedAngle = (360 - (currentRotation % 360) + 90) % 360;
        const segmentAngle = 360 / foodOptions.length;
        const winningIndex = Math.floor(normalizedAngle / segmentAngle);
        selectedFood = foodOptions[winningIndex];

        // Show result
        document.getElementById('resultText').textContent = selectedFood.name;
        resultContainer.classList.add('show');

        // Show recipe button
        document.getElementById('recipeButton').style.display = 'block';

        isSpinning = false;
        spinButton.disabled = false;
    }, 4000);
}

// Show recipe
function showRecipe() {
    if (!selectedFood) return;

    const recipeContainer = document.getElementById('recipeContainer');
    const recipeTitle = document.getElementById('recipeTitle');
    const recipeIngredients = document.getElementById('recipeIngredients');
    const recipeSteps = document.getElementById('recipeSteps');

    // Clear previous recipe
    recipeIngredients.innerHTML = '';
    recipeSteps.innerHTML = '';

    // Set recipe title
    recipeTitle.textContent = selectedFood.recipe.title;

    // Add ingredients
    selectedFood.recipe.ingredients.forEach(ingredient => {
        const li = document.createElement('li');
        li.textContent = ingredient;
        recipeIngredients.appendChild(li);
    });

    // Add steps
    selectedFood.recipe.steps.forEach(step => {
        const li = document.createElement('li');
        li.textContent = step;
        recipeSteps.appendChild(li);
    });

    // Show recipe container
    recipeContainer.classList.add('show');
}

// Reset the wheel
function resetWheel() {
    currentRotation = 0;
    const wheel = document.getElementById('wheel');
    wheel.style.transform = `rotate(0deg)`;

    const resultContainer = document.getElementById('resultContainer');
    resultContainer.classList.remove('show');

    document.getElementById('resultText').textContent = '';
    document.getElementById('recipeButton').style.display = 'none';
    document.getElementById('recipeContainer').classList.remove('show');

    selectedFood = null;
}

// Event listeners
document.getElementById('spinButton').addEventListener('click', spinWheel);
document.getElementById('resetButton').addEventListener('click', resetWheel);
document.getElementById('recipeButton').addEventListener('click', showRecipe);

// Initialize on load
window.addEventListener('load', initWheel);