const fs = require('fs');

const WPP_NUM = "5571988843356";
const INSTA = "https://instagram.com/sassantannaadvogado";

const cssTemplate = `
    <style>
        :root {
            --bg-base: #050b14;
            --bg-gradient-top: #0a1526;
            --card-bg: #0f1c2e;
            --text-color: #ffffff;
            --text-muted: #e0e6ed;
            --gold-primary: #d4af37;
            --gold-bright: #ffda75;
            --gold-secondary: #f3e5ab;
            --gold-gradient: linear-gradient(135deg, #B38728 0%, #FBF5B7 40%, #D4AF37 60%, #AA771C 100%);
            --whatsapp-gradient: linear-gradient(135deg, #25D366, #128C7E);
        }

        * { margin: 0; padding: 0; box-sizing: border-box; font-family: 'Montserrat', sans-serif; }

        body {
            background-color: var(--bg-base); color: var(--text-color); line-height: 1.6; min-height: 100vh;
            display: flex; flex-direction: column; position: relative;
        }

        body::before {
            content: ""; position: fixed; top: 0; left: 0; width: 100vw; height: 100vh;
            background-image: radial-gradient(circle at 50% 0%, var(--bg-gradient-top) 0%, transparent 80%),
                              url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)' opacity='0.05'/%3E%3C/svg%3E");
            pointer-events: none; z-index: 0;
        }

        header, main, footer, .whatsapp-float, .social-sidebar { position: relative; z-index: 1; }

        .hero { display: flex; flex-direction: column; justify-content: center; align-items: center; padding: 3rem 2rem 2rem; min-height: 35vh; }
        .hero img { max-width: 100%; height: auto; max-height: 380px; object-fit: contain; filter: drop-shadow(0 15px 30px rgba(0, 0, 0, 0.8)); animation: fadeInDown 1.2s ease-out; }
        .hero h2 { color: var(--gold-bright); text-align: center; margin-top: 1.5rem; font-size: 1.1rem; font-weight: 500; text-transform: uppercase; letter-spacing: 1px; }

        .niche-section { padding: 3rem 2rem 5rem; max-width: 1200px; margin: 0 auto; width: 100%; flex: 1; }
        .niche-title { text-align: center; color: var(--gold-bright); font-size: 2.2rem; margin-bottom: 3rem; text-transform: uppercase; letter-spacing: 2px; font-weight: 800; position: relative; text-shadow: 0 2px 10px rgba(0,0,0,0.5); }
        .niche-title::after { content: ''; display: block; width: 80px; height: 4px; background: var(--gold-gradient); margin: 15px auto 0; border-radius: 2px; }

        .services-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(320px, 1fr)); gap: 2.5rem; }

        .card { background-color: var(--card-bg); border: 2px solid rgba(212, 175, 55, 0.2); border-radius: 12px; padding: 3rem 2.5rem; text-align: center; transition: all 0.4s ease; position: relative; overflow: hidden; box-shadow: 0 15px 35px rgba(0, 0, 0, 0.6); text-decoration: none; display: flex; flex-direction: column; justify-content: center; align-items: center; }
        .card::before { content: ''; position: absolute; top: 0; left: 0; width: 100%; height: 5px; background: var(--gold-gradient); opacity: 0.8; transition: opacity 0.4s ease; }
        .card:hover { transform: translateY(-10px); box-shadow: 0 25px 50px rgba(0, 0, 0, 0.8); border-color: rgba(212, 175, 55, 0.6); background-color: #13243a; }
        .card i { background: var(--gold-gradient); background-clip: text; -webkit-background-clip: text; -webkit-text-fill-color: transparent; font-size: 3.8rem; margin-bottom: 2rem; filter: drop-shadow(0 5px 15px rgba(212, 175, 55, 0.3)); display: inline-block; }
        .card h3 { color: var(--gold-bright); font-size: 1.3rem; font-weight: 700; margin-bottom: 1.2rem; text-transform: uppercase; letter-spacing: 1px; text-shadow: 0 2px 4px rgba(0,0,0,0.8); }
        .card p { font-size: 1.1rem; color: var(--text-color); font-weight: 500; line-height: 1.7; text-align: justify; text-shadow: 0 1px 3px rgba(0,0,0,0.5); margin-bottom: 1.5rem; flex: 1;}

        .videos-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(350px, 1fr)); gap: 2.5rem; margin-top: 4rem; }
        .video-container { width: 100%; position: relative; padding-bottom: 56.25%; height: 0; overflow: hidden; border-radius: 12px; box-shadow: 0 15px 35px rgba(0, 0, 0, 0.6); border: 2px solid rgba(212, 175, 55, 0.2); background-color: #000; }
        .video-container iframe { position: absolute; top: 0; left: 0; width: 100%; height: 100%; }

        /* Social Sidebar */
        .social-sidebar { position: fixed; top: 50%; right: 0; transform: translateY(-50%); display: flex; flex-direction: column; gap: 5px; z-index: 1000; }
        .social-btn { width: 55px; height: 55px; display: flex; align-items: center; justify-content: center; color: white; font-size: 1.6rem; text-decoration: none; transition: all 0.3s ease; border-radius: 12px 0 0 12px; box-shadow: -4px 4px 15px rgba(0,0,0,0.4); }
        .social-btn:hover { width: 70px; padding-right: 15px; }
        .social-btn.instagram { background: linear-gradient(45deg, #f09433 0%, #e6683c 25%, #dc2743 50%, #cc2366 75%, #bc1888 100%); }
        .social-btn.facebook { background: #1877f2; }
        .social-btn.telegram { background: #0088cc; }
        .social-btn.whatsapp { background: #25d366; }

        .emergency-btn { position: fixed; bottom: 40px; right: 40px; background: var(--whatsapp-gradient); color: white; padding: 16px 32px; border-radius: 50px; text-decoration: none; display: flex; align-items: center; gap: 15px; font-weight: 800; font-size: 1.1rem; letter-spacing: 0.5px; box-shadow: 0 8px 25px rgba(37, 211, 102, 0.4), inset 0 2px 5px rgba(255, 255, 255, 0.3); transition: all 0.3s ease; z-index: 999; }
        .emergency-btn i { font-size: 1.6rem; }
        .emergency-btn:hover { transform: translateY(-5px) scale(1.03); box-shadow: 0 15px 35px rgba(37, 211, 102, 0.6), inset 0 2px 5px rgba(255, 255, 255, 0.5); color: white; }

        .authority-badge { text-align: center; margin-bottom: 2rem; }
        .authority-badge span { background: rgba(212, 175, 55, 0.1); color: var(--gold-bright); padding: 10px 20px; border-radius: 30px; font-weight: 700; border: 1px solid rgba(212, 175, 55, 0.5); display: inline-block; font-size: 0.95rem; box-shadow: 0 5px 15px rgba(0,0,0,0.3); letter-spacing: 0.5px;}

        footer { background-color: #03060b; padding: 3rem 2rem; text-align: center; border-top: 2px solid rgba(212, 175, 55, 0.15); margin-top: auto; position: relative; z-index: 1;}
        footer p { color: #8c9baf; font-size: 0.85rem; margin-bottom: 0.8rem; letter-spacing: 0.5px; }

        @keyframes fadeInDown { from { opacity: 0; transform: translateY(-30px); } to { opacity: 1; transform: translateY(0); } }

        @media (max-width: 768px) {
            .hero { padding: 2.5rem 1.5rem 1rem; min-height: 25vh; }
            .hero img { max-height: 220px; }
            .hero h2 { font-size: 0.9rem; margin-top: 1rem; }
            .authority-badge span { font-size: 0.8rem; padding: 8px 15px; }
            .niche-title { font-size: 1.6rem; margin-bottom: 2rem; }
            
            .social-sidebar { top: auto; bottom: 120px; right: 0; transform: none; flex-direction: column; gap: 8px; }
            .social-btn { width: 45px; height: 45px; font-size: 1.3rem; }
            .social-btn:hover { width: 45px; padding-right: 0; }

            .emergency-btn { bottom: 25px; right: 50%; transform: translateX(50%); width: 95%; justify-content: center; text-align: center; padding: 14px 10px; font-size: 0.95rem; }
            .emergency-btn:hover { transform: translateX(50%) translateY(-2px); }
            .videos-grid { grid-template-columns: 1fr; }
            .card { padding: 2rem 1.5rem; }
            .card p { font-size: 1rem; }
            .niche-section { padding-bottom: 8rem; } 
        }
    </style>
`;

const getBaseHTML = (title, metaDescription, authText, content, whatsappLink) => `<!DOCTYPE html>
<html lang="pt-BR">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>${title} | Sá Sant'Anna Advogado</title>
    <meta name="description" content="${metaDescription}">
    
    <!-- GTM Placeholder (Google Tag Manager / Tracking) -->
    <!-- Cole seu código GTM aqui dentro do <head> -->
    
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Montserrat:wght@400;500;600;700;800&display=swap" rel="stylesheet">
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css">
    ${cssTemplate}
</head>
<body>
    <div class="social-sidebar">
        <a href="${INSTA}" class="social-btn instagram" target="_blank" title="Instagram"><i class="fa-brands fa-instagram"></i></a>
        <a href="#" class="social-btn facebook" target="_blank" title="Facebook"><i class="fa-brands fa-facebook-f"></i></a>
        <a href="https://t.me/+${WPP_NUM}" class="social-btn telegram" target="_blank" title="Telegram"><i class="fa-brands fa-telegram"></i></a>
        <a href="https://wa.me/${WPP_NUM}" class="social-btn whatsapp" target="_blank" title="WhatsApp"><i class="fa-brands fa-whatsapp"></i></a>
    </div>

    <header class="hero">
        <a href="index.html">
            <img src="image10.png" alt="Logomarca Sá Sant'Anna Advogado">
        </a>
        <h2>Carlos Eduardo Pimentel de Sá Sant'Anna - OAB/BA 24.021</h2>
    </header>

    <main>
        ${authText ? \`
        <div class="authority-badge">
            <span><i class="fa-solid fa-award" style="margin-right: 8px;"></i>${authText}</span>
        </div>
        \` : ''}

        <section class="niche-section">
            ${content}
        </section>
    </main>

    <footer>
        <p><strong>Atuação profissional pautada pela ética e transparência.</strong></p>
        <p>Em conformidade estrita com o Provimento 205/2021 do Conselho Federal da OAB.</p>
        <p style="font-size: 0.75rem; margin-top: 15px; opacity: 0.5;">Política de Privacidade: Os dados fornecidos via WhatsApp e formulários são sigilosos e regidos pela Lei Geral de Proteção de Dados (LGPD).</p>
    </footer>

    ${whatsappLink ? \`
    <a href="\${whatsappLink}" target="_blank" class="emergency-btn">
        <i class="fa-brands fa-whatsapp"></i> Tirar Dúvida Agora
    </a>
    \` : ''}

    <!-- PREPARAÇÃO ESTRUTURAL PARA ROBÔS DE ATENDIMENTO (CHATBOTS AUTOMATIZADOS) -->
    <div id="bot-telegram-container" style="display: none;"></div>
    <div id="bot-whatsapp-container" style="display: none;"></div>
</body>
</html>`;

const videosTemplate = `
            <!-- Vídeos Informativos -->
            <h2 class="niche-title" style="margin-top: 4rem; font-size: 1.8rem;">Vídeos Informativos</h2>
            <div class="videos-grid">
                <div class="video-container">
                    <div style="position: absolute; width:100%; height:100%; display:flex; flex-direction:column; align-items:center; justify-content:center; background: var(--card-bg); color: var(--gold-secondary); border: 1px dashed var(--gold-secondary);">
                        <i class="fa-brands fa-youtube" style="font-size: 3rem; color:red; margin-bottom:1rem;"></i>
                        <span>Reservado para YouTube</span>
                    </div>
                </div>
                <div class="video-container">
                    <div style="position: absolute; width:100%; height:100%; display:flex; flex-direction:column; align-items:center; justify-content:center; background: var(--card-bg); color: var(--gold-secondary); border: 1px dashed var(--gold-secondary);">
                        <i class="fa-brands fa-youtube" style="font-size: 3rem; color:red; margin-bottom:1rem;"></i>
                        <span>Reservado para YouTube</span>
                    </div>
                </div>
            </div>
`;

const pages = {
    'negativas.html': {
        title: "Negativa de Procedimentos Médicos e Cirurgias",
        metaDesc: "Orientação jurídica sobre negativas abusivas pelo plano de saúde, relatórios de urgência e busca por liminares judiciais.",
        auth: "20 Anos de Experiência na Advocacia Especializada em Direito à Saúde",
        link: \`https://wa.me/\${WPP_NUM}?text=Ol%C3%A1%21%20Preciso%20de%20orienta%C3%A7%C3%A3o.%20J%C3%A1%20possuo%20relat%C3%B3rio%20m%C3%A9dico%20de%20urg%C3%AAncia%20e%20o%20plano%20entregou%20uma%20negativa%20por%20escrito...\`,
        content: `
            <h1 class="niche-title">Negativa de Procedimentos e Cirurgias</h1>
            <div class="services-grid" style="grid-template-columns: repeat(auto-fit, minmax(400px, 1fr));">
                <div class="card">
                    <i class="fa-solid fa-file-medical"></i>
                    <h3>Rol da ANS é Apenas Exemplificativo</h3>
                    <p>Muitos planos negam tratamentos de alto custo alegando que não estão cobertos no ROL da ANS. No entanto, o Judiciário pacificou que o direito fundamental à vida prevalece. Se o seu médico assistente transcreveu a urgência e necessidade do tratamento em um detalhado <strong>Relatório Médico</strong>, a recusa torna-se gravemente ilegal.</p>
                </div>
                <div class="card">
                    <i class="fa-solid fa-shield-heart"></i>
                    <h3>Urgência e Emergência (Carência 24h)</h3>
                    <p>A lei federal é inquestionável: em casos que implicam risco iminente de vida ou lesão irreparável, a carência máxima autorizada é de apenas 24 horas. Exigências burocráticas acima deste limite em momentos críticos de emergência caracterizam abusividade severa e violam a finalidade maior do seu contrato de saúde.</p>
                </div>
            </div>
            \${videosTemplate}
            `
    },
    'reajustes.html': {
        title: "Reajustes Abusivos de Planos de Saúde",
        metaDesc: "Revisão contratual de aumentos abusivos em planos de saúde. Distinção entre planos coletivos, individuais e faixa etária.",
        auth: "20 Anos de Experiência na Advocacia Especializada em Direito à Saúde",
        link: \`https://wa.me/\${WPP_NUM}?text=Ol%C3%A1.%20Sofri%20um%20aumento%20no%20meu%20plano.%20Minha%20mensalidade%20saltou%20drasticamente...\`,
        content: `
            <h1 class="niche-title">Reajustes Abusivos em Planos</h1>
            <div class="services-grid" style="grid-template-columns: repeat(auto-fit, minmax(400px, 1fr));">
                <div class="card">
                    <i class="fa-solid fa-money-bill-trend-up"></i>
                    <h3>Aumento Extremo por Faixa Etária</h3>
                    <p>A elevação drástica da mensalidade no momento em que o beneficiário completa 59 anos tem sido um golpe financeiro devastador para inúmeras famílias. O Estatuto do Idoso e a jurisprudência atuam justamente para blindar o consumidor contra saltos financeiros desarrazoados. É plenamente possível pedir, em vias judiciais, a revisão deste patamar.</p>
                </div>
                <div class="card">
                    <i class="fa-solid fa-chart-line"></i>
                    <h3>Planos Coletivos e a "Sinistralidade"</h3>
                    <p>Ao passo que os planos individuais são escudados por um teto anual de reajuste ditado diretamente pela ANS, apólices coletivas costumam esconder reajustes assustadores justificados sob a métrica complexa da 'sinistralidade'. Você possui o direito legal à transparência aritmética total e à revisão caso os índices sejam flagrantemente desproporcionais.</p>
                </div>
            </div>
            \${videosTemplate}
            `
    },
    'autismo.html': {
        title: "Direito dos Autistas (TEA) - Terapias Especiais",
        metaDesc: "Garantias legais para cobertura integral e sem limites de terapias ABA/Denver para pacientes com Transtorno do Espectro Autista.",
        auth: "20 Anos de Experiência na Advocacia Especializada em Direito à Saúde",
        link: \`https://wa.me/\${WPP_NUM}?text=Ol%C3%A1.%20Preciso%20de%20orienta%C3%A7%C3%B5es%20sobre%20a%20cobertura%20de%20terapias%20multidisciplinares%20(TEA)...\`,
        content: `
            <h1 class="niche-title">Direito dos Autistas (TEA)</h1>
            <div class="services-grid" style="grid-template-columns: repeat(auto-fit, minmax(400px, 1fr));">
                <div class="card">
                    <i class="fa-solid fa-puzzle-piece"></i>
                    <h3>Terapias Específicas (ABA, Denver)</h3>
                    <p>As intervenções prescritas pelo neurologista ou psiquiatra da criança são ferramentas obrigatórias e devem possuir viabilidade científica garantida. A operadora não pode limitar o tratamento fornecendo apenas terapias convencionais se a prescrição médica especifica técnicas singulares e multidisciplinares focadas no neurodesenvolvimento (Práticas Baseadas em Evidência).</p>
                </div>
                <div class="card">
                    <i class="fa-solid fa-hand-holding-hand"></i>
                    <h3>Ilegalidade da Limitação de Sessões</h3>
                    <p>Decisões recentes e as normativas mais modernas da ANS tornam explícita a proibição para limites rígidos de sessões nas terapias como fonoaudiologia, psicologia e terapia ocupacional. Exclusivamente o médico assistente possui a prerrogativa técnica e legal de definir a carga horária terapêutica adequada para a evolução plena do seu filho.</p>
                </div>
            </div>
            \${videosTemplate}
            `
    },
    'familia.html': {
        title: "Família e Sucessões Extrajudicial - Cartório",
        metaDesc: "Divórcio e Inventário Extrajudicial céleres e burocracia reduzida diretamente no cartório de notas.",
        auth: "20 Anos de Exercício Ético na Advocacia Estratégica e Cível",
        link: \`https://wa.me/\${WPP_NUM}?text=Desejo%20informa%C3%A7%C3%B5es%20sobre%20tr%C3%A2mites%20em%20cart%C3%B3rio.%20J%C3%A1%20existe%20consenso%20entre%20as%20partes%20envolvidas...\`,
        content: `
            <h1 class="niche-title" style="font-size: 1.8rem;">Família e Sucessões: Via Extrajudicial</h1>
            <div class="services-grid" style="grid-template-columns: repeat(auto-fit, minmax(400px, 1fr));">
                <div class="card">
                    <i class="fa-solid fa-file-signature"></i>
                    <h3>Divórcio Rápido em Cartório</h3>
                    <p>Evite longos desgastes na balança do Judiciário resolvendo seu Divórcio diretamente perante o Cartório de Notas. O procedimento extrajudicial acompanhado por um advogado é infinitamente mais rápido, confere total segurança para que as partes sigam as suas vidas e reduz os custos financeiros emocionais.</p>
                </div>
                <div class="card">
                    <i class="fa-solid fa-house-chimney-window"></i>
                    <h3>Inventário Extrajudicial</h3>
                    <p>Regularizar o patrimônio familiar sem litígio é um passo crucial para a blindagem de seus herdeiros. Executar todo esse processo extrajudicialmente em cartório elimina as pesadas custas de um percurso judicial demorado, acelerando a fase de partilha livre de burocracias e embargos destrutivos.</p>
                </div>
            </div>
            \${videosTemplate}
            `
    },
    'index.html': {
        title: "Hub de Atendimento Legal e Saúde",
        metaDesc: "Escritório referenciado em Direito à Saúde e Cível Extrajudicial. Escolha a sua área de interesse para atendimento especializado.",
        auth: null,
        link: null, /* No emergency button on hub */
        content: `
            <h1 class="niche-title" style="font-size: 1.6rem; text-transform:none; margin-bottom:1rem;">Selecione abaixo a especialidade do seu caso:</h1>
            <p style="text-align: center; color: var(--text-muted); margin-bottom: 3rem;">Navegue pela plataforma especializada onde construímos a sua blindagem jurídica.</p>
            
            <div class="services-grid" style="grid-template-columns: repeat(auto-fit, minmax(250px, 1fr)); gap:1.5rem;">
                <a href="negativas.html" class="card" style="padding: 2rem 1rem;">
                    <i class="fa-solid fa-file-shield" style="font-size:3rem; margin-bottom:1rem;"></i>
                    <h3 style="font-size: 1.1rem; margin-bottom:0;">Negativa de Planos</h3>
                    <p style="display:none;"></p>
                </a>
                
                <a href="reajustes.html" class="card" style="padding: 2rem 1rem;">
                    <i class="fa-solid fa-money-bill-trend-up" style="font-size:3rem; margin-bottom:1rem;"></i>
                    <h3 style="font-size: 1.1rem; margin-bottom:0;">Reajustes Abusivos</h3>
                    <p style="display:none;"></p>
                </a>

                <a href="autismo.html" class="card" style="padding: 2rem 1rem;">
                    <i class="fa-solid fa-hands-holding-child" style="font-size:3rem; margin-bottom:1rem;"></i>
                    <h3 style="font-size: 1.1rem; margin-bottom:0;">Direito dos Autistas (TEA)</h3>
                    <p style="display:none;"></p>
                </a>

                <a href="familia.html" class="card" style="padding: 2rem 1rem;">
                    <i class="fa-solid fa-scale-balanced" style="font-size:3rem; margin-bottom:1rem;"></i>
                    <h3 style="font-size: 1.1rem; margin-bottom:0;">Família / Sucessões</h3>
                    <p style="display:none;"></p>
                </a>
            </div>
            `
    }
};

for (const [filename, data] of Object.entries(pages)) {
    console.log("Gerando", filename);
    const html = getBaseHTML(data.title, data.metaDesc, data.auth, data.content, data.link);
    fs.writeFileSync(filename, html);
}
