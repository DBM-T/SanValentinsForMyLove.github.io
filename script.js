
let step = 1;
const dialogText = document.getElementById('dialog-text');
const nextBtn1 = document.getElementById('next-btn-1');
const nextBtn2 = document.getElementById('next-btn-2');
const taylorImg = document.querySelector('.taylor-img');
const noBtn = document.getElementById('no-btn');


function nextDialog() {
  
    dialogText.style.opacity = 0; // Efecto fade out breve
    setTimeout(() => {
        dialogText.innerText = "Él te ama mucho y eres la persona más importante para él. Por lo cual quería hacerte una invitación muy especial...";
        dialogText.style.opacity = 1;
        
       
        taylorImg.src = "https://freepngimg.com/thumb/taylor_swift/21167-1-taylor-swift-image.png";
    }, 300);

   
    nextBtn1.classList.add('hidden');
    nextBtn2.classList.remove('hidden');
}

function showLetter() {
    document.getElementById('step-1').classList.remove('active');
    document.getElementById('step-1').classList.add('hidden');
    document.getElementById('step-2').classList.remove('hidden');
    document.getElementById('step-2').classList.add('active');
}


function openEnvelope() {
    const envelope = document.querySelector('.envelope-wrapper');
    if (!envelope.classList.contains('open')) {
        envelope.classList.add('open');
        document.querySelector('.click-hint').style.display = 'none';
        
        
        setTimeout(() => {
            document.getElementById('response-buttons').classList.remove('hidden');
        }, 600);
    }
}


function moveButton() {
    const width = window.innerWidth;
    const height = window.innerHeight;
    
   
    const newLeft = Math.random() * (width - 150); 
    const newTop = Math.random() * (height - 150);

    noBtn.style.position = 'fixed'; 
    noBtn.style.left = newLeft + 'px';
    noBtn.style.top = newTop + 'px';
}


noBtn.addEventListener('mouseover', moveButton); 
noBtn.addEventListener('touchstart', (e) => { 
    e.preventDefault(); 
    moveButton();
});


function celebrate() {
    document.getElementById('step-2').classList.add('hidden');
    document.getElementById('step-3').classList.remove('hidden');
    document.getElementById('step-3').classList.add('active');
    
    createBalloons();
}

function createBalloons() {
    const container = document.querySelector('.balloons-container');
    const colors = ['#ff7675', '#74b9ff', '#ffeaa7', '#fab1a0', '#e17055'];
    
    
    for (let i = 0; i < 30; i++) {
        const balloon = document.createElement('div');
        balloon.classList.add('balloon');
        
        
        const left = Math.random() * 100;
        balloon.style.left = left + 'vw';
        
       
        const color = colors[Math.floor(Math.random() * colors.length)];
        balloon.style.background = color;
        
        
        const duration = Math.random() * 2 + 3; 
        balloon.style.animationDuration = duration + 's';
        
        container.appendChild(balloon);
    }
}
