const categoryNames = [
    'Destination Wedding',
    'Honeymoon & Travel Wedding',
    'Videographers Wedding',
    'Celebrand',
    'Celebrand',
    'Wedding venue',
    'Makeup Artist',
    'Decorations'
];


function createCategorySlider(images, rowId, prevBtnId, nextBtnId, pagesWrapId) {
    const perPage = 4;
    const totalPages = Math.ceil(images.length / perPage);
    let currentPage = 1;

    const categoryRow = document.getElementById(rowId);
    const prevBtn = document.getElementById(prevBtnId);
    const nextBtn = document.getElementById(nextBtnId);
    const pagesWrap = document.getElementById(pagesWrapId);

    function renderPageButtons() {
        pagesWrap.innerHTML = '';
        for (let i = 1; i <= 3; i++) {
            const btn = document.createElement('button');
            btn.className = 'page-btn';
            btn.textContent = i;
            btn.disabled = true;
            btn.style.opacity = "0.7";
            btn.style.cursor = "default";
            pagesWrap.appendChild(btn);
        }
    }

    function renderCards() {
        categoryRow.innerHTML = '';
        const start = (currentPage - 1) * perPage;
        const slice = images.slice(start, start + perPage);

        slice.forEach((src, idx) => {
            const col = document.createElement('div');
            col.className = 'col-6 col-md-3';
            col.innerHTML = `
                <div class="category-card">
                    <img src="${src}" alt="Category ${start + idx + 1}">
                    <div class="category-name">${categoryNames[start + idx]}
                </div>`;
            categoryRow.appendChild(col);
        });

        prevBtn.disabled = currentPage === 1;
        nextBtn.disabled = currentPage === totalPages;
    }

    prevBtn.addEventListener('click', () => {
        if (currentPage > 1) {
            currentPage--;
            renderCards();
        }
    });

    nextBtn.addEventListener('click', () => {
        if (currentPage < totalPages) {
            currentPage++;
            renderCards();
        }
    });

    renderPageButtons();
    renderCards();
}

createCategorySlider([
    'images/image 1.png', 'images/image 2.png', 'images/image 3.png', 'images/image 6.png',
    'images/image 6.png', 'images/image 4.png', 'images/image 20.png', 'images/image 19.png'
], 'categoryRow1', 'prevBtn1', 'nextBtn1', 'pagesWrap1');

createCategorySlider([
    'images/image 1.png', 'images/image 2.png', 'images/image 3.png', 'images/image 6.png',
    'images/image 6.png', 'images/image 4.png', 'images/image 20.png', 'images/image 19.png'
], 'categoryRow2', 'prevBtn2', 'nextBtn2', 'pagesWrap2');
