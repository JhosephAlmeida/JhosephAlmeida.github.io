/* Aqui não precisa mexer. O que muda fica no dados.js. */
(function () {
  const $ = (s, raiz = document) => raiz.querySelector(s);
  const criar = (tag, props) => Object.assign(document.createElement(tag), props);
  const dados = typeof DADOS === 'undefined' ? {} : DADOS;
  const valor = (campo) => String(dados[campo] || '').trim();
  const noComputador = !/^https?:$/.test(location.protocol) || /^(localhost|127\.0\.0\.1)$/.test(location.hostname);

  // o que falta fica tracejado aqui no computador e some do site publicado
  const falta = (el) => { if (noComputador) el.classList.add('falta'); else el.hidden = true; };

  /* nome, foto e texto */
  if (valor('nome')) {
    $('#nome').textContent = valor('nome');
    document.title = valor('nome') + ', editor de vídeo';
  } else if (noComputador) falta($('#nome'));
  else $('#nome').textContent = 'Editor de vídeo';

  if (valor('foto')) $('#foto').append(criar('img', { src: valor('foto'), alt: valor('nome') }));
  else falta($('#foto'));

  if (valor('sobre')) $('#texto-sobre').textContent = valor('sobre');
  else if (noComputador) falta($('#texto-sobre'));
  else $('#sobre').hidden = true;

  /* contatos */
  let numero = valor('whatsapp').replace(/\D/g, '');
  if (numero.length === 10 || numero.length === 11) numero = '55' + numero;
  const arroba = (v) => v.replace(/^https?:\/\/(www\.)?[^/]+\//, '').replace(/[/?].*$/, '').replace(/^@/, '');
  const links = {
    whatsapp: () => `https://wa.me/${numero}?text=${encodeURIComponent('Oi! Vi o seu site e queria um orçamento para editar um vídeo.')}`,
    instagram: (v) => `https://www.instagram.com/${arroba(v)}/`,
    tiktok: (v) => `https://www.tiktok.com/@${arroba(v)}`,
    email: (v) => 'mailto:' + v
  };
  for (const canal in links) {
    const botao = $('#' + canal);
    if (valor(canal)) { botao.href = links[canal](valor(canal)); botao.hidden = false; }
    else if (!botao.hidden) falta(botao);
  }
  if (!$('.canais a:not([hidden])')) {
    $('#contato').hidden = true;
    $('.rodape .botao').hidden = true;
  }

  /* vídeos */
  const player = $('#player'), palco = $('#palco');
  const parado = matchMedia('(prefers-reduced-motion: reduce)').matches || (navigator.connection && navigator.connection.saveData);
  const vigia = new IntersectionObserver((itens) => itens.forEach(({ target, isIntersecting }) => {
    if (isIntersecting && !player.open) target.play().catch(() => {}); else target.pause();
  }), { threshold: 0.4 });
  const previas = [];

  function embutir(link) {
    let m;
    if ((m = link.match(/(?:youtu\.be\/|youtube(?:-nocookie)?\.com\/(?:shorts\/|embed\/|watch\?(?:.*&)?v=))([\w-]{11})/)))
      return { src: `https://www.youtube-nocookie.com/embed/${m[1]}?autoplay=1&playsinline=1&rel=0`, capa: `https://i.ytimg.com/vi/${m[1]}/hqdefault.jpg` };
    if ((m = link.match(/vimeo\.com\/(?:video\/)?(\d+)(?:\/(\w+))?/)))
      return { src: `https://player.vimeo.com/video/${m[1]}?autoplay=1${m[2] ? '&h=' + m[2] : ''}` };
    if ((m = link.match(/tiktok\.com\/.*video\/(\d+)/)))
      return { src: `https://www.tiktok.com/player/v1/${m[1]}?autoplay=1&rel=0` };
    return null;
  }

  (dados.videos || []).forEach(({ tipo = 'Vídeo', detalhe = '', video = '', previa: trecho = '', capa = '' }) => {
    const link = video.trim();
    if (!link) return;
    const quadro = criar('li'), tela = criar('div', { className: 'tela' }), nome = criar('h3', { textContent: tipo });
    const fora = embutir(link), imagem = capa || (fora && fora.capa), titulo = detalhe ? tipo + ', ' + detalhe : tipo;
    if (detalhe) nome.append(criar('small', { textContent: detalhe }));
    quadro.append(tela, nome);
    $('#videos').append(quadro);

    if (imagem) tela.append(criar('img', { src: imagem, alt: '', loading: 'lazy' }));
    else if (!fora) {
      const previa = criar('video', { src: (trecho || link) + '#t=0.1', muted: true, loop: true, playsInline: true, preload: 'metadata', tabIndex: -1 });
      tela.append(previa);
      previas.push(previa);
      if (!parado) vigia.observe(previa);
    }

    const tocar = criar('button', { type: 'button', className: 'tocar' });
    tocar.setAttribute('aria-label', 'Assistir: ' + titulo);
    tocar.addEventListener('click', () => {
      previas.forEach((p) => p.pause());
      palco.replaceChildren(fora
        ? criar('iframe', { src: fora.src, title: titulo, allow: 'autoplay; fullscreen; encrypted-media', allowFullscreen: true, referrerPolicy: 'strict-origin-when-cross-origin' })
        : criar('video', { src: link, controls: true, autoplay: true, playsInline: true }));
      player.showModal();
    });
    tela.append(tocar);
  });
  if (!$('#videos li')) { $('#portfolio').hidden = true; $('.brilha').hidden = true; }

  $('#fechar').addEventListener('click', () => player.close());
  player.addEventListener('click', (e) => { if (e.target === player) player.close(); });
  player.addEventListener('close', () => {
    if (player.open) return;
    palco.replaceChildren();
    if (!parado) previas.forEach((p) => { vigia.unobserve(p); vigia.observe(p); });
  });
})();
