const donationImage = '/followers-club/donations.jpeg'

const messages = [
  'Your support helps us build a stronger community.',
  'Every contribution helps Followers Club grow.',
  'Thank you for supporting independent web development.',
  'Together we can build something meaningful.'
]

const footer = document.querySelector('footer')

if (footer) {
  const button = document.createElement('button')

  button.className = 'primary-btn donation-button'
  button.textContent = '♡ Support Followers Club'

  footer.appendChild(button)

  const modal = document.createElement('div')

  modal.className = 'donation-backdrop'

  modal.innerHTML = `
    <section class="donation-panel" role="dialog" aria-modal="true">
      <button class="donation-close" aria-label="Close">×</button>

      <span class="eyebrow">COMMUNITY SUPPORT</span>

      <h2>Support our journey</h2>

      <p>Your contribution helps us improve Followers Club.</p>

      <div class="donation-message"></div>

      <img class="donation-image" src="${donationImage}"
        alt="Donation QR code">

      <p>Scan the QR code using your banking app.</p>

      <button class="primary-btn full refresh-message">
        Suggest another message
      </button>

      <p class="notice">
        Donations are voluntary. Please verify payment details
        before making a payment.
      </p>
    </section>
  `

  document.body.appendChild(modal)

  const message = modal.querySelector('.donation-message')

  function suggestMessage() {
    message.textContent =
      messages[Math.floor(Math.random() * messages.length)]
  }

  button.onclick = () => {
    suggestMessage()
    modal.classList.add('open')
  }

  modal.querySelector('.donation-close').onclick = () => {
    modal.classList.remove('open')
  }

  modal.querySelector('.refresh-message').onclick = suggestMessage

  modal.onclick = event => {
    if (event.target === modal) {
      modal.classList.remove('open')
    }
  }

  document.addEventListener('keydown', event => {
    if (event.key === 'Escape') {
      modal.classList.remove('open')
    }
  })
}
