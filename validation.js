/**
 * Hotel Booking Form Validation
 * Comprehensive form validation with error handling
 */

function validateForm(event) {
    event.preventDefault();

    // Clear previous errors
    clearErrors();

    // Get form values
    const firstName = document.getElementById('firstName').value.trim();
    const lastName = document.getElementById('lastName').value.trim();
    const email = document.getElementById('email').value.trim();
    const phone = document.getElementById('phone').value.trim();
    const roomType = document.getElementById('roomType').value;
    const guests = document.getElementById('guests').value;
    const arrivalDate = document.getElementById('arrivalDate').value;
    const departureDate = document.getElementById('departureDate').value;
    const pickup = document.querySelector('input[name="pickup"]:checked')?.value || 'no';
    const specialRequests = document.getElementById('specialRequests').value.trim();

    let isValid = true;

    // Validate First Name
    if (firstName === '') {
        showError('fnError', 'First name is required');
        isValid = false;
    } else if (firstName.length < 2) {
        showError('fnError', 'First name must be at least 2 characters');
        isValid = false;
    } else if (!/^[a-zA-Z\s]+$/.test(firstName)) {
        showError('fnError', 'First name can only contain letters');
        isValid = false;
    }

    // Validate Last Name
    if (lastName === '') {
        showError('lnError', 'Last name is required');
        isValid = false;
    } else if (lastName.length < 2) {
        showError('lnError', 'Last name must be at least 2 characters');
        isValid = false;
    } else if (!/^[a-zA-Z\s]+$/.test(lastName)) {
        showError('lnError', 'Last name can only contain letters');
        isValid = false;
    }

    // Validate Email
    if (email === '') {
        showError('emailError', 'Email address is required');
        isValid = false;
    } else if (!isValidEmail(email)) {
        showError('emailError', 'Please enter a valid email address');
        isValid = false;
    }

    // Validate Phone
    if (phone === '') {
        showError('phoneError', 'Phone number is required');
        isValid = false;
    } else if (!/^[0-9+\-\(\)\s]{7,}$/.test(phone)) {
        showError('phoneError', 'Please enter a valid phone number');
        isValid = false;
    }

    // Validate Room Type
    if (roomType === '' || roomType === 'Please Select a Room Type') {
        showError('roomError', 'Please select a room type');
        isValid = false;
    }

    // Validate Number of Guests
    if (guests === '' || guests === '0') {
        showError('guestError', 'Please specify number of guests');
        isValid = false;
    } else if (parseInt(guests) > 10) {
        showError('guestError', 'Maximum 10 guests allowed');
        isValid = false;
    }

    // Validate Arrival Date
    if (arrivalDate === '') {
        showError('arrivalError', 'Arrival date is required');
        isValid = false;
    } else if (isDateInPast(arrivalDate)) {
        showError('arrivalError', 'Arrival date cannot be in the past');
        isValid = false;
    }

    // Validate Departure Date
    if (departureDate === '') {
        showError('departureError', 'Departure date is required');
        isValid = false;
    } else if (isDateInPast(departureDate)) {
        showError('departureError', 'Departure date cannot be in the past');
        isValid = false;
    } else if (new Date(departureDate) <= new Date(arrivalDate)) {
        showError('departureError', 'Departure date must be after arrival date');
        isValid = false;
    }

    // If all validations pass, save to local storage
    if (isValid) {
        saveBookingToLocalStorage({
            firstName,
            lastName,
            email,
            phone,
            roomType,
            guests,
            arrivalDate,
            departureDate,
            pickup,
            specialRequests,
            bookingDate: new Date().toLocaleString()
        });
        
        showSuccess();
        
        // Reset form after 2 seconds
        setTimeout(() => {
            document.getElementById('bookingForm').reset();
            hideSuccessMessage();
        }, 2000);
        
        return false;
    }
}

/**
 * Save booking data to local storage
 */
function saveBookingToLocalStorage(bookingData) {
    try {
        // Get existing bookings
        let bookings = JSON.parse(localStorage.getItem('hotelBookings')) || [];
        
        // Add new booking with unique ID
        bookingData.id = Date.now();
        bookings.push(bookingData);
        
        // Save back to local storage
        localStorage.setItem('hotelBookings', JSON.stringify(bookings));
        
        console.log('✅ Booking saved successfully!', bookingData);
        console.log('Total bookings:', bookings.length);
    } catch (error) {
        console.error('Error saving booking:', error);
    }
}

/**
 * Load booking data from local storage
 */
function loadAllBookings() {
    try {
        const bookings = JSON.parse(localStorage.getItem('hotelBookings')) || [];
        return bookings;
    } catch (error) {
        console.error('Error loading bookings:', error);
        return [];
    }
}

/**
 * Delete a booking from local storage
 */
function deleteBooking(bookingId) {
    try {
        let bookings = JSON.parse(localStorage.getItem('hotelBookings')) || [];
        bookings = bookings.filter(booking => booking.id !== bookingId);
        localStorage.setItem('hotelBookings', JSON.stringify(bookings));
        console.log('✅ Booking deleted successfully!');
    } catch (error) {
        console.error('Error deleting booking:', error);
    }
}

/**
 * Clear all bookings from local storage
 */
function clearAllBookings() {
    if (confirm('Are you sure you want to delete all bookings?')) {
        try {
            localStorage.removeItem('hotelBookings');
            console.log('✅ All bookings cleared!');
        } catch (error) {
            console.error('Error clearing bookings:', error);
        }
    }
}

/**
 * Display saved bookings in console
 */
function showSavedBookings() {
    const bookings = loadAllBookings();
    console.log('📋 Saved Bookings:');
    console.table(bookings);
    return bookings;
}

/**
 * Hide success message
 */
function hideSuccessMessage() {
    const successMsg = document.getElementById('successMsg');

    // Display total bookings on page load
    const bookings = loadAllBookings();
    console.log(`📊 Total saved bookings in storage: ${bookings.length}`);
    if (successMsg) {
        successMsg.style.display = 'none';
    }
}

/**
 *      
        showSuccess();
        
        // Reset form after 2 seconds
        setTimeout(() => {
            document.getElementById('bookingForm').reset();
            hideSuccessMessage();
        }, 2000);
        
        return false;
    }

    return false;
}

/**
 * Validate email format
 */
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

/**
 * Check if date is in the past
 */
function isDateInPast(dateString) {
    const selectedDate = new Date(dateString);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    return selectedDate < today;
}

/**
 * Show error message
 */
function showError(elementId, message) {
    const errorElement = document.getElementById(elementId);
    if (errorElement) {
        errorElement.textContent = message;
        errorElement.style.display = 'block';
    }
}

/**
 * Clear all error messages
 */
function clearErrors() {
    const errorElements = document.querySelectorAll('.error-message');
    errorElements.forEach(element => {
        element.style.display = 'none';
    });

    // Hide success message
    const successMsg = document.getElementById('successMsg');
    if (successMsg) {
        successMsg.style.display = 'none';
    }
}

/**
 * Show success message
 */
function showSuccess() {
    const successMsg = document.getElementById('successMsg');
    if (successMsg) {
        successMsg.style.display = 'block';
    }
}

// Clear errors on input change
document.addEventListener('DOMContentLoaded', function() {
    const formInputs = document.querySelectorAll('input, select, textarea');
    formInputs.forEach(input => {
        input.addEventListener('change', clearErrors);
        input.addEventListener('blur', clearErrors);
    });
});


