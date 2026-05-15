const carData = [
    {
        name: "Perodua Axia Auto",
        type: "hatchback",
        seats: 5,
        trans: "Auto",
        fuel: "Jimat",
        price: "80",
        img: "img/axia_lama.png"
    },
    {
        name: "Axia Baru (2024) Auto",
        type: "hatchback",
        seats: 5,
        trans: "Auto (D-CVT)",
        fuel: "EEV",
        price: "100",
        img: "img/axia_baru.png"
    },
    {
        name: "Perodua Bezza Auto",
        type: "sedan",
        seats: 5,
        trans: "Auto",
        fuel: "Sangat Jimat",
        price: "110",
        img: "img/bezza.png"
    },
    {
        name: "Alza SE / Advanced Auto",
        type: "mpv",
        seats: 7,
        trans: "Auto",
        fuel: "Sederhana",
        price: "150",
        img: "img/alza_se.png"
    },
    {
        name: "Alza Baru (2024) Auto",
        type: "mpv",
        seats: 7,
        trans: "Auto",
        fuel: "Modern",
        price: "180",
        img: "img/alza_baru.png"
    },
    {
        name: "Toyota Wish",
        type: "mpv",
        seats: 7,
        trans: "Auto",
        fuel: "Powerful",
        price: "200",
        img: "img/toyota_wish.png"
    },
    {
        name: "Hyundai Starex Auto",
        type: "mpv",
        seats: 11,
        trans: "Auto",
        fuel: "Diesel",
        price: "350",
        img: "img/starex.png"
    },
    {
        name: "Toyota Hiace Van",
        type: "mpv",
        seats: 10,
        trans: "Manual/Auto",
        fuel: "Diesel",
        price: "300",
        img: "img/van_hiace.png"
    }
];

function renderCars(filter = 'all') {
    const grid = document.getElementById('carGrid');
    grid.innerHTML = '';
    
    const filtered = filter === 'all' ? carData : carData.filter(car => car.type === filter);
    
    filtered.forEach(car => {
        const waMessage = encodeURIComponent(`Hi, saya ingin tempah kereta ${car.name}. Boleh bagi quotation?`);
        const waLink = `https://wa.me/60123456789?text=${waMessage}`;

        grid.innerHTML += `
            <div class="car-card bg-white rounded-3xl overflow-hidden border border-slate-100 shadow-sm hover:shadow-2xl transition-all duration-300 flex flex-col h-full">
                <div class="relative overflow-hidden group">
                    <img src="${car.img}" alt="${car.name}" class="w-full h-48 object-cover group-hover:scale-110 transition duration-500">
                    <div class="absolute top-4 right-4 bg-white/90 backdrop-blur px-3 py-1 rounded-full text-xs font-bold text-amber-600 shadow-sm">
                        RM${car.price}/HARI
                    </div>
                </div>
                <div class="p-6 flex-grow flex flex-col">
                    <h3 class="text-xl font-bold text-slate-900 mb-4">${car.name}</h3>
                    
                    <div class="grid grid-cols-2 gap-3 mb-6">
                        <div class="flex items-center gap-2 text-sm text-slate-500">
                            <i class="fas fa-users text-amber-500 w-4"></i> ${car.seats} Seats
                        </div>
                        <div class="flex items-center gap-2 text-sm text-slate-500">
                            <i class="fas fa-cog text-amber-500 w-4"></i> ${car.trans}
                        </div>
                        <div class="flex items-center gap-2 text-sm text-slate-500">
                            <i class="fas fa-gas-pump text-amber-500 w-4"></i> ${car.fuel}
                        </div>
                        <div class="flex items-center gap-2 text-sm text-slate-500">
                            <i class="fas fa-snowflake text-amber-500 w-4"></i> A/C Cold
                        </div>
                    </div>
                    
                    <a href="${waLink}" target="_blank" class="mt-auto w-full bg-slate-900 text-white py-3 rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-amber-500 transition group">
                        <i class="fab fa-whatsapp text-lg"></i>
                        Booking Sekarang
                    </a>
                </div>
            </div>
        `;
    });
}

function filterCars(event, type) {
    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.classList.remove('bg-amber-500', 'text-white', 'border-amber-500');
        btn.classList.add('border-slate-200');
    });
    event.target.classList.add('bg-amber-500', 'text-white', 'border-amber-500');
    event.target.classList.remove('border-slate-200');
    
    renderCars(type);
}

window.onload = () => {
    renderCars();
};
