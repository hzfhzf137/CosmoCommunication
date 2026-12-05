export const inkInventory = {
  prices: [
    { name: "Skyline yellow", value: "2,000" },
    { name: "Jingle", value: "1,900" },
  ],
  movements: [
    ["Previous ink", "3 black, 1 yellow, 1 magenta, 1 cyan"],
    ["16 Nov", "4 yellow, 4 magenta, 4 cyan"],
    ["21 Nov", "4 yellow"],
    ["24 Nov", "5 yellow, 3 black"],
    ["26 Nov", "2 magenta, 4 cyan"],
    ["1 Dec", "5 yellow, 3 black"],
    ["3 Dec", "8 yellow, 5 black, 5 magenta, 5 cyan"],
  ],
  totals: { Cyan: 7, Magenta: 9, Yellow: 11, Black: 8 },
  locations: [
    ["In store", "5 cyan, 6 magenta, 6 yellow, 5 black"],
    ["On 2 color", "1 magenta, 2 yellow, 1 black"],
    ["On 4 color", "2 cyan, 2 magenta, 3 yellow, 2 black"],
  ],
};

export const cleanerInventory = {
  movements: [
    ["Previous", "1 plate cleaner"],
    ["16 Nov", "2 AlcoBlue, 2 plate cleaner"],
    ["19 Nov", "4 liters mitti ka tail"],
    ["21 Nov", "2.5 liters mitti ka tail, 3 AlcoBlue"],
    ["26 Nov", "4 liters mitti ka tail, 2 AlcoBlue"],
    ["1 Dec", "3 liters mitti ka tail, 2 AlcoBlue, 5kg takiyavan"],
    ["4 Dec", "3 liters mitti ka tail, 2 benzole"],
  ],
  stock: [
    { name: "Plate cleaner", quantity: "3 bottles", rate: "650 / bottle", breakdown: "In store: 2 · 2 color: 1 · 4 color: 0" },
    { name: "AlcoBlue", quantity: "9 bottles", rate: "350 / bottle", breakdown: "In store: 1 · 2 color: 1 · 4 color: 1" },
    { name: "Mitti ka tail", quantity: "16.5 liters", rate: "500 / liter", breakdown: "2 color: 2.5 liters · 4 color: 1.5 liters" },
    { name: "Takiyavan", quantity: "5kg", rate: "200 / kg", breakdown: "Currently in store" },
  ],
};

export const laminationInventory = {
  movements: [
    ["Previous", "35 lamination reels, 2.5 glue drum"],
    ["4 Dec 2026", "4 lamination drum, 200 liter alcohol drum"],
  ],
};

export const alcoholInventory = {
  usage: [["4 Dec", "10.5 liters"]],
  current: "200 liter alcohol drum",
};

export const currentStock = {
  ink: [
    { name: "Cyan", unit: "units", store: 5, machine2: 0, machine4: 2 },
    { name: "Magenta", unit: "units", store: 6, machine2: 1, machine4: 2 },
    { name: "Yellow", unit: "units", store: 6, machine2: 2, machine4: 3 },
    { name: "Black", unit: "units", store: 5, machine2: 1, machine4: 2 },
  ],
  consumables: [
    { name: "Plate cleaner", unit: "bottles", store: 2, machine2: 1, machine4: 0 },
    { name: "AlcoBlue", unit: "bottles", store: 1, machine2: 1, machine4: 1 },
    { name: "Mitti ka tail", unit: "liters", store: 12.5, machine2: 2.5, machine4: 1.5 },
    { name: "Takiyavan", unit: "kg", store: 5, machine2: 0, machine4: 0 },
  ],
  finishing: [
    { name: "Lamination reels", unit: "reels", store: 35, machine2: 0, machine4: 0 },
    { name: "Glue", unit: "drums", store: 2.5, machine2: 0, machine4: 0 },
    { name: "Alcohol", unit: "liters", store: 200, machine2: 0, machine4: 0 },
  ],
};
