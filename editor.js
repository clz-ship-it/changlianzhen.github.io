/**
 * 可编辑功能模块
 * 支持点击编辑内容，自动保存到 localStorage
 */
(function () {
    const STORAGE_KEY = 'portfolio_editable_data';
    const editToggleButton = document.getElementById('editToggle');
    const saveToastElement = document.getElementById('saveToast');
    let isEditMode = false;
    let saveTimeout = null;

    /**
     * 从 localStorage 加载已保存的数据并应用到页面
     */
    function loadSavedData() {
        const savedData = localStorage.getItem(STORAGE_KEY);
        if (!savedData) return;

        try {
            const parsedData = JSON.parse(savedData);
            const editableElements = document.querySelectorAll('[data-editable]');

            for (const element of editableElements) {
                const fieldKey = element.getAttribute('data-editable');
                if (parsedData[fieldKey] !== undefined) {
                    element.innerHTML = parsedData[fieldKey];
                }
            }
        } catch (error) {
            console.warn('加载保存数据失败:', error);
        }
    }

    /**
     * 收集所有可编辑元素的当前内容并保存到 localStorage
     */
    function saveAllData() {
        const editableElements = document.querySelectorAll('[data-editable]');
        const dataToSave = {};

        for (const element of editableElements) {
            const fieldKey = element.getAttribute('data-editable');
            dataToSave[fieldKey] = element.innerHTML;
        }

        localStorage.setItem(STORAGE_KEY, JSON.stringify(dataToSave));
        showSaveToast();
    }

    /**
     * 显示保存成功提示
     */
    function showSaveToast() {
        saveToastElement.classList.add('show');
        setTimeout(() => {
            saveToastElement.classList.remove('show');
        }, 2000);
    }

    /**
     * 延迟保存（防抖），避免频繁写入
     */
    function debouncedSave() {
        if (saveTimeout) clearTimeout(saveTimeout);
        saveTimeout = setTimeout(saveAllData, 800);
    }

    /**
     * 启用编辑模式
     */
    function enableEditMode() {
        isEditMode = true;
        editToggleButton.classList.add('active');
        editToggleButton.querySelector('span').textContent = '退出编辑';
        editToggleButton.querySelector('i').className = 'fas fa-check';

        const editableElements = document.querySelectorAll('[data-editable]');
        for (const element of editableElements) {
            element.classList.add('editable');
            element.setAttribute('contenteditable', 'true');
            element.addEventListener('input', debouncedSave);
        }
    }

    /**
     * 禁用编辑模式
     */
    function disableEditMode() {
        isEditMode = false;
        editToggleButton.classList.remove('active');
        editToggleButton.querySelector('span').textContent = '编辑模式';
        editToggleButton.querySelector('i').className = 'fas fa-pen';

        const editableElements = document.querySelectorAll('[data-editable]');
        for (const element of editableElements) {
            element.classList.remove('editable');
            element.removeAttribute('contenteditable');
            element.removeEventListener('input', debouncedSave);
        }

        // 退出时保存一次
        saveAllData();
    }

    /**
     * 切换编辑模式
     */
    function toggleEditMode() {
        if (isEditMode) {
            disableEditMode();
        } else {
            enableEditMode();
        }
    }

    /**
     * 重置所有数据为默认值
     */
    window.resetPortfolioData = function () {
        if (confirm('确定要重置所有内容为默认值吗？此操作不可撤销。')) {
            localStorage.removeItem(STORAGE_KEY);
            location.reload();
        }
    };

    // 绑定事件
    editToggleButton.addEventListener('click', toggleEditMode);

    // 页面加载时恢复数据
    loadSavedData();
})();
