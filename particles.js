/**
 * 粒子动画背景模块
 * 使用 Canvas 绘制动态粒子和连线效果
 */
(function () {
    const canvas = document.getElementById('particleCanvas');
    const context = canvas.getContext('2d');
    let particles = [];
    let animationFrameId = null;
    let mousePosition = { x: -1000, y: -1000 };

    const CONFIG = {
        particleCount: 80,
        maxConnectionDistance: 150,
        particleMinRadius: 1,
        particleMaxRadius: 3,
        particleMinSpeed: 0.2,
        particleMaxSpeed: 0.8,
        mouseInfluenceRadius: 200,
        colors: ['#6c5ce7', '#a29bfe', '#00cec9', '#81ecec', '#fd79a8'],
    };

    function resizeCanvas() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    }

    function randomBetween(min, max) {
        return Math.random() * (max - min) + min;
    }

    function createParticle() {
        const color = CONFIG.colors[Math.floor(Math.random() * CONFIG.colors.length)];
        return {
            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height,
            radius: randomBetween(CONFIG.particleMinRadius, CONFIG.particleMaxRadius),
            velocityX: randomBetween(-CONFIG.particleMaxSpeed, CONFIG.particleMaxSpeed),
            velocityY: randomBetween(-CONFIG.particleMaxSpeed, CONFIG.particleMaxSpeed),
            color: color,
            opacity: randomBetween(0.3, 0.8),
            pulseSpeed: randomBetween(0.01, 0.03),
            pulseDirection: 1,
        };
    }

    function initializeParticles() {
        particles = [];
        const adjustedCount = Math.min(CONFIG.particleCount, Math.floor((canvas.width * canvas.height) / 15000));
        for (let i = 0; i < adjustedCount; i++) {
            particles.push(createParticle());
        }
    }

    function updateParticle(particle) {
        particle.x += particle.velocityX;
        particle.y += particle.velocityY;

        // 边界反弹
        if (particle.x < 0 || particle.x > canvas.width) particle.velocityX *= -1;
        if (particle.y < 0 || particle.y > canvas.height) particle.velocityY *= -1;

        // 脉冲效果
        particle.opacity += particle.pulseSpeed * particle.pulseDirection;
        if (particle.opacity >= 0.8) particle.pulseDirection = -1;
        if (particle.opacity <= 0.3) particle.pulseDirection = 1;

        // 鼠标交互：粒子被鼠标轻微吸引
        const distanceToMouse = Math.hypot(particle.x - mousePosition.x, particle.y - mousePosition.y);
        if (distanceToMouse < CONFIG.mouseInfluenceRadius) {
            const force = (CONFIG.mouseInfluenceRadius - distanceToMouse) / CONFIG.mouseInfluenceRadius * 0.02;
            particle.velocityX += (mousePosition.x - particle.x) * force * 0.01;
            particle.velocityY += (mousePosition.y - particle.y) * force * 0.01;
        }

        // 限制速度
        const speed = Math.hypot(particle.velocityX, particle.velocityY);
        if (speed > CONFIG.particleMaxSpeed) {
            particle.velocityX = (particle.velocityX / speed) * CONFIG.particleMaxSpeed;
            particle.velocityY = (particle.velocityY / speed) * CONFIG.particleMaxSpeed;
        }
    }

    function drawParticle(particle) {
        context.beginPath();
        context.arc(particle.x, particle.y, particle.radius, 0, Math.PI * 2);
        context.fillStyle = particle.color;
        context.globalAlpha = particle.opacity;
        context.fill();
        context.globalAlpha = 1;
    }

    function drawConnections() {
        for (let i = 0; i < particles.length; i++) {
            for (let j = i + 1; j < particles.length; j++) {
                const distance = Math.hypot(particles[i].x - particles[j].x, particles[i].y - particles[j].y);
                if (distance < CONFIG.maxConnectionDistance) {
                    const opacity = (1 - distance / CONFIG.maxConnectionDistance) * 0.15;
                    context.beginPath();
                    context.moveTo(particles[i].x, particles[i].y);
                    context.lineTo(particles[j].x, particles[j].y);
                    context.strokeStyle = `rgba(108, 92, 231, ${opacity})`;
                    context.lineWidth = 0.5;
                    context.stroke();
                }
            }
        }

        // 鼠标与粒子的连线
        for (const particle of particles) {
            const distance = Math.hypot(particle.x - mousePosition.x, particle.y - mousePosition.y);
            if (distance < CONFIG.mouseInfluenceRadius) {
                const opacity = (1 - distance / CONFIG.mouseInfluenceRadius) * 0.3;
                context.beginPath();
                context.moveTo(particle.x, particle.y);
                context.lineTo(mousePosition.x, mousePosition.y);
                context.strokeStyle = `rgba(0, 206, 201, ${opacity})`;
                context.lineWidth = 0.8;
                context.stroke();
            }
        }
    }

    function animate() {
        context.clearRect(0, 0, canvas.width, canvas.height);

        for (const particle of particles) {
            updateParticle(particle);
            drawParticle(particle);
        }

        drawConnections();
        animationFrameId = requestAnimationFrame(animate);
    }

    // 事件监听
    window.addEventListener('resize', () => {
        resizeCanvas();
        initializeParticles();
    });

    document.addEventListener('mousemove', (event) => {
        mousePosition.x = event.clientX;
        mousePosition.y = event.clientY;
    });

    document.addEventListener('mouseleave', () => {
        mousePosition.x = -1000;
        mousePosition.y = -1000;
    });

    // 初始化
    resizeCanvas();
    initializeParticles();
    animate();
})();
