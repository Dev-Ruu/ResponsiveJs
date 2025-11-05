// Responsive calculation for any HTML element and CSS property
// Parameters: elementId, baseWindowWidth, baseValue, cssProperty
function calculateElementProperty(elementId, baseWidth, baseValue, cssProperty = 'marginLeft') {
    const element = document.getElementById(elementId);
    if (!element) {
        console.warn('Element with ID ' + elementId + ' not found');
        return;
    }
    
    const windowWidth = window.innerWidth;
    
    // Calculate value based on window width
    // For every 1px change in window width, value changes by 1px
    // This creates a linear relationship: value = baseValue + (windowWidth - baseWidth)
    let calculatedValue = baseValue + (windowWidth - baseWidth);
    
    // Ensure value doesn't go negative for margin/padding properties
    if (calculatedValue < 0 && (cssProperty.includes('margin') || cssProperty.includes('padding'))) {
        calculatedValue = 0;
    }
    
    // Apply the calculated value to the specified CSS property
    element.style[cssProperty] = calculatedValue + 'px';
}

// Function to update all elements with different properties
function updateAllElements() {
    // Update first image with margin-left
    calculateElementProperty("responsiveImage1", 991, 400, "margin-left");

    // Update first image with margin-left (corrected typo)
    // calculateElementProperty("responsiveImage1", 991, 300, "margin-left");
    
    // Update second image with margin-right (commented out since element doesn't exist)
    // calculateElementProperty('responsiveImage2', 991, 150, 'marginRight');
    
    // Update second image with height (commented out since element doesn't exist)
    // calculateElementProperty("responsiveImage2", 991, 500, "height");
    
    // Example of updating other elements with different properties (uncomment and modify as needed)
    // calculateElementProperty('myDiv', 991, 100, 'paddingLeft');
    // calculateElementProperty('myParagraph', 991, 50, 'paddingRight');
    // calculateElementProperty('myHeading', 991, 200, 'marginTop');
}

// Initial calculation after DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    updateAllElements();
});

// Recalculate on window resize
window.addEventListener('resize', updateAllElements);

console.log("ResponsiveJs loaded");