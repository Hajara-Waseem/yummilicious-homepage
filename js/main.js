// Yummilicious: menu filter and table booking form.


// ---------- Menu filter ----------
// Each dish card has data-category (e.g. "mains"); each button has data-filter.
// Clicking a button shows the matching cards and hides the rest.

const filterButtons = document.querySelectorAll('.filter-btn');
const menuCards = document.querySelectorAll('.menu-grid li');

function applyFilter(category) {
  // Show a card if "all" is chosen or its category matches; hide it otherwise.
  menuCards.forEach((card) => {
    const matches = category === 'all' || card.dataset.category === category;
    card.hidden = !matches;
  });

  // Highlight only the button that was clicked.
  // aria-pressed tells screen readers which filter is on.
  filterButtons.forEach((button) => {
    const isActive = button.dataset.filter === category;
    button.classList.toggle('is-active', isActive);
    button.setAttribute('aria-pressed', String(isActive));
  });
}

filterButtons.forEach((button) => {
  button.addEventListener('click', () => applyFilter(button.dataset.filter));
});


// ---------- Table booking form ----------

const MIN_GUESTS = 1;
const MAX_GUESTS = 12;
const MIN_PHONE_DIGITS = 7;     // shortest number we accept
const MAX_PHONE_DIGITS = 15;    // international maximum (E.164)

// Today's date as YYYY-MM-DD in the visitor's local time.
// (toISOString() would use UTC and can give yesterday's date in Pakistan.)
function getToday() {
  const today = new Date();
  const year = today.getFullYear();
  const month = String(today.getMonth() + 1).padStart(2, '0');
  const day = String(today.getDate()).padStart(2, '0');

  return `${year}-${month}-${day}`;
}

const bookingForm = document.getElementById('booking-form');

if (bookingForm) {
  const nameInput = document.getElementById('customer-name');
  const phoneInput = document.getElementById('customer-phone');
  const dateInput = document.getElementById('booking-date');
  const guestsInput = document.getElementById('guests');
  const noteInput = document.getElementById('booking-note');
  const confirmation = document.getElementById('booking-confirmation');

  // Fields that can show an error (the note is optional, so it is not here).
  const validatedInputs = [nameInput, phoneInput, dateInput, guestsInput];

  // The browser stops people picking a past date in the calendar...
  dateInput.min = getToday();

  // Show an error under the field. Each error element's id is the field's
  // name plus "-error" (e.g. name="phone" -> id="phone-error").
  function showError(input, message) {
    document.getElementById(`${input.name}-error`).textContent = message;
    input.setAttribute('aria-invalid', 'true');   // tells screen readers the field is wrong
  }

  function clearErrors() {
    document.querySelectorAll('.error-message').forEach((error) => {
      error.textContent = '';
    });

    validatedInputs.forEach((input) => input.removeAttribute('aria-invalid'));
  }

  bookingForm.addEventListener('submit', (event) => {
    event.preventDefault();       // stay on the page; this form sends nothing

    clearErrors();
    confirmation.hidden = true;

    let isValid = true;

    // 1. Name: must not be empty or only spaces.
    if (nameInput.value.trim() === '') {
      showError(nameInput, 'Please enter your name.');
      isValid = false;
    }

    // 2. Phone: only digits, spaces, brackets, dashes and an optional leading +,
    //    with 7 to 15 digits in total (so "0300-123 4567" and "+92 300 1234567" pass).
    const phone = phoneInput.value.trim();
    const digits = phone.replace(/\D/g, '');

    if (!/^\+?[0-9\s()-]+$/.test(phone) ||
        digits.length < MIN_PHONE_DIGITS || digits.length > MAX_PHONE_DIGITS) {
      showError(phoneInput, 'Please enter a valid phone number.');
      isValid = false;
    }

    // 3. Date: required, and not in the past. ...but typing a date by hand skips
    //    the min attribute, so we check again here. YYYY-MM-DD text compares
    //    correctly with < because the biggest unit (year) comes first.
    if (dateInput.value === '') {
      showError(dateInput, 'Please select a booking date.');
      isValid = false;
    } else if (dateInput.value < getToday()) {
      showError(dateInput, 'Please choose today or a future date.');
      isValid = false;
    }

    // 4. Guests: a whole number from 1 to 12.
    const guests = Number(guestsInput.value);

    if (guestsInput.value === '' ||
        !Number.isInteger(guests) ||
        guests < MIN_GUESTS || guests > MAX_GUESTS) {
      showError(guestsInput, `Please choose between ${MIN_GUESTS} and ${MAX_GUESTS} guests.`);
      isValid = false;
    }

    // Stop here if any field is invalid; the errors are already showing.
    if (!isValid) {
      return;
    }

    // 5. Everything is valid: show a summary of the booking.
    //    textContent (not innerHTML) is used for the visitor's text so that
    //    anything they type is shown as plain text and can never run as code.
    const note = noteInput.value.trim();

    confirmation.innerHTML = '<h3>Booking Request Confirmed!</h3>';

    const summary = document.createElement('p');
    summary.textContent =
      `Thank you, ${nameInput.value.trim()}!\n` +
      `Phone: ${phone}\n` +
      `Date: ${dateInput.value}\n` +
      `Guests: ${guests}\n` +
      `Special Note: ${note || 'None'}`;

    confirmation.appendChild(summary);
    confirmation.hidden = false;

    bookingForm.reset();
    dateInput.min = getToday();   // reset() clears the form, so set the minimum date again

    confirmation.scrollIntoView({
      behavior: 'smooth',
      block: 'center'
    });
  });
}

