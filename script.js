const doctorsData = [
  {
    name: "Dr. Andika Pratama",
    specialty: "Cardiologist",
    rating: "4.9",
    photo: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&w=500&q=80"
  },
  {
    name: "Dr. Sheeza",
    specialty: "Pediatrician",
    rating: "5.0",
    photo: "https://images.unsplash.com/photo-1594824476967-48c8b964273f?auto=format&fit=crop&w=500&q=80"
  },
  {
    name: "Dr. Budi Santoso",
    specialty: "General Surgeon",
    rating: "4.8",
    photo: "https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&w=500&q=80"
  },
  {
    name: "Rr. Meilani Putri",
    specialty: "Internal Medicine",
    rating: "4.9",
    photo: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=500&q=80"
  },
  {
    name: "Dr. Farhan Siddiqui",
    specialty: "Neurologist",
    rating: "4.9",
    photo: "https://images.unsplash.com/photo-1537368910025-700350fe46c7?auto=format&fit=crop&w=500&q=80"
  }
];

let doctorStartIndex = 0;

const doctorsGrid = document.getElementById("doctorsGrid");
const prevDoctorsBtn = document.getElementById("prevDoctorsBtn");
const nextDoctorsBtn = document.getElementById("nextDoctorsBtn");

const mobileMenuBtn = document.getElementById("mobileMenuBtn");
const navLinks = document.getElementById("navLinks");

const bookingModal = document.getElementById("bookingModal");
const serviceField = document.getElementById("serviceField");
const visitorName = document.getElementById("visitorName");
const timeSlot = document.getElementById("timeSlot");
const bookingForm = document.getElementById("bookingForm");
const bookingConfirmation = document.getElementById("bookingConfirmation");
const closeModalBtn = document.getElementById("closeModalBtn");
const cancelModalBtn = document.getElementById("cancelModalBtn");

function renderDoctors() {
  const visibleDoctors = [];
  for (let i = 0; i < 4; i++) {
    const idx = (doctorStartIndex + i) % doctorsData.length;
    visibleDoctors.push(doctorsData[idx]);
  }

  doctorsGrid.innerHTML = visibleDoctors
    .map(
      (doc) => `
      <article class="doctor-card" data-doc="${doc.name} (${doc.specialty})">
        <img src="${doc.photo}" alt="${doc.name}" />
        <h4>${doc.name}</h4>
        <p>${doc.specialty}</p>
        <div class="doctor-rating">
          <svg width="14" height="14" viewBox="0 0 24 24">
            <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
          </svg>
          <span>${doc.rating}</span>
        </div>
      </article>
    `
    )
    .join("");

  document.querySelectorAll(".doctor-card").forEach((card) => {
    card.addEventListener("click", () => {
      openBookingModal(card.dataset.doc);
    });
  });
}

function openBookingModal(serviceLabel) {
  serviceField.value = serviceLabel;
  bookingConfirmation.hidden = true;
  bookingConfirmation.textContent = "";
  bookingModal.classList.add("open");
}

function closeBookingModal() {
  bookingModal.classList.remove("open");
}

prevDoctorsBtn.addEventListener("click", () => {
  doctorStartIndex = (doctorStartIndex - 1 + doctorsData.length) % doctorsData.length;
  renderDoctors();
});

nextDoctorsBtn.addEventListener("click", () => {
  doctorStartIndex = (doctorStartIndex + 1) % doctorsData.length;
  renderDoctors();
});

mobileMenuBtn.addEventListener("click", () => {
  navLinks.classList.toggle("open");
});

document.querySelectorAll("[data-booking]").forEach((trigger) => {
  trigger.addEventListener("click", () => {
    openBookingModal(trigger.dataset.booking);
  });
});

closeModalBtn.addEventListener("click", closeBookingModal);
cancelModalBtn.addEventListener("click", closeBookingModal);

bookingModal.addEventListener("click", (e) => {
  if (e.target === bookingModal) {
    closeBookingModal();
  }
});

bookingForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const demoId = "ANV-" + Math.floor(1000 + Math.random() * 9000);
  bookingConfirmation.hidden = false;
  bookingConfirmation.textContent = `Demo Confirmed (${demoId}): ${visitorName.value} booked "${serviceField.value}" for ${timeSlot.value}.`;
});

renderDoctors();