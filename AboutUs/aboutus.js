const form = document.getElementById('Feedback-Form');

  form.addEventListener('submit', (event) => {
    event.preventDefault(); // Prevent the default form submission

    // Gather form input
    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const subject = document.getElementById('subject').value;
    const message = document.getElementById('message').value;

    // Simulate sending data
    setTimeout(() => {
      document.getElementById('response-message').textContent = 'Message sent successfully!';
      alert("Thanks for your message");
      form.reset(); // Clear the form
    }, 1000);
  });