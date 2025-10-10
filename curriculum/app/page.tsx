'use client'

import { useEffect } from 'react'

export default function Home() {
  useEffect(() => {
    // Smooth scroll para links internos
    const internalLinks = document.querySelectorAll('a[href^="#"]');
    internalLinks.forEach(link => {
      link.addEventListener('click', function(e: Event) {
        e.preventDefault();
        const target = e.target as HTMLAnchorElement;
        const targetId = target.getAttribute('href');
        const targetSection = document.querySelector(targetId!);
        
        if (targetSection) {
          targetSection.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
          });
        }
      });
    });

    // Função para copiar informações de contato
    const contactItems = document.querySelectorAll('.contact-info span');
    contactItems.forEach(item => {
      item.addEventListener('click', function(e: Event) {
        const target = e.target as HTMLSpanElement;
        const text = target.textContent;
        
        if (navigator.clipboard && text) {
          navigator.clipboard.writeText(text).then(() => {
            showNotification('Informação copiada!');
          });
        }
      });
      
      // Adicionar cursor pointer e feedback visual
      (item as HTMLElement).style.cursor = 'pointer';
      (item as HTMLElement).title = 'Clique para copiar';
      
      item.addEventListener('mouseenter', function(e: Event) {
        const target = e.target as HTMLElement;
        target.style.opacity = '0.7';
      });
      
      item.addEventListener('mouseleave', function(e: Event) {
        const target = e.target as HTMLElement;
        target.style.opacity = '1';
      });
    });

    // Sistema de notificações simples
    function showNotification(message: string, duration = 2000) {
      // Remove notificação existente se houver
      const existingNotification = document.querySelector('.notification');
      if (existingNotification) {
        existingNotification.remove();
      }

      const notification = document.createElement('div');
      notification.className = 'notification';
      notification.textContent = message;
      notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: #000;
        color: #fff;
        padding: 12px 20px;
        border-radius: 4px;
        font-size: 0.9rem;
        z-index: 10000;
        opacity: 0;
        transform: translateY(-10px);
        transition: all 0.3s ease;
        pointer-events: none;
      `;
      
      document.body.appendChild(notification);
      
      // Animar entrada
      setTimeout(() => {
        notification.style.opacity = '1';
        notification.style.transform = 'translateY(0)';
      }, 100);
      
      // Remover após duração especificada
      setTimeout(() => {
        notification.style.opacity = '0';
        notification.style.transform = 'translateY(-10px)';
        setTimeout(() => {
          if (notification.parentNode) {
            notification.parentNode.removeChild(notification);
          }
        }, 300);
      }, duration);
    }

    // Scroll suave para o topo quando clicar no nome
    const nameElement = document.querySelector('h1');
    if (nameElement) {
      nameElement.addEventListener('click', function() {
        window.scrollTo({
          top: 0,
          behavior: 'smooth'
        });
      });
      (nameElement as HTMLElement).style.cursor = 'pointer';
      (nameElement as HTMLElement).title = 'Voltar ao topo';
    }

    // Adicionar efeito sutil nos links externos
    const externalLinks = document.querySelectorAll('a[target="_blank"]');
    externalLinks.forEach(link => {
      link.addEventListener('mouseenter', function(e: Event) {
        const target = e.target as HTMLElement;
        target.style.textDecoration = 'underline';
      });
      
      link.addEventListener('mouseleave', function(e: Event) {
        const target = e.target as HTMLElement;
        target.style.textDecoration = 'none';
      });
    });

    // Detecção de impressão para otimização
    window.addEventListener('beforeprint', function() {
      document.body.classList.add('printing');
    });

    window.addEventListener('afterprint', function() {
      document.body.classList.remove('printing');
    });

    console.log('Website carregado com sucesso!');
  }, []);

  return (
    <>
      <header className="header">
        <div className="container">
          <div className="profile">
            <div className="profile-info">
              <h1>Gustavo Gonçalves da Costa</h1>
              <div className="contact-info">
                <span>São Paulo - SP</span>
                <span>(11) 95959-8698</span>
                <span>gustavog.costa.997@gmail.com</span>
              </div>
              <div className="social-links">
                <a href="https://linkedin.com/in/gustavo-dacosta" target="_blank" rel="noopener">linkedin.com/in/gustavo-dacosta</a>
                <a href="https://github.com/gustavo-dacosta" target="_blank" rel="noopener">github.com/gustavo-dacosta</a>
              </div>
            </div>
          </div>
        </div>
      </header>

      <main className="main">
        <div className="container">
          <section className="section" id="objetivo">
            <h2>Objetivo</h2>
            <div className="content">
              <p>
                Procuro oportunidades como Engenheiro de Software ou Desenvolvedor para aplicar e expandir minhas habilidades 
                em programação e desenvolvimento de sistemas. Além de complementar minha experiência de mercado.
              </p>
            </div>
          </section>

          <section className="section" id="formacao">
            <h2>Formação</h2>
            <div className="content">
              <div className="education-item">
                <h3>Engenharia de Computação</h3>
                <p className="institution">Inteli - Instituto de Tecnologia e Liderança</p>
                <p className="period">01/2024 - 12/2027 | São Paulo - SP</p>
                <p className="description">
                  Aluno de Engenharia de Computação com bolsa de estudos integral no Inteli, faculdade com 
                  metodologia de ensino inovadora focada em desenvolver projetos com empresas.
                </p>
              </div>
              <div className="education-item">
                <h3>Técnico em Desenvolvimento de Sistemas</h3>
                <p className="institution">SENAI de Informática</p>
                <p className="period">01/2023 - 01/2024 | São Caetano do Sul - SP</p>
                <p className="description">
                  Aluno no curso técnico em Desenvolvimento de Sistemas, onde construí minha base de 
                  conhecimento em programação e desenvolvimento de softwares full stack.
                </p>
              </div>
            </div>
          </section>

          <section className="section" id="experiencia">
            <h2>Experiência</h2>
            <div className="content">
              <div className="experience-item">
                <h3>Estágio de verão em desenvolvimento back-end</h3>
                <p className="company">BTG Pactual</p>
                <p className="period">07/2024 | São Paulo - SP</p>
                <p className="description">
                  Fui responsável pelo desenvolvimento de API&apos;s e microserviços em C# e .NET, além de usar 
                  bancos de dados relacionais, como o PostgreSQL. Também auxiliei na documentação do 
                  software desenvolvido, com o objetivo de facilitar o onboarding do time.
                </p>
                <p className="skills">Skills: C#, .NET, PostgreSQL, API&apos;s, desenvolvimento back-end e trabalho em equipe</p>
              </div>
            </div>
          </section>

          <section className="section" id="projetos">
            <h2>Projetos</h2>
            <div className="content">
              <div className="project-item">
                <h3>Pharmatech - Sistema de automação de farmácias</h3>
                <p className="partner">Em parceria com o HC Unicamp</p>
                <p className="period">02/2025 - 04/2025</p>
                <p className="description">
                  Desenvolvi um sistema de automação para farmácia hospitalar, integrando um braço 
                  robótico, sistemas embarcados e API&apos;s. A solução inclui um sistema completo com 
                  dashboard de controle, automatizando a separação, montagem e o controle de estoque.
                </p>
                <p className="skills">Skills: Desenvolvimento full-stack, IoT, integração de sistemas, robótica, controle</p>
              </div>
              <div className="project-item">
                <h3>IBMatch - Modelo preditivo do Campeonato Brasileiro de Futebol</h3>
                <p className="partner">Em parceria com a IBM</p>
                <p className="period">08/2024 - 10/2024</p>
                <p className="description">
                  Desenvolvimento de um modelo de machine learning para prever resultados de partidas do 
                  Campeonato Brasileiro, utilizando dados estatísticos de times e jogadores.
                </p>
                <p className="skills">Skills: Python, pandas, análise de dados, modelagem preditiva, machine learning</p>
              </div>
            </div>
          </section>

          <section className="section" id="extracurriculares">
            <h2>Extracurriculares</h2>
            <div className="content">
              <div className="activity-item">
                <h3>Líder de Projeto - ThundeRatz</h3>
                <p className="organization">Equipe de Robótica Competitiva da POLI - USP</p>
                <p className="period">10/2024 - presente</p>
                <p className="description">
                  Membro da área de eletrônica, onde sou responsável pelo robô seguidor de linha, Tracer, e 
                  pelo robô de Trekking, Perse, além de auxiliar em outros projetos autônomos da equipe.
                </p>
                <p className="skills">Skills: Eletrônica, programação, liderança e desenvolvimento de processos seletivos</p>
              </div>
              <div className="activity-item">
                <h3>Líder de Projeto - MedIn</h3>
                <p className="organization">Liga de Engenharia Biomédica do Inteli</p>
                <p className="period">05/2024 - presente</p>
                <p className="description">
                  Responsável por liderar um dos projetos e pelo desenvolvimento de projetos com foco em 
                  tornar a tecnologia biomédica mais acessível, diminuindo custos e mantendo a qualidade.
                </p>
                <p className="skills">Skills: Análise de dados, pesquisa científica, eletrônica, programação e liderança</p>
              </div>
            </div>
          </section>

          <section className="section" id="skills">
            <h2>Skills</h2>
            <div className="content">
              <div className="skills-category">
                <h3>Idiomas</h3>
                <p>Português - Fluente • Inglês - Intermediário</p>
              </div>
              <div className="skills-category">
                <h3>Linguagens</h3>
                <p>C# • Python • C++ • Dart • Javascript • HTML • CSS</p>
              </div>
              <div className="skills-category">
                <h3>Frameworks e bibliotecas</h3>
                <p>.NET • ASP .NET MVC • MVC • FastAPI • Pandas • React • Node • Flutter</p>
              </div>
              <div className="skills-category">
                <h3>Bancos de dados</h3>
                <p>PostgreSQL • SQL Server • SQLite</p>
              </div>
              <div className="skills-category">
                <h3>Ferramentas</h3>
                <p>Docker • Linux • Git • Github • Figma • Trello • Pacote Office</p>
              </div>
              <div className="skills-category">
                <h3>Soft Skills</h3>
                <p>Metodologias ágeis • Scrum • Trabalho em equipe • Liderança</p>
              </div>
            </div>
          </section>
        </div>
      </main>

      <footer className="footer">
        <div className="container">
          <p>&copy; 2025 Gustavo Gonçalves da Costa</p>
          <div className="footer-links">
            <a href="https://linkedin.com/in/gustavo-dacosta" target="_blank" rel="noopener">LinkedIn</a>
            <a href="https://github.com/gustavo-dacosta" target="_blank" rel="noopener">GitHub</a>
          </div>
        </div>
      </footer>
    </>
  )
}
