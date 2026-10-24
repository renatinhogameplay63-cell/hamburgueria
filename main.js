const WHATSAPP = '5511900000000'; // número de exemplo
const TAXA_ENTREGA = 6;
const $ = (s, c = document) => c.querySelector(s);
const $$ = (s, c = document) => [...c.querySelectorAll(s)];
const calmo = matchMedia('(prefers-reduced-motion: reduce)').matches;
const mouse = matchMedia('(hover: hover) and (pointer: fine)').matches;
const temGsap = !!window.gsap;
const reais = (v) => v.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
const foto = (id, w = 800) => `https://images.unsplash.com/photo-${id}?w=${w}&q=70&auto=format&fit=crop`;
const icones = () => window.lucide?.createIcons();
if ('scrollRestoration' in history) history.scrollRestoration = 'manual';

/* ================= cardápio ================= */
const CARDAPIO = [
  { id: 'burgers', nome: 'Burgers', estilo: 'cartoes', itens: [
    { id: 'classico', nome: 'Bruto Clássico', desc: 'Smash de 90 g, cheddar inglês, picles, cebola picadinha e molho bruto.', preco: 29, foto: '1568901346375-23c9450c58cd', selos: ['mais'] },
    { id: 'duplo', nome: 'Smash Duplo', desc: 'Duas carnes de 90 g com crosta, cheddar dobrado, picles e cebola na chapa.', preco: 34, foto: '1607013251379-e6eecfffe234', selos: ['mais'] },
    { id: 'bacon', nome: 'Bacon Bruto', desc: 'Duas carnes, bacon em tiras na brasa, cheddar, cebola caramelizada e barbecue da casa.', preco: 38, foto: '1553979459-d2229ba7433b' },
    { id: 'derrete', nome: 'Derrete', desc: 'Duas carnes afogadas em fondue de queijo cremoso, com presunto crocante por cima.', preco: 37, foto: '1565299507177-b0ac66763828', selos: ['novo'] },
    { id: 'black', nome: 'Bruto Black', desc: 'Pão australiano, carne de 160 g, bacon, queijo prato e maionese defumada.', preco: 39, foto: '1582196016295-f8c8bd4b3a99' },
    { id: 'costela', nome: 'Costela Bruta', desc: 'Costela desfiada no pão rústico, cheddar e molho de pimenta defumada.', preco: 36, foto: '1596662951482-0c4ba74a6df6', selos: ['picante'] },
    { id: 'frango', nome: 'Galo Crocante', desc: 'Sobrecoxa empanada no corn flakes, salada de repolho e maionese de alho.', preco: 32, foto: '1606755962773-d324e0a13086' },
    { id: 'ovo', nome: 'Ovo & Bacon', desc: 'Duas carnes, ovo de gema mole, bacon, cheddar e alface americana.', preco: 36, foto: '1550317138-10000687a72b' },
  ] },
  { id: 'acomp', nome: 'Acompanhamentos', estilo: 'cartoes', itens: [
    { id: 'fritas', nome: 'Fritas da casa', desc: 'Corte fino, fritas duas vezes, sal grosso. Porção de 200 g.', preco: 16, foto: '1630384060421-cb20d0e0649d', selos: ['mais'] },
    { id: 'parmesao', nome: 'Fritas trufadas', desc: 'Com parmesão ralado na hora, salsinha e um fio de azeite trufado.', preco: 22, foto: '1573080496219-bb080dd4f877' },
    { id: 'rustica', nome: 'Batata rústica', desc: 'Com casca, páprica defumada e maionese verde para mergulhar.', preco: 19, foto: '1576107232684-1279f390859f' },
    { id: 'nuggets', nome: 'Nuggets da casa', desc: 'Oito pedaços de frango de verdade, empanados na hora. Vem com mostarda e mel.', preco: 18, foto: '1619881590738-a111d176d906' },
    { id: 'galeto', nome: 'Frango frito', desc: 'Quatro pedaços de coxa e sobrecoxa marinados no leitelho por 12 horas.', preco: 26, foto: '1626082927389-6cd097cdc6ec' },
    { id: 'asinhas', nome: 'Asinhas do diabo', desc: 'Seis asinhas no molho de pimenta da casa, com palitos de pimentão.', preco: 24, foto: '1600555379765-f82335a7b1b0', selos: ['picante'] },
  ] },
  { id: 'bebidas', nome: 'Bebidas', estilo: 'lista', itens: [
    { id: 'limonada', nome: 'Limonada da casa', desc: 'Limão-cravo, gengibre e hortelã. 500 ml.', preco: 12, selos: ['mais'] },
    { id: 'mate', nome: 'Mate gelado', desc: 'Mate tostado com limão, sem açúcar ou adoçado. 500 ml.', preco: 10 },
    { id: 'refri', nome: 'Refrigerante lata', desc: 'Cola, cola zero, guaraná ou limão. 350 ml.', preco: 7 },
    { id: 'ipa', nome: 'Cerveja IPA', desc: 'Artesanal de cervejaria do bairro. Lata de 473 ml.', preco: 22 },
    { id: 'pilsen', nome: 'Cerveja pilsen', desc: 'Long neck de 355 ml, trincando.', preco: 12 },
    { id: 'agua', nome: 'Água', desc: 'Com ou sem gás. 500 ml.', preco: 5 },
  ] },
  { id: 'doces', nome: 'Sobremesas', estilo: 'cartoes', itens: [
    { id: 'shake', nome: 'Milkshake de cookies', desc: 'Sorvete de baunilha, biscoito de chocolate e calda. 400 ml.', preco: 24, foto: '1572490122747-3968b75cc699', selos: ['mais'] },
    { id: 'donut', nome: 'Donut granulado', desc: 'Massa fofinha da padaria vizinha, cobertura de chocolate e confeitos.', preco: 12, foto: '1551024601-bec78aea704b' },
  ] },
];
const SELOS = {
  mais: '<span class="selo-item"><i data-lucide="flame"></i>Mais pedido</span>',
  novo: '<span class="selo-item">Novo</span>',
  picante: '<span class="selo-item picante"><i data-lucide="flame"></i>Picante</span>',
};
const TODOS = Object.fromEntries(CARDAPIO.flatMap((c) => c.itens).map((i) => [i.id, i]));
// adicionais dos burgers; na sacola o lanche vira "id|adicional,adicional"
const ADICIONAIS = [
  { id: 'carne', nome: 'Carne smash extra', desc: 'Mais 90 g com crosta', preco: 9 },
  { id: 'cheddar', nome: 'Cheddar em dobro', preco: 4 },
  { id: 'bacon', nome: 'Bacon na brasa', preco: 6 },
  { id: 'ovo', nome: 'Ovo de gema mole', preco: 4 },
  { id: 'cebola', nome: 'Cebola caramelizada', preco: 4 },
  { id: 'fondue', nome: 'Fondue de queijo', desc: 'Aquele do Derrete', preco: 7 },
  { id: 'jalapeno', nome: 'Jalapeño', desc: 'Para quem gosta de ardido', preco: 3 },
  { id: 'molho', nome: 'Molho bruto extra', preco: 3 },
];
const ADIC = Object.fromEntries(ADICIONAIS.map((a) => [a.id, a]));
const temAdicionais = (id) => CARDAPIO[0].itens.some((i) => i.id === id);
const parte = (chave) => {
  const [id, ex = ''] = chave.split('|');
  return { it: TODOS[id], extras: ex ? ex.split(',').map((e) => ADIC[e]).filter(Boolean) : [] };
};
const precoUn = (chave) => { const p = parte(chave); return (p.it?.preco || 0) + p.extras.reduce((t, a) => t + a.preco, 0); };

/* ================= avaliações ================= */
const AVALIACOES = [
  ['Marina C.', 'Pinheiros', 'iFood', 5, 'Chegou quente, com a borda da carne crocante de verdade. Melhor smash que comi em São Paulo e olha que eu procuro.', 'Smash Duplo'],
  ['Diego R.', 'Vila Madalena', 'Google', 5, 'Fui no balcão numa sexta, fila andando rápido. O Derrete é covardia, pede com guardanapo extra.', 'Derrete'],
  ['Júlia P.', 'Perdizes', 'iFood', 5, 'As fritas trufadas sozinhas já valem o pedido. Embalagem não deixou nada murchar.', 'Fritas trufadas'],
  ['Rafael M.', 'Sumaré', 'Google', 4, 'Lanche nota 10, só demorou uns 10 min a mais que o previsto num sábado. Mesmo assim, pediria de novo hoje.', 'Bacon Bruto'],
  ['Camila S.', 'Pinheiros', 'iFood', 5, 'Pedi sem cebola e veio sem cebola. Parece pouco, mas pra mim é tudo. O pão de batata é muito macio.', 'Bruto Clássico'],
  ['Thiago L.', 'Vila Madalena', 'Google', 5, 'O cara da chapa explica tudo, dá pra ver a carne sendo prensada. Lugar pequeno e com cheiro de churrasco bom.', 'Smash Duplo'],
  ['Beatriz A.', 'Alto de Pinheiros', 'iFood', 5, 'Milkshake de cookies grosso de verdade, daqueles que o canudo fica em pé.', 'Milkshake de cookies'],
  ['Lucas F.', 'Vila Beatriz', 'iFood', 5, 'Asinhas do diabo fazem jus ao nome. Ardeu e eu pedi mais. A limonada com gengibre salvou.', 'Asinhas do diabo'],
  ['Fernanda T.', 'Pompeia', 'Google', 5, 'Levei meus pais, que só comiam lanche de rede. Agora meu pai pede o Black toda semana.', 'Bruto Black'],
  ['Gabriel N.', 'Pinheiros', 'iFood', 4, 'Muito bom. Achei a costela um pouco salgada, mas o molho de pimenta defumada é viciante.', 'Costela Bruta'],
  ['Isabela V.', 'Vila Madalena', 'Google', 5, 'Hambúrguer honesto, preço justo e o atendimento te trata pelo nome na segunda visita.', 'Galo Crocante'],
  ['Pedro H.', 'Sumarezinho', 'iFood', 5, 'Ovo de gema mole no ponto certinho. Comi no carro de tão bom que estava o cheiro.', 'Ovo & Bacon'],
];
const CORES_AVATAR = [['#ffb627', '#14110f'], ['#e63a1f', '#fff4e6'], ['#7d9a33', '#fff4e6'], ['#f6eee2', '#14110f'], ['#2b2520', '#ffb627']]; // [fundo, letra]

/* ================= horário e status ================= */
// [abre, fecha] em horas; null = fechado. Índice 0 é domingo.
const HORARIO = [[18, 23], null, [18, 23], [18, 23], [18, 23], [18, 24], [18, 24]];
const DIAS = ['Domingo', 'Segunda', 'Terça', 'Quarta', 'Quinta', 'Sexta', 'Sábado'];
const hora = (h) => (h === 24 ? '0h' : `${h}h`);
function atualizaStatus() {
  const agora = new Date(), dia = agora.getDay(), h = agora.getHours() + agora.getMinutes() / 60;
  const hoje = HORARIO[dia];
  const status = $('#status'), texto = $('#status-texto');
  if (hoje && h >= hoje[0] && h < hoje[1]) {
    status.className = 'status aberto';
    texto.textContent = `Aberto · fecha às ${hora(hoje[1])}`;
  } else {
    status.className = 'status fechado';
    if (hoje && h < hoje[0]) { texto.textContent = `Fechado · abre hoje às ${hora(hoje[0])}`; return; }
    let d = (dia + 1) % 7;
    while (!HORARIO[d]) d = (d + 1) % 7;
    texto.textContent = `Fechado · abre ${d === (dia + 1) % 7 ? 'amanhã' : DIAS[d].toLowerCase()} às ${hora(HORARIO[d][0])}`;
  }
}
atualizaStatus();
setInterval(atualizaStatus, 60000);
$('#horarios').innerHTML = [2, 3, 4, 5, 6, 0, 1].map((d) => `<li class="${d === new Date().getDay() ? 'hoje' : ''}"><span>${DIAS[d]}</span><span>${HORARIO[d] ? `${hora(HORARIO[d][0])} às ${hora(HORARIO[d][1])}` : 'Chapa fria'}</span></li>`).join('');

/* ================= sacola ================= */
let sacola = {};
try { sacola = JSON.parse(localStorage.getItem('bruta-sacola')) || {}; } catch { sacola = {}; }
const guarda = () => { try { localStorage.setItem('bruta-sacola', JSON.stringify(sacola)); } catch { /* sem armazenamento: a sacola vale só nesta visita */ } };
const qtdTotal = () => Object.values(sacola).reduce((a, b) => a + b, 0);
const subtotal = () => Object.entries(sacola).reduce((s, [k, q]) => s + precoUn(k) * q, 0);
const modo = () => $('#sacola-form').modo.value;
let totalMostrado = 0;

function desenhaSacola() {
  const ids = Object.keys(sacola).filter((id) => parte(id).it);
  $('#sacola-itens').innerHTML = ids.map((id) => {
    const { it, extras } = parte(id);
    const img = it.foto ? `<img src="${foto(it.foto, 160)}" alt="" width="60" height="60">` : '<span class="s-sem-foto"><i data-lucide="cup-soda"></i></span>';
    const ex = extras.length ? `<small class="s-extras">+ ${extras.map((a) => a.nome).join(', ')}</small>` : '';
    return `<div class="s-item" data-id="${id}">${img}<div><strong>${it.nome}</strong>${ex}<span>${reais(precoUn(id))}</span></div>
      <div class="qtd"><button type="button" data-acao="menos" aria-label="Tirar um ${it.nome}"><i data-lucide="${sacola[id] === 1 ? 'trash-2' : 'minus'}"></i></button><output>${sacola[id]}</output><button type="button" data-acao="mais" aria-label="Pôr mais um ${it.nome}"><i data-lucide="plus"></i></button></div></div>`;
  }).join('');
  const vazia = ids.length === 0;
  $('#sacola-vazia').hidden = !vazia;
  $('#sacola-vazia').style.display = vazia ? '' : 'none';
  $('#sacola-form').hidden = vazia;
  $('#sacola-itens').hidden = vazia;
  const q = qtdTotal();
  $('#sacola-qtd').textContent = q;
  $('#sacola-qtd').classList.toggle('tem', q > 0);
  $('#pedir-fixo').classList.toggle('ver', q > 0);
  const sub = subtotal(), taxa = modo() === 'Entrega' ? TAXA_ENTREGA : 0;
  $('#conta-sub').textContent = reais(sub);
  $('#linha-taxa').hidden = taxa === 0;
  $('#campo-endereco').hidden = taxa === 0;
  desenhaPagamento(vazia ? 0 : sub + taxa);
  // o total gira até o valor novo (inspirado no "Number Ticker" do 21st.dev)
  const alvo = vazia ? 0 : sub + taxa;
  const pinta = (v) => { $('#conta-total').textContent = reais(v); $('#pedir-fixo-total').textContent = reais(Math.round(v)).replace(',00', ''); };
  if (temGsap && !calmo) { const o = { v: totalMostrado }; gsap.to(o, { v: alvo, duration: 0.6, ease: 'power3.out', onUpdate: () => pinta(o.v) }); } else pinta(alvo);
  totalMostrado = alvo;
  icones();
  guarda();
}
/* pagamento: dica de cada forma e, no dinheiro, botões de troco calculados a partir do total */
const DICAS = {
  Pix: () => 'A chave Pix vem na resposta do WhatsApp.',
  Cartão: () => (modo() === 'Entrega' ? 'A maquininha vai até você: débito ou crédito.' : 'Débito ou crédito, no balcão.'),
  Dinheiro: () => (modo() === 'Entrega' ? 'Diga se precisa de troco e a gente já leva separado.' : 'Te esperamos no balcão.'),
};
const valorTroco = () => {
  const f = $('#sacola-form'), op = f.querySelector('[name="troco-opcao"]:checked')?.value;
  if (!op || op === '0') return 0;
  return op === 'outro' ? +f.troco.value.replace(/\D/g, '') : +op;
};
function desenhaPagamento(total) {
  const f = $('#sacola-form'), forma = f.pagamento.value, dinheiro = forma === 'Dinheiro';
  $('#dica-pagamento').textContent = DICAS[forma]();
  $('#campo-troco').hidden = !dinheiro;
  if (dinheiro) {
    const atual = f.querySelector('[name="troco-opcao"]:checked')?.value || '0';
    // valores redondos logo acima do total: próxima dezena, próxima de 50, próxima centena...
    const acima = (passo) => Math.floor(total / passo) * passo + passo;
    const notas = [...new Set([acima(10), acima(50), acima(100), acima(100) + 100])].sort((a, b) => a - b).slice(0, 3);
    const opcoes = [['0', 'Não preciso'], ...notas.map((v) => [String(v), `R$ ${v}`]), ['outro', 'Outro valor']];
    const escolhida = opcoes.some(([v]) => v === atual) ? atual : '0';
    $('#troco-opcoes').innerHTML = opcoes.map(([v, t]) => `<label><input type="radio" name="troco-opcao" value="${v}"${v === escolhida ? ' checked' : ''}><span>${t}</span></label>`).join('');
    $('#troco-outro').hidden = escolhida !== 'outro';
  }
  const troco = dinheiro ? valorTroco() : 0;
  $('#conta-pagto').textContent = troco ? `Dinheiro, troco p/ ${reais(troco)}` : forma;
}
function muda(id, delta) {
  sacola[id] = (sacola[id] || 0) + delta;
  if (sacola[id] <= 0) delete sacola[id];
  desenhaSacola();
}
$('#sacola-itens').addEventListener('click', (e) => {
  const b = e.target.closest('button[data-acao]');
  if (b) muda(b.closest('.s-item').dataset.id, b.dataset.acao === 'mais' ? 1 : -1);
});
$('#sacola-form').addEventListener('change', desenhaSacola);

const painel = $('#sacola'), fundo = $('#sacola-fundo');
function abreSacola() {
  fundo.hidden = false;
  requestAnimationFrame(() => fundo.classList.add('ver'));
  painel.classList.add('aberta'); painel.setAttribute('aria-hidden', 'false');
  window.__lenis?.stop();
  setTimeout(() => $('#fecha-sacola').focus(), 300);
}
function fechaSacola() {
  fundo.classList.remove('ver'); painel.classList.remove('aberta'); painel.setAttribute('aria-hidden', 'true');
  setTimeout(() => { fundo.hidden = true; }, 400);
  window.__lenis?.start();
}
$('#abre-sacola').addEventListener('click', abreSacola);
$('#pedir-fixo').addEventListener('click', abreSacola);
$('#fecha-sacola').addEventListener('click', fechaSacola);
fundo.addEventListener('click', fechaSacola);
$('#sacola-ir-cardapio').addEventListener('click', fechaSacola);
addEventListener('keydown', (e) => { if (e.key === 'Escape' && painel.classList.contains('aberta')) fechaSacola(); });

$('#sacola-form').addEventListener('submit', (e) => {
  e.preventDefault();
  const f = e.target, erro = $('#sacola-erro');
  const endereco = f.endereco.value.trim();
  if (modo() === 'Entrega' && endereco.length < 6) {
    f.endereco.setAttribute('aria-invalid', 'true');
    erro.textContent = 'Falta o endereço: rua, número e complemento, para o motoboy achar você.';
    erro.hidden = false; f.endereco.focus(); return;
  }
  f.endereco.removeAttribute('aria-invalid'); erro.hidden = true;
  // mensagem pronta, com o negrito do WhatsApp (*texto*), para a cozinha ler de relance
  const entrega = modo() === 'Entrega';
  const nome = f.nome.value.trim(), obs = f.obs.value.trim();
  const total = subtotal() + (entrega ? TAXA_ENTREGA : 0);
  const troco = f.pagamento.value === 'Dinheiro' ? valorTroco() : 0;
  if (troco && troco <= total) {
    f.troco.setAttribute('aria-invalid', 'true');
    erro.textContent = `O troco precisa ser para um valor maior que o total (${reais(total)}).`;
    erro.hidden = false; f.troco.hidden = false; f.troco.focus(); return;
  }
  const linhas = [
    `Olá, Bruta! 🍔 ${nome ? `Aqui é ${nome}, ` : ''}quero fazer um pedido:`,
    '',
    '*PEDIDO*',
    ...Object.entries(sacola).flatMap(([k, q]) => {
      const { it, extras } = parte(k);
      return [`• ${q}x ${it.nome} — ${reais(precoUn(k) * q)}`, ...(extras.length ? [`   + ${extras.map((a) => a.nome).join(', ')}`] : [])];
    }),
    '',
    `Lanches: ${reais(subtotal())}`,
    ...(entrega ? [`Entrega: ${reais(TAXA_ENTREGA)}`] : []),
    `*Total: ${reais(total)}*`,
    '',
    entrega ? `*Entregar em:* ${endereco}` : '*Vou retirar no balcão* (Rua Fradique Coutinho, 77)',
    `*Pagamento:* ${f.pagamento.value}${f.pagamento.value === 'Dinheiro' ? (troco ? ` (troco para ${reais(troco)})` : ' (sem troco)') : ''}`,
    ...(obs ? [`*Observação:* ${obs}`] : []),
    '',
    'Pedido feito pelo site.',
  ];
  window.open(`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(linhas.join('\n'))}`, '_blank', 'noopener');
});
$('#sacola-form').endereco.addEventListener('input', (e) => { e.target.removeAttribute('aria-invalid'); $('#sacola-erro').hidden = true; });
$('#troco-outro').addEventListener('input', (e) => { e.target.removeAttribute('aria-invalid'); $('#sacola-erro').hidden = true; desenhaPagamento(totalMostrado); });
$('#rodape-zap').href = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent('Olá, Bruta! Tenho uma dúvida.')}`;

let toastTempo;
function avisa(texto) {
  const t = $('#toast');
  t.innerHTML = `<i data-lucide="check-circle-2"></i> ${texto}`;
  icones(); t.classList.add('ver');
  clearTimeout(toastTempo); toastTempo = setTimeout(() => t.classList.remove('ver'), 2200);
}

/* põe na sacola: a foto do lanche voa até o botão da sacola (inspirado no "Add to basket" do 21st.dev) */
function poeNaSacola(chave, botao, qtd = 1, origem = botao.closest('.item')?.querySelector('.item-foto img')) {
  muda(chave, qtd);
  avisa(`${qtd > 1 ? `${qtd}x ` : ''}${parte(chave).it.nome} na sacola`);
  botao.classList.add('foi');
  botao.innerHTML = '<i data-lucide="check"></i>'; icones();
  setTimeout(() => { botao.classList.remove('foi'); botao.innerHTML = '<i data-lucide="plus"></i>'; icones(); }, 1100);
  const destino = $('#pedir-fixo').classList.contains('ver') && getComputedStyle($('#pedir-fixo')).display !== 'none' ? $('#pedir-fixo') : $('#abre-sacola');
  const pula = () => { destino.classList.remove('pulou'); void destino.offsetWidth; destino.classList.add('pulou'); };
  if (!origem || !temGsap || calmo) { pula(); return; }
  const a = origem.getBoundingClientRect(), b = destino.getBoundingClientRect();
  const voa = origem.cloneNode();
  Object.assign(voa.style, { position: 'fixed', left: `${a.left}px`, top: `${a.top}px`, width: `${a.width}px`, height: `${a.height}px`, objectFit: 'cover', borderRadius: '18px', zIndex: 200, pointerEvents: 'none' });
  document.body.append(voa);
  const dx = b.left + b.width / 2 - (a.left + a.width / 2), dy = b.top + b.height / 2 - (a.top + a.height / 2);
  gsap.timeline({ onComplete: () => { voa.remove(); pula(); } })
    .to(voa, { x: dx, duration: 0.8, ease: 'power1.inOut' }, 0)
    .to(voa, { y: dy, duration: 0.8, ease: 'back.in(1.6)' }, 0)
    .to(voa, { scale: 0.12, borderRadius: '50%', rotate: 25, duration: 0.8, ease: 'power2.in' }, 0)
    .to(voa, { opacity: 0, duration: 0.15 }, 0.68);
}

/* montar o lanche: escolhe adicionais e quantidade antes de ir para a sacola */
const montar = $('#montar'), montarForm = $('#montar-form');
let montando = null, montarQtd = 1;
$('#montar-lista').innerHTML = ADICIONAIS.map((a) => `<label class="extra"><input type="checkbox" name="extra" value="${a.id}">
  <span><strong>${a.nome}</strong>${a.desc ? `<small>${a.desc}</small>` : ''}</span><span class="extra-preco">+ ${reais(a.preco)}</span><span class="extra-marca"><i data-lucide="check"></i></span></label>`).join('');
const montarExtras = () => $$('[name="extra"]:checked', montarForm).map((c) => c.value);
function montarConta() {
  const un = TODOS[montando.id].preco + montarExtras().reduce((t, e) => t + ADIC[e].preco, 0);
  $('#montar-qtd').textContent = montarQtd;
  $('#montar-total').textContent = reais(un * montarQtd);
  $('#montar-menos').disabled = montarQtd === 1;
}
function abreMontar(id, botao) {
  const it = TODOS[id];
  montando = { id, botao }; montarQtd = 1; montarForm.reset();
  $('#montar-img').src = foto(it.foto, 700); $('#montar-img').alt = it.nome;
  $('#montar-nome').textContent = it.nome; $('#montar-desc').textContent = it.desc;
  // não oferece o que o lanche já traz de série
  $$('.extra', montarForm).forEach((l) => { l.hidden = id === 'derrete' && l.querySelector('input').value === 'fondue'; });
  montarConta();
  window.__lenis?.stop();
  montar.showModal(); montar.scrollTop = 0;
}
montar.addEventListener('close', () => window.__lenis?.start());
montar.addEventListener('click', (e) => { if (e.target === montar) montar.close(); }); // clique fora fecha
$('#montar-fecha').addEventListener('click', () => montar.close());
montarForm.addEventListener('change', montarConta);
$('#montar-menos').addEventListener('click', () => { montarQtd = Math.max(1, montarQtd - 1); montarConta(); });
$('#montar-mais').addEventListener('click', () => { montarQtd += 1; montarConta(); });
montarForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const ex = montarExtras(), chave = ex.length ? `${montando.id}|${ex.join(',')}` : montando.id;
  // a foto voa do lugar dela na janela, que fecha logo em seguida
  const origem = $('#montar-img'), r = origem.getBoundingClientRect();
  const copia = origem.cloneNode(); copia.removeAttribute('id');
  Object.assign(copia.style, { position: 'fixed', left: `${r.left}px`, top: `${r.top}px`, width: `${r.width}px`, height: `${r.height}px`, opacity: 0, pointerEvents: 'none' });
  document.body.append(copia);
  montar.close();
  poeNaSacola(chave, montando.botao, montarQtd, copia);
  setTimeout(() => copia.remove(), 50);
});

/* ================= abas e lista do cardápio ================= */
const abas = $('#abas'), marcaAba = $('#abas-marca'), lista = $('#cardapio-lista');
abas.insertAdjacentHTML('beforeend', CARDAPIO.map((c, i) => `<button type="button" role="tab" id="aba-${c.id}" data-cat="${c.id}" aria-selected="${i === 0}" tabindex="${i === 0 ? 0 : -1}">${c.nome} <small>${c.itens.length}</small></button>`).join(''));

function cartao(it) {
  return `<article class="item">
    <div class="selos-item">${(it.selos || []).map((s) => SELOS[s]).join('')}</div>
    <div class="item-foto"><img src="${foto(it.foto, 700)}" alt="${it.nome}" width="700" height="560" loading="lazy"></div>
    <div class="item-corpo"><h3>${it.nome}</h3><p class="item-desc">${it.desc}</p>
      ${temAdicionais(it.id) ? '<span class="item-extras"><i data-lucide="sparkles"></i>Aceita adicionais</span>' : ''}
      <p class="item-preco"><small>R$</small>${it.preco}</p>
      <button class="mais" type="button" data-add="${it.id}" aria-label="${temAdicionais(it.id) ? `Escolher adicionais do ${it.nome}` : `Pôr ${it.nome} na sacola`}"><i data-lucide="plus"></i></button></div></article>`;
}
function linhaMenu(it) {
  return `<div class="linha-menu"><h3>${it.nome}</h3><span class="pontos" aria-hidden="true"></span><p class="item-preco"><small>R$</small>${it.preco}</p>
    <button class="mais" type="button" data-add="${it.id}" aria-label="Pôr ${it.nome} na sacola"><i data-lucide="plus"></i></button><p>${it.desc}</p></div>`;
}
function mostraCategoria(id, animar = true) {
  const cat = CARDAPIO.find((c) => c.id === id);
  $$('button', abas).forEach((b) => { const sel = b.dataset.cat === id; b.setAttribute('aria-selected', sel); b.tabIndex = sel ? 0 : -1; });
  lista.setAttribute('aria-labelledby', `aba-${id}`);
  const ativa = $(`[data-cat="${id}"]`, abas);
  marcaAba.style.width = `${ativa.offsetWidth}px`;
  marcaAba.style.transform = `translateX(${ativa.offsetLeft}px)`;
  ativa.scrollIntoView({ block: 'nearest', inline: 'center', behavior: calmo ? 'auto' : 'smooth' });
  lista.className = `cardapio-lista ${cat.estilo === 'lista' ? 'lista' : ''}`;
  lista.innerHTML = cat.itens.map(cat.estilo === 'lista' ? linhaMenu : cartao).join('');
  icones();
  if (animar && temGsap && !calmo) gsap.from(lista.children, { y: 40, opacity: 0, duration: 0.7, stagger: 0.06, ease: 'power3.out' });
}
abas.addEventListener('click', (e) => { const b = e.target.closest('button'); if (b) mostraCategoria(b.dataset.cat); });
abas.addEventListener('keydown', (e) => {
  if (!['ArrowLeft', 'ArrowRight'].includes(e.key)) return;
  const bs = $$('button', abas), i = bs.indexOf(document.activeElement);
  const prox = bs[(i + (e.key === 'ArrowRight' ? 1 : -1) + bs.length) % bs.length];
  mostraCategoria(prox.dataset.cat); prox.focus();
});
lista.addEventListener('click', (e) => {
  const b = e.target.closest('[data-add]'); if (!b) return;
  if (temAdicionais(b.dataset.add)) abreMontar(b.dataset.add, b); else poeNaSacola(b.dataset.add, b);
});
// o cartão inclina na direção do mouse e o brilho acompanha
if (mouse && !calmo) {
  lista.addEventListener('pointermove', (e) => {
    const c = e.target.closest('.item'); if (!c) return;
    const r = c.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
    c.style.transform = `perspective(900px) rotateX(${(0.5 - y) * 7}deg) rotateY(${(x - 0.5) * 9}deg)`;
    const f = $('.item-foto', c), rf = f.getBoundingClientRect();
    f.style.setProperty('--mx', `${e.clientX - rf.left}px`); f.style.setProperty('--my', `${e.clientY - rf.top}px`);
  });
  lista.addEventListener('pointerout', (e) => {
    const c = e.target.closest('.item'); if (!c || c.contains(e.relatedTarget)) return;
    c.style.transition = 'transform .6s cubic-bezier(.16,1,.3,1)'; c.style.transform = '';
    setTimeout(() => { c.style.transition = ''; }, 600);
  });
}
document.fonts.ready.then(() => mostraCategoria('burgers', false));
addEventListener('resize', () => { const a = $('[aria-selected="true"]', abas); if (a) { marcaAba.style.width = `${a.offsetWidth}px`; marcaAba.style.transform = `translateX(${a.offsetLeft}px)`; } });

/* ================= avaliações em colunas ================= */
(function montaAvaliacoes() {
  const cartaoAval = ([nome, bairro, fonte, nota, texto, pediu], i) => `<article class="aval">
    <div class="aval-cab"><span class="aval-avatar" style="background:${CORES_AVATAR[i % CORES_AVATAR.length][0]};color:${CORES_AVATAR[i % CORES_AVATAR.length][1]}">${nome[0]}</span><div><strong>${nome}</strong><span>${bairro}</span></div><span class="aval-fonte">${fonte}</span></div>
    <span class="estrelas" style="--nota:${nota}" aria-label="Nota ${nota} de 5"></span><p>${texto}</p>
    <span class="aval-pediu"><i data-lucide="utensils"></i>Pediu ${pediu}</span></article>`;
  const cols = [[], [], []];
  AVALIACOES.forEach((a, i) => cols[i % 3].push(cartaoAval(a, i)));
  // cada coluna aparece duas vezes seguidas para a volta ser contínua
  $('#aval-colunas').innerHTML = cols.map((c, i) => `<div class="aval-col" style="--dur:${38 + i * 7}s">${c.join('')}<div aria-hidden="true" style="display:contents">${c.join('')}</div></div>`).join('');
})();

/* ================= mapa ================= */
if (window.L) {
  const ponto = [-23.5577, -46.6912];
  const mapa = L.map('mapa', { center: ponto, zoom: 16, scrollWheelZoom: false, zoomControl: true, attributionControl: true });
  // mapa aberto do OpenStreetMap; o CSS inverte as cores para ele ficar escuro como a página
  L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
    maxZoom: 19, attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
  }).addTo(mapa);
  const pino = L.divIcon({ className: '', iconSize: [64, 64], iconAnchor: [32, 32],
    html: '<div class="pino"><span class="pino-anel"></span><span class="pino-anel"></span><span class="pino-centro"><svg viewBox="0 0 40 40"><path d="M5 17C5 9.5 11.5 5 20 5s15 4.5 15 12z" fill="#14110f"/><rect x="4" y="20" width="32" height="5" rx="2.5" fill="#e63a1f"/><path d="M5 28h30c0 2.8-2.2 5-5 5H10c-2.8 0-5-2.2-5-5z" fill="#14110f"/></svg></span></div>' });
  L.marker(ponto, { icon: pino, title: 'Bruta Smash Burger' }).addTo(mapa)
    .bindPopup('<strong>Bruta Smash Burger</strong><br>Rua Fradique Coutinho, 77<br>Retirada no balcão');
}

/* ================= topo, menu e progresso ================= */
const topo = $('#topo');
let ultimoY = 0;
addEventListener('scroll', () => {
  const y = scrollY;
  topo.classList.toggle('rolou', y > 40);
  topo.classList.toggle('escondido', y > 600 && y > ultimoY && !$('#menu').classList.contains('aberto'));
  ultimoY = y;
  $('#progresso').style.transform = `scaleX(${y / (document.documentElement.scrollHeight - innerHeight)})`;
}, { passive: true });
const menu = $('#menu'), abre = $('#abre-menu');
const fechaMenu = () => { menu.classList.remove('aberto'); abre.setAttribute('aria-expanded', 'false'); abre.setAttribute('aria-label', 'Abrir menu'); };
abre.addEventListener('click', () => {
  const aberto = menu.classList.toggle('aberto');
  abre.setAttribute('aria-expanded', aberto); abre.setAttribute('aria-label', aberto ? 'Fechar menu' : 'Abrir menu');
});
$$('a', menu).forEach((a) => a.addEventListener('click', fechaMenu));
const secaoAtiva = new IntersectionObserver((es) => es.forEach((e) => {
  if (e.isIntersecting) $$('a', menu).forEach((a) => a.classList.toggle('ativo', a.getAttribute('href') === `#${e.target.id}`));
}), { rootMargin: '-45% 0px -50% 0px' });
['sobre', 'cardapio', 'avaliacoes', 'onde'].forEach((id) => secaoAtiva.observe($(`#${id}`)));

/* ================= botões magnéticos ================= */
if (mouse && !calmo && temGsap) {
  $$('[data-magnetico]').forEach((b) => {
    const vx = gsap.quickTo(b, 'x', { duration: 0.6, ease: 'elastic.out(1, 0.45)' });
    const vy = gsap.quickTo(b, 'y', { duration: 0.6, ease: 'elastic.out(1, 0.45)' });
    b.addEventListener('pointermove', (e) => { const r = b.getBoundingClientRect(); vx((e.clientX - r.left - r.width / 2) * 0.3); vy((e.clientY - r.top - r.height / 2) * 0.35); });
    b.addEventListener('pointerleave', () => { vx(0); vy(0); });
  });
}

/* ================= rolagem suave ================= */
let lenis;
if (window.Lenis && !calmo) {
  lenis = new Lenis({ lerp: 0.1 });
  window.__lenis = lenis;
  if (temGsap) { lenis.on('scroll', ScrollTrigger.update); gsap.ticker.add((t) => lenis.raf(t * 1000)); gsap.ticker.lagSmoothing(0); }
  else (function raf(t) { lenis.raf(t); requestAnimationFrame(raf); })();
  $$('a[href^="#"]').forEach((a) => a.addEventListener('click', (e) => {
    const alvo = a.getAttribute('href');
    if (alvo.length < 2 || !$(alvo)) return;
    e.preventDefault(); lenis.scrollTo(alvo, { offset: alvo === '#inicio' ? 0 : -20, duration: 1.4 });
  }));
}

/* ================= faixa que reage à velocidade da rolagem (inspirado no "Scroll Velocity Text" do 21st.dev) ================= */
const trilho = $('#faixa-trilho');
trilho.innerHTML += trilho.innerHTML; // duas cópias: quando a primeira sai, a segunda já está no lugar
if (!calmo) {
  let pos = 0, direcao = 1;
  const anda = () => {
    const vel = lenis ? lenis.velocity : 0;
    if (vel) direcao = Math.sign(vel);
    pos -= (0.6 + Math.min(Math.abs(vel) * 0.35, 14)) * direcao;
    const metade = trilho.scrollWidth / 2;
    if (pos <= -metade) pos += metade; if (pos > 0) pos -= metade;
    trilho.style.transform = `translateX(${pos}px)`;
    requestAnimationFrame(anda);
  };
  requestAnimationFrame(anda);
}

/* ================= abertura e animações ================= */
function entradaInicio() {
  if (!temGsap || calmo) return;
  gsap.timeline({ defaults: { ease: 'expo.out' } })
    .from('.hero h1 .linha > span', { yPercent: 110, rotate: 4, duration: 1.2, stagger: 0.09 })
    .fromTo('.hero-foto-mov', { clipPath: 'inset(50% 50% 50% 50% round 40%)', scale: 1.25 }, { clipPath: 'inset(0% 0% 0% 0% round 0%)', scale: 1, duration: 1.5, ease: 'expo.inOut' }, 0)
    .from('.hero-lead, .hero-acoes, .hero-prova', { y: 30, opacity: 0, duration: 1, stagger: 0.08 }, 0.45)
    .from('.etiqueta', { scale: 0, opacity: 0, duration: 0.9, stagger: 0.12, ease: 'back.out(2)' }, 0.9)
    .from('.selo', { scale: 0, rotate: -120, duration: 1.1, ease: 'back.out(1.6)' }, 1)
    .from('.topo', { y: -30, opacity: 0, duration: 0.8 }, 0.2);
}
(function abertura() {
  const tela = $('#abertura');
  if (calmo || !temGsap || sessionStorageSemAbertura()) { document.documentElement.classList.add('sem-abertura'); tela.remove(); entradaInicio(); return; }
  lenis?.stop();
  const o = { v: 0 };
  gsap.timeline({ onComplete: () => { tela.remove(); lenis?.start(); } })
    .to(o, { v: 230, duration: 1.1, ease: 'power2.inOut', onUpdate: () => { $('#abertura-num').textContent = Math.round(o.v); } })
    .to(tela, { yPercent: -100, duration: 0.9, ease: 'expo.inOut' }, '+=0.15')
    .add(entradaInicio, '-=0.55');
})();
function sessionStorageSemAbertura() {
  // a abertura só aparece na primeira visita da sessão
  try { if (sessionStorage.getItem('bruta-abriu')) return true; sessionStorage.setItem('bruta-abriu', '1'); } catch { /* sem armazenamento: mostra sempre */ }
  return false;
}

if (temGsap && !calmo) {
  gsap.registerPlugin(ScrollTrigger);
  const aoVer = (alvo, inicio = 'top 78%') => ({ trigger: alvo, start: inicio, once: true });

  // títulos: palavras sobem por trás de uma máscara (inspirado no "Text Reveal (Mask)" do 21st.dev)
  $$('section:not(.hero) h2').forEach((h) => {
    const palavras = [];
    [...h.childNodes].forEach((no) => {
      const em = no.nodeType === 1 ? no : null;
      const texto = em ? em.textContent : no.textContent;
      const frag = document.createDocumentFragment();
      texto.split(/(\s+)/).forEach((p) => {
        if (!p) return;
        if (/^\s+$/.test(p)) { frag.append(' '); return; }
        const m = document.createElement('span'); m.style.cssText = 'display:inline-block;overflow:hidden;vertical-align:top;padding-bottom:.12em;margin-bottom:-.12em';
        const w = document.createElement(em ? 'em' : 'span'); w.textContent = p; w.style.display = 'inline-block';
        m.append(w); frag.append(m); palavras.push(w);
      });
      no.replaceWith(frag);
    });
    gsap.from(palavras, { yPercent: 110, rotate: 3, duration: 1, stagger: 0.05, ease: 'expo.out', scrollTrigger: aoVer(h, 'top 85%') });
  });

  // etiquetas da foto do início andam um pouco com o mouse
  if (mouse) {
    const etq = $$('[data-paralaxe]').map((el) => ({ el, f: +el.dataset.paralaxe, x: gsap.quickTo(el, 'x', { duration: 1 }), y: gsap.quickTo(el, 'y', { duration: 1 }) }));
    $('.hero').addEventListener('pointermove', (e) => { const dx = e.clientX / innerWidth - 0.5, dy = e.clientY / innerHeight - 0.5; etq.forEach(({ f, x, y }) => { x(dx * 30 * f); y(dy * 24 * f); }); });
  }
  gsap.to('.hero-foto-mov', { yPercent: 12, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });

  // sobre
  gsap.from('.sobre-texto > p', { y: 30, opacity: 0, filter: 'blur(6px)', duration: 0.9, stagger: 0.12, ease: 'power3.out', scrollTrigger: aoVer('.sobre-texto') });
  gsap.from('.polaroide', { y: 80, rotate: 14, opacity: 0, duration: 1.3, ease: 'back.out(1.4)', scrollTrigger: aoVer('.polaroide', 'top 90%') });

  // passo a passo: no computador, a rolagem vertical empurra os quadros para o lado
  gsap.matchMedia().add('(min-width: 961px)', () => {
    const t = $('#processo-trilho');
    const distancia = () => t.scrollWidth - innerWidth;
    const tween = gsap.to(t, { x: () => -distancia(), ease: 'none', scrollTrigger: { trigger: '#processo', start: 'top 8%', end: () => `+=${distancia()}`, pin: true, scrub: 0.8, invalidateOnRefresh: true, anticipatePin: 1 } });
    $$('.passo-foto img', t).forEach((img) => gsap.fromTo(img, { xPercent: -8 }, { xPercent: 8, ease: 'none', scrollTrigger: { trigger: img.closest('.passo'), containerAnimation: tween, start: 'left right', end: 'right left', scrub: true } }));
  });
  gsap.from('.passo', { y: 60, opacity: 0, duration: 1, stagger: 0.1, ease: 'power3.out', scrollTrigger: aoVer('#processo', 'top 85%') });

  // cardápio sobe por cima da página como uma folha
  gsap.from('.cardapio', { y: 120, duration: 1.2, ease: 'power3.out', scrollTrigger: aoVer('.cardapio', 'top 95%') });
  gsap.from('.abas', { y: 30, opacity: 0, duration: 0.8, ease: 'power3.out', scrollTrigger: aoVer('.abas', 'top 90%') });
  ScrollTrigger.create({ trigger: '#cardapio-lista', start: 'top 85%', once: true, onEnter: () => gsap.from(lista.children, { y: 50, opacity: 0, duration: 0.8, stagger: 0.07, ease: 'power3.out' }) });

  // avaliações: o 4,9 conta, as barras crescem
  ScrollTrigger.create({ trigger: '.nota-grande', start: 'top 85%', once: true, onEnter: () => {
    const o = { v: 0 };
    gsap.to(o, { v: 4.9, duration: 1.6, ease: 'power3.out', onUpdate: () => { $('#nota-num').textContent = o.v.toFixed(1).replace('.', ','); } });
    gsap.from('.barra span', { scaleX: 0, duration: 1.2, stagger: 0.08, ease: 'power3.out' });
    const estrelas = $('.estrelas-g'), n = { v: 0 };
    gsap.to(n, { v: 4.9, duration: 1.6, ease: 'power3.out', onUpdate: () => estrelas.style.setProperty('--nota', n.v) });
  } });
  gsap.from('.aval-colunas', { opacity: 0, y: 60, duration: 1.2, ease: 'power3.out', scrollTrigger: aoVer('.aval-colunas') });

  // onde estamos
  gsap.from('.mapa-moldura', { clipPath: 'inset(10% 10% 10% 10% round 60px)', duration: 1.4, ease: 'expo.inOut', scrollTrigger: aoVer('.mapa-moldura') });
  gsap.from('.horarios li', { x: -20, opacity: 0, duration: 0.6, stagger: 0.05, ease: 'power3.out', scrollTrigger: aoVer('.horarios') });

  // chamada final: a foto se aproxima ao rolar
  gsap.fromTo('.fome-foto', { scale: 1.25, yPercent: -10 }, { scale: 1, yPercent: 0, ease: 'none', scrollTrigger: { trigger: '.fome', start: 'top bottom', end: 'bottom top', scrub: true } });
  gsap.from('.rodape-marca', { yPercent: 40, ease: 'none', scrollTrigger: { trigger: '.rodape', start: 'top bottom', end: 'bottom bottom', scrub: true } });
}

desenhaSacola();
icones();
