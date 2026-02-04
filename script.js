// ======================
// CONFIGURAÇÕES
// ======================
const CONFIG = {
    VELOCIDADE: 5,
    TAMANHO_JOGADOR: 60,
    TAMANHO_NPC: 60,
    TAMANHO_MOEDA: 40,
    LARGURA_JOGO: 800,
    ALTURA_JOGO: 800,
    NPC_X: 370,
    NPC_Y: 270,
    INTERACAO_DISTANCIA: 80,
    MAPAS: {
        1: "url('image/map.png')",
        2: "url('image/map2.png')",
        3: "url('image/map3.png')"
    }
};

// ======================
// DIÁLOGOS
// ======================
const DIALOGOS = {
    INICIO: [
        "Capivara: Curupira!",
        "Capivara: Eu acabei perdemdo as mudas que iriamos usar!",
        "Capivara: Acabei me atrapalhando e deixando elas espalhadas pela floresta.",
        "Capivara: Poderia recuperá-los para mim?"
    ],
    FIM: [
        "Capivara: INCRÍVEL! você as recuperou!",
        "Capivara: agora podemos usar para restaurar a floresta!",
        "Capivara: Você é meu heroi!",
        "Capivara: Muito obrigado!",
        "Capivara: Mas ainda à animais para ajudar!",
        "Dev: Isso é apenas uma Beta, mas muito obrigado por jogar.",
        "Dev: desenvolvido por: Lucas Cury - Alexandre Araujo - Rodrigo Dias",
        "Dev: Agradecimentos especiais a: Alyson Salvador (Sprite Art), Murilo Rodriges e Frederico Lucas (ideia inicial), Jefferson Vinicius - instrutor Senac."
    ]
};

// ======================
// CURIOSIDADES SOBRE FAUNA E FLORA
// ======================
const CURIOSIDADES = [
    {
        categoria: "🌳 Flora",
        titulo: "Árvore da Chuva",
        texto: "A Samanea saman, conhecida como 'Árvore da Chuva', fecha suas folhas à noite para conservar umidade. Sua copa pode chegar a 50 metros de diâmetro!"
    },
    {
        categoria: "🐦 Fauna",
        titulo: "Beija-flor",
        texto: "Os beija-flores são os únicos pássaros que podem voar para trás. Seus corações batem até 1.200 vezes por minuto durante o voo!"
    },
    {
        categoria: "🌳 Flora",
        titulo: "Bambu Gigante",
        texto: "Algumas espécies de bambu podem crescer até 91 cm em um único dia, tornando-se uma das plantas que mais cresce no mundo!"
    },
    {
        categoria: "🐸 Fauna",
        titulo: "Sapo Flecha Venenosa",
        texto: "Os sapos flecha venenosa têm cores vibrantes como aviso. Sua toxina é tão potente que poderia matar 10 humanos adultos!"
    },
    {
        categoria: "🌳 Flora",
        titulo: "Vitória-régia",
        texto: "A Vitória-régia tem folhas que podem suportar até 40 kg! Suas flores mudam de cor: brancas à noite e rosa durante o dia."
    },
    {
        categoria: "🦋 Fauna",
        titulo: "Borboleta Monarca",
        texto: "As borboletas monarcas migram até 4.000 km. Elas usam o sol como bússola e têm uma 'memória' genética do caminho!"
    },
    {
        categoria: "🌳 Flora",
        titulo: "Seringueira",
        texto: "A seringueira produz látex, que é uma defesa contra insetos. Uma única árvore pode produzir látex por mais de 30 anos!"
    },
    {
        categoria: "🦜 Fauna",
        titulo: "Arara Azul",
        texto: "Araras azuis podem viver mais de 50 anos e formam casais para a vida toda. Elas se comunicam através de vocalizações complexas!"
    },
    {
        categoria: "🌳 Flora",
        titulo: "Jequitibá",
        texto: "O jequitibá-rosa pode viver mais de 3.000 anos e atingir 50 metros de altura. É uma das árvores mais longevas do Brasil!"
    },
    {
        categoria: "🐒 Fauna",
        titulo: "Mico-leão-dourado",
        texto: "O mico-leão-dourado vive em grupos familiares e ajuda na dispersão de sementes. Está ameaçado de extinção, com apenas 2.500 indivíduos na natureza!"
    },
    {
        categoria: "🌺 Flora",
        titulo: "Orquídea",
        texto: "Existem mais de 35.000 espécies de orquídeas! Algumas florescem apenas uma vez por ano e podem durar meses."
    },
    {
        categoria: "🦉 Fauna",
        titulo: "Coruja",
        texto: "Corujas podem girar a cabeça 270 graus! Elas têm ouvidos assimétricos que ajudam na localização exata das presas no escuro."
    }
];

// ======================
// SISTEMA DE JOGO
// ======================
class Jogo {
    constructor() {
        this.jogador = {
            x: 370,
            y: 270,
            direcao: 'down',
            movendo: false
        };

        this.dialogo = {
            ativo: false,
            indice: 0,
            linhas: null
        };

        this.missao = {
            iniciada: false,
            completa: false,
            coletadas: 0,
            total: 0,
            curiosidadesColetadas: 0,
            moedas: []
        };

        this.curiosidade = {
            ativa: false,
            indice: 0,
            tempoVisivel: 0,
            maxTempo: 5000 // 5 segundos
        };

        this.mapa = 1;
        this.teclas = new Set();
        this.transicao = false;

        this.elementos = this.pegarElementos();
        this.comecar();
    }

    pegarElementos() {
        return {
            jogo: document.getElementById("game"),
            jogador: document.getElementById("player"),
            npc: document.getElementById("npc"),
            caixaDialogo: document.getElementById("dialogueBox"),
            textoDialogo: document.getElementById("dialogueText"),
            contadorMoedas: document.getElementById("coinCounter"),
            curiosityBox: document.getElementById("curiosityBox"),
            curiosityTitle: document.getElementById("curiosityTitle"),
            curiosityText: document.getElementById("curiosityText"),
            curiosityProgress: document.getElementById("curiosityProgress"),
            curiosityCounter: document.getElementById("curiosityCounter")
        };
    }

    comecar() {
        console.log("Iniciando jogo...");
        this.carregarMapa(1);
        this.atualizarJogador();
        this.criarMoedas();
        this.configurarEventos();
        this.loop();
    }

    // EVENTOS
    configurarEventos() {
        document.onkeydown = (e) => this.teclaPressionada(e);
        document.onkeyup = (e) => this.teclaSolta(e);
    }

    teclaPressionada(e) {
        const tecla = e.key.toLowerCase();

        // Evita scroll
        if (['arrowup','arrowdown','arrowleft','arrowright',' '].includes(tecla)) {
            e.preventDefault?.();
        }

        if (this.dialogo.ativo && tecla === ' ') {
            this.proximoDialogo();
            return;
        }

        if (this.curiosidade.ativa && tecla === ' ') {
            this.esconderCuriosidade();
            return;
        }

        if (tecla === ' ') {
            this.falarComNPC();
            return;
        }

        if (['w','a','s','d','arrowup','arrowdown','arrowleft','arrowright'].includes(tecla)) {
            this.teclas.add(tecla);
        }
    }

    teclaSolta(e) {
        const tecla = e.key.toLowerCase();
        if (this.teclas.has(tecla)) this.teclas.delete(tecla);
    }

    // LOOP DO JOGO
    loop() {
        requestAnimationFrame(() => this.loop());

        if (this.dialogo.ativo || this.transicao || this.curiosidade.ativa) {
            this.jogador.movendo = false;
            this.atualizarSprite();
            
            // Atualiza tempo da curiosidade
            if (this.curiosidade.ativa) {
                this.curiosidade.tempoVisivel++;
                this.atualizarProgressoCuriosidade();
                
                // Esconde automaticamente após 5 segundos
                if (this.curiosidade.tempoVisivel > 300) { // ~5 segundos a 60fps
                    this.esconderCuriosidade();
                }
            }
            return;
        }

        this.moverJogador();
    }

    moverJogador() {
        const j = this.jogador;
        let moveu = false;

        for (const tecla of Array.from(this.teclas)) {
            moveu = true;
            switch(tecla) {
                case 'w': case 'Arrowup': j.y -= CONFIG.VELOCIDADE; j.direcao = 'up'; break;
                case 's': case 'Arrowdown': j.y += CONFIG.VELOCIDADE; j.direcao = 'down'; break;
                case 'a': case 'Arrowleft': j.x -= CONFIG.VELOCIDADE; j.direcao = 'left'; break;
                case 'd': case 'Arrowright': j.x += CONFIG.VELOCIDADE; j.direcao = 'right'; break;
            }
        }

        if (moveu) {
            j.movendo = true;
            this.limitarMovimento();
            this.atualizarJogador();
            this.atualizarSprite();
            this.verificarColeta();
        } else {
            j.movendo = false;
            this.atualizarSprite();
        }
    }

    // JOGADOR
    atualizarJogador() {
        const j = this.jogador;
        if (this.elementos.jogador) {
            this.elementos.jogador.style.left = j.x + 'px';
            this.elementos.jogador.style.top = j.y + 'px';
        }
    }

    atualizarSprite() {
        const j = this.jogador;
        const tipo = j.movendo ? 'walk' : 'idle';
        if (this.elementos.jogador) {
            this.elementos.jogador.className = '';
            this.elementos.jogador.classList.add(`${tipo}-${j.direcao}`);
        }
    }

    limitarMovimento() {
        const j = this.jogador;
        const limiteX = CONFIG.LARGURA_JOGO - CONFIG.TAMANHO_JOGADOR;
        const limiteY = CONFIG.ALTURA_JOGO - CONFIG.TAMANHO_JOGADOR;

        // Limites verticais
        j.y = Math.max(0, Math.min(j.y, limiteY));

        // Esquerda - muda de mapa
        if (j.x < 0) {
            if (this.mapa === 2) {
                this.mudarMapa(1, limiteX);
            } else if (this.mapa === 3) {
                this.mudarMapa(2, limiteX);
            }
            j.x = 0;
        }

        // Direita - muda de mapa
        if (j.x > limiteX) {
            if (this.mapa === 1) {
                this.mudarMapa(2, 0);
            } else if (this.mapa === 2) {
                this.mudarMapa(3, 0);
            }
            j.x = limiteX;
        }
    }

    // MAPAS
    mudarMapa(novoMapa, posicaoSaida) {
        if (this.transicao) return;

        this.transicao = true;
        
        if (this.elementos.jogo) {
            this.elementos.jogo.classList.add("map-transition");
        }

        setTimeout(() => {
            this.carregarMapa(novoMapa);
            
            const limiteX = CONFIG.LARGURA_JOGO - CONFIG.TAMANHO_JOGADOR;
            
            if (posicaoSaida === 0) {
                // Saiu pela direita, aparece na esquerda
                this.jogador.x = 10;
            } else {
                // Saiu pela esquerda, aparece na direita
                this.jogador.x = limiteX - 10;
            }
            
            if (this.elementos.jogo) {
                this.elementos.jogo.classList.remove("map-transition");
            }
            
            this.transicao = false;
            this.atualizarJogador();
        }, 300);
    }

    carregarMapa(numero) {
        this.mapa = numero;
        
        if (this.elementos.jogo) {
            this.elementos.jogo.style.backgroundImage = CONFIG.MAPAS[numero];
        }

        // NPC só no mapa 2
        if (this.elementos.npc) {
            if (numero === 2) {
                this.elementos.npc.style.display = 'block';
                this.elementos.npc.style.left = CONFIG.NPC_X + 'px';
                this.elementos.npc.style.top = CONFIG.NPC_Y + 'px';
            } else {
                this.elementos.npc.style.display = 'none';
            }
        }

        this.atualizarMoedas();
    }

    // MOEDAS
    criarMoedas() {
        const total = 6 + Math.floor(Math.random() * 5); // 6-10 moedas
        this.missao.total = total;
        this.missao.moedas = [];
        
        console.log(`Criando ${total} moedas com curiosidades...`);

        // Embaralha as curiosidades
        const curiosidadesEmbaralhadas = [...CURIOSIDADES].sort(() => Math.random() - 0.5);

        for (let i = 0; i < total; i++) {
            const mapa = Math.floor(Math.random() * 3) + 1;
            const x = Math.floor(Math.random() * 700) + 50;
            const y = Math.floor(Math.random() * 450) + 50;
            
            // Pega uma curiosidade única para cada moeda
            const curiosidade = curiosidadesEmbaralhadas[i % curiosidadesEmbaralhadas.length];
            
            const moeda = {
                id: i,
                mapa: mapa,
                x: x,
                y: y,
                coletada: false,
                curiosidade: curiosidade,
                el: this.criarElementoMoeda()
            };

            console.log(`Moeda ${i}: Mapa ${mapa}, Curiosidade: ${curiosidade.titulo}`);

            if (this.elementos.jogo) {
                this.elementos.jogo.appendChild(moeda.el);
                moeda.el.style.left = x + 'px';
                moeda.el.style.top = y + 'px';
                moeda.el.style.display = 'none';
            }
            this.missao.moedas.push(moeda);
        }

        this.atualizarMoedas();
    }

    criarElementoMoeda() {
        const div = document.createElement("div");
        div.className = "coin";
        div.style.display = 'none';
        return div;
    }

    atualizarMoedas() {
        if (!this.missao.moedas || this.missao.moedas.length === 0) return;
        
        this.missao.moedas.forEach((moeda) => {
            if (moeda.el) {
                const mostrar = !moeda.coletada && moeda.mapa === this.mapa && this.missao.iniciada;
                moeda.el.style.display = mostrar ? 'block' : 'none';
            }
        });
    }

    verificarColeta() {
        if (!this.missao.iniciada) return;

        const jogador = {
            x: this.jogador.x,
            y: this.jogador.y,
            w: CONFIG.TAMANHO_JOGADOR,
            h: CONFIG.TAMANHO_JOGADOR
        };

        this.missao.moedas.forEach(moeda => {
            if (moeda.coletada || moeda.mapa !== this.mapa) return;

            const moedaRect = {
                x: moeda.x,
                y: moeda.y,
                w: CONFIG.TAMANHO_MOEDA,
                h: CONFIG.TAMANHO_MOEDA
            };

            if (this.colisao(jogador, moedaRect)) {
                this.coletar(moeda);
            }
        });
    }

    colisao(a, b) {
        return a.x < b.x + b.w &&
               a.x + a.w > b.x &&
               a.y < b.y + b.h &&
               a.y + a.h > b.y;
    }

    coletar(moeda) {
        moeda.coletada = true;
        this.missao.coletadas++;
        this.missao.curiosidadesColetadas++;

        console.log(`Moeda ${moeda.id} coletada! Curiosidade: ${moeda.curiosidade.titulo}`);
        console.log(`Total: ${this.missao.coletadas}/${this.missao.total}`);

        // Mostra curiosidade
        this.mostrarCuriosidade(moeda.curiosidade);

        // Efeitos visuais
        this.criarEfeito(moeda.x + 20, moeda.y + 20);
        
        // Atualiza visibilidade e contadores
        if (moeda.el) {
            moeda.el.style.display = 'none';
        }
        
        this.atualizarContador();
        this.tocarSomColeta();

        // Missão completa?
        if (this.missao.coletadas === this.missao.total) {
            this.missao.completa = true;
            this.mostrarConclusao();
        }
    }

    mostrarCuriosidade(curiosidade) {
        this.curiosidade.ativa = true;
        this.curiosidade.tempoVisivel = 0;

        if (this.elementos.curiosityBox) {
            this.elementos.curiosityBox.style.display = 'block';
        }
        
        if (this.elementos.curiosityTitle) {
            this.elementos.curiosityTitle.textContent = `${curiosidade.categoria}: ${curiosidade.titulo}`;
        }
        
        if (this.elementos.curiosityText) {
            this.elementos.curiosityText.textContent = curiosidade.texto;
        }
        
        if (this.elementos.curiosityProgress) {
            this.elementos.curiosityProgress.textContent = `(Pressione ESPAÇO para continuar)`;
        }

        this.atualizarContadorCuriosidades();
    }

    esconderCuriosidade() {
        this.curiosidade.ativa = false;
        if (this.elementos.curiosityBox) {
            this.elementos.curiosityBox.style.display = 'none';
        }
    }

    atualizarProgressoCuriosidade() {
        if (this.elementos.curiosityProgress) {
            const segundosRestantes = Math.max(0, 5 - Math.floor(this.curiosidade.tempoVisivel / 60));
            this.elementos.curiosityProgress.textContent = `(Fecha automaticamente em ${segundosRestantes}s ou ESPAÇO)`;
        }
    }

    criarEfeito(x, y) {
        const efeito = document.createElement("div");
        efeito.className = "collect-effect";
        efeito.style.left = (x - 30) + 'px';
        efeito.style.top = (y - 30) + 'px';

        if (this.elementos.jogo) this.elementos.jogo.appendChild(efeito);
        setTimeout(() => efeito.remove(), 600);
    }

    tocarSomColeta() {
        try {
            const audio = new (window.AudioContext || window.webkitAudioContext)();
            const osc = audio.createOscillator();
            const ganho = audio.createGain();

            osc.connect(ganho);
            ganho.connect(audio.destination);

            osc.frequency.value = 523; // Nota C5
            ganho.gain.value = 0.1;
            ganho.gain.exponentialRampToValueAtTime(0.01, audio.currentTime + 0.2);

            osc.type = 'sine';
            osc.start();
            osc.stop(audio.currentTime + 0.2);
        } catch (e) {
            console.log("Áudio não disponível");
        }
    }

    atualizarContador() {
        if (this.elementos.contadorMoedas) {
            this.elementos.contadorMoedas.textContent = `📝 Anotações: ${this.missao.coletadas}/${this.missao.total}`;
            
            if (this.missao.iniciada) {
                this.elementos.contadorMoedas.style.display = 'block';
            }
        }
    }

    atualizarContadorCuriosidades() {
        if (this.elementos.curiosityCounter) {
            this.elementos.curiosityCounter.textContent = `🌱 Curiosidades: ${this.missao.curiosidadesColetadas}/${this.missao.total}`;
            this.elementos.curiosityCounter.style.display = 'block';
        }
    }

    mostrarConclusao() {
        const msg = document.createElement("div");
        msg.className = "completion-message";
        msg.innerHTML = "🎉 PESQUISA COMPLETA!<br><small>Volte ao NPC para compartilhar suas descobertas</small>";
        msg.style.cssText = `
            position: absolute;
            top: 50%;
            left: 50%;
            transform: translate(-50%, -50%);
            background: rgba(46, 204, 113, 0.9);
            color: white;
            padding: 20px;
            border-radius: 10px;
            font-size: 24px;
            font-weight: bold;
            text-align: center;
            z-index: 1000;
            border: 3px solid #27ae60;
            box-shadow: 0 0 20px rgba(39, 174, 96, 0.5);
        `;

        if (this.elementos.jogo) this.elementos.jogo.appendChild(msg);
        setTimeout(() => {
            if (msg.parentNode) msg.parentNode.removeChild(msg);
        }, 4000);
    }

    // NPC
    falarComNPC() {
        if (this.mapa !== 2 || this.dialogo.ativo) return;

        const dx = Math.abs(this.jogador.x - CONFIG.NPC_X);
        const dy = Math.abs(this.jogador.y - CONFIG.NPC_Y);

        if (dx <= CONFIG.INTERACAO_DISTANCIA && dy <= CONFIG.INTERACAO_DISTANCIA) {
            const dialogos = this.missao.completa ? DIALOGOS.FIM : DIALOGOS.INICIO;
            this.iniciarDialogo(dialogos);
        }
    }

    iniciarDialogo(linhas) {
        this.dialogo.ativo = true;
        this.dialogo.indice = 0;
        this.dialogo.linhas = linhas;

        if (this.elementos.caixaDialogo) {
            this.elementos.caixaDialogo.style.display = "block";
        }
        if (this.elementos.textoDialogo) {
            this.elementos.textoDialogo.textContent = linhas[0];
        }

        if (linhas === DIALOGOS.INICIO && !this.missao.iniciada) {
            this.missao.iniciada = true;
            console.log("Pesquisa iniciada pelo NPC!");
            this.atualizarContador();
            this.atualizarContadorCuriosidades();
            this.atualizarMoedas();
        }
    }

    proximoDialogo() {
        this.dialogo.indice++;

        if (this.dialogo.indice < this.dialogo.linhas.length) {
            if (this.elementos.textoDialogo) {
                this.elementos.textoDialogo.textContent = this.dialogo.linhas[this.dialogo.indice];
            }
        } else {
            this.dialogo.ativo = false;
            if (this.elementos.caixaDialogo) {
                this.elementos.caixaDialogo.style.display = 'none';
            }
        }
    }
}

// ======================
// INICIAR JOGO
// ======================
window.addEventListener("load", () => {
    window.jogo = new Jogo();
});