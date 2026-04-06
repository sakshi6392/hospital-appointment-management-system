const galleryData = [
    { url: "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?q=80&w=800", title: "Main Reception" },
    { url: "https://images.unsplash.com/photo-1516549655169-df83a0774514?q=80&w=800", title: "Advanced OT" },
    { url: "https://images.unsplash.com/photo-1512678080530-7760d81faba6?q=80&w=800", title: "Critical Care ICU" },
    { url: "https://images.unsplash.com/photo-1551076805-e1869033e561?q=80&w=800", title: "MRI Radiology" },
    { url: "https://images.unsplash.com/photo-1512677859289-868722942457?q=80&w=800", title: "Deluxe Suite" },
    { url: "https://images.unsplash.com/photo-1581595220892-b0739db3ba8c?q=80&w=800", title: "Pathology Lab" }
];

const doctors = [
    { name: "Dr. Sameer Malhotra", spec: "Cardiology", img: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?q=80&w=400" },
    { name: "Dr. Rajesh Varma", spec: "Cardiology", img: "https://images.unsplash.com/photo-1537368910025-700350fe46c7?q=80&w=400" },
    { name: "Dr. Ananya Iyer", spec: "Neurology", img: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?q=80&w=400" },
    { name: "Dr. Vikram Seth", spec: "Neurology", img: "https://images.unsplash.com/photo-1622253692010-333f2da6031d?q=80&w=400" },
    { name: "Dr. Robert D'Souza", spec: "Orthopedics", img: "https://images.unsplash.com/photo-1594824476967-48c8b964273f?q=80&w=400" },
    { name: "Dr. Amit Shah", spec: "Orthopedics", img: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?q=80&w=400" },
    { name: "Dr. Megha Sharma", spec: "Pathology", img: "https://images.unsplash.com/photo-1594824476967-48c8b964273f?q=80&w=400" },
    { name: "Dr. Sarah Khan", spec: "Pathology", img: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?q=80&w=400" },
    { name: "Dr. Kunal Kapoor", spec: "Pediatrics", img: "https://images.unsplash.com/photo-1537368910025-700350fe46c7?q=80&w=400" },
    { name: "Dr. Ishita Rai", spec: "Pediatrics", img: "https://images.unsplash.com/photo-1594824476967-48c8b964273f?q=80&w=400" }
];

const doctorDatabase = {
    "Cardiology": ["Dr. Sameer Malhotra", "Dr. Rajesh Varma"],
    "Neurology": ["Dr. Ananya Iyer", "Dr. Vikram Seth"],
    "Orthopedics": ["Dr. Robert D'Souza", "Dr. Amit Shah"],
    "Pathology": ["Dr. Megha Sharma", "Dr. Sarah Khan"],
    "Pediatrics": ["Dr. Kunal Kapoor", "Dr. Ishita Rai"]
};

// Observer for Scroll Reveal
const observer = new IntersectionObserver((entries) => {
    entries.forEach(e => { if(e.isIntersecting) e.target.classList.add('active'); });
}, { threshold: 0.1 });

function updateDoctorList() {
    const spec = document.getElementById('specSelect').value;
    const docSelect = document.getElementById('doctorSelect');
    docSelect.innerHTML = '<option value="" disabled selected>Select Doctor</option>';
    if (doctorDatabase[spec]) {
        doctorDatabase[spec].forEach(doc => {
            const option = document.createElement('option');
            option.value = doc; option.textContent = doc;
            docSelect.appendChild(option);
        });
    }
}

function scrollToBook(spec, name) {
    document.getElementById('specSelect').value = spec;
    updateDoctorList();
    document.getElementById('doctorSelect').value = name;
    document.getElementById('booking').scrollIntoView({ behavior: 'smooth' });
}

function init() {
    // Gallery with Individual Staggered Delay
    const galleryGrid = document.getElementById('mainGallery');
    galleryGrid.innerHTML = galleryData.map((item, index) => `
        <div class="gallery-item" style="transition-delay: ${index * 0.1}s">
            <div class="img-box"><img src="${item.url}" alt="${item.title}"></div>
            <h4 style="text-align:center; margin-top:10px; font-size:0.9rem;">${item.title}</h4>
        </div>
    `).join('');

    // Doctors
    document.getElementById('doctorGrid').innerHTML = doctors.map(doc => `
        <div class="doc-card">
            <img src="${doc.img}" alt="${doc.name}">
            <h3 style="font-size:1rem;">${doc.name}</h3>
            <p style="font-size:0.75rem; color:var(--teal); font-weight:800;">${doc.spec}</p>
            <button class="doc-book-btn" onclick="scrollToBook('${doc.spec}', '${doc.name}')">Book Appointment</button>
        </div>
    `).join('');

    // Start Observing
    document.querySelectorAll('.scroll-reveal').forEach(el => observer.observe(el));
    renderAppointments();
    lucide.createIcons();
}

// LocalStorage Logic
document.getElementById('appointmentForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const app = {
        id: Date.now(),
        patient: document.getElementById('patientName').value,
        doc: document.getElementById('doctorSelect').value,
        date: document.getElementById('appDate').value
    };
    let history = JSON.parse(localStorage.getItem('carelink_history')) || [];
    history.push(app);
    localStorage.setItem('carelink_history', JSON.stringify(history));
    alert("✅ Success! Appointment Booked.");
    e.target.reset();
    renderAppointments();
});

function renderAppointments() {
    const data = JSON.parse(localStorage.getItem('carelink_history')) || [];
    const list = document.getElementById('appointmentsList');
    if(data.length === 0) {
        list.innerHTML = '<p style="text-align:center; width:100%;">No appointments scheduled.</p>';
        return;
    }
    list.innerHTML = data.map(a => `
        <div class="app-card">
            <h4 style="color:var(--teal)">${a.patient}</h4>
            <p><strong>Dr:</strong> ${a.doc}</p>
            <p><strong>Date:</strong> ${a.date}</p>
            <button class="btn-delete" onclick="deleteApp(${a.id})">Delete</button>
        </div>
    `).join('');
}

function deleteApp(id) {
    let history = JSON.parse(localStorage.getItem('carelink_history'));
    history = history.filter(a => a.id !== id);
    localStorage.setItem('carelink_history', JSON.stringify(history));
    renderAppointments();
}

function clearAll() {
    if(confirm("Delete all history?")) {
        localStorage.removeItem('carelink_history');
        renderAppointments();
    }
}

window.onload = init;