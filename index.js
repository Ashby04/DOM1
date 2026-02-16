
document.addEventListener('DOMContentLoaded', () => {
    const productList = document.querySelector('.list-products');
    const totalDisplay = document.querySelector('.total');
    const searchInput = document.getElementById('search-input');
    const searchForm = document.getElementById('search-form');


    const updateTotal = () => {
        let total = 0;
        const productCards = document.querySelectorAll('.card');
        
        productCards.forEach(card => {
        
            const isVisible = card.closest('.card-wrapper') 
                ? card.closest('.card-wrapper').style.display !== 'none'
                : card.parentElement.style.display !== 'none';

            if (isVisible) {
                const unitPriceElement = card.querySelector('.unit-price');
                const quantityElement = card.querySelector('.quantity');

                if (unitPriceElement && quantityElement) {
                    const unitPrice = parseFloat(unitPriceElement.innerText.replace('$', ''));
                    const quantity = parseInt(quantityElement.innerText);
                    total += unitPrice * quantity;
                }
            }
        });
        
        if (totalDisplay) {
            totalDisplay.innerText = `${total} $`;
        }
    };

    const handleSearch = (e) => {
        if (e) e.preventDefault();
        const searchTerm = searchInput.value.toLowerCase().trim();
        const productWrappers = document.querySelectorAll('.card-wrapper, .list-products > .card-body');

        productWrappers.forEach(wrapper => {
            const title = wrapper.querySelector('.card-title').innerText.toLowerCase();
            if (title.includes(searchTerm)) {
                wrapper.style.display = 'block';
            } else {
                wrapper.style.display = 'none';
            }
        });

        updateTotal();
    };

   
    if (productList) {
        productList.addEventListener('click', (e) => {
            const target = e.target;
            const card = target.closest('.card');
            
            if (!card) return;

            const quantitySpan = card.querySelector('.quantity');
            let currentQuantity = parseInt(quantitySpan.innerText || "0");

       
            if (target.classList.contains('fa-plus-circle')) {
                quantitySpan.innerText = ++currentQuantity;
                updateTotal();
            }

        
            if (target.classList.contains('fa-minus-circle')) {
                if (currentQuantity > 0) {
                    quantitySpan.innerText = --currentQuantity;
                    updateTotal();
                }
            }

         
            if (target.classList.contains('fa-trash-alt')) {
                const wrapper = card.parentElement;
                wrapper.classList.add('fade-out');
                
                setTimeout(() => {
                    wrapper.remove();
                    updateTotal();
                }, 300);
            }

           
            if (target.classList.contains('fa-heart')) {
                if (target.style.color === 'red') {
                    target.style.color = 'black';
                } else {
                    target.style.color = 'red';
                }
            }
        });
    }

   
    if (searchInput) {
        searchInput.addEventListener('input', handleSearch);
    }
    if (searchForm) {
        searchForm.addEventListener('submit', handleSearch);
    }

    
    updateTotal();
});