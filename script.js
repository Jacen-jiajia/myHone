// 现代化个人主页交互脚本

// 页面加载完成后初始化
document.addEventListener('DOMContentLoaded', () => {
    // 初始化背景效果
    initSciFiBackground();
    
    // 然后初始化其他功能
    initializeAnimations();
    setupInteractions();
    startClock();
    setupTypingEffect();
    handleResponsiveDesign();
    detectDeviceType();
    
    // 欢迎消息
    setTimeout(() => {
        showNotification('欢迎访问我的个人主页！ 🎉', 'success');
    }, 2000);
});

// 初始化动画
function initializeAnimations() {
    // 延迟显示元素
    const elements = document.querySelectorAll('.status-indicator, .avatar-section, .social-section, .footer-info');
    elements.forEach((el, index) => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        
        setTimeout(() => {
            el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
            el.style.opacity = '1';
            el.style.transform = 'translateY(0)';
        }, 800 + (index * 200));
    });
}

// 设置交互效果
function setupInteractions() {
    // 头像悬停效果
    const avatar = document.querySelector('.avatar-img');
    if (avatar) {
        avatar.addEventListener('mouseenter', () => {
            avatar.style.transform = 'scale(1.1) rotate(5deg)';
        });
        
        avatar.addEventListener('mouseleave', () => {
            avatar.style.transform = 'scale(1) rotate(0deg)';
        });
    }
    
    // 社交卡片点击效果
    const socialCards = document.querySelectorAll('.social-card');
    socialCards.forEach(card => {
        card.addEventListener('click', (e) => {
            // 如果是#链接，阻止默认行为并显示消息
            if (card.getAttribute('href') === '#') {
                e.preventDefault();
                showNotification('请更新链接地址为您的实际账号', 'info');
            } else {
                // 添加点击动画
                card.style.transform = 'scale(0.98)';
                setTimeout(() => {
                    card.style.transform = '';
                }, 150);
            }
        });
    });
    
    // 状态指示器点击
    const statusIndicator = document.querySelector('.status-indicator');
    if (statusIndicator) {
        statusIndicator.addEventListener('click', () => {
            showNotification('当前状态：可接受工作机会 ✨', 'success');
        });
    }
}

// 增强的实时时钟功能
function startClock() {
    const timeElement = document.getElementById('current-time');
    if (!timeElement) return;
    
    function updateTime() {
        const now = new Date();
        
        // 获取当前时间
        const timeString = now.toLocaleTimeString('zh-CN', {
            hour12: false,
            hour: '2-digit',
            minute: '2-digit',
            second: '2-digit'
        });
        
        // 获取时区信息
        const timeZone = Intl.DateTimeFormat().resolvedOptions().timeZone;
        const timeZoneShort = now.toLocaleTimeString('en-US', {
            timeZoneName: 'short'
        }).split(' ').pop();
        
        // 更新显示
        timeElement.textContent = timeString;
        timeElement.title = `${timeZone} (${timeZoneShort})`;
        
        // 添加秒针跳动效果
        timeElement.style.transform = 'scale(1.02)';
        setTimeout(() => {
            timeElement.style.transform = 'scale(1)';
        }, 100);
    }
    
    // 立即更新一次
    updateTime();
    
    // 每秒更新
    setInterval(updateTime, 1000);
    
    // 添加点击时钟的交互
    timeElement.addEventListener('click', () => {
        const now = new Date();
        const fullDate = now.toLocaleDateString('zh-CN', {
            year: 'numeric',
            month: 'long',
            day: 'numeric',
            weekday: 'long'
        });
        showNotification(`今天是 ${fullDate}`, 'info');
    });
}

// 打字机效果
function setupTypingEffect() {
    const typingElement = document.querySelector('.typing-effect');
    if (!typingElement) return;
    
    const words = ['Developer', '开发者', 'Designer', '设计师', 'Creator', '创造者'];
    let currentWord = 0;
    let currentChar = 0;
    let isDeleting = false;
    
    function type() {
        const word = words[currentWord];
        
        if (isDeleting) {
            typingElement.textContent = word.substring(0, currentChar - 1);
            currentChar--;
        } else {
            typingElement.textContent = word.substring(0, currentChar + 1);
            currentChar++;
        }
        
        let typeSpeed = isDeleting ? 100 : 200;
        
        if (!isDeleting && currentChar === word.length) {
            typeSpeed = 2000;
            isDeleting = true;
        } else if (isDeleting && currentChar === 0) {
            isDeleting = false;
            currentWord = (currentWord + 1) % words.length;
            typeSpeed = 500;
        }
        
        setTimeout(type, typeSpeed);
    }
    
    // 延迟开始打字效果
    setTimeout(type, 2000);
}

// 通知系统
function showNotification(message, type = 'info') {
    // 移除现有通知
    const existing = document.querySelector('.notification');
    if (existing) {
        existing.remove();
    }
    
    // 创建通知元素
    const notification = document.createElement('div');
    notification.className = 'notification';
    notification.textContent = message;
    
    // 样式
    Object.assign(notification.style, {
        position: 'fixed',
        top: '20px',
        right: '20px',
        background: type === 'success' ? '#10b981' : type === 'error' ? '#ef4444' : '#3b82f6',
        color: 'white',
        padding: '12px 24px',
        borderRadius: '12px',
        fontSize: '14px',
        fontWeight: '500',
        boxShadow: '0 10px 30px rgba(0, 0, 0, 0.3)',
        zIndex: '10000',
        transform: 'translateX(400px)',
        transition: 'transform 0.3s ease',
        maxWidth: '300px',
        wordWrap: 'break-word'
    });
    
    document.body.appendChild(notification);
    
    // 显示动画
    setTimeout(() => {
        notification.style.transform = 'translateX(0)';
    }, 100);
    
    // 自动隐藏
    setTimeout(() => {
        notification.style.transform = 'translateX(400px)';
        setTimeout(() => {
            if (notification.parentNode) {
                notification.parentNode.removeChild(notification);
            }
        }, 300);
    }, 3000);
}

// 鼠标跟随效果
let mouseX = 0;
let mouseY = 0;

document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX / window.innerWidth;
    mouseY = e.clientY / window.innerHeight;
    
    // 背景形状跟随
    const shapes = document.querySelectorAll('.shape');
    shapes.forEach((shape, index) => {
        const speed = (index + 1) * 0.02;
        const x = (mouseX - 0.5) * 30 * speed;
        const y = (mouseY - 0.5) * 30 * speed;
        
        shape.style.transform = `translate(${x}px, ${y}px)`;
    });
});

// 滚动视差效果
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const rate = scrolled * -0.5;
    
    const shapes = document.querySelectorAll('.shape');
    shapes.forEach((shape, index) => {
        const speed = (index + 1) * 0.1;
        shape.style.transform += ` translateY(${rate * speed}px)`;
    });
});

// 键盘快捷键
document.addEventListener('keydown', (e) => {
    // 按ESC清除通知
    if (e.key === 'Escape') {
        const notifications = document.querySelectorAll('.notification');
        notifications.forEach(notif => notif.remove());
    }
    
    // 按空格键触发状态指示器
    if (e.code === 'Space' && e.target === document.body) {
        e.preventDefault();
        const statusIndicator = document.querySelector('.status-indicator');
        if (statusIndicator) {
            statusIndicator.click();
        }
    }
});

// 页面可见性变化处理
document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
        // 页面隐藏时暂停动画
        document.body.style.animationPlayState = 'paused';
    } else {
        // 页面显示时恢复动画
        document.body.style.animationPlayState = 'running';
        showNotification('欢迎回来！ 👋', 'success');
    }
});

// 错误处理
window.addEventListener('error', (e) => {
    console.log('页面运行出现错误:', e.error);
});

// 增强的响应式处理 - 无滚动条优化
function handleResponsiveDesign() {
    const heroContent = document.querySelector('.hero-content');
    const socialGrid = document.querySelector('.social-grid');
    const socialSection = document.querySelector('.social-section');
    
    function updateLayout() {
        const width = window.innerWidth;
        const height = window.innerHeight;
        
        // 计算可用高度
        const viewportHeight = height;
        const contentHeight = viewportHeight;
        
        // 确保内容不超出视口
        if (heroContent) {
            heroContent.style.height = `${contentHeight}px`;
            heroContent.style.maxHeight = `${contentHeight}px`;
        }
        
        // 根据屏幕尺寸调整布局
        if (width < 480) {
            // 小屏手机 - 最紧凑布局
            if (socialSection) {
                socialSection.style.maxHeight = `${Math.min(contentHeight * 0.3, 200)}px`;
            }
            if (socialGrid) {
                socialGrid.style.gap = '0.4rem';
                socialGrid.style.gridTemplateColumns = '1fr';
            }
        } else if (width < 768) {
            // 大屏手机/小平板
            if (socialSection) {
                socialSection.style.maxHeight = `${Math.min(contentHeight * 0.35, 250)}px`;
            }
            if (socialGrid) {
                socialGrid.style.gap = '0.5rem';
                socialGrid.style.gridTemplateColumns = '1fr';
            }
        } else if (width < 1200) {
            // 平板/小笔记本
            if (socialSection) {
                socialSection.style.maxHeight = `${Math.min(contentHeight * 0.4, 300)}px`;
            }
            if (socialGrid) {
                socialGrid.style.gap = '1rem';
                socialGrid.style.gridTemplateColumns = 'repeat(auto-fit, minmax(200px, 1fr))';
            }
        } else {
            // 桌面/大屏
            if (socialSection) {
                socialSection.style.maxHeight = `${Math.min(contentHeight * 0.4, 350)}px`;
            }
            if (socialGrid) {
                socialGrid.style.gap = '1.5rem';
                socialGrid.style.gridTemplateColumns = 'repeat(auto-fit, minmax(250px, 1fr))';
            }
        }
        
        // 横屏模式特殊处理
        if (height < 600 && width > height) {
            document.body.style.setProperty('--space-xl', '1rem');
            document.body.style.setProperty('--space-lg', '0.75rem');
            
            if (socialSection) {
                socialSection.style.maxHeight = `${Math.min(height * 0.25, 150)}px`;
            }
        } else {
            document.body.style.setProperty('--space-xl', '2rem');
            document.body.style.setProperty('--space-lg', '1.5rem');
        }
        
        // 确保页面不会溢出
        document.body.style.overflow = 'hidden';
        document.documentElement.style.overflow = 'hidden';
        
        // 防止移动端缩放
        const viewport = document.querySelector('meta[name="viewport"]');
        if (viewport) {
            viewport.setAttribute('content', 'width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no');
        } else {
            const newViewport = document.createElement('meta');
            newViewport.name = 'viewport';
            newViewport.content = 'width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no';
            document.head.appendChild(newViewport);
        }
    }
    
    // 初始化布局
    updateLayout();
    
    // 监听窗口大小变化
    let resizeTimer;
    window.addEventListener('resize', () => {
        clearTimeout(resizeTimer);
        resizeTimer = setTimeout(updateLayout, 50);
    });
    
    // 监听屏幕方向变化
    window.addEventListener('orientationchange', () => {
        setTimeout(updateLayout, 100);
    });
    
    // 防止移动端滚动
    document.addEventListener('touchmove', (e) => {
        if (!e.target.closest('.social-grid')) {
            e.preventDefault();
        }
    }, { passive: false });
}

// 设备类型检测
function detectDeviceType() {
    const userAgent = navigator.userAgent.toLowerCase();
    const isMobile = /mobile|android|iphone|ipad|phone/i.test(userAgent);
    const isTablet = /tablet|ipad/i.test(userAgent);
    const isTouch = 'ontouchstart' in window;
    
    // 添加设备类型类名
    document.body.classList.add(
        isMobile ? 'device-mobile' : 
        isTablet ? 'device-tablet' : 'device-desktop'
    );
    
    if (isTouch) {
        document.body.classList.add('touch-device');
        
        // 触摸设备优化
        const socialCards = document.querySelectorAll('.social-card');
        socialCards.forEach(card => {
            card.addEventListener('touchstart', () => {
                card.style.transform = 'scale(0.98)';
            });
            
            card.addEventListener('touchend', () => {
                setTimeout(() => {
                    card.style.transform = '';
                }, 150);
            });
        });
    }
    
    return { isMobile, isTablet, isTouch };
}

// 窗口大小变化处理（保持兼容性）
window.addEventListener('resize', () => {
    // 这个函数现在由 handleResponsiveDesign 处理
});











// 科幻背景动态效果
function initSciFiBackground() {
    console.log('初始化科幻背景效果...');
    
    const particlesContainer = document.querySelector('.particles-container');
    const gridOverlay = document.querySelector('.grid-overlay');
    const particles = document.querySelectorAll('.particle');
    const rays = document.querySelectorAll('.ray');
    const waves = document.querySelectorAll('.wave');
    const streams = document.querySelectorAll('.stream');
    const rings = document.querySelectorAll('.ring');
    const stars = document.querySelectorAll('.star');
    const holoLines = document.querySelectorAll('.holo-line');
    const pulseWaves = document.querySelectorAll('.pulse-wave');
    const spirals = document.querySelectorAll('.spiral');
    const circuitLines = document.querySelectorAll('.circuit-line');
    const circuitNodes = document.querySelectorAll('.circuit-node');
    
    console.log('粒子数量:', particles.length);
    console.log('光线数量:', rays.length);
    console.log('波纹数量:', waves.length);
    console.log('数据流数量:', streams.length);
    console.log('光环数量:', rings.length);
    console.log('星点数量:', stars.length);
    console.log('全息线条数量:', holoLines.length);
    console.log('脉冲波数量:', pulseWaves.length);
    console.log('螺旋数量:', spirals.length);
    console.log('电路线条数量:', circuitLines.length);
    console.log('电路节点数量:', circuitNodes.length);
    
    // 确保粒子可见
    particles.forEach((particle, index) => {
        particle.style.display = 'block';
        particle.style.opacity = '0.8';
        particle.style.zIndex = '-1';
        // 随机起始位置
        particle.style.left = Math.random() * 100 + '%';
        particle.style.animationDelay = Math.random() * 20 + 's';
    });
    
    // 确保网格可见
    if (gridOverlay) {
        gridOverlay.style.display = 'block';
        gridOverlay.style.opacity = '1';
        gridOverlay.style.zIndex = '-1';
    }
    
    // 确保光线可见
    rays.forEach((ray, index) => {
        ray.style.display = 'block';
        ray.style.opacity = '0.5';
        ray.style.zIndex = '-1';
    });
    
    // 初始化波纹效果
    waves.forEach((wave, index) => {
        wave.style.display = 'block';
        wave.style.zIndex = '-2';
    });
    
    // 初始化数据流
    streams.forEach((stream, index) => {
        stream.style.display = 'block';
        stream.style.zIndex = '-2';
    });
    
    // 初始化旋转光环
    rings.forEach((ring, index) => {
        ring.style.display = 'block';
        ring.style.zIndex = '-3';
    });
    
    // 初始化星点效果
    stars.forEach((star, index) => {
        star.style.display = 'block';
        star.style.zIndex = '-4';
        // 随机大小
        const size = 1 + Math.random() * 2;
        star.style.width = size + 'px';
        star.style.height = size + 'px';
        // 随机动画延迟
        star.style.animationDelay = Math.random() * 3 + 's';
        star.style.animationDuration = (2 + Math.random() * 2) + 's';
    });
    
    // 初始化全息线条
    holoLines.forEach((line, index) => {
        line.style.display = 'block';
        line.style.zIndex = '-3';
        // 随机动画延迟
        line.style.animationDelay = Math.random() * 8 + 's';
    });
    
    // 初始化脉冲波
    pulseWaves.forEach((wave, index) => {
        wave.style.display = 'block';
        wave.style.zIndex = '-3';
    });
    
    // 初始化螺旋星云
    spirals.forEach((spiral, index) => {
        spiral.style.display = 'block';
        spiral.style.zIndex = '-4';
        // 随机旋转速度
        spiral.style.animationDuration = (25 + Math.random() * 10) + 's';
    });
    
    // 初始化电路线条
    circuitLines.forEach((line, index) => {
        line.style.display = 'block';
        line.style.zIndex = '-5';
    });
    
    // 初始化电路节点
    circuitNodes.forEach((node, index) => {
        node.style.display = 'block';
        node.style.zIndex = '-5';
        // 随机闪烁间隔
        node.style.animationDuration = (1.5 + Math.random()) + 's';
    });
    
    // 添加动态变化效果
    addDynamicEffects();
    
    console.log('科幻背景初始化完成！');
}

// 文字打字增强效果
function enhanceTextEffects() {
    const glowElements = document.querySelectorAll('.glow-effect, .mega-glow, .neon-glow');
    
    glowElements.forEach(element => {
        element.addEventListener('mouseenter', () => {
            element.style.animationDuration = '1s';
        });
        
        element.addEventListener('mouseleave', () => {
            element.style.animationDuration = '';
        });
    });
    
    // 随机文字闪烁效果
    setInterval(() => {
        const randomElement = glowElements[Math.floor(Math.random() * glowElements.length)];
        if (randomElement) {
            randomElement.style.textShadow = `
                0 0 20px rgba(59, 130, 246, 1),
                0 0 30px rgba(139, 92, 246, 0.8),
                0 0 40px rgba(16, 185, 129, 0.6)
            `;
            
            setTimeout(() => {
                randomElement.style.textShadow = '';
            }, 500);
        }
    }, 3000);
}

// 设备检测和触摸优化增强
function enhanceDeviceSupport() {
    const { isMobile, isTablet, isTouch } = detectDeviceType();
    
    // 移动设备禁用复杂动画
    if (isMobile || isTablet) {
        const particles = document.querySelectorAll('.particle');
        particles.forEach(particle => {
            particle.style.animationDuration = '25s';
        });
        
        const grid = document.querySelector('.grid-overlay');
        if (grid) {
            grid.style.animationDuration = '30s';
        }
    }
    
    // 触摸设备隐藏自定义鼠标
    if (isTouch) {
        const cursorElements = document.querySelectorAll('.cursor-dot, .cursor-ring');
        cursorElements.forEach(cursor => {
            cursor.style.display = 'none';
        });
        
        document.body.style.cursor = 'auto';
    }
}

// 初始化科幻背景效果
function initializeSciFiEffects() {
    console.log('✨ 开始初始化科幻效果...');
    
    // 初始化背景效果
    initSciFiBackground();
    
    console.log('🚀 科幻效果初始化完成！');
}

// 动态效果增强
function addDynamicEffects() {
    // 动态改变星点亮度
    setInterval(() => {
        const stars = document.querySelectorAll('.star');
        stars.forEach(star => {
            if (Math.random() > 0.7) {
                const brightness = 0.3 + Math.random() * 0.7;
                star.style.opacity = brightness;
                star.style.boxShadow = `0 0 ${brightness * 10}px rgba(255, 255, 255, ${brightness})`;
            }
        });
    }, 2000);
    
    // 随机触发全息扫描
    setInterval(() => {
        const holoLines = document.querySelectorAll('.holo-line');
        const randomLine = holoLines[Math.floor(Math.random() * holoLines.length)];
        if (randomLine) {
            randomLine.style.opacity = '1';
            randomLine.style.boxShadow = '0 0 20px rgba(59, 130, 246, 0.8)';
            setTimeout(() => {
                randomLine.style.opacity = '';
                randomLine.style.boxShadow = '';
            }, 1000);
        }
    }, 3000);
    
    // 电路板能量流动
    setInterval(() => {
        const circuitLines = document.querySelectorAll('.circuit-line');
        const circuitNodes = document.querySelectorAll('.circuit-node');
        
        // 随机激活线路
        const randomLine = circuitLines[Math.floor(Math.random() * circuitLines.length)];
        if (randomLine) {
            randomLine.style.background = 'rgba(16, 185, 129, 0.8)';
            randomLine.style.boxShadow = '0 0 15px rgba(16, 185, 129, 1)';
            setTimeout(() => {
                randomLine.style.background = '';
                randomLine.style.boxShadow = '';
            }, 1500);
        }
        
        // 同步激活节点
        const randomNode = circuitNodes[Math.floor(Math.random() * circuitNodes.length)];
        if (randomNode) {
            randomNode.style.background = 'rgba(16, 185, 129, 1)';
            randomNode.style.transform = 'scale(2)';
            randomNode.style.boxShadow = '0 0 25px rgba(16, 185, 129, 1)';
            setTimeout(() => {
                randomNode.style.background = '';
                randomNode.style.transform = '';
                randomNode.style.boxShadow = '';
            }, 1500);
        }
    }, 4000);
    
    // 动态调整螺旋星云透明度
    setInterval(() => {
        const spirals = document.querySelectorAll('.spiral');
        spirals.forEach((spiral, index) => {
            const opacity = 0.1 + Math.random() * 0.5;
            spiral.style.opacity = opacity;
            
            // 随机改变颜色
            if (Math.random() > 0.8) {
                const colors = [
                    'rgba(59, 130, 246, 0.2)',
                    'rgba(139, 92, 246, 0.2)',
                    'rgba(16, 185, 129, 0.2)',
                    'rgba(245, 158, 11, 0.2)'
                ];
                const randomColor = colors[Math.floor(Math.random() * colors.length)];
                spiral.style.background = `radial-gradient(
                    ellipse at center,
                    transparent 30%,
                    ${randomColor} 40%,
                    transparent 70%
                )`;
            }
        });
    }, 5000);
    
    // 动态粒子颜色变化
    setInterval(() => {
        const particles = document.querySelectorAll('.particle');
        particles.forEach((particle, index) => {
            if (Math.random() > 0.8) {
                const colors = [
                    'rgba(59, 130, 246, 0.8)',
                    'rgba(139, 92, 246, 0.8)',
                    'rgba(16, 185, 129, 0.8)',
                    'rgba(245, 158, 11, 0.8)',
                    'rgba(239, 68, 68, 0.8)'
                ];
                const randomColor = colors[Math.floor(Math.random() * colors.length)];
                particle.style.background = randomColor;
                particle.style.boxShadow = `0 0 15px ${randomColor}`;
            }
        });
    }, 6000);
    
    console.log('动态效果增强初始化完成');
}