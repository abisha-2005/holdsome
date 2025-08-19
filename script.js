// Filter products by category
document.querySelectorAll('.category').forEach(category => {
    category.addEventListener('click', () => {
        const selected = category.getAttribute('data-category');
        document.querySelectorAll('.product').forEach(product => {
            if (product.getAttribute('data-category') === selected || selected === 'all') {
                product.style.display = 'block';
            } else {
                product.style.display = 'none';
            }
        });
    });
});

// Search filter
document.getElementById('searchBar').addEventListener('input', function () {
    const searchText = this.value.toLowerCase();
    document.querySelectorAll('.product').forEach(product => {
        const altText = product.querySelector('img').alt.toLowerCase();
        if (altText.includes(searchText)) {
            product.style.display = 'block';
        } else {
            product.style.display = 'none';
        }
    });
});
