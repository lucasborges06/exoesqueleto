document.addEventListener('DOMContentLoaded', () => {
    
    // 1. SCROLL SUAVE (Funcionalidade)
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();

            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);

            if (targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth' 
                });
            }
        });
    });

    // 2. SCROLL REVEAL (Animação de Entrada ao rolar)
    const sections = document.querySelectorAll('.content-section');

    const observerOptions = {
        root: null, 
        rootMargin: '0px',
        threshold: 0.2 
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible'); 
                observer.unobserve(entry.target); 
            }
        });
    }, observerOptions);

    sections.forEach(section => {
        section.classList.add('hidden'); 
        observer.observe(section);
    });
    
    // 3. FUNCIONALIDADE DO MODAL DE VÍDEO
    const modal = document.getElementById("video-modal");
    const btn = document.getElementById("open-video-modal");
    const span = document.getElementsByClassName("close-button")[0];
    const iframe = modal.querySelector('iframe');
    const iframeSrc = iframe.src; 

    // Abre o modal e inicia o vídeo
    btn.onclick = function() {
        modal.style.display = "block";
        iframe.src = iframeSrc.includes('?') ? iframeSrc + '&autoplay=1' : iframeSrc + '?autoplay=1';
    }

    // Função para fechar o modal e pausar o vídeo
    function closeModal() {
        modal.style.display = "none";
        iframe.src = iframeSrc; 
    }

    // Fecha o modal ao clicar no X ou fora da janela
    span.onclick = closeModal;

    window.onclick = function(event) {
        if (event.target == modal) {
            closeModal();
        }
    }

    // 4. FUNCIONALIDADE DO SISTEMA DE ABAS (TABS)
    const tabButtons = document.querySelectorAll('.tab-button');
    const tabPanes = document.querySelectorAll('.tab-pane');

    tabButtons.forEach(button => {
        button.addEventListener('click', () => {
            const tabId = button.getAttribute('data-tab');

            // 1. Remove 'active' de todos os botões e painéis
            tabButtons.forEach(btn => btn.classList.remove('active'));
            tabPanes.forEach(pane => pane.classList.remove('active'));

            // 2. Adiciona 'active' no botão clicado
            button.classList.add('active');

            // 3. Adiciona 'active' no painel correspondente
            document.getElementById(tabId).classList.add('active');
        });
    });

    // Garante que a primeira aba esteja ativa ao carregar
    if (tabButtons.length > 0) {
        tabButtons[0].click(); 
    }
});