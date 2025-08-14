const caixaPrincipal = document.querySelector(".caixa-principal");
const caixaPerguntas = document.querySelector(".caixa-perguntas");
const caixaAlternativas = document.querySelector(".caixa-alternativas");
const caixaResultado = document.querySelector(".caixa-resultado");
const textoResultado = document.querySelector(".texto-resultado");

const perguntas = [
        {
            enunciado: "Você encontra um dispositivo que pode te ajudar a aprender qualquer coisa instantaneamente. Qual é a sua primeira reação?",
            alternativas: [
                {
                    texto: "Fico empolgado e logo começo a aprender uma habilidade nova!",
                    afirmacao: "Você rapidamente aprendeu algo novo, como um instrumento musical ou até um novo idioma, expandindo seus horizontes."
                },
                {
                    texto: "Fico cauteloso e tento entender como esse dispositivo funciona antes de usar.",
                    afirmacao: "Você se aprofundou nas questões éticas da IA e se preocupou com o impacto da tecnologia na sociedade, decidindo aprender mais sobre IA antes de usá-la."
                }
            ]
        },
        {
            enunciado: "Após aprender com a IA, você tem a oportunidade de criar algo original usando essa tecnologia. O que você cria?",
            alternativas: [
                {
                    texto: "Crio uma obra de arte digital única, utilizando as ferramentas de IA para gerar imagens e vídeos inovadores.",
                    afirmacao: "Você surpreendeu a todos com sua criatividade e sua capacidade de usar IA para criar arte de maneira original e inovadora."
                },
                {
                    texto: "Crio um aplicativo que usa IA para ajudar as pessoas a aprenderem de forma personalizada, com base em suas necessidades.",
                    afirmacao: "Você usou a IA para resolver problemas reais, criando um aplicativo educacional que ajudou muitas pessoas a aprender de maneira mais eficiente."
                }
            ]
        },
        {
            enunciado: "Depois de um tempo usando IA para criar coisas incríveis, você se depara com um dilema ético: uma IA cria algo que poderia substituir empregos humanos. Como você reage?",
            alternativas: [
                {
                    texto: "Apoio o uso da IA, acreditando que as pessoas devem evoluir para funções mais criativas e analíticas.",
                    afirmacao: "Você acredita que a IA pode ser uma ferramenta para melhorar a qualidade de vida e permitir que as pessoas se concentrem em tarefas mais criativas e intelectuais."
                },
                {
                    texto: "Fico preocupado com os impactos sociais e defendo a criação de políticas para garantir que as pessoas não sejam prejudicadas.",
                    afirmacao: "Você se envolveu ativamente em discussões sobre a regulamentação da IA e a importância de equilibrar inovação com proteção social."
                }
            ]
        },
        {
            enunciado: "Em um cenário onde a IA tem um papel fundamental na vida cotidiana, você é convidado a participar de um evento internacional sobre a ética da IA. O que você faz?",
            alternativas: [
                {
                    texto: "Aceito imediatamente e compartilho minhas ideias sobre como a IA pode ser usada de forma ética e sustentável.",
                    afirmacao: "Você se tornou um defensor da IA responsável, promovendo sua utilização para o bem coletivo e ajudando a definir normas para seu uso ético."
                },
                {
                    texto: "Decido estudar mais sobre o impacto da IA na sociedade antes de compartilhar minhas ideias no evento.",
                    afirmacao: "Você investiu tempo em compreender os diferentes aspectos sociais, econômicos e culturais da IA, tornando-se um especialista reconhecido na área."
                }
            ]
        },
        {
            enunciado: "Após o evento sobre ética, você é desafiado a criar uma IA que ajude a resolver um grande problema global. Qual problema você decide resolver?",
            alternativas: [
                {
                    texto: "Crio uma IA para combater a mudança climática, analisando dados em tempo real para ajudar na criação de políticas ambientais.",
                    afirmacao: "Sua IA teve um impacto positivo, ajudando na criação de soluções mais eficientes para lidar com a crise ambiental e salvar o planeta."
                },
                {
                    texto: "Desenvolvo uma IA que apoia a educação em áreas de difícil acesso, personalizando o aprendizado para cada aluno de acordo com suas necessidades.",
                    afirmacao: "Sua IA transformou a educação global, permitindo que milhões de pessoas em áreas remotas tivessem acesso a um aprendizado de qualidade."
                }
            ]
        },
    ];
    
    let atual = 0;
    let perguntaAtual;
    let historiaFinal = "";
    
    function mostraPergunta() {
        if (atual >= perguntas.length) {
            mostraResultado();
            return;
        }
        perguntaAtual = perguntas[atual];
        caixaPerguntas.textContent = perguntaAtual.enunciado;
        caixaAlternativas.textContent = "";
        mostraAlternativas();
    }
    
    function mostraAlternativas(){
        for(const alternativa of perguntaAtual.alternativas) {
            const botaoAlternativas = document.createElement("button");
            botaoAlternativas.textContent = alternativa.texto;
            botaoAlternativas.addEventListener("click", () => respostaSelecionada(alternativa));
            caixaAlternativas.appendChild(botaoAlternativas);
        }
    }
    
    function respostaSelecionada(opcaoSelecionada) {
        const afirmacoes = opcaoSelecionada.afirmacao;
        historiaFinal += afirmacoes + " ";
        atual++;
        mostraPergunta();
    }
    
    function mostraResultado() {
        caixaPerguntas.textContent = "O futuro com IA..."; 
        textoResultado.textContent = historiaFinal;
        caixaAlternativas.textContent = "";
    }
    
    mostraPergunta();
    