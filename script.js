document.addEventListener('DOMContentLoaded', () => {

    // --- DATOS DE TUS PROYECTOS Y HABILIDADES ---
    // ¡Esta sección ya está personalizada con tu información!
    const skills = [
        'React', 'Next.js', 'JavaScript', 'HTML5', 'CSS3', 'Java', 'Spring Boot', 
        'Node.js', 'Firebase', 'MongoDB', 'Tailwind CSS'
    ];
    
    const projects = [
        {
            title: 'Khaleesi System - Punto de Venta',
            description: 'Completa SPA de gestión de negocios con autenticación por roles, CRUD, y un chatbot con IA integrado (Google Gemini).',
            image: 'images/473shots_so.png', // <-- ¡REEMPLAZA ESTO!
            tags: ['React', 'Firebase', 'Tailwind CSS'],
            liveUrl: 'https://khaleesisystem.com.ar/', // Reemplaza '#' si tienes un demo en vivo
            repoUrl: 'https://github.com/elbrayan9/Khaleesi-System1'
        },
        {
            title: 'Tienda Online con JS Puro',
            description: 'E-commerce interactivo construido sin frameworks, demostrando un sólido dominio de la manipulación del DOM y el localStorage.',
            image: 'images/480shots_so.png', // Esta imagen ya está lista
            tags: ['JavaScript', 'HTML5', 'CSS3'],
            liveUrl: 'https://elbrayan9.github.io/tienda-online/',
            repoUrl: 'https://github.com/elbrayan9/tienda-online'
        },
        {
            title: 'E-commerce Autoadministrable',
            description: 'Tienda online con catálogo, carrito y panel de administración protegido para la gestión completa (CRUD) de productos.',
            image: 'images/665shots_so.png', // <-- ¡REEMPLAZA ESTO!
            tags: ['Next.js', 'React', 'Firebase'],
            liveUrl: 'https://mi-tienda-coder.vercel.app/',
            repoUrl: 'https://github.com/elbrayan9/mi-tienda-coder'
        },
        {
            title: 'Backend de E-commerce con Node.js',
            description: 'API REST para una tienda online, con gestión de productos y carritos, y persistencia de datos en MongoDB.',
            image: 'images/962shots_so.png', // <-- ¡REEMPLAZA ESTO!
            tags: ['Node.js', 'MongoDB'],
            liveUrl: '#',
            repoUrl: 'https://github.com/elbrayan9/e-commerce'
        },
                {
            title: 'API de Facturación con Java',
            description: 'Backend robusto con arquitectura de 3 capas (Controller, Service, Repository) para un sistema de facturación.',
            image: 'URL_DE_IMAGEN_PARA_API_JAVA', // <-- ¡REEMPLAZA ESTO!
            tags: ['Java', 'Spring Boot'],
            liveUrl: '#',
            repoUrl: 'https://github.com/elbrayan9/FacturacionEntregaProyectoFinalOviedo'
        },
    ];

    // --- LÓGICA DEL TERMINAL ---
    const terminalOutput = document.getElementById('terminal-output');
    const terminalInput = document.getElementById('terminal-input');
    const welcomeMessage = [
        { text: 'Iniciando BrianOviedo.dev...', prompt: true },
        { text: 'Conectando con el servidor...', prompt: false },
        { text: 'Conexión establecida.', prompt: false },
        { text: '¡Bienvenido! Soy Brian Oviedo, Full Stack Developer.', prompt: true },
        { text: 'Escribe "ayuda" para ver la lista de comandos disponibles.', prompt: false }
    ];

    let lineIndex = 0;
    let charIndex = 0;

    function typeEffect() {
        if (lineIndex < welcomeMessage.length) {
            const currentLine = welcomeMessage[lineIndex];
            const lineElement = document.createElement('div');
            lineElement.classList.add('line');
            if (currentLine.prompt) {
                lineElement.innerHTML = `<span class="prompt-color">></span> `;
            }
            terminalOutput.appendChild(lineElement);
            
            function typeChar() {
                if (charIndex < currentLine.text.length) {
                    lineElement.innerHTML += currentLine.text.charAt(charIndex);
                    charIndex++;
                    setTimeout(typeChar, 30);
                } else {
                    lineIndex++;
                    charIndex = 0;
                    typeEffect();
                }
            }
            typeChar();
        } else {
            terminalInput.parentElement.style.opacity = 1;
            terminalInput.focus();
        }
    }
    
    terminalInput.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
            const command = terminalInput.value.trim().toLowerCase();
            const lineElement = document.createElement('div');
            lineElement.classList.add('line');
            lineElement.innerHTML = `<span class="prompt-color">></span> <span class="command-color">${command}</span>`;
            terminalOutput.appendChild(lineElement);

            handleCommand(command);
            terminalInput.value = '';
            terminalOutput.scrollTop = terminalOutput.scrollHeight;
        }
    });

    function handleCommand(command) {
        const responseElement = document.createElement('div');
        responseElement.classList.add('line', 'response-color');
        let responseText = '';

        switch (command) {
            case 'ayuda':
                responseText = `Comandos disponibles:\n'sobremi' - Muestra la sección sobre mí.\n'proyectos' - Muestra mis proyectos.\n'habilidades' - Muestra mis habilidades.\n'contacto' - Muestra cómo contactarme.\n'limpiar' - Limpia la terminal.`;
                break;
            case 'sobremi':
                document.getElementById('about').scrollIntoView();
                responseText = 'Navegando a la sección "Sobre Mí"...';
                break;
            case 'proyectos':
                document.getElementById('projects').scrollIntoView();
                responseText = 'Navegando a la sección "Proyectos"...';
                break;
            case 'habilidades':
                document.getElementById('skills').scrollIntoView();
                responseText = 'Navegando a la sección "Habilidades"...';
                break;
            case 'contacto':
                 document.getElementById('contact').scrollIntoView();
                responseText = 'Navegando a la sección "Contacto"...';
                break;
            case 'limpiar':
                terminalOutput.innerHTML = '';
                responseText = 'Terminal limpiada.';
                break;
            default:
                responseText = `Comando no reconocido: "${command}". Escribe "ayuda" para ver los comandos.`;
        }
        responseElement.innerText = responseText;
        terminalOutput.appendChild(responseElement);
    }
    
    // --- LÓGICA PARA RENDERIZAR PROYECTOS Y SKILLS ---
    const skillsGrid = document.querySelector('.skills-grid');
    const projectGrid = document.querySelector('.project-grid');

    // Renderizar Skills
    skills.forEach(skill => {
        const badge = document.createElement('div');
        badge.classList.add('skill-badge');
        badge.innerText = skill;
        badge.dataset.skill = skill;
        skillsGrid.appendChild(badge);
    });

    // Renderizar Proyectos
    function renderProjects(filter = 'all') {
        projectGrid.innerHTML = '';
        const filteredProjects = filter === 'all' ? projects : projects.filter(p => p.tags.includes(filter));

        filteredProjects.forEach(project => {
            const card = document.createElement('div');
            card.classList.add('project-card');
            card.innerHTML = `
                <img src="${project.image}" alt="${project.title}" class="project-image">
                <div class="project-info">
                    <h3>${project.title}</h3>
                    <p>${project.description}</p>
                    <div class="project-tags">
                        ${project.tags.map(tag => `<span>${tag}</span>`).join('')}
                    </div>
                    <div class="project-links">
                        ${project.liveUrl !== '#' ? `<a href="${project.liveUrl}" target="_blank">Ver Demo</a>` : ''}
                        <a href="${project.repoUrl}" target="_blank">Ver Código</a>
                    </div>
                </div>
            `;
            projectGrid.appendChild(card);
        });
    }

    // Lógica del filtro de skills
    let activeFilter = 'all';
    skillsGrid.addEventListener('click', (e) => {
        if (e.target.classList.contains('skill-badge')) {
            const selectedSkill = e.target.dataset.skill;
            
            if (e.target.classList.contains('active')) {
                e.target.classList.remove('active');
                activeFilter = 'all';
            } else {
                document.querySelectorAll('.skill-badge').forEach(b => b.classList.remove('active'));
                e.target.classList.add('active');
                activeFilter = selectedSkill;
            }
            renderProjects(activeFilter);
        }
    });


    // --- LÓGICA DE ANIMACIÓN AL HACER SCROLL ---
    const sections = document.querySelectorAll('.section-container');
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, { threshold: 0.1 });

    sections.forEach(section => observer.observe(section));

    // --- Iniciar todo ---
    typeEffect();
    renderProjects();
});