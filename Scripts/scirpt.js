let thrivingList = [];
let strugglingList = [];
let currentStatus = 'all';

let total = document.getElementById('total');
let thrivingCount = document.getElementById('thriving-count');
let strugglingCount = document.getElementById('struggling-count');

const allCards = document.getElementById('allCards');

function calculateCount() {
    total.innerText = allCards.children.length;
    thrivingCount.innerText = thrivingList.length;
    strugglingCount.innerText = strugglingList.length;
}

calculateCount();

const mainContainer = document.querySelector('main');

const allFilterBtn = document.getElementById('all-filter-btn');
const thrivingFilterBtn = document.getElementById('thriving-filter-btn');
const strugglingFilterBtn = document.getElementById('struggling-filter-btn');
const filteredSection = document.getElementById('filtered-section');

function toggleStyle(id) {
    allFilterBtn.classList.remove('bg-black', 'text-white');
    thrivingFilterBtn.classList.remove('bg-black', 'text-white');
    strugglingFilterBtn.classList.remove('bg-black', 'text-white');

    allFilterBtn.classList.add('bg-gray-400', 'text-black');
    thrivingFilterBtn.classList.add('bg-gray-400', 'text-black');
    strugglingFilterBtn.classList.add('bg-gray-400', 'text-black');

    const selected = document.getElementById(id);
    currentStatus = id;

    selected.classList.add('bg-black', 'text-white');
    selected.classList.remove('bg-gray-400', 'text-black');

    if (id == 'thriving-filter-btn') {
        allCards.classList.add('hidden');
        filteredSection.classList.remove('hidden');
        renderThriving();
    } 
    else if (id == 'all-filter-btn') {
        allCards.classList.remove('hidden');
        filteredSection.classList.add('hidden');
    }
    else if (id == 'struggling-filter-btn') {
        allCards.classList.add('hidden');
        filteredSection.classList.remove('hidden');
        renderStruggling();
    }
    
}

mainContainer.addEventListener('click', function(event) {
    
    if (event.target.classList.contains('thrive-btn')) {
        const parentNode = event.target.closest('.card');
        const plantName = parentNode.querySelector('.plant-name').innerText;
        const latinName = parentNode.querySelector('.latin-name').innerText;
        const light = parentNode.querySelector('.light').innerText;
        const water = parentNode.querySelector('.water').innerText;
        const status = parentNode.querySelector('.status').innerText;
        const para = parentNode.querySelector('.para').innerText;
        parentNode.querySelector('.status').innerText = 'Thrive';
        

        const cardInfo = {
            plantName,
            latinName,
            light,
            water,
            status: "Thrive", 
            para
        };

        const plantExist = thrivingList.find(item => item.plantName == cardInfo.plantName);

        if (!plantExist) {
            thrivingList.push(cardInfo);
        }
        strugglingList = strugglingList.filter(item => item.plantName != cardInfo.plantName);

        calculateCount();
        if (currentStatus == 'thriving-filter-btn') {
            renderThriving();
        }
        
                                
    }
        
    else if (event.target.classList.contains('struggle-btn')) {
        const parentNode = event.target.closest('.card');
        const plantName = parentNode.querySelector('.plant-name').innerText;
        const latinName = parentNode.querySelector('.latin-name').innerText;
        const light = parentNode.querySelector('.light').innerText;
        const water = parentNode.querySelector('.water').innerText;
        const status = parentNode.querySelector('.status').innerText;
        const para = parentNode.querySelector('.para').innerText;
        parentNode.querySelector('.status').innerText = 'Struggle';

        const cardInfo = {
            plantName,
            latinName,
            light,
            water,
            status: "Struggle", 
            para
        };

        const plantExist = strugglingList.find(item => item.plantName == cardInfo.plantName);

        if (!plantExist) {
            strugglingList.push(cardInfo);
        }
        thrivingList = thrivingList.filter(item => item.plantName != cardInfo.plantName);

        calculateCount(); 
        if (currentStatus == 'struggling-filter-btn') {
            renderStruggling();
        }                    
        
    }
    

    else if (event.target.classList.contains('btn-delete')) {
        const parentNode = event.target.closest('.card');
        const status = parentNode.querySelector('.status').innerText;
        const plantName = parentNode.querySelector('.plant-name').innerText;

        parentNode.remove();

        if (status === 'Thrive') {
            thrivingList = thrivingList.filter(item => item.plantName !== plantName);
        }
        else if (status === 'Struggle') {
            strugglingList = strugglingList.filter(item => item.plantName !== plantName);
        }
        
        calculateCount();
    }
})



function renderThriving() {
    filteredSection.innerHTML = '';

    for (const thrive of thrivingList) {
        const div = document.createElement('div');
        div.className = 'card flex justify-between border p-5 rounded-sm mb-2';
        div.innerHTML = `
                <div class="space-y-5">
                    <div>
                        <h1 class="plant-name text-4xl font-bold">${thrive.plantName}</h1>
                        <p class="latin-name">Latin Name</p>
                    </div>
                    <div class="flex gap-2 items-center">
                        <p class="light bg-gray-200 px-4  rounded-sm">Bright Indicate</p>
                        <p class="water bg-gray-200 px-4  rounded-sm">Weekly</p>
                    </div>
                    <div>
                        <p class="status">${thrive.status}</p>
                    </div>
                    <div>
                        <p class="para">Lorem ipsum dolor, sit amet consectetu</p>
                    </div>
                    <div>
                        <button class="thrive-btn bg-green-200 rounded-sm px-4 py-1">Thrive</button>
                        <button class="struggle-btn bg-red-200 rounded-sm px-4 py-1">Struggle</button>
                    </div>

                </div>
                <div>
                    <button class="btn-delete bg-red-300 text-red-400 px-4 py2 rounded-sm">Delete</button>
                </div>
            `;
            filteredSection.appendChild(div);
    }

    
}
function renderStruggling() {
    filteredSection.innerHTML = '';

    for (const struggle of strugglingList) {
        const div = document.createElement('div');
        div.className = 'card flex justify-between border p-5 rounded-sm mb-2';
        div.innerHTML = `
                <div class="space-y-5">
                    <div>
                        <h1 class="plant-name text-4xl font-bold">${struggle.plantName}</h1>
                        <p class="latin-name">Latin Name</p>
                    </div>
                    <div class="flex gap-2 items-center">
                        <p class="light bg-gray-200 px-4  rounded-sm">Bright Indicate</p>
                        <p class="water bg-gray-200 px-4  rounded-sm">Weekly</p>
                    </div>
                    <div>
                        <p class="status">${struggle.status}</p>
                    </div>
                    <div>
                        <p class="para">Lorem ipsum dolor, sit amet consectetu</p>
                    </div>
                    <div>
                        <button class="thrive-btn bg-green-200 rounded-sm px-4 py-1">Thrive</button>
                        <button class="struggle-btn bg-red-200 rounded-sm px-4 py-1">Struggle</button>
                    </div>

                </div>
                <div>
                    <button class="btn-delete bg-red-300 text-red-400 px-4 py2 rounded-sm">Delete</button>
                </div>
            `;
            filteredSection.appendChild(div);
    }

    
}

