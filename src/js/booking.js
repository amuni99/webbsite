/* ================================
   BELLA NOTTE - Booking System
   ================================ */

document.addEventListener('DOMContentLoaded', function () {
    initBookingForm();
});

function initBookingForm() {
    const bookingForm = document.getElementById('bookingForm');

    if (bookingForm) {
        // Sätt minsta datum till idag
        const dateInput = document.getElementById('date');
        const today = new Date().toISOString().split('T')[0];
        dateInput.min = today;

        // Hantera formulär inlämning
        bookingForm.addEventListener('submit', function (e) {
            e.preventDefault();

            // Validera formulär
            if (validateBookingForm()) {
                // Samla in data
                const formData = new FormData(bookingForm);
                const bookingData = {
                    name: formData.get('name'),
                    email: formData.get('email'),
                    phone: formData.get('phone'),
                    date: formData.get('date'),
                    time: formData.get('time'),
                    guests: formData.get('guests'),
                    comment: formData.get('comment'),
                    timestamp: new Date().toISOString()
                
                };

                // Spara bokning lokalt (i verklig miljö skulle detta skickas till server)
                localStorage.setItem('lastBooking', JSON.stringify(bookingData));

                // Visa bekräftelse
                showBookingConfirmation(bookingData);
            }
        });
    }
}

function validateBookingForm() {
    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const phone = document.getElementById('phone').value.trim();
    const date = document.getElementById('date').value;
    const time = document.getElementById('time').value;
    const guests = document.getElementById('guests').value;
    const agree = document.getElementById('agree').checked;

    let isValid = true;
    let errors = [];

    if (name.length < 2) {
        errors.push('Namn måste vara minst 2 tecken långt');
        isValid = false;
    }

    if (!validateEmail(email)) {
        errors.push('Ogiltig e-postadress');
        isValid = false;
    }

    if (!validatePhone(phone)) {
        errors.push('Ogiltigt telefonnummer');
        isValid = false;
    }

    if (!date) {
        errors.push('Välj ett datum');
        isValid = false;
    }

    if (!time) {
        errors.push('Välj en tid');
        isValid = false;
    }

    if (!guests) {
        errors.push('Välj antal gäster');
        isValid = false;
    }

    if (!agree) {
        errors.push('Du måste godkänna villkoren');
        isValid = false;
    }

    if (!isValid) {
        alert(errors.join('\n'));
    }

    return isValid;
}

function showBookingConfirmation(bookingData) {
    const modal = document.createElement('div');
    modal.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        right: 0;
        bottom: 0;
        background-color: rgba(0, 0, 0, 0.5);
        display: flex;
        align-items: center;
        justify-content: center;
        z-index: 1000;
    `;

    const content = document.createElement('div');
    content.style.cssText = `
        background-color: white;
        padding: 2rem;
        border-radius: 8px;
        max-width: 500px;
        box-shadow: 0 4px 16px rgba(0, 0, 0, 0.2);
    `;

    const date = new Date(bookingData.date + 'T' + bookingData.time);
    const formattedDate = date.toLocaleDateString('sv-SE', {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
    });

    content.innerHTML = `
        <h2 style="color: #00d404; margin-bottom: 1.5rem;">✓ Bokning Bekräftad!</h2>
        <p style="margin-bottom: 1rem;">Tack för din bokning, ${bookingData.name}!</p>
        
        <div style="background-color: #0aa128; padding: 1.5rem; border-radius: 4px; margin-bottom: 1.5rem;">
            <h3 style="color: #333; margin-bottom: 1rem;">Bokningsdetaljer:</h3>
            <p><strong>Datum & Tid:</strong> ${formattedDate}</p>
            <p><strong>Antal Gäster:</strong> ${bookingData.guests}</p>
            <p><strong>E-post:</strong> ${bookingData.email}</p>
            <p><strong>Telefon:</strong> ${bookingData.phone}</p>
            ${bookingData.comment ? `<p><strong>Meddelande:</strong> ${bookingData.comment}</p>` : ''}
        </div>

        <p style="font-size: 0.9rem; color: #c01010; margin-bottom: 1.5rem;">
            En bekräftelse har skickats till ${bookingData.email}. 
            Du kan ändra din bokning upp till 24 timmar innan bokningsdatum.
        </p>

        <button onclick="location.reload()" style="
            background-color: #12d400;
            color: white;
            border: none;
            padding: 0.75rem 1.5rem;
            border-radius: 4px;
            cursor: pointer;
            font-size: 1rem;
            width: 100%;
        ">Tillbaka till Startsida</button>
    `;

    modal.appendChild(content);
    document.body.appendChild(modal);

    // Stäng modal när man klickar utanför
    modal.addEventListener('click', function (e) {
        if (e.target === modal) {
            modal.remove();
        }
    });
}
