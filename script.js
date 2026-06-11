// Lista de dicas sustentáveis
const dicas = [
    "A captação da água da chuva ajuda a economizar recursos hídricos na irrigação de hortas.",
    "Plantar árvores nativas nas margens de rios protege as encostas e evita o assoreamento.",
    "A rotação de culturas evita o desgaste de nutrientes específicos do solo.",
    "Lâmpadas de LED e painéis solares reduzem drasticamente o consumo de energia elétrica.",
    "Evite o uso excessivo de defensivos químicos utilizando o controle biológico natural."
];

// Selecionando os elementos do site
const botaoDica = document.getElementById('btnDica');
const textoDica = document.getElementById('texto-dica');
const botaoConhecer = document.getElementById('btnConhecer');

// Evento para mudar a dica
botaoDica.addEventListener('click', () => {
    // Escolhe uma dica aleatória da lista
    const indiceAleatorio = Math.floor(Math.random() * dicas.length);
    textoDica.textContent = dicas[indiceAleatorio];
});

// Evento para rolar a página até a seção de pilares ao clicar em "Saber Mais"
botaoConhecer.addEventListener('click', () => {
    document.getElementById('pilares').scrollIntoView({ behavior: 'smooth' });
});// Lista de dicas sustentáveis
const dicas = [
    "A captação da água da chuva ajuda a economizar recursos hídricos na irrigação de hortas.",
    "Plantar árvores nativas nas margens de rios protege as encostas e evita o assoreamento.",
    "A rotação de culturas evita o desgaste de nutrientes específicos do solo.",
    "Lâmpadas de LED e painéis solares reduzem drasticamente o consumo de energia elétrica.",
    "Evite o uso excessivo de defensivos químicos utilizando o controle biológico natural."
];

// Selecionando os elementos do site
const botaoDica = document.getElementById('btnDica');
const textoDica = document.getElementById('texto-dica');
const botaoConhecer = document.getElementById('btnConhecer');

// Evento para mudar a dica
botaoDica.addEventListener('click', () => {
    // Escolhe uma dica aleatória da lista
    const indiceAleatorio = Math.floor(Math.random() * dicas.length);
    textoDica.textContent = dicas[indiceAleatorio];
});

// Evento para rolar a página até a seção de pilares ao clicar em "Saber Mais"
botaoConhecer.addEventListener('click', () => {
    document.getElementById('pilares').scrollIntoView({ behavior: 'smooth' });
});