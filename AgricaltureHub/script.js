const navItems = document.getElementById("listItems");

const toggleNavItems = () => {
  navItems.classList.toggle("hidden");
}


const guidesData = [
  {
    id: 1,
    title: "Modern Rice Cultivation Techniques",
    image: "https://images.unsplash.com/photo-1536657464919-892534f60d6e?auto=format&fit=crop&q=80&w=800",
    cropType: "Grains",
    season: "Summer",
    method: "Organic",
    desc: "Step-by-step guide to organic rice farming with modern irrigation techniques.",
    instructions: "Prepare the land with organic compost, ensure consistent water level during early growth, and maintain strict weed control.",
    tips: "Use System of Rice Intensification (SRI) to reduce water consumption and increase yield.",
    bestPractices: "Rotate crops periodically to preserve soil health and prevent pest infestations."
  },
  {
    id: 2,
    title: "Winter Tomato Gardening",
    image: "https://images.unsplash.com/photo-1592841200221-a6898f307baa?auto=format&fit=crop&q=80&w=800",
    cropType: "Vegetables",
    season: "Winter",
    method: "Hydroponics",
    desc: "Learn how to maximize yield using indoor hydroponic systems during cold months.",
    instructions: "Set up a nutrient-film technique (NFT) hydroponic rig, balance pH levels between 5.5 and 6.5, and provide 12-14 hours of grow lighting.",
    tips: "Keep water temperatures around 18-21°C to optimize nutrient absorption.",
    bestPractices: "Monitor nutrient EC levels daily and clean reservoir pumps regularly to prevent clogging."
  },
  {
    id: 3,
    title: "Year-round Mango Farming",
    image: "https://images.unsplash.com/photo-1553279768-865429fa0078?auto=format&fit=crop&q=80&w=800",
    cropType: "Fruits",
    season: "All Season",
    method: "Traditional",
    desc: "Best practices for soil maintenance, pruning, and harvesting sweet mangos.",
    instructions: "Plant in deep, well-draining soil, prune dead branches post-harvest, and apply organic manure before the monsoon season.",
    tips: "Avoid overwatering during the flowering stage to prevent flower drop.",
    bestPractices: "Perform canopy management annually to ensure sunlight reaches the inner fruit branches."
  },
  {
    id: 4,
    title: "Organic Wheat Production",
    image: "https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?auto=format&fit=crop&q=80&w=800",
    cropType: "Grains",
    season: "Winter",
    method: "Organic",
    desc: "High-yield strategies for disease-resistant organic wheat farming.",
    instructions: "Sow certified organic seeds in finely tilled soil, apply neem cake for pest deterrence, and irrigate at critical growth stages.",
    tips: "Sow early in the winter season to minimize rust disease risks.",
    bestPractices: "Practice seed treatment with bio-fertilizers like Azotobacter before sowing."
  },
  {
    id: 5,
    title: "Greenhouse Cucumber Farming",
    image: "https://images.unsplash.com/photo-1449300079323-02e209d9d3a6?auto=format&fit=crop&q=80&w=800",
    cropType: "Vegetables",
    season: "Spring",
    method: "Greenhouse",
    desc: "Controlled climate techniques for growing crisp and pest-free cucumbers.",
    instructions: "Maintain greenhouse humidity around 70-80%, train vines up vertical trellises, and prune lateral shoots regularly.",
    tips: "Use drip irrigation to deliver moisture directly to roots without wetting leaves.",
    bestPractices: "Introduce beneficial insects like ladybugs for natural biocontrol of aphids."
  },
  {
    id: 6,
    title: "Commercial Strawberry Cultivation",
    image: "https://images.unsplash.com/photo-1464965911861-746a04b4bca6?auto=format&fit=crop&q=80&w=800",
    cropType: "Fruits",
    season: "Winter",
    method: "Drip Irrigation",
    desc: "Guide to raised-bed strawberry farming for high yields and premium market value.",
    instructions: "Plant in raised beds covered with black plastic mulch, install drip tape underneath, and maintain soil pH between 5.8 and 6.2.",
    tips: "Remove early blossoms during the first few weeks to allow strong root development.",
    bestPractices: "Harvest early in the morning when fruits are cool to extend post-harvest shelf life."
  }
];


const shoWingGuideConainer = document.getElementById("showing-guide-grid");
const filterGuides = () => {
  const selectedCropType = document.getElementById("cropTypeFilter").value;
  const selecteSeason = document.getElementById("seasonFilter").value 
  const selectedMethod = document.getElementById("methodFilter").value ;
  

  const filterData = guidesData.filter((item) => {
    const matchCrop = selectedCropType == "all" || selectedCropType == item.cropType;
    const matcSeason = selecteSeason == "all" || selecteSeason == item.season;
    const matchMethod = selectedMethod == "all" || selectedMethod == item.method;
    return matchCrop && matcSeason && matchMethod;
  })
  shoWingGuideConainer.innerHTML = filterData.map(item => `<div class="bg-white rounded-xl p-5 border border-gray-100 shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between">
            <div>
            <div class="h-[200px] w-full"><img class="w-full h-full" src=${item.image} /></div>
              <div class="flex items-center gap-2 mb-3">
                <span class="bg-emerald-50 text-emerald-700 text-xs px-2.5 py-1 rounded-md font-semibold">${item.cropType}</span>
                <span class="bg-blue-50 text-blue-700 text-xs px-2.5 py-1 rounded-md font-semibold">${item.season}</span>
                <span class="bg-amber-50 text-amber-700 text-xs px-2.5 py-1 rounded-md font-semibold">${item.method}</span>
              </div>
              <h3 class="font-bold text-gray-800 text-lg mb-2">${item.title}</h3>
              <p class="text-gray-600 text-sm leading-relaxed mb-4">${item.desc}</p>
            </div>
            <button onclick="modalToggle(${item.id})" class="w-full py-2 bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-medium rounded-lg transition-colors">
              Read Guide
            </button>
          </div>`).join("");
}

//Modal Container
const modalContainer = document.getElementById("guideModal");
const modalContent = document.getElementById("modalContent");
const modalToggle = (id) => {
  const singleGuide = guidesData.find(item => item.id === id);
  if (!singleGuide) return;

  
  

  modalContent.innerHTML = `
    <img src="${singleGuide.image}" alt="${singleGuide.title}" class="w-full h-48 object-cover rounded-xl mb-4" />
    
    <div class="flex items-center gap-2 mb-3">
      <span class="bg-emerald-50 text-emerald-700 text-xs px-2.5 py-1 rounded-md font-semibold">${singleGuide.cropType}</span>
      <span class="bg-blue-50 text-blue-700 text-xs px-2.5 py-1 rounded-md font-semibold">${singleGuide.season}</span>
      <span class="bg-amber-50 text-amber-700 text-xs px-2.5 py-1 rounded-md font-semibold">${singleGuide.method}</span>
    </div>

    <h2 class="text-2xl font-bold text-gray-800 mb-2">${singleGuide.title}</h2>
    <p class="text-gray-600 text-sm mb-4 leading-relaxed">${singleGuide.desc}</p>

    <div class="space-y-3 text-sm border-t pt-4">
      <div>
        <h4 class="font-bold text-emerald-700">📋 Instructions:</h4>
        <p class="text-gray-600">${singleGuide.instructions}</p>
      </div>
      <div>
        <h4 class="font-bold text-amber-600">💡 Quick Tips:</h4>
        <p class="text-gray-600">${singleGuide.tips}</p>
      </div>
      <div>
        <h4 class="font-bold text-blue-600">🌟 Best Practices:</h4>
        <p class="text-gray-600">${singleGuide.bestPractices}</p>
      </div>
    </div>
  `;

  modalContainer.classList.remove("hidden");
};

const closeModal = () => {
  modalContainer.classList.add("hidden");
};
if(shoWingGuideConainer){
  filterGuides()
}


//Filter By Category Section For Crop Details Page

const cropsContainer = document.getElementById("cropsContainer");


function filterCrop(crop="all"){
 
  const filteredCrops = crop === "all" 
    ? guidesData 
    : guidesData.filter(item => item.cropType === crop);

  cropsContainer.innerHTML = filteredCrops.map(item => `<div class="bg-white rounded-xl p-5 border border-gray-100 shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between">
            <div>
            <div class="h-[200px] w-full"><img class="w-full h-full" src=${item.image} /></div>
              <div class="flex items-center gap-2 mb-3">
                <span class="bg-emerald-50 text-emerald-700 text-xs px-2.5 py-1 rounded-md font-semibold">${item.cropType}</span>
                <span class="bg-blue-50 text-blue-700 text-xs px-2.5 py-1 rounded-md font-semibold">${item.season}</span>
                <span class="bg-amber-50 text-amber-700 text-xs px-2.5 py-1 rounded-md font-semibold">${item.method}</span>
              </div>
              <h3 class="font-bold text-gray-800 text-lg mb-2">${item.title}</h3>
              <p class="text-gray-600 text-sm leading-relaxed mb-4">${item.desc}</p>
            </div>
            <button onclick="modalToggle(${item.id})" class="w-full py-2 bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-medium rounded-lg transition-colors">
              Read Guide
            </button>
          </div>`).join("");
}
filterCrop();