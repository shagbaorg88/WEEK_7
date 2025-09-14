// script.js

// ===== GLOBAL SCOPE =====
// These variables are accessible throughout the script
const religions = document.querySelectorAll('.religion');
const navLinks = document.querySelectorAll('#main-nav a');
const detailButtons = document.querySelectorAll('.details-btn');
const animateIntroBtn = document.getElementById('animate-intro');
const animateConclusionBtn = document.getElementById('animate-conclusion');
const reflectionDiv = document.getElementById('reflection');

// ===== FUNCTION DECLARATIONS =====

/**
 * Toggle detailed information for a religion section
 * @param {Event} event - The click event
 * @returns {boolean} - Returns false if the element wasn't found
 * 
 * This function demonstrates:
 * - Parameter usage (event)
 * - Return values
 * - DOM manipulation
 */
function toggleDetails(event) {
    // Find the detailed info div relative to the clicked button
    const detailsDiv = event.target.nextElementSibling;
    
    // If the element doesn't exist, return false
    if (!detailsDiv || !detailsDiv.classList.contains('detailed-info')) {
        return false;
    }
    
    // Toggle the 'active' class
    detailsDiv.classList.toggle('active');
    
    // Change button text based on state
    if (detailsDiv.classList.contains('active')) {
        event.target.textContent = 'Hide Details';
    } else {
        event.target.textContent = 'View Details';
    }
    
    return true;
}

/**
 * Animates the introduction section with multiple effects
 * @returns {void}
 * 
 * This function demonstrates:
 * - Function scope
 * - DOM manipulation
 * - Triggering CSS animations
 */
function animateIntroduction() {
    const introSection = document.getElementById('intro');
    const introText = introSection.querySelector('p');
    
    // Add animation classes
    introText.classList.add('pulse');
    
    // Remove the class after animation completes to allow re-triggering
    setTimeout(() => {
        introText.classList.remove('pulse');
    }, 2000);
    
    // Create a floating element for visual interest
    createFloatingElement('✝', '30px', '30%');
    createFloatingElement('☪', '70px', '40%');
    createFloatingElement('✡', '110px', '60%');
    createFloatingElement('ॐ', '150px', '70%');
}

/**
 * Creates a floating religious symbol element
 * @param {string} symbol - The symbol to display
 * @param {string} top - Top position
 * @param {string} left - Left position
 * @returns {HTMLElement} - The created element
 * 
 * This function demonstrates:
 * - Parameters with specific values
 * - Return values
 * - Element creation and animation
 */
function createFloatingElement(symbol, top, left) {
    const element = document.createElement('div');
    element.textContent = symbol;
    element.style.position = 'absolute';
    element.style.top = top;
    element.style.left = left;
    element.style.fontSize = '2rem';
    element.style.opacity = '0';
    element.style.transition = 'all 2s ease';
    
    document.getElementById('intro').appendChild(element);
    
    // Trigger animation
    setTimeout(() => {
        element.style.opacity = '0.7';
        element.style.transform = 'translateY(-20px)';
    }, 100);
    
    // Remove element after animation
    setTimeout(() => {
        element.remove();
    }, 2100);
    
    return element;
}

/**
 * Animates the conclusion section with a thoughtful message
 * @returns {void}
 * 
 * This function demonstrates:
 * - Local scope with const
 * - Array usage
 * - setTimeout for sequential animations
 */
function animateConclusion() {
    const messages = [
        "Respecting cultural differences...",
        "Honoring both science and tradition...",
        "Finding balance between knowledge and reverence...",
        "The dead do not speak, but how we treat them reveals who we are."
    ];
    
    // Clear previous content
    reflectionDiv.innerHTML = '';
    reflectionDiv.style.minHeight = '150px';
    
    // Display messages sequentially
    messages.forEach((message, index) => {
        setTimeout(() => {
            // Create a paragraph for each message
            const p = document.createElement('p');
            p.textContent = message;
            p.classList.add('fade-in-up');
            
            // Add to reflection div
            reflectionDiv.appendChild(p);
            
            // Remove animation class after completion to allow re-triggering
            setTimeout(() => {
                p.classList.remove('fade-in-up');
            }, 1000);
        }, index * 2000);
    });
}

/**
 * Handles scroll events to animate religion sections when they come into view
 * @returns {void}
 * 
 * This function demonstrates:
 * - Closure and function scope
 * - DOM manipulation based on scroll position
 */
function setupScrollAnimations() {
    // Create an Intersection Observer to detect when elements enter the viewport
    const observerOptions = {
        root: null, // Use the viewport as the container
        rootMargin: '0px',
        threshold: 0.2 // Trigger when 20% of the element is visible
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // Add the 'visible' class to trigger the animation
                entry.target.classList.add('visible');
                
                // Stop observing after animation is triggered
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);
    
    // Observe each religion section
    religions.forEach(religion => {
        observer.observe(religion);
    });
}

/**
 * Smooth scrolling for navigation links
 * @param {Event} event - The click event
 * @returns {void}
 * 
 * This function demonstrates:
 * - Event parameter usage
 * - Preventing default behavior
 * - DOM manipulation
 */
function smoothScroll(event) {
    event.preventDefault();
    
    // Get the target element ID from the href attribute
    const targetId = event.target.getAttribute('href').substring(1);
    const targetElement = document.getElementById(targetId);
    
    if (targetElement) {
        // Calculate position to scroll to
        const targetPosition = targetElement.offsetTop - 70; // Adjust for header height
        
        // Smooth scroll to the target
        window.scrollTo({
            top: targetPosition,
            behavior: 'smooth'
        });
        
        // Highlight the target section
        targetElement.classList.add('highlight');
        setTimeout(() => {
            targetElement.classList.remove('highlight');
        }, 2000);
    }
}

// ===== EVENT LISTENERS =====

// Add click event to all detail buttons
detailButtons.forEach(button => {
    button.addEventListener('click', toggleDetails);
});

// Add click event to animate introduction button
animateIntroBtn.addEventListener('click', animateIntroduction);

// Add click event to animate conclusion button
animateConclusionBtn.addEventListener('click', animateConclusion);

// Add click events to navigation links for smooth scrolling
navLinks.forEach(link => {
    link.addEventListener('click', smoothScroll);
});

// ===== INITIALIZATION =====

// Set up scroll animations when DOM is fully loaded
document.addEventListener('DOMContentLoaded', () => {
    setupScrollAnimations();
    
    // Animate header elements sequentially
    setTimeout(() => {
        document.querySelector('header h1').classList.add('highlight');
    }, 1000);
});

// ===== ADDITIONAL DEMONSTRATION: FUNCTION WITH PARAMETERS AND RETURN VALUES =====

/**
 * Calculates animation delay based on element position
 * @param {HTMLElement} element - The DOM element to calculate delay for
 * @param {number} baseDelay - The base delay in milliseconds
 * @returns {number} - The calculated delay
 * 
 * This function demonstrates:
 * - Parameters with specific types
 * - Return values based on calculations
 */
function calculateAnimationDelay(element, baseDelay = 0) {
    const rect = element.getBoundingClientRect();
    const viewportHeight = window.innerHeight;
    
    // Elements lower in the viewport get longer delays
    const positionFactor = rect.top / viewportHeight;
    
    // Return the calculated delay
    return baseDelay + (positionFactor * 1000);
}

// Example usage (commented out as it's just for demonstration):
/*
const exampleElement = document.querySelector('.religion');
const delay = calculateAnimationDelay(exampleElement, 500);
console.log(`Animation delay for this element: ${delay}ms`);
*/