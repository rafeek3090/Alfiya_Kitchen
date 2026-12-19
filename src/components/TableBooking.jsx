import { useState } from 'react';
import {
  bookingConfig,
  menuItems,
  restaurantInfo,
  visitDetails,
} from '../data/restaurant';
import './TableBooking.css';

function getTodayDateString() {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export default function TableBooking({
  selectedQuantities,
  onAddDish,
  onRemoveDish,
}) {
  const todayStr = getTodayDateString();
  const [date, setDate] = useState(todayStr);
  const [time, setTime] = useState(bookingConfig.timeSlots[0]);
  const [guests, setGuests] = useState(2);
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [errors, setErrors] = useState({});
  const [statusMessage, setStatusMessage] = useState(null);

  const chosenEntries = menuItems
    .filter((item) => (selectedQuantities[item.id] || 0) > 0)
    .map((item) => ({
      dish: item,
      qty: selectedQuantities[item.id],
    }));

  const chosenTotal = chosenEntries.reduce(
    (sum, entry) => sum + entry.dish.price * entry.qty,
    0
  );

  const cleanWhatsapp = (visitDetails.whatsappNumber || '').replace(/\D/g, '');
  const hasWhatsappNumber = cleanWhatsapp.length >= 8;

  const validate = () => {
    const nextErrors = {};

    if (!date) {
      nextErrors.date = 'Please pick a date.';
    } else if (date < todayStr) {
      nextErrors.date = 'Please choose today or a future date.';
    }

    if (!time) {
      nextErrors.time = 'Please choose a time.';
    }

    const guestCount = Number(guests);
    if (
      !Number.isInteger(guestCount) ||
      guestCount < 1 ||
      guestCount > bookingConfig.maxGuests
    ) {
      nextErrors.guests = `Guests must be between 1 and ${bookingConfig.maxGuests}.`;
    }

    if (name.trim().length < 2) {
      nextErrors.name = 'Please enter your name (at least 2 characters).';
    }

    const digits = phone.replace(/\D/g, '');
    if (digits.length < 7) {
      nextErrors.phone = 'Please enter a valid phone number (at least 7 digits).';
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    setStatusMessage(null);

    if (!validate()) {
      return;
    }

    if (!hasWhatsappNumber) {
      setStatusMessage({
        type: 'unavailable',
        text: 'Table booking is not available yet because our restaurant phone / WhatsApp number is still to be added. No booking has been placed or confirmed.',
      });
      return;
    }

    const dishLines =
      chosenEntries.length > 0
        ? chosenEntries
            .map(
              ({ dish, qty }) =>
                `- ${dish.name} x${qty} (${restaurantInfo.currency}${dish.price * qty})`
            )
            .join('\n')
        : '- No dishes pre-selected';

    const message = [
      `Hello ${restaurantInfo.name}, I would like to request a table:`,
      `Date: ${date}`,
      `Time: ${time}`,
      `Guests: ${guests}`,
      `Name: ${name.trim()}`,
      `Phone: ${phone.trim()}`,
      `Chosen sample dishes:\n${dishLines}`,
      chosenEntries.length > 0
        ? `Estimated sample total: ${restaurantInfo.currency}${chosenTotal}`
        : null,
    ]
      .filter(Boolean)
      .join('\n');

    const waUrl = `https://wa.me/${cleanWhatsapp}?text=${encodeURIComponent(message)}`;
    window.open(waUrl, '_blank', 'noopener,noreferrer');

    setStatusMessage({
      type: 'whatsapp-opened',
      text: 'WhatsApp opened with your table request. Your booking is not confirmed until Alfiya Kitchen replies.',
    });
  };

  return (
    <section
      id="table-booking"
      className="section booking-section"
      aria-labelledby="booking-heading"
    >
      <div className="container">
        <div className="section-header">
          <div>
            <p className="section-eyebrow">Table request</p>
            <h2 id="booking-heading" className="section-title">
              Request a table
            </h2>
            <p className="section-subtitle">
              Fill in your details and chosen dishes to compose a WhatsApp table
              request. Requests are never auto-confirmed.
            </p>
          </div>
        </div>

        <div className="booking-grid">
          <form
            className="booking-form"
            onSubmit={handleSubmit}
            noValidate
          >
            <div className="booking-form__row">
              <div className="booking-field">
                <label htmlFor="booking-date" className="booking-field__label">
                  Date
                </label>
                <input
                  id="booking-date"
                  type="date"
                  min={todayStr}
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  aria-invalid={Boolean(errors.date)}
                  aria-describedby={errors.date ? 'err-date' : undefined}
                  className="booking-field__input"
                />
                {errors.date && (
                  <p id="err-date" className="booking-field__error" role="alert">
                    {errors.date}
                  </p>
                )}
              </div>

              <div className="booking-field">
                <label htmlFor="booking-time" className="booking-field__label">
                  Time
                </label>
                <select
                  id="booking-time"
                  value={time}
                  onChange={(e) => setTime(e.target.value)}
                  aria-invalid={Boolean(errors.time)}
                  aria-describedby={errors.time ? 'err-time' : undefined}
                  className="booking-field__input"
                >
                  {bookingConfig.timeSlots.map((slot) => (
                    <option key={slot} value={slot}>
                      {slot}
                    </option>
                  ))}
                </select>
                {errors.time && (
                  <p id="err-time" className="booking-field__error" role="alert">
                    {errors.time}
                  </p>
                )}
              </div>

              <div className="booking-field">
                <label htmlFor="booking-guests" className="booking-field__label">
                  Guests
                </label>
                <input
                  id="booking-guests"
                  type="number"
                  min={1}
                  max={bookingConfig.maxGuests}
                  value={guests}
                  onChange={(e) => setGuests(e.target.value)}
                  aria-invalid={Boolean(errors.guests)}
                  aria-describedby={errors.guests ? 'err-guests' : undefined}
                  className="booking-field__input"
                />
                {errors.guests && (
                  <p id="err-guests" className="booking-field__error" role="alert">
                    {errors.guests}
                  </p>
                )}
              </div>
            </div>

            <div className="booking-form__row booking-form__row--two">
              <div className="booking-field">
                <label htmlFor="booking-name" className="booking-field__label">
                  Your name
                </label>
                <input
                  id="booking-name"
                  type="text"
                  placeholder="Full name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  aria-invalid={Boolean(errors.name)}
                  aria-describedby={errors.name ? 'err-name' : undefined}
                  className="booking-field__input"
                />
                {errors.name && (
                  <p id="err-name" className="booking-field__error" role="alert">
                    {errors.name}
                  </p>
                )}
              </div>

              <div className="booking-field">
                <label htmlFor="booking-phone" className="booking-field__label">
                  Phone number
                </label>
                <input
                  id="booking-phone"
                  type="tel"
                  placeholder="10-digit mobile number"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  aria-invalid={Boolean(errors.phone)}
                  aria-describedby={errors.phone ? 'err-phone' : undefined}
                  className="booking-field__input"
                />
                {errors.phone && (
                  <p id="err-phone" className="booking-field__error" role="alert">
                    {errors.phone}
                  </p>
                )}
              </div>
            </div>

            {!hasWhatsappNumber && (
              <p className="booking-availability">
                WhatsApp number status: <strong>To be added</strong> — booking
                requests are not available yet until a contact number is added
                in <code>src/data/restaurant.js</code>.
              </p>
            )}

            <button type="submit" className="btn btn--gold booking-submit">
              {hasWhatsappNumber
                ? 'Request table on WhatsApp'
                : 'Check booking availability'}
            </button>

            {statusMessage && (
              <div
                className={`booking-status booking-status--${statusMessage.type}`}
                role="status"
                aria-live="polite"
              >
                {statusMessage.text}
              </div>
            )}
          </form>

          <aside className="booking-dishes" aria-label="Chosen dishes for your table">
            <h3 className="booking-dishes__title">Chosen dishes</h3>
            {chosenEntries.length === 0 ? (
              <div className="booking-dishes__empty">
                <p>
                  No dishes picked yet. Add dishes in{' '}
                  <a href="#build-thali" className="booking-dishes__link">
                    Build your thali
                  </a>{' '}
                  or add a quick sample below:
                </p>
                <div className="booking-dishes__quick">
                  {menuItems.slice(0, 3).map((dish) => (
                    <button
                      key={dish.id}
                      type="button"
                      className="booking-quick-btn"
                      onClick={() => onAddDish(dish.id)}
                    >
                      + {dish.name} ({restaurantInfo.currency}
                      {dish.price})
                    </button>
                  ))}
                </div>
              </div>
            ) : (
              <>
                <ul className="booking-dishes__list">
                  {chosenEntries.map(({ dish, qty }) => (
                    <li key={dish.id} className="booking-dishes__item">
                      <div>
                        <span className="booking-dishes__name">{dish.name}</span>
                        <span className="booking-dishes__price">
                          {restaurantInfo.currency}
                          {dish.price * qty}
                        </span>
                      </div>

                      <div className="qty-stepper">
                        <button
                          type="button"
                          className="qty-stepper__btn"
                          onClick={() => onRemoveDish(dish.id)}
                          aria-label={`Remove one ${dish.name}`}
                        >
                          −
                        </button>
                        <span className="qty-stepper__val">{qty}</span>
                        <button
                          type="button"
                          className="qty-stepper__btn"
                          onClick={() => onAddDish(dish.id)}
                          aria-label={`Add one more ${dish.name}`}
                        >
                          +
                        </button>
                      </div>
                    </li>
                  ))}
                </ul>

                <div className="booking-dishes__total">
                  <span>Sample dish total</span>
                  <span>
                    {restaurantInfo.currency}
                    {chosenTotal}
                  </span>
                </div>
              </>
            )}
          </aside>
        </div>
      </div>
    </section>
  );
}
