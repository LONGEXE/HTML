
// 高级交互功能
class FontIconDemo {
    constructor() {
        this.currentTheme = 'light';
        this.selectedIcons = new Set();
        this.init();
    }

    init() {
        this.setupAdvancedControls();
        this.setupLocalStorage();
        this.setupSearchFunctionality();
    }

    setupAdvancedControls() {
        // 添加阴影控制
        const shadowToggle = document.createElement('button');
        shadowToggle.className = 'p-2 rounded bg-gray-200 text-gray-700';
        shadowToggle.textContent = '添加阴影';
        shadowToggle.addEventListener('click', this.toggleShadow.bind(this));
        
        // 添加悬停效果控制
        const hoverToggle = document.createElement('button');
        hoverToggle.className = 'p-2 rounded bg-gray-200 text-gray-700';
        shadowToggle.textContent = '悬停效果';
        shadowToggle.addEventListener('click', this.toggleHoverEffects.bind(this));
    }

    toggleShadow() {
        const icons = document.querySelectorAll('#iconGrid i');
        icons.forEach(icon => {
            if (icon.style.textShadow) {
                icon.style.textShadow = 'none';
            } else {
                icon.style.textShadow = '2px 2px 4px rgba(0,0,0,0.3)';
            }
        });
    }

    toggleHoverEffects() {
        const iconPreviews = document.querySelectorAll('.icon-preview');
        iconPreviews.forEach(preview => {
            preview.classList.toggle('card-hover');
        });
    }

    setupLocalStorage() {
        // 保存用户偏好设置
        const savedTheme = localStorage.getItem('theme');
        if (savedTheme) {
            this.applyTheme(savedTheme);
        }
    }

    applyTheme(theme) {
        if (theme === 'dark') {
            document.body.classList.add('bg-gray-900', 'text-white');
        } else {
            document.body.classList.remove('bg-gray-900', 'text-white');
        }
        localStorage.setItem('theme', theme);
        this.currentTheme = theme;
    }

    setupSearchFunctionality() {
        const searchBox = document.createElement('input');
        searchBox.type = 'text';
        searchBox.placeholder = '搜索图标...';
        searchBox.className = 'w-full p-2 border border-gray-300 rounded-lg mb-4';
        searchBox.addEventListener('input', this.filterIcons.bind(this));
        
        const iconGridContainer = document.getElementById('iconGrid').parentElement;
        iconGridContainer.insertBefore(searchBox, document.getElementById('iconGrid'));
    }

    filterIcons(event) {
        const searchTerm = event.target.value.toLowerCase();
        const iconPreviews = document.querySelectorAll('.icon-preview');
        
        iconPreviews.forEach(preview => {
            const iconName = preview.querySelector('.text-xs').textContent.toLowerCase();
            if (iconName.includes(searchTerm)) {
                preview.style.display = 'block';
            } else {
                preview.style.display = 'none';
            }
        });
    }
}

// 初始化应用
document.addEventListener('DOMContentLoaded', function() {
    new FontIconDemo();
    
    // 添加示例图标点击效果
    document.querySelectorAll('.icon-preview').forEach(preview => {
        preview.addEventListener('click', function() {
            const iconClass = this.querySelector('i').className;
            const iconName = this.querySelector('.text-xs').textContent;
            
            // 显示选中反馈
            this.classList.toggle('bg-blue-50');
            this.classList.toggle('border-blue-300');
        });
    });
});

// 性能优化：图标懒加载
function lazyLoadIcons() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const icon = entry.target;
                icon.style.opacity = '1';
                observer.unobserve(icon);
            }
        });
    });

    document.querySelectorAll('#iconGrid i').forEach(icon => {
        observer.observe(icon);
    });
}
