document.addEventListener('DOMContentLoaded', function() {
    // Mobile menu toggle
    const menuToggle = document.querySelector('.menu-toggle');
    const navMenu = document.querySelector('nav ul');
    
    if (menuToggle && navMenu) {
        menuToggle.addEventListener('click', function() {
            navMenu.classList.toggle('menu-active');
        });
    }
    
    // Testimonial slider functionality
    const testimonials = document.querySelectorAll('.testimonial');
    const navDots = document.querySelectorAll('.testimonial-nav span');
    
    if (testimonials.length > 0 && navDots.length > 0) {
        // Hide all testimonials except the first one
        for (let i = 1; i < testimonials.length; i++) {
            testimonials[i].style.display = 'none';
        }
        
        // Add click event to navigation dots
        navDots.forEach((dot, index) => {
            dot.addEventListener('click', function() {
                // Hide all testimonials
                testimonials.forEach(testimonial => {
                    testimonial.style.display = 'none';
                });
                
                // Show selected testimonial
                testimonials[index].style.display = 'block';
                
                // Update active dot
                navDots.forEach(d => d.classList.remove('active'));
                dot.classList.add('active');
            });
        });
    }
    
    // Search functionality (simple version)
    const searchForm = document.querySelector('.search-box');
    if (searchForm) {
        searchForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const searchTerm = searchForm.querySelector('input').value.trim().toLowerCase();
            if (searchTerm) {
                // In a real application, this would search the database
                // For now, just redirect to the listings page with a query parameter
                window.location.href = `listings.html?search=${encodeURIComponent(searchTerm)}`;
            }
        });
    }
    
    // Auto-rotate testimonials every 5 seconds
    let currentTestimonial = 0;
    function rotateTestimonials() {
        if (testimonials.length > 1) {
            testimonials.forEach(testimonial => {
                testimonial.style.display = 'none';
            });
            
            navDots.forEach(dot => {
                dot.classList.remove('active');
            });
            
            currentTestimonial = (currentTestimonial + 1) % testimonials.length;
            testimonials[currentTestimonial].style.display = 'block';
            navDots[currentTestimonial].classList.add('active');
        }
    }
    
    // Only start auto-rotation if there are multiple testimonials
    if (testimonials.length > 1) {
        setInterval(rotateTestimonials, 5000);
    }
});

// URL parameter handling for car details page
function getCarDetails() {
    const urlParams = new URLSearchParams(window.location.search);
    const carId = urlParams.get('id');
    
    if (carId) {
        // In a real application, this would fetch the car details from a database
        // For this demo, we'll use hardcoded data based on the ID
        // This function would be called in the car-details.html page
        console.log(`Fetching details for car ID: ${carId}`);
        
        // Example of how you would update the UI elements
        // document.getElementById('car-title').textContent = 'Car Title Based on ID';
    }
}

// Filter handling for listings page
function applyFilters() {
    const urlParams = new URLSearchParams(window.location.search);
    const category = urlParams.get('category');
    const search = urlParams.get('search');
    
    if (category || search) {
        // In a real application, this would filter the results from a database
        console.log(`Filtering by category: ${category}, search: ${search}`);
        
        // Example of updating a filter UI element
        if (category) {
            const categorySelect = document.getElementById('category-filter');
            if (categorySelect) {
                categorySelect.value = category;
            }
        }
        
        if (search) {
            const searchInput = document.querySelector('.listings-search input');
            if (searchInput) {
                searchInput.value = search;
            }
        }
    }
}