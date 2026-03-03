const gifts = [
    "Một bông hoa hồng tươi thắm! 🌹",
    "Một thanh Socola ngọt ngào! 🍫",
    "Một tấm thiệp viết tay chân thành! 💌",
    "Một chậu cây sen đá nhỏ xinh! 🪴",
   
    "Một hộp kẹo trái cây sắc màu! 🍬",
    
    "Một ly trà sữa full topping! 🧋"
];

// Hiệu ứng khi mở trang web
anime({
    targets: '.element-to-animate',
    translateY: [50, 0],
    opacity: [0, 1],
    delay: anime.stagger(200),
    easing: 'easeOutExpo',
    duration: 1500
});


function drawGift() {
    const giftText = document.getElementById("gift-text");
    const drawBtn = document.getElementById("draw-btn");
    const giftBox = document.getElementById("box");

    drawBtn.disabled = true;
    drawBtn.innerText = "Đang quay...";

    // Hiệu ứng hộp quà lắc lư khi quay
    let spinAnimation = anime({
        targets: giftBox,
        scale: [1, 1.05, 1],
        rotate: [0, 3, -3, 0],
        duration: 350,
        loop: true,
        easing: 'easeInOutSine'
    });

    let counter = 0;
    
    let interval = setInterval(function() {
        let randomIndex = Math.floor(Math.random() * gifts.length);
        giftText.innerText = gifts[randomIndex];
        counter++;

        if (counter >= 30) {
            clearInterval(interval);
            spinAnimation.pause(); 

            let finalIndex = Math.floor(Math.random() * gifts.length);
            giftText.innerText = "🎉 " + gifts[finalIndex] + " 🎉";

            // Hiệu ứng chốt quà nảy lên
            anime({
                targets: giftBox,
                scale: [0.8, 1.15, 1],
                duration: 1000,
                easing: 'easeOutElastic(1, .5)'
            });

            // Pháo giấy
            confetti({
                particleCount: 150, // Số lượng pháo
                spread: 100,        
                origin: { y: 0.6 },  
                colors: ['#ff7675', '#e84393', '#fdcb6e', '#55efc4'] 
            });

            drawBtn.disabled = false;
            drawBtn.innerText = "Bốc Quà Lần Nữa!";
        }
    }, 100); 
}