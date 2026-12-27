<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Twin Cities Animal Rescue | Contact &amp; Get Involved</title>
  <link rel="stylesheet" href="styles.css">
  <script src="script.js" defer></script>
</head>
<body>
  <header>
    <div class="header-inner">
      <div class="brand-bar">
        <img class="site-logo" src="rescue-logo_c.png" alt="Twin Cities Animal Rescue mint-green pet emblem logo">
        <div>
          <h1>Contact Twin Cities Animal Rescue</h1>
          <p class="tagline">Reach out to volunteer, become a foster parent, or request adoption information.</p>
        </div>
      </div>
      <nav aria-label="Primary Navigation">
        <ul>
          <li><a href="index.html">Home</a></li>
          <li><a href="services.html">Adoption, Foster &amp; Volunteer</a></li>
          <li><a href="about.html">About Us</a></li>
          <li><a href="contact.html" aria-current="page">Contact &amp; Get Involved</a></li>
        </ul>
      </nav>
    </div>
  </header>
  <main>
    <section>
      <h2>Volunteer or Foster Interest Form</h2>
      <p>Complete the form below and our volunteer or adoption coordinator will follow up within two business days.</p>
      <form id="inquiry-form" action="#" method="post" novalidate>
        <fieldset>
          <legend>Your Contact Information</legend>
          <label for="full-name">Full Name:</label>
          <input type="text" id="full-name" name="full-name" required>
          <span id="full-name-error" style="color:#9B1C1C;font-weight:700;" aria-live="polite"></span>

          <label for="email">Email Address:</label>
          <input type="email" id="email" name="email" required>
          <span id="email-error" style="color:#9B1C1C;font-weight:700;" aria-live="polite"></span>
        </fieldset>
        <fieldset>
          <legend>How Would You Like to Get Involved?</legend>
          <label for="interest-type">Interest Type:</label>
          <select id="interest-type" name="interest-type" required>
            <option value="">-- Please choose an option --</option>
            <option value="volunteer">Volunteer</option>
            <option value="foster">Foster Parent</option>
            <option value="adoption">Adoption Information</option>
          </select>
          <span id="interest-type-error" style="color:#9B1C1C;font-weight:700;" aria-live="polite"></span>

          <label for="availability">Availability (Days &amp; Times):</label>
          <input type="text" id="availability" name="availability" placeholder="e.g., Weekends or Tuesday/Thursday evenings" required>
          <span id="availability-error" style="color:#9B1C1C;font-weight:700;" aria-live="polite"></span>

          <label for="pet-experience">Experience with Pets:</label>
          <select id="pet-experience" name="pet-experience" required>
            <option value="">-- Select your experience level --</option>
            <option value="first-time">First-time pet caregiver</option>
            <option value="some-experience">Some experience caring for dogs or cats</option>
            <option value="extensive">Extensive or multi-pet experience</option>
          </select>
          <span id="pet-experience-error" style="color:#9B1C1C;font-weight:700;" aria-live="polite"></span>

          <label for="message">Short Message (at least 15 characters):</label>
          <textarea id="message" name="message" rows="4" required></textarea>
          <span id="message-error" style="color:#9B1C1C;font-weight:700;" aria-live="polite"></span>
        </fieldset>
        <button type="submit">Submit Interest Inquiry</button>
        <p id="form-status" style="font-weight:700;" role="status" aria-live="polite"></p>
      </form>
    </section>
    <section>
      <h2>Service Area &amp; Office Hours</h2>
      <p><strong>Service Area:</strong> Twin Cities Seven-County Metro Area (Minneapolis, St. Paul, and surrounding suburbs).</p>
      <p><strong>Office Hours:</strong> Tuesday&ndash;Friday: 10:00 AM &ndash; 6:00 PM | Saturday: 10:00 AM &ndash; 4:00 PM | Sunday&ndash;Monday: Closed (Foster &amp; Emergency Support by Appointment).</p>
    </section>
  </main>
  <footer>
    <p>&copy; 2026 Twin Cities Animal Rescue. Serving the Minneapolis&ndash;St. Paul Metro Area.</p>
  </footer>
</body>
</html>
