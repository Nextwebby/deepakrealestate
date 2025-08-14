document.addEventListener("DOMContentLoaded", () => {

    setTimeout(() => {
        document.getElementById('loading').style.display = 'none';
    }, 2000);

    function createObserver(selector, className, isCounter = false) {
        const observer = new IntersectionObserver(entries => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add(className);

                    if (isCounter && !entry.target.dataset.started) {
                        entry.target.dataset.started = "true";
                        let count = 0;
                        let target = parseInt(entry.target.getAttribute("data-target"));
                        let speed = Math.floor(3000 / target);

                        let interval = setInterval(() => {
                            count++;
                            if (entry.target.classList.contains('percent')) {
                                entry.target.textContent = count + '%';
                            }
                            else {
                                entry.target.textContent = count + "+";
                            }
                            if (count >= target) {
                                clearInterval(interval);
                            }
                        }, speed);
                    }
                }
            });
        });

        document.querySelectorAll(selector).forEach(el => observer.observe(el));
    }

    createObserver('.pre-col-1', 'slide1');
    createObserver('.premium-real-estate .badge', 'slide1');
    createObserver('.pre-col-2', 'slide2');
    createObserver('.pro2', 'slide2');
    createObserver('.pro1', 'proper1');
    createObserver('.card-1', 'card-1-slide');
    createObserver('.card-2', 'card-2-slide');
    createObserver('.card-3', 'card-3-slide');
    createObserver('.card-4', 'card-4-slide');
    createObserver('.about-1', 'slide1');
    createObserver('.about-2', 'slide2');
    createObserver('.numbers', 'proper1');
    createObserver('.journey', 'proper1');
    createObserver('.journey1', 'proper1');
    createObserver('.journey2', 'proper1');
    createObserver('.journey3', 'proper1');
    createObserver('.journey4', 'proper1');
    createObserver('.type1', 'card-1-slide');
    createObserver('.type2', 'card-2-slide');
    createObserver('.filter', 'proper1');
    createObserver('.footer', 'proper1');
    createObserver('.con1', 'slide1');
    createObserver('.con2', 'slide2');
    createObserver('.services-card1', 'card-s-1-slide');
    createObserver('.services-card2', 'card-s-2-slide');
    createObserver('.services-card3', 'card-s-3-slide');

    createObserver('#counter', 'slide1', true);


    document.querySelectorAll('.home-detail').forEach(function(button) {
        button.addEventListener('click', function() {
            let card = this.closest('.card');
            
            let imgSrc = card.querySelector('img').src;
            let titleText = card.querySelector('.card-title').textContent.trim();
            let locationText = card.querySelector('.card-body p').textContent.trim();
            let priceText = card.querySelector('.fw-bold').textContent.trim();

            let parent = document.querySelector('.card-hover');
            let parentImg = parent.querySelector('img');
            let parentTitle = parent.querySelector('.card-title h3');
            let parentLocation = parent.querySelector('.card-text p:first-child');
            let parentPrice = parent.querySelector('.price');

            parent.style.opacity = 0;

            setTimeout(() => {
                parentImg.src = imgSrc;
                parentTitle.childNodes[0].nodeValue = titleText + " ";
                parentLocation.textContent = locationText;
                parentPrice.textContent = priceText;

                parent.style.opacity = 1;
            }, 200);
        });
    });

    const discoverBtn = document.querySelector('.discover-all-service-btn');
    if (discoverBtn) {
        document.querySelector('.discover-all-service-btn').addEventListener('mouseenter', () => {
            document.querySelector('.discover-all-service-btn i').classList.remove('bi-arrow-up-right');
            document.querySelector('.discover-all-service-btn i').classList.add('bi-arrow-right');
        });

        document.querySelector('.discover-all-service-btn').addEventListener('mouseleave', () => {
            document.querySelector('.discover-all-service-btn i').classList.remove('bi-arrow-right');
            document.querySelector('.discover-all-service-btn i').classList.add('bi-arrow-up-right');
        });
    }

    function hoverIcon(outlineClass, fillClass) {
        const element = document.querySelectorAll(`.${outlineClass}`);
        if (!element) return;

        element.forEach(ele => {
            ele.addEventListener('mouseenter', () => {
            ele.classList.replace(outlineClass, fillClass);
            });
        });

        element.forEach(ele => {
            ele.addEventListener('mouseleave', () => {
            ele.classList.replace(fillClass, outlineClass);
        })
        });
    }

    hoverIcon('bi-door-open', 'bi-door-open-fill');
    hoverIcon('bi-droplet', 'bi-droplet-fill');
    hoverIcon('bi-geo-alt', 'bi-geo-alt-fill');

    const phone = document.querySelectorAll('.bi-telephone');

    if (phone) {
        phone.forEach(pho => {
            const gif = document.createElement('img');
            gif.src = '../Images/phone-ezgif.com-gif-maker.gif';
            gif.alt = 'Phone';
            gif.style.display = 'none';
            gif.style.width = pho.offsetWidth + 'px';
            gif.style.height = pho.offsetHeight + 'px';
    
            pho.parentNode.insertBefore(gif, pho.nextSibling);
    
            pho.addEventListener('mouseenter', () => {
                pho.style.display = 'none';
                gif.style.display = 'inline';
            });
    
            gif.addEventListener('mouseleave', () => {
                gif.style.display = 'none';
                pho.style.display = 'inline';
            });
        })
    }

    const indexImage1 = document.getElementById('index-img-1');
    const indexImage2 = document.getElementById('index-img-2');
    const indexImage3 = document.getElementById('index-img-3');
    const indexImage4 = document.getElementById('index-img-4');
    const indexImage5 = document.getElementById('index-img-5');
    const aboutImage1 = document.getElementById('about-img-1');
    const aboutImage2 = document.getElementById('about-img-2');

    function swapImages(imgA, imgB) {
        imgA.style.opacity = 0;
        imgB.style.opacity = 0;

        setTimeout(() => {
            [imgA.src, imgB.src] = [imgB.src, imgA.src];

            imgA.style.opacity = 1;
            imgB.style.opacity = 1;
        }, 200);
    }

    if (indexImage2) {
        indexImage2.addEventListener('click' , () => swapImages(indexImage1, indexImage2))
    }
    
    if (indexImage4) {
        indexImage4.addEventListener('click', () => swapImages(indexImage3, indexImage4));
    }
    if (indexImage5) {
        indexImage5.addEventListener('click', () => swapImages(indexImage3, indexImage5));
    }
    if (aboutImage2) {
        aboutImage2.addEventListener('click', () => swapImages(aboutImage1, aboutImage2));
    }

});