
// 景点数据
const attractionsData = [
    {
        id: 1,
        name: "西湖风景区",
        location: "杭州",
        price: "¥120",
        rating: 4.8,
        image: "https://picsum.photos/300/200?random=4",
        description: "中国著名的风景名胜区，以湖光山色和众多的名胜古迹而闻名"
    },
    {
        id: 2,
        name: "长城八达岭",
        location: "北京",
        price: "¥45",
        rating: 4.9,
        image: "https://picsum.photos/300/200?random=5",
        description: "世界文化遗产，中国古代伟大的防御工程"
    },
    {
        id: 3,
        name: "张家界国家森林公园",
        location: "湖南",
        price: "¥258",
        rating: 4.7,
        image: "https://picsum.photos/300/200?random=6",
        description: "以奇特的石英砂岩峰林地貌著称的世界地质公园"
    },
    {
        id: 4,
        name: "九寨沟风景区",
        location: "四川",
        price: "¥169",
        rating: 4.9,
        image: "https://picsum.photos/300/200?random=7",
        description: "世界自然遗产，以翠海、叠瀑、彩林、雪峰、藏情、蓝冰著称"
    }
];

// DOM元素
const menuToggle = document.getElementById('menuToggle');
const sidebar = document.getElementById('sidebar');
const adSlider = document.getElementById('adSlider');
const attractionsList = document.getElementById('attractionsList');

// 初始化函数
function initApp() {
    setupMenuToggle();
    setupAdSlider();
    renderAttractions();
    setupResponsiveDesign();
}

// 菜单切换功能
function setupMenuToggle() {
    menuToggle.addEventListener('click', function() {
        sidebar.classList.toggle('-translate-x-full');
        document.body.classList.toggle('overflow-hidden');
    });

    // 点击遮罩关闭菜单
    document.addEventListener('click', function(e) {
        if (!sidebar.contains(e.target) && !menuToggle.contains(e.target) && !sidebar.classList.contains('-translate-x-full')) {
            sidebar.classList.add('-translate-x-full');
            document.body.classList.remove('overflow-hidden');
        }
    });
}

// 广告轮播功能
function setupAdSlider() {
    let currentSlide = 0;
    const totalSlides = 3;
    
    function nextSlide() {
        currentSlide = (currentSlide + 1) % totalSlides;
        adSlider.style.transform = `translateX(-${currentSlide * 100}%)`;
    }
    
    // 每5秒自动轮播
    setInterval(nextSlide, 5000);
}

// 渲染景点列表
function renderAttractions() {
    attractionsList.innerHTML = attractionsData.map(attraction => `
        <div class="attraction-card bg-white rounded-xl shadow-sm overflow-hidden fade-in">
            <div class="flex">
                <img src="${attraction.image}" alt="${attraction.name}" 
                     class="w-24 h-24 object-cover">
                <div class="flex-1 p-3">
                    <div class="flex justify-between items-start mb-2">
                        <h4 class="font-semibold text-gray-800">${attraction.name}</h4>
                        <span class="text-red-500 font-bold">${attraction.price}</span>
                    </div>
                    <p class="text-gray-600 text-sm mb-2">${attraction.location}</p>
                    <p class="text-gray-500 text-xs mb-2">${attraction.description}</p>
                    <div class="flex justify-between items-center">
                        <div class="flex items-center">
                            <i class="fas fa-star text-yellow-400 mr-1"></i>
                            <span class="text-sm text-gray-600">${attraction.rating}</span>
                        </div>
                        <button class="bg-blue-500 text-white px-3 py-1 rounded-full text-xs">
                                立即预订
                            </button>
                    </div>
                </div>
            </div>
        </div>
    `).join('');
}

// 响应式设计设置
function setupResponsiveDesign() {
    // 检测屏幕尺寸变化
    function handleResize() {
        if (window.innerWidth > 768) {
            sidebar.classList.add('-translate-x-full');
            document.body.classList.remove('overflow-hidden');
        }
    }
    
    window.addEventListener('resize', handleResize);
    
    // 初始检查
    handleResize();
}

// 搜索功能
function setupSearch() {
    const searchInput = document.querySelector('input[type="text"]');
    const searchButton = document.querySelector('.bg-blue-500');
    
    searchButton.addEventListener('click', function() {
        const searchTerm = searchInput.value.trim();
        if (searchTerm) {
            filterAttractions(searchTerm);
        }
    });
    
    searchInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            const searchTerm = searchInput.value.trim();
            if (searchTerm) {
                filterAttractions(searchTerm);
            }
        }
    });
}

// 过滤景点
function filterAttractions(searchTerm) {
    const filtered = attractionsData.filter(attraction => 
        attraction.name.includes(searchTerm) || 
        attraction.location.includes(searchTerm) ||
        attraction.description.includes(searchTerm)
    );
    
    renderFilteredAttractions(filtered);
}

// 渲染过滤后的景点
function renderFilteredAttractions(filteredAttractions) {
    if (filteredAttractions.length === 0) {
        attractionsList.innerHTML = `
            <div class="text-center py-8 text-gray-500">
                <i class="fas fa-search text-3xl mb-2"></i>
                <p>未找到相关景点</p>
            </div>
        `;
    } else {
        attractionsList.innerHTML = filteredAttractions.map(attraction => `
            <div class="attraction-card bg-white rounded-xl shadow-sm overflow-hidden">
                <div class="flex">
                    <img src="${attraction.image}" alt="${attraction.name}" 
                     class="w-24 h-24 object-cover">
                <div class="flex-1 p-3">
                    <div class="flex justify-between items-start mb-2">
                        <h4 class="font-semibold text-gray-800">${attraction.name}</h4>
                        <span class="text-red-500 font-bold">${attraction.price}</span>
                    </div>
                    <p class="text-gray-600 text-sm mb-2">${attraction.location}</p>
                    <p class="text-gray-500 text-xs mb-2">${attraction.description}</p>
                    <div class="flex justify-between items-center">
                        <div class="flex items-center">
                            <i class="fas fa-star text-yellow-400 mr-1"></i>
                            <span class="text-sm text-gray-600">${attraction.rating}</span>
                        </div>
                        <button class="bg-blue-500 text-white px-3 py-1 rounded-full text-xs">
                                立即预订
                            </button>
                    </div>
                </div>
            </div>
        </div>
        `).join('');
    }
}

// 页面加载完成后初始化
document.addEventListener('DOMContentLoaded', function() {
    initApp();
    setupSearch();
});
