// Formularz zapisu: data urodzenia (dd.mm.rrrr) i minimalny wiek
const MIN_AGE = 16;
const birthInput = document.querySelector('#birth-date');
const birthError = document.querySelector('#birth-date-error');

function getBirthDateError(value) {
  if (!value) return 'Podaj datę urodzenia.';

  if (!/^\d{2}\.\d{2}\.\d{4}$/.test(value)) {
    return 'Wpisz pełną datę: dd.mm.rrrr, np. 24.03.1985.';
  }

  const [day, month, year] = value.split('.').map(Number);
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

// Kropki wstawiają się same; "1.2.1985" zamienia się na "01.02.1985"
function formatBirthDate(text, padSingleDigits) {
  const padded = padSingleDigits
    ? text.replace(/^(\d)\D/, '0$1.').replace(/^(\d{2}\D)(\d)\D/, '$10$2.')
    : text;
  const digits = padded.replace(/\D/g, '').slice(0, 8);

  return [digits.slice(0, 2), digits.slice(2, 4), digits.slice(4)]
    .filter(Boolean)
    .join('.');
}

function updateBirthDate() {
  const typed = birthInput.value;
  const caret = birthInput.selectionStart;
  const value = formatBirthDate(typed, caret === typed.length);

  if (value !== typed) {
    birthInput.value = value;

    // Poprawka w środku daty: kursor zostaje przy tej samej cyfrze
    if (caret < typed.length) {
      let left = typed.slice(0, caret).replace(/\D/g, '').length;
      let position = 0;
      while (left > 0 && position < value.length) {
        if (value[position] !== '.') left -= 1;
        position += 1;
      }
      birthInput.setSelectionRange(position, position);
    }
  }

  // Niepusty komunikat blokuje wysłanie formularza
  const message = getBirthDateError(value);
  birthInput.setCustomValidity(message);
  return message;
}

birthInput.addEventListener('input', () => {
  const message = updateBirthDate();
  showBirthDateError(birthInput.value.length === 10 ? message : '');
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
