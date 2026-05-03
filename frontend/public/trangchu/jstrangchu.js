function initializeAnimations() {
  animateNumberCounters();
  animateProgressBars();
  animateTaskCounter();
  animateTargetPercentage();
}

function animateNumberCounters() {
  const numbers = document.querySelectorAll('.num-val');
  
  numbers.forEach(numEl => {
    const finalValue = parseInt(numEl.textContent);
    const duration = 1000;
    const startTime = performance.now();
    
    function animate(currentTime) {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const easeProgress = 1 - Math.pow(1 - progress, 3);
      const currentValue = Math.floor(finalValue * easeProgress);
      
      numEl.textContent = currentValue;
      
      if (progress < 1) {
        requestAnimationFrame(animate);
      } else {
        numEl.textContent = finalValue;
      }
    }
    
    requestAnimationFrame(animate);
  });
}

function animateProgressBars() {
  const progBars = document.querySelectorAll('.prog-bar div');
  const targetBars = document.querySelectorAll('.t-bar');
  
  progBars.forEach((bar, index) => {
    const targetWidth = bar.style.width;
    bar.style.width = '0';
    setTimeout(() => {
      bar.style.transition = 'width 1s ease-out';
      bar.style.width = targetWidth;
    }, index * 100);
  });
  
  targetBars.forEach((bar, index) => {
    const targetWidth = bar.style.width;
    bar.style.width = '0';
    setTimeout(() => {
      bar.style.transition = 'width 1.2s ease-out';
      bar.style.width = targetWidth;
    }, 200 + index * 100);
  });
}

function animateTaskCounter() {
  const taskHead = document.querySelector('.task-head h2');
  if (!taskHead) return;
  
  const text = taskHead.textContent; // "2/5"
  const [current, total] = text.split('/').map(x => parseInt(x));
  
  const duration = 1000;
  const startTime = performance.now();
  
  function animate(currentTime) {
    const elapsed = currentTime - startTime;
    const progress = Math.min(elapsed / duration, 1);
    const easeProgress = 1 - Math.pow(1 - progress, 3);
    const currentValue = Math.floor(current * easeProgress);
    
    taskHead.textContent = currentValue + '/' + total;
    
    if (progress < 1) {
      requestAnimationFrame(animate);
    } else {
      taskHead.textContent = current + '/' + total;
    }
  }
  
  requestAnimationFrame(animate);
}

function animateTargetPercentage() {
  const targetHead = document.querySelector('.target-head h2');
  if (!targetHead) return;
  
  const text = targetHead.textContent.replace('%', '');
  const targetValue = parseInt(text);
  
  const duration = 1500;
  const startTime = performance.now();
  
  function animate(currentTime) {
    const elapsed = currentTime - startTime;
    const progress = Math.min(elapsed / duration, 1);
    const easeProgress = 1 - Math.pow(1 - progress, 3);
    const currentValue = Math.floor(targetValue * easeProgress);
    
    targetHead.textContent = currentValue + '%';
    
    if (progress < 1) {
      requestAnimationFrame(animate);
    } else {
      targetHead.textContent = targetValue + '%';
    }
  }
  
  requestAnimationFrame(animate);
}

document.addEventListener('DOMContentLoaded', () => {
    initializeAnimations();
    
    let timerInterval;
    let timeLeft = 2 * 60 + 35; 
    const timerDisplay = document.querySelector('.timer-ring h2');
    const playBtn = document.querySelector('.timer-actions button:first-child');
    const pauseBtn = document.querySelector('.timer-actions button:last-child');

    function updateTimerDisplay() {
        const m = Math.floor(timeLeft / 60).toString().padStart(2, '0');
        const s = (timeLeft % 60).toString().padStart(2, '0');
        timerDisplay.textContent = `${m}:${s}`;
    }

    playBtn.addEventListener('click', () => {
        playBtn.style.color = '#ffcc00';
        playBtn.style.borderColor = '#ffcc00';
        pauseBtn.style.color = '';
        pauseBtn.style.borderColor = '';

        clearInterval(timerInterval);
        timerInterval = setInterval(() => {
            if(timeLeft > 0) {
                timeLeft--;
                updateTimerDisplay();
            } else {
                clearInterval(timerInterval);
                alert("Hết giờ Deep Work! Hãy nghỉ ngơi chút nhé.");
                playBtn.style.color = '';
                playBtn.style.borderColor = '';
            }
        }, 1000);
    });

    pauseBtn.addEventListener('click', () => {
        clearInterval(timerInterval);
        pauseBtn.style.color = '#ffcc00';
        pauseBtn.style.borderColor = '#ffcc00';
        playBtn.style.color = '';
        playBtn.style.borderColor = '';
    });

    const tasks = document.querySelectorAll('.task-row');
    tasks.forEach(task => {
        task.addEventListener('click', () => {
            // Đảo ngược trạng thái 'done'
            task.classList.toggle('done');
            
            const icon = task.querySelector('.check-icon, .empty-circle');
            
            if(task.classList.contains('done')) {
                icon.className = 'fas fa-check-circle check-icon';
                // Trigger reflow to restart animation
                icon.offsetHeight;
            } else {
                icon.className = 'empty-circle';
            }
        });
    });

    const menuHeads = document.querySelectorAll('.menu-head');
    menuHeads.forEach(head => {
        head.addEventListener('click', () => {
            const icon = head.querySelector('i');
            const body = head.nextElementSibling; 
            
            if(body && body.classList.contains('menu-body')) {
                if(body.style.display === 'none') {
                    body.style.display = 'block';
                    icon.className = 'fas fa-chevron-up';
                } else {
                    body.style.display = 'none';
                    icon.className = 'fas fa-chevron-down';
                }
            } else {
                // Bấm vào mục chưa có nội dung (như IELTS Study Plan)
                alert("Mục này chưa có dữ liệu chi tiết!");
            }
        });
    });

    const navLinks = document.querySelectorAll('.nav-links a');
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault(); // Ngăn trình duyệt load lại trang
            navLinks.forEach(l => l.classList.remove('active'));
            link.classList.add('active');
        });
    });

    const settingsBtn = document.querySelector('.btn-text');
    const bellBtn = document.querySelectorAll('.btn-icon')[0]; // Nút chuông
    
    settingsBtn.addEventListener('click', () => {
        alert('Mở bảng điều khiển Setting System...');
    });
    
    bellBtn.addEventListener('click', () => {
        alert('Bạn có 3 thông báo chưa đọc!');
    });

});s