let array = [];
let size = 8;

const visualizer = document.getElementById("visualizer");
const explain = document.getElementById("explain");
const definitionText = document.getElementById("definitionText");

const speedValue = document.getElementById("speedValue");
const sizeValue = document.getElementById("sizeValue");
const cmp = document.getElementById("cmp");
const swp = document.getElementById("swp");
const algorithm = document.getElementById("algorithm");

const algoTitle = document.getElementById("algoTitle");
const bestCase = document.getElementById("bestCase");
const avgCase = document.getElementById("avgCase");
const worstCase = document.getElementById("worstCase");
const spaceCase = document.getElementById("spaceCase");

let speed = 800;
let isPaused = false;
let comparisons = 0;
let swaps = 0;

function sleep(ms = speed) {
    return new Promise(resolve => {
        const check = () => {
            if (!isPaused) resolve();
            else setTimeout(check, 50);
        };
        setTimeout(check, ms);
    });
}

function changeSpeed(val) {
    speed = Number(val);
    speedValue.innerText = `${val} ms`;
}

function changeSize(val) {
    size = Number(val);
    sizeValue.innerText = val;
    generateArray();
}

function playSort() { isPaused = false; }
function pauseSort() { isPaused = true; }


function incCompare() {
    comparisons++;
    cmp.innerText = comparisons;
}

function incSwap() {
    swaps++;
    swp.innerText = swaps;
}

function liveCompare(i, j) {
    incCompare();
    explain.innerText = `Comparing ${array[i]} and ${array[j]}`;
}

function liveSwap(i, j) {
    incSwap();
    explain.innerText = `Swapping ${array[i]} and ${array[j]}`;
}


function generateArray() {
    array = [];
    comparisons = swaps = 0;
    cmp.innerText = swp.innerText = 0;
    visualizer.innerHTML = "";

    for (let i = 0; i < size; i++) {
        array.push(Math.floor(Math.random() * 50) + 10);
    }

    explain.innerText = "Generated a random array.";
    renderArray();
}


function renderArray(highlight = []) {
    visualizer.innerHTML = "";
    array.forEach((val, i) => {
        const bar = document.createElement("div");
        bar.className = "bar";
        bar.style.height = val * 5 + "px";
        bar.innerText = val;
        if (highlight.includes(i)) bar.classList.add("highlight");
        visualizer.appendChild(bar);
    });
}


async function startSort() {
    isPaused = false;

    if (algorithm.value === "bubble") await bubbleSort();
    if (algorithm.value === "selection") await selectionSort();
    if (algorithm.value === "insertion") await insertionSort();
    if (algorithm.value === "quick") await quickSort(0, array.length - 1);
    if (algorithm.value === "merge") await mergeSort(array);

    document.querySelectorAll(".bar").forEach(b => b.classList.add("sorted"));
    explain.innerText = "Sorting completed 🎉";
}




async function bubbleSort() {
    for (let i = 0; i < array.length; i++) {
        for (let j = 0; j < array.length - i - 1; j++) {
            liveCompare(j, j + 1);
            renderArray([j, j + 1]);
            await sleep();

            if (array[j] > array[j + 1]) {
                liveSwap(j, j + 1);
                [array[j], array[j + 1]] = [array[j + 1], array[j]];
                renderArray([j, j + 1]);
                await sleep();
            }
        }
    }
}


async function selectionSort() {
    for (let i = 0; i < array.length; i++) {
        let min = i;
        for (let j = i + 1; j < array.length; j++) {
            liveCompare(min, j);
            renderArray([min, j]);
            await sleep();

            if (array[j] < array[min]) min = j;
        }
        if (min !== i) {
            liveSwap(i, min);
            [array[i], array[min]] = [array[min], array[i]];
            renderArray([i, min]);
            await sleep();
        }
    }
}

async function insertionSort() {
    for (let i = 1; i < array.length; i++) {
        let key = array[i];
        let j = i - 1;
        explain.innerText = `Inserting ${key} into sorted part`;
        await sleep();

        while (j >= 0 && array[j] > key) {
            incCompare();
            incSwap();
            array[j + 1] = array[j];
            renderArray([j, j + 1]);
            j--;
            await sleep();
        }
        array[j + 1] = key;
        renderArray([j + 1]);
        await sleep();
    }
}


async function quickSort(low, high) {
    if (low >= high) return;

    let pivot = array[high];
    let i = low - 1;

    for (let j = low; j < high; j++) {
        liveCompare(j, high);
        renderArray([j, high]);
        await sleep();

        if (array[j] < pivot) {
            i++;
            liveSwap(i, j);
            [array[i], array[j]] = [array[j], array[i]];
            renderArray([i, j]);
            await sleep();
        }
    }

    liveSwap(i + 1, high);
    [array[i + 1], array[high]] = [array[high], array[i + 1]];
    renderArray([i + 1, high]);
    await sleep();

    await quickSort(low, i);
    await quickSort(i + 2, high);
}


async function mergeSort(arr) {
    if (arr.length <= 1) return arr;

    const mid = Math.floor(arr.length / 2);
    const left = await mergeSort(arr.slice(0, mid));
    const right = await mergeSort(arr.slice(mid));

    array = merge(left, right);
    renderArray();
    await sleep();
    return array;
}

function merge(l, r) {
    let res = [];
    while (l.length && r.length) {
        incCompare();
        incSwap();
        res.push(l[0] < r[0] ? l.shift() : r.shift());
    }
    return [...res, ...l, ...r];
}


const algoInfo = {
    bubble: {
        name: "Bubble Sort",
        definition: "Repeatedly compares adjacent elements and swaps them if they are in the wrong order.",
        best: "O(n)",
        avg: "O(n²)",
        worst: "O(n²)",
        space: "O(1)"
    },
    selection: {
        name: "Selection Sort",
        definition: "Selects the minimum element from the unsorted part and places it at the beginning.",
        best: "O(n²)",
        avg: "O(n²)",
        worst: "O(n²)",
        space: "O(1)"
    },
    insertion: {
        name: "Insertion Sort",
        definition: "Builds the sorted array one element at a time by inserting items correctly.",
        best: "O(n)",
        avg: "O(n²)",
        worst: "O(n²)",
        space: "O(1)"
    },
    quick: {
        name: "Quick Sort",
        definition: "Uses a pivot to partition the array into smaller and larger elements recursively.",
        best: "O(n log n)",
        avg: "O(n log n)",
        worst: "O(n²)",
        space: "O(log n)"
    },
    merge: {
        name: "Merge Sort",
        definition: "Divides the array into halves, sorts them, and merges the sorted halves.",
        best: "O(n log n)",
        avg: "O(n log n)",
        worst: "O(n log n)",
        space: "O(n)"
    }
};

algorithm.addEventListener("change", e => {
    const info = algoInfo[e.target.value];
    algoTitle.innerText = info.name;
    definitionText.innerText = info.definition;
    bestCase.innerText = info.best;
    avgCase.innerText = info.avg;
    worstCase.innerText = info.worst;
    spaceCase.innerText = info.space;
});
