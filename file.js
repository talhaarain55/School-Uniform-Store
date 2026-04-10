const form = document.getElementById('form');
const msg = document.getElementById('form-message');

form.addEventListener('submit', function (e) {
  e.preventDefault();
  msg.textContent = "Message sent successfully!";
  form.reset();

  setTimeout(() => {
    msg.textContent = "";
  }, 4000);
});
