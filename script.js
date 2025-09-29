document.addEventListener('DOMContentLoaded', function() {

    // --- 1. Hamburger Menu ---
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');

    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
    });

    // --- 2. Theme Toggle ---
    const themeToggle = document.getElementById('theme-toggle');
    const currentTheme = localStorage.getItem('theme');

    // Apply saved theme on page load
    if (currentTheme) {
        document.body.setAttribute('data-theme', currentTheme);
        if (currentTheme === 'light') {
            themeToggle.innerHTML = '☀️'; // Sun icon
        } else {
            themeToggle.innerHTML = '🌙'; // Moon icon
        }
    }

    themeToggle.addEventListener('click', () => {
        let theme = document.body.getAttribute('data-theme');
        if (theme === 'dark') {
            document.body.setAttribute('data-theme', 'light');
            themeToggle.innerHTML = '☀️';
            localStorage.setItem('theme', 'light');
        } else {
            document.body.setAttribute('data-theme', 'dark');
            themeToggle.innerHTML = '🌙';
            localStorage.setItem('theme', 'dark');
        }
    });

    // --- 3. Image Color Selector ---
    const colorItems = document.querySelectorAll('.color-item');
    if (colorItems.length > 0) {
        const galleryImage = document.getElementById('galleryImage'); // This will be null now, which is OK
        const mainHeroImage = document.getElementById('mainHeroImage');

        colorItems.forEach(item => {
            item.addEventListener('click', function() {
                colorItems.forEach(i => i.classList.remove('active'));
                this.classList.add('active');
                const newImageSrc = this.getAttribute('data-img');
                
                // Check if the elements exist before trying to change them
                if (galleryImage) {
                    galleryImage.src = newImageSrc;
                }
                if (mainHeroImage) {
                    mainHeroImage.src = newImageSrc;
                }
            });
        });
    }

    // --- 4. Currency Converter ---
    const currencySelector = document.getElementById('currency-selector');
    if (currencySelector) {
        const exchangeRates = { USD: 1, EUR: 0.93, INR: 83.50 };
        const currencySymbols = { USD: '$', EUR: '€', INR: '₹' };
        const priceElements = document.querySelectorAll('.price');

        function updatePrices() {
            const selectedCurrency = currencySelector.value;
            const rate = exchangeRates[selectedCurrency];
            const symbol = currencySymbols[selectedCurrency];

            priceElements.forEach(priceElement => {
                const basePriceUSD = parseFloat(priceElement.getAttribute('data-price-usd'));
                if (!isNaN(basePriceUSD)) {
                    const convertedPrice = basePriceUSD * rate;
                    let formattedPrice;
                    if (selectedCurrency === 'INR') {
                        formattedPrice = convertedPrice.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
                    } else {
                        formattedPrice = convertedPrice.toFixed(2);
                    }
                    priceElement.textContent = symbol + formattedPrice;
                }
            });
        }
        currencySelector.addEventListener('change', updatePrices);
        // Initial call to set price on page load
        updatePrices();
    }
});