function openSlide(id){document.getElementById(id).style.display="block";}
function closeSlide(id){document.getElementById(id).style.display="none";}
function toggleMenu(){document.querySelector(".nav-links").classList.toggle("active");}

function toggleDarkMode(){
  document.body.classList.toggle("dark-mode");
  let mode=document.body.classList.contains("dark-mode")?"dark":"light";
  localStorage.setItem("theme",mode);
}
window.onload=function(){
  if(localStorage.getItem("theme")==="dark"){document.body.classList.add("dark-mode");}
};

function searchProduct() {
  let input = document.getElementById('searchBox').value.toLowerCase();
  let items = document.querySelectorAll('#productList li');
  let list = document.getElementById('productList');

  if (input.trim() === "") {
    // Jika kolom kosong, sembunyikan seluruh daftar
    list.style.display = "none";
    return;
  }

  let hasResult = false;
  items.forEach(item => {
    if (item.innerText.toLowerCase().includes(input)) {
      item.style.display = "block";
      hasResult = true;
    } else {
      item.style.display = "none";
    }
  });

  // Tampilkan list hanya jika ada hasil
  list.style.display = hasResult ? "block" : "none";
}


// Form Pemesanan ke WhatsApp
function submitOrder(event){
  event.preventDefault();
  const nama=document.getElementById("nama").value;
  const produk=document.getElementById("produk").value;
  const jumlah=document.getElementById("jumlah").value;
  const kontak=document.getElementById("kontak").value;

  const pesan=`Halo Snack 57! Saya ingin memesan:\n\nNama: ${nama}\nProduk: ${produk}\nJumlah: ${jumlah}\nKontak: ${kontak}`;
  const url=`https://wa.me/6289609218739?text=${encodeURIComponent(pesan)}`; // GANTI nomor WA di sini
  window.open(url,"_blank");

  document.getElementById("orderForm").reset();
  document.getElementById("successMessage").style.display="block";
  return false;
}
