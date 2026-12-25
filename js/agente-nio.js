/* Agente Nio: mascote que responde as dúvidas mais comuns e leva ao orçamento.
   As respostas são fixas (não é inteligência artificial) e nada do que o cliente toca fica salvo.
   Para mudar uma resposta, edite a lista PERGUNTAS. O gorro de Natal aparece sozinho de 1/12 a 6/1. */
(function () {
    'use strict';
    // Dias úteis em que a loja não abre (ano-mês-dia). Manter igual à lista do index.html.
    var FECHADOS = ['2026-12-24', '2026-12-25', '2026-12-30', '2026-12-31', '2027-01-01'];
    var ZAP = 'https://api.whatsapp.com/send/?phone=5511962318906&text=' + encodeURIComponent('Olá! Vim do site, falei com o Agente Nio e quero tirar uma dúvida.');
    var temFormulario = !!document.getElementById('aparelho');

    function agora() {
        var p = {};
        new Intl.DateTimeFormat('en-US', { timeZone: 'America/Sao_Paulo', year: 'numeric', month: '2-digit', day: '2-digit', hour: 'numeric', hourCycle: 'h23' })
            .formatToParts(new Date()).forEach(function (x) { p[x.type] = x.value; });
        return { dia: p.year + '-' + p.month + '-' + p.day, mes: +p.month, d: +p.day, hora: +p.hour };
    }
    function abre(dia) {
        var s = new Date(dia + 'T12:00:00Z').getUTCDay();
        return s !== 0 && s !== 6 && FECHADOS.indexOf(dia) < 0;
    }
    function horario() {
        var n = agora(), base = 'Atendemos de segunda a sexta, das 10h às 18h.';
        if (abre(n.dia) && n.hora >= 10 && n.hora < 18) return base + ' Estamos abertos agora!';
        if (abre(n.dia) && n.hora < 10) return base + ' Hoje abrimos às 10h.';
        var d = new Date(n.dia + 'T12:00:00Z'), iso;
        do { d.setUTCDate(d.getUTCDate() + 1); iso = d.toISOString().slice(0, 10); } while (!abre(iso));
        var nomes = ['domingo', 'segunda', 'terça', 'quarta', 'quinta', 'sexta', 'sábado'];
        return base + ' Agora estamos fechados e voltamos ' + nomes[d.getUTCDay()] + ', dia ' + iso.slice(8) + '/' + iso.slice(5, 7) + '.';
    }

    var PERGUNTAS = [
        ['Quanto custa?', 'Depende do defeito. O orçamento sai em até 3 dias úteis depois que o aparelho chega aqui. É sem compromisso, e só começamos com a sua aprovação.'],
        ['Quanto tempo demora?', 'Limpeza costuma levar de 24 a 48 horas. Defeito na placa pode levar de 3 a 5 dias úteis, só de testes. O Frankenstein Mod tem prazo próprio.'],
        ['E se não tiver conserto?', 'Você não paga pelo serviço. Se enviou de outra cidade, só o frete fica por sua conta.'],
        ['Moro longe, posso enviar?', 'Pode! Recebemos de todo o Brasil. O frete de ida e volta é por sua conta. Fale com a gente no WhatsApp antes de postar.'],
        ['Tem garantia?', 'Sim, 90 dias. No Frankenstein Mod para PS3, são 6 meses. Se precisar usar a garantia, o frete é por nossa conta.'],
        ['O que é o Frankenstein Mod?', 'É a troca do chip de vídeo do PS3 Fat por um mais novo, que esquenta menos. Já fizemos mais de 50.', ['Ver o serviço', 'frankenstein-mod.html']],
        ['Vocês estão abertos?', horario]
    ];

    function robo(classe, caixa) {
        return '<svg class="nio-robo ' + classe + '" viewBox="' + caixa + '" aria-hidden="true">' +
        '<defs><linearGradient id="an-c-' + classe + '" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff"/><stop offset="1" stop-color="#b3bfd6"/></linearGradient>' +
        '<linearGradient id="an-a-' + classe + '" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#25b8ff"/><stop offset="1" stop-color="#0a6be0"/></linearGradient></defs>' +
        ('<g stroke="#13233f" stroke-width="6" stroke-linejoin="round" stroke-linecap="round">' +
        '<g class="nr-braco"><path d="M552 828 L682 838" stroke-width="46"/><path d="M552 828 L682 838" stroke="#e3e9f4" stroke-width="34"/><path d="M682 838 L660 676" stroke-width="46"/><path d="M682 838 L660 676" stroke="#e3e9f4" stroke-width="34"/>' +
        '<g class="nr-mao"><path d="M636 640 L608 602 M650 632 L640 588 M668 632 L672 586 M684 644 L712 610" stroke-width="26"/><path d="M636 640 L608 602 M650 632 L640 588 M668 632 L672 586 M684 644 L712 610" stroke="#eef2f9" stroke-width="15"/><rect x="624" y="628" width="72" height="62" rx="22" fill="url(#C)"/><circle cx="660" cy="660" r="9" fill="#0a84f0" stroke="none"/></g>' +
        '<circle cx="682" cy="838" r="25" fill="url(#A)"/></g>' +
        '<path d="M168 828 L70 900" stroke-width="46"/><path d="M168 828 L70 900" stroke="#e3e9f4" stroke-width="34"/><path d="M70 900 L128 1030" stroke-width="46"/><path d="M70 900 L128 1030" stroke="#e3e9f4" stroke-width="34"/><circle cx="70" cy="900" r="25" fill="url(#A)"/>' +
        '<path d="M300 720 H420 V775 H300 Z" fill="#52617e"/><path d="M302 745 H418" stroke-width="5"/>' +
        '<path d="M148 1040 V850 Q148 768 232 768 H490 Q574 768 574 850 V1040 Z" fill="url(#C)"/>' +
        '<circle cx="168" cy="828" r="37" fill="url(#A)"/><circle cx="168" cy="828" r="12" fill="#13233f"/><circle cx="552" cy="828" r="37" fill="url(#A)"/><circle cx="552" cy="828" r="12" fill="#13233f"/>' +
        '<rect x="266" y="828" width="188" height="100" rx="26" fill="#0c1a38"/>' +
        '<g class="nr-cabeca"><path d="M165 516 H152 Q130 516 130 542 V604 Q130 630 152 630 H165 Z" fill="url(#A)"/><path d="M553 516 H566 Q588 516 588 542 V604 Q588 630 566 630 H553 Z" fill="url(#A)"/>' +
        '<rect x="160" y="420" width="398" height="306" rx="128" fill="url(#C)"/><rect x="202" y="474" width="316" height="210" rx="78" fill="#0a1630" stroke="#93a3c1"/>' +
        '<g class="nr-face" stroke="none"><g class="nr-olhos" fill="#7fefff"><rect x="265" y="522" width="52" height="78" rx="26"/><rect x="404" y="522" width="52" height="78" rx="26"/></g>' +
        '<path class="nr-feliz" d="M260 575 Q291 528 322 575 M399 575 Q430 528 461 575" fill="none" stroke="#7fefff" stroke-width="15"/>' +
        '<path class="nr-sorriso" d="M330 628 Q361 660 392 628" fill="none" stroke="#7fefff" stroke-width="11"/><ellipse class="nr-boca" cx="361" cy="638" rx="22" ry="17" fill="#ff7d87" stroke="#7fefff" stroke-width="8"/></g>' +
        '<g class="nr-antena"><path d="M359 420 V368"/><circle cx="359" cy="352" r="19" fill="url(#A)"/></g>' +
        '<g class="nr-gorro"><path d="M222 424 C240 320 320 262 392 264 C470 270 535 340 548 398 C525 362 498 352 480 362 C492 384 496 404 495 424 Z" fill="#d9263c"/><rect x="194" y="412" width="330" height="56" rx="28" fill="#fff"/><circle cx="551" cy="426" r="33" fill="#fff"/></g></g></g>' +
        '<text x="360" y="898" text-anchor="middle" font-family="\'Exo 2\',sans-serif" font-size="58" font-weight="800" fill="#5cc8ff">NIO</text>')
            .replace(/url\(#C\)/g, 'url(#an-c-' + classe + ')').replace(/url\(#A\)/g, 'url(#an-a-' + classe + ')') + '</svg>';
    }

    var caixa = document.createElement('div');
    caixa.className = 'agente-nio';
    var n0 = agora();
    if (n0.mes === 12 || (n0.mes === 1 && n0.d <= 6)) caixa.className += ' natal';
    caixa.innerHTML =
        '<section class="an-painel" id="an-painel" role="dialog" aria-label="Agente Nio, dúvidas sobre consertos" hidden>' +
            '<div class="an-topo"><button type="button" class="an-toque" aria-label="Brincar com o Agente Nio">' + robo('inteiro', '20 235 720 800') + '</button>' +
            '<div><strong tabindex="-1">Agente Nio</strong><span>Tiro as dúvidas mais comuns</span></div>' +
            '<button type="button" class="an-fechar" aria-label="Fechar"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg></button></div>' +
            '<div class="an-conversa" role="log" aria-live="polite"></div>' +
            '<div class="an-perguntas" role="group" aria-label="Escolha uma pergunta"></div>' +
            '<div class="an-acoes"><a class="an-orcamento" href="' + (temFormulario ? '#aparelho' : 'index.html#aparelho') + '">Solicitar Orçamento</a><a class="an-zap" href="' + ZAP + '" target="_blank" rel="noopener">Falar no WhatsApp</a></div>' +
        '</section>' +
        '<button type="button" class="an-abrir" aria-expanded="false" aria-controls="an-painel"><span class="an-balao">Posso ajudar?</span><span class="an-bola">' + robo('rosto', '112 250 492 492') + '</span></button>';
    document.body.appendChild(caixa);

    var painel = caixa.querySelector('.an-painel'), abrir = caixa.querySelector('.an-abrir'), conversa = caixa.querySelector('.an-conversa');
    var lista = caixa.querySelector('.an-perguntas'), cumprimentou = false, falando, terminar = null, rindo;

    var semMovimento = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    function descer() { conversa.scrollTop = conversa.scrollHeight; }
    // Mostra os três pontinhos e depois escreve a resposta letra por letra.
    // "terminar" completa a resposta na hora, se o cliente tocar em outra pergunta antes do fim.
    function fala(texto, link) {
        var p = document.createElement('p'), escrito = document.createElement('span'), leitor = document.createElement('span');
        p.className = 'an-fala digitando';
        escrito.setAttribute('aria-hidden', 'true');
        escrito.innerHTML = '<i></i><i></i><i></i>';
        leitor.className = 'an-leitor'; leitor.textContent = texto;
        p.appendChild(escrito); p.appendChild(leitor);
        conversa.appendChild(p); descer();
        var n = 0;
        function fim() {
            clearTimeout(falando); terminar = null;
            p.className = 'an-fala'; escrito.textContent = texto;
            caixa.classList.remove('falando');
            if (link) {
                var a = document.createElement('a');
                a.href = link[1]; a.textContent = link[0];
                p.appendChild(document.createTextNode(' ')); p.appendChild(a);
            }
            descer();
        }
        function letra() {
            if (n === 0) { p.className = 'an-fala escrevendo'; caixa.classList.add('falando'); }
            n++;
            escrito.textContent = texto.slice(0, n);
            descer();
            if (n >= texto.length) return fim();
            falando = setTimeout(letra, /[.!?]/.test(texto[n - 1]) ? 260 : texto[n - 1] === ',' ? 110 : 20);
        }
        terminar = fim;
        if (semMovimento) fim(); else falando = setTimeout(letra, 750);
    }
    function abrirPainel() {
        painel.hidden = false; abrir.hidden = true; abrir.setAttribute('aria-expanded', 'true');
        if (!cumprimentou) { cumprimentou = true; fala('Oi! Eu sou o Agente Nio, o robô da Nio Games. O que você quer saber?'); }
        painel.querySelector('strong').focus({ preventScroll: true });
    }
    function fecharPainel(devolverFoco) {
        painel.hidden = true; abrir.hidden = false; abrir.setAttribute('aria-expanded', 'false');
        caixa.classList.add('visto');
        if (devolverFoco) abrir.focus({ preventScroll: true });
    }
    PERGUNTAS.forEach(function (q) {
        var b = document.createElement('button');
        b.type = 'button'; b.textContent = q[0];
        b.addEventListener('click', function () {
            if (terminar) terminar();
            var p = document.createElement('p');
            p.className = 'an-cliente'; p.textContent = q[0];
            conversa.appendChild(p);
            fala(typeof q[1] === 'function' ? q[1]() : q[1], q[2]);
        });
        lista.appendChild(b);
    });
    abrir.addEventListener('click', abrirPainel);
    caixa.querySelector('.an-fechar').addEventListener('click', function () { fecharPainel(true); });
    painel.addEventListener('keydown', function (e) { if (e.key === 'Escape') fecharPainel(true); });
    caixa.querySelector('.an-toque').addEventListener('click', function () {
        caixa.classList.remove('feliz'); void caixa.offsetWidth; caixa.classList.add('feliz');
        clearTimeout(rindo); rindo = setTimeout(function () { caixa.classList.remove('feliz'); }, 1600);
    });
    caixa.querySelector('.an-orcamento').addEventListener('click', function (e) {
        var alvo = document.querySelector('[data-abre-escolha]');
        if (temFormulario && alvo) { e.preventDefault(); fecharPainel(false); alvo.click(); }
    });
    // O balão some depois de um tempo, para não atrapalhar a leitura.
    setTimeout(function () { caixa.classList.add('visto'); }, 9000);
    // O robô sai da frente enquanto o cliente preenche o pedido.
    var pedido = document.getElementById('pedido');
    if (pedido && 'IntersectionObserver' in window) {
        new IntersectionObserver(function (v) { caixa.classList.toggle('recolhido', v[v.length - 1].isIntersecting); }).observe(pedido);
    }
})();
