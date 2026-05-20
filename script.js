document.addEventListener("DOMContentLoaded", () => {
    // ---------- Oyunlar Modal ----------
    const gameItems = document.querySelectorAll(".game-item img");
    const gameModal = document.getElementById("gameModal");
    const gameModalTitle = document.getElementById("modal-title");
    const gameModalModels = document.getElementById("modal-models");
    const closeGameModal = document.getElementById("closeModal");

    gameItems.forEach(img => {
        img.addEventListener("click", () => {
            const title = img.getAttribute("data-title");
            const models = img.getAttribute("data-models");

            gameModalTitle.textContent = title;
            gameModalModels.textContent = "Oynanabilir Modeller: " + models;

            gameModal.classList.add("show");
        });
    });

    closeGameModal.addEventListener("click", () => {
        gameModal.classList.remove("show");
    });

    gameModal.addEventListener("click", (e) => {
        if(e.target === gameModal){
            gameModal.classList.remove("show");
        }
    });

    // ---------- Playstation Modelleri Modal Slider ----------
    const psButton = document.querySelector(".model-button");
    const psModal = document.getElementById("psModal");
    const psTitle = document.getElementById("ps-title");
    const psImg = document.getElementById("ps-img");
    const psDesc = document.getElementById("ps-desc");
    const closePsModal = document.getElementById("closePsModal");
    const prevModel = document.getElementById("prevModel");
    const nextModel = document.getElementById("nextModel");

    const psModels = [
        { name: "PLAYSTATION 1", img: "resimler/PS1.jpg", desc: "PS1, Sony’nin ilk PlayStation konsolu olarak 1994’te çıktı. 3D oyunları popülerleştirdi ve CD tabanlı oyun sistemi ile geniş bir oyun kütüphanesi sundu. Grafikler ve işlem gücü modern standartlara göre sınırlıydı, ancak döneminin devrim niteliğinde oyun deneyimini sağlıyordu." },
        { name: "PLAYSTATION 2", img: "resimler/PS2.jpg", desc: "PS2, 2000’de piyasaya sürüldü ve tarihin en çok satan oyun konsolu oldu. DVD desteği ile hem oyun hem multimedya amaçlı kullanılabiliyordu. Gelişmiş grafik ve işlemci kapasitesi, daha büyük ve detaylı oyun dünyalarına olanak tanıdı." },
        { name: "PLAYSTATION 3", img: "resimler/PS3.jpg", desc: "PS3, 2006’da çıktı ve Blu-ray diskleri destekleyerek yüksek çözünürlüklü oyun ve film deneyimi sundu. Çevrimiçi oyun ve PlayStation Network hizmetleri ile oyun deneyimini internete taşıdı. Grafikler PS2’ye göre büyük bir sıçrama yaptı." },
        { name: "PLAYSTATION 4", img: "resimler/PS4.jpg", desc: "PS4, 2013’te çıktı ve modern oyunlarda güçlü bir performans sunuyor. Sosyal paylaşım ve çevrimiçi platformlar PS4’te önemli özellikler haline geldi. 1080p ve bazı oyunlarda 4K desteği, hızlı yükleme ve akıcı oyun deneyimi ile öne çıkıyor." },
        { name: "PLAYSTATION 5", img: "resimler/PS5.jpg", desc: "PS5, 2020’de yeni nesil olarak piyasaya sürüldü ve ultra hızlı SSD ile oyunların neredeyse anında yüklenmesini sağlıyor. 4K çözünürlük, 60–120 FPS ve ray tracing gibi teknolojilerle görselliği üst seviyeye taşıyor. Ayrıca geriye uyumluluk sayesinde PS4 oyunlarını da oynayabilmek mümkün." },
    ];

    let currentIndex = 0;

    function showModel(index){
        const model = psModels[index];
        psTitle.textContent = model.name;
        psImg.src = model.img;
        psDesc.textContent = model.desc;
    }

    psButton.addEventListener("click", () => {
        currentIndex = 0;
        showModel(currentIndex);
        psModal.classList.add("show");
    });

    nextModel.addEventListener("click", () => {
        currentIndex = (currentIndex + 1) % psModels.length;
        showModel(currentIndex);
    });

    prevModel.addEventListener("click", () => {
        currentIndex = (currentIndex - 1 + psModels.length) % psModels.length;
        showModel(currentIndex);
    });

    closePsModal.addEventListener("click", () => {
        psModal.classList.remove("show");
    });

    psModal.addEventListener("click", (e) => {
        if(e.target === psModal){
            psModal.classList.remove("show");
        }
    });
});






  // ---------- hesabım menüsü----------


document.addEventListener("DOMContentLoaded", () => {

    const profileText = document.querySelector(".profile-text-container");
    const profileMenu = document.getElementById("profileMenu");

    // Hesabım tıklanınca aç / kapat
    profileText.addEventListener("click", (e) => {
        e.stopPropagation(); // dış tıklamaya gitmesini engeller
        profileMenu.style.display =
           profileMenu.style.display === "block" ? "none" : "block";


    });

    // Menüye tıklanınca kapanmasın
    profileMenu.addEventListener("click", (e) => {
        e.stopPropagation();
    });

    // Sayfanın herhangi bir yerine tıklanınca kapat
    document.addEventListener("click", () => {
        profileMenu.style.display = "none";
    });


});









// oyunlar butonu 
document.addEventListener("DOMContentLoaded", () => {
    const allGamesBtn = document.getElementById("allGamesBtn");
    const gameList = document.querySelector(".game-list-container");

    allGamesBtn.addEventListener("click", () => {
        // sayfayı oyun listesine kaydır
        gameList.scrollIntoView({ behavior: "smooth" });
    });
});
document.addEventListener("DOMContentLoaded", () => {
    const allGamesBtn = document.getElementById("allGamesBtn");
    const gameList = document.querySelector(".game-list-container");

    allGamesBtn.addEventListener("click", () => {
        // Oyun listesi üstünü al
        const topPos = gameList.getBoundingClientRect().top + window.pageYOffset;
        window.scrollTo({
            top: topPos - 70,
            behavior: "smooth"
        });
    });
});





const arrows = document.querySelectorAll(".arrow");
const gameLists = document.querySelectorAll(".game-list");

arrows.forEach((arrow,i) => {
    if(window.innerWidth <= 768) return;

    let clickCounter = 0;
    const imageItem = gameLists[i].querySelectorAll("img").length;
    
    arrow.addEventListener("click", function(){
        clickCounter++;
        if (imageItem - (5 + clickCounter) >= 0){
        gameLists[i].style.transform = `translateX(${gameLists[i].computedStyleMap().get("transform")[0].x.value - 310}px)`
    
}else{
    gameLists[i].style.transform = "translateX(0)"
    clickCounter = 0;

}
});
});


window.addEventListener("resize", () => {
    const arrows = document.querySelectorAll(".arrow");
    arrows.forEach((arrow,i) => {
        if(window.innerWidth <= 768){
            arrow.style.display = "none";  // küçük ekranlarda slider oklarını gizle
        } else {
            arrow.style.display = "block"; // büyük ekranlarda göster
        }
    });
});



function checkArrows() {
    const arrows = document.querySelectorAll(".arrow");
    arrows.forEach(arrow => {
        arrow.style.display = window.innerWidth <= 768 ? "none" : "block";
    });
}
window.addEventListener("resize", checkArrows);
checkArrows(); // sayfa yüklenince de kontrol et

// çıkış butonu
const logoutBtn = document.getElementById("logoutBtn");
const profileMenu = document.getElementById("profileMenu");

if (logoutBtn) {
    logoutBtn.addEventListener("click", () => {
        alert("Hesaptan çıkış yaptınız");
        profileMenu.style.display = "none";
    });
}
