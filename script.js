// NAVBAR VERTICAL
const navButtons=document.querySelectorAll('.top-nav button');
const pages=document.getElementById('pages');

navButtons.forEach((btn,i)=>{
  btn.onclick=()=>{
    navButtons.forEach(b=>b.classList.remove('active'));
    btn.classList.add('active');
    pages.style.transform=`translateY(-${i*100}vh)`;
  }
});

// PROFIL SUBPAGE
document.querySelectorAll('[data-sub]').forEach(btn=>{
  btn.onclick=()=>{
    document.querySelectorAll('[data-sub]').forEach(b=>b.classList.remove('active'));
    btn.classList.add('active');
    document.querySelectorAll('.subpage').forEach(p=>p.classList.remove('active'));
    document.getElementById(btn.dataset.sub).classList.add('active');
  }
});

// KARYA & PROYEK
document.querySelectorAll('.project-card button').forEach(btn => {
  btn.addEventListener('click', () => {
    alert('Project akan dibuka');
  });
});

function hubungiSaya() {
  alert("Silakan hubungi saya melalui kontak yang tersedia.");
}

document.querySelector('#home')
  .scrollIntoView({behavior:'smooth', block:'start'});

  document.getElementById("formKontak").addEventListener("submit", function(e){
    e.preventDefault();
    alert("Pesan berhasil dikirim!");
  });
  
  const reveals = document.querySelectorAll('.reveal');