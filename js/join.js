// Formularz zapisu: data urodzenia (ddmmrrrr) i minimalny wiek
const MIN_AGE = 16;
const birthInput = document.querySelector('#birth-date');
const birthError = document.querySelector('#birth-date-error');

function getBirthDateError(value) {
  if (!value) return 'Podaj datę urodzenia.';

  if (!/^\d{8}$/.test(value)) {
    return 'Wpisz datę jako 8 cyfr: ddmmrrrr, np. 24031985.';
  }

  const day = Number(value.slice(0, 2));
  const month = Number(value.slice(2, 4));
  const year = Number(value.slice(4));
  const birthDate = new Date(year, month - 1, day);

  const isRealDate =
    year >= 1900 &&
    birthDate.getMonth() === month - 1 &&
    birthDate.getDate() === day;

  if (!isRealDate) return 'Taka data nie istnieje. Sprawdź dzień, miesiąc i rok.';

  const now = new Date();
  const latestAllowed = new Date(
    now.getFullYear() - MIN_AGE,
    now.getMonth(),
    now.getDate(),
  );

  if (birthDate > latestAllowed) {
    return `Do związku mogą zapisać się osoby, które ukończyły ${MIN_AGE} lat.`;
  }

  return '';
}

function showBirthDateError(message) {
  birthError.textContent = message;
  birthError.hidden = !message;
  birthInput.setAttribute('aria-invalid', message ? 'true' : 'false');
}

function updateBirthDate() {
  const digits = birthInput.value.replace(/\D/g, '').slice(0, 8);
  if (digits !== birthInput.value) birthInput.value = digits;

  // Niepusty komunikat blokuje wysłanie formularza
  const message = getBirthDateError(digits);
  birthInput.setCustomValidity(message);
  return message;
}

birthInput.addEventListener('input', () => {
  const message = updateBirthDate();
  showBirthDateError(birthInput.value.length === 8 ? message : '');
});

birthInput.addEventListener('blur', () => {
  if (birthInput.value) showBirthDateError(updateBirthDate());
});

birthInput.addEventListener('invalid', (event) => {
  event.preventDefault();
  showBirthDateError(updateBirthDate());
  if (birthInput.form.querySelector('input:invalid, textarea:invalid') === birthInput) {
    birthInput.focus();
  }
});

updateBirthDate();
