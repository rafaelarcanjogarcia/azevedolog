(() => {
  const U = 'https://www.azevedolog.com.br/wp-content/uploads/';
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];

  const SERVICES = [
    { t: 'Transporte de Máquinas e Equipamentos', i: '2019/08/azevedolog1.jpg',
      l: ['Profissionais capacitados para operação da carga', 'Atendimento 24h, 7 dias por semana', 'Expertise em transporte de máquinas e implementos', 'Alta tecnologia no sistema logístico'] },
    { t: 'Cargas Extensivas e Extradimensionais', i: '2019/04/WhatsApp-Image-2023-06-30-at-15.17.06.jpeg',
      p: ['Estamos preparados para transportar todos os tipos de cargas, especiais e normais, excedentes e qualquer material pesado, sempre com eficiência e segurança.', 'O transporte de escavadeiras, retroescavadeiras e rolos compactadores demanda atenção e cuidado. Realizamos a locomoção dessas máquinas de terraplanagem respeitando o prazo de entrega, a segurança dos equipamentos e a cautela no manuseio.'] },
    { t: 'Carreta Prancha 2 eixos Rebaixada', i: '2019/04/Transporte-carreta-prancha-2-eixos-rebaixada.jpg',
      p: ['Nossa frota conta com veículos especiais para equipamentos extrapesados: motores, transformadores, bobinas, geradores, turbinas, fornos e máquinas industriais de grande porte.'] },
    { t: 'Prancha 3 eixos', i: '2019/04/azevedolog-64.jpeg',
      p: ['Transportes de todos os tipos de cargas, especiais e normais, excedentes e materiais pesados, com eficiência e segurança.'], s: 'Carga seca, tratores, máquinas e implementos agrícolas' },
    { t: 'Carreta Prancha 3 eixos Rebaixada', i: '2019/04/azevedolog-63.jpeg',
      p: ['Soluções e serviços com um time colaborativo, especializado em serviços industriais e civis, que cuida de todo o processo, do atendimento à execução do transporte com carreta prancha.'], s: 'Transporte em SP, MG, RJ, GO, MS, MT, BA, ES, PR, SC e RS' },
    { t: 'Carreta Prancha 4 eixos Pescoço Removível', i: '2019/04/azevedolog-53.jpeg',
      p: ['Nossos clientes são a nossa prioridade. Todas as carretas prancha são revisadas e passam por manutenção antes de seguir para quem nos procura para compra, locação ou transporte com prancha pescoço removível.'] },
    { t: 'Plataforma Prancha Truck Hidráulica', i: '2019/04/azevedolog-62.jpeg',
      p: ['Entrega no prazo combinado e com total segurança. Frota moderna e equipe experiente traçam as melhores estratégias para um transporte ágil para todo o país.'], s: 'Máquinas elevatórias, empilhadeiras, rebocadores e Bobcat' },
    { t: 'Plataforma Prancha Bitruck 4 eixos', i: '2019/04/FOTOS-AZEVEDO-4.jpeg',
      p: ['Empresa de transporte de máquinas pesadas, que realiza seus serviços com extrema responsabilidade e segurança, oferecendo tecnologia e confiabilidade.'], s: 'Escavadeiras, retroescavadeiras e pás carregadeiras' },
    { t: 'Armazenamento de Máquinas e Equipamentos', i: '2019/04/patio1.jpg',
      p: ['Pátio com segurança armada 24 horas e sistema de CFTV.'] },
    { t: 'Carga Especial', i: '2019/04/AZEVEDOLOGP4.jpeg',
      p: ['Transporte de máquinas e equipamentos para o setor industrial e a construção civil. A carreta prancha é usada para cargas pesadas, veículos e qualquer objeto que exija uma estrutura maior para o transporte. Queremos que todos os clientes tenham a melhor experiência e obtenham sucesso nos seus projetos.'], s: 'Construção civil' }
  ];
  const HERO = ['2025/05/azevedolog.jpg', '2019/08/azevedolog1.jpg', ...SERVICES.slice(1, 6).map(s => s.i)];
  const OPTIONS = ['Transporte carreta prancha especial', 'Transporte carreta prancha 2 eixos rebaixada', 'Transporte carreta prancha 2 eixos pescoço removível', 'Transporte carreta prancha 2 eixos reta', 'Transporte carreta prancha 3 eixos rebaixada', 'Transporte carreta prancha 3 eixos pescoço removível', 'Transporte carreta prancha 3 eixos reta', 'Transporte carreta prancha 4 eixos rebaixada', 'Transporte carreta prancha 4 eixos pescoço removível', 'Transporte carreta prancha 4 eixos reta', 'Transporte plataforma prancha trucado', 'Transporte plataforma prancha 4 eixos', 'Transporte plataforma prancha ¾', 'Aluguel de carreta prancha especial', 'Aluguel de carreta prancha 2 eixos rebaixada', 'Aluguel de carreta prancha 2 eixos pescoço removível', 'Aluguel de carreta prancha 2 eixos reta', 'Aluguel de carreta prancha 3 eixos rebaixada', 'Aluguel de carreta prancha 3 eixos pescoço removível', 'Aluguel de carreta prancha 3 eixos reta', 'Aluguel de carreta prancha 4 eixos rebaixada', 'Aluguel de carreta prancha 4 eixos pescoço removível', 'Aluguel de carreta prancha 4 eixos reta', 'Aluguel de plataforma prancha trucado', 'Aluguel de plataforma prancha toco', 'Aluguel de plataforma prancha ¾'];
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Tema claro / escuro
  const root = document.documentElement;
  const themeBtn = $('#theme-toggle');
  const applyTheme = theme => {
    root.setAttribute('data-theme', theme);
    if (themeBtn) {
      const isDark = theme === 'dark';
      themeBtn.setAttribute('aria-pressed', String(isDark));
      themeBtn.setAttribute('aria-label', isDark ? 'Mudar para tema claro' : 'Mudar para tema escuro');
      themeBtn.title = isDark ? 'Tema claro' : 'Tema escuro';
    }
  };
  applyTheme(root.getAttribute('data-theme') || 'light');
  if (themeBtn) {
    themeBtn.addEventListener('click', () => {
      const next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      applyTheme(next);
      try { localStorage.setItem('azevedolog-theme', next); } catch {}
    });
  }

  // Header + menu mobile
  const top = $('#top'), burger = $('.burger'), nav = $('.top nav');
  const onScroll = () => top.classList.toggle('solid', scrollY > 40);
  addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  const toggle = o => { nav.classList.toggle('open', o); burger.setAttribute('aria-expanded', o); };
  burger.onclick = () => toggle(!nav.classList.contains('open'));
  $$('nav a').forEach(a => a.addEventListener('click', () => toggle(false)));
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && nav.classList.contains('open')) toggle(false); });

  // Destaque do link ativo na navegação ao rolar
  const navLinks = $$('nav a:not(.btn)');
  const navObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const id = entry.target.id === 'seguro-do-transporte' ? 'seguro' : entry.target.id;
      navLinks.forEach(a => a.classList.toggle('active', a.getAttribute('href') === '#' + id));
    });
  }, { rootMargin: '-35% 0px -55% 0px' });
  ['nossa-estrutura', 'servicos', 'rastreamento', 'seguro-do-transporte', 'fale-conosco'].forEach(id => {
    const sec = $('#' + id);
    if (sec) navObserver.observe(sec);
  });

  // Hero slider
  const slides = $('.slides'), dots = $('.dots');
  HERO.forEach((src, i) => {
    const d = document.createElement('div');
    d.className = 'slide'; d.style.backgroundImage = `url(${U + src})`;
    slides.prepend(d);
    const b = document.createElement('button'); b.setAttribute('aria-label', 'Imagem ' + (i + 1));
    b.onclick = () => { go(i); restart(); };
    dots.append(b);
  });
  const sl = $$('.slide', slides).reverse(), db = $$('button', dots);
  let cur = -1, timer;
  function go(n) {
    cur = (n + sl.length) % sl.length;
    sl.forEach((s, i) => s.classList.toggle('on', i === cur));
    db.forEach((b, i) => { b.classList.remove('on'); if (i === cur) { void b.offsetWidth; b.classList.add('on'); } });
  }
  function restart() { clearInterval(timer); if (!reduce) timer = setInterval(() => go(cur + 1), 6000); }
  go(0); restart();

  // Faixa de imagens da frota e operações
  const all = [...new Set([...SERVICES.map(s => s.i), ...HERO])];
  const track = $('.track.a');
  if (track) {
    const html = all.map(s => `<img src="${U + s}" alt="" loading="lazy">`).join('');
    track.innerHTML = html + html;
  }

  // Serviços
  const tabs = $('.tabs'), imgs = $('.pimgs'), txt = $('.ptxt'), bar = $('.pbar i');
  SERVICES.forEach((s, i) => {
    const b = document.createElement('button');
    b.role = 'tab'; b.textContent = s.t; b.onclick = () => { show(i); autoplay(false); };
    tabs.append(b);
    const im = document.createElement('img');
    im.src = U + s.i; im.alt = s.t; im.loading = i < 2 ? 'eager' : 'lazy';
    imgs.append(im);
  });
  const tb = $$('button', tabs), im = $$('img', imgs);
  let si = 0, running = true, t0;
  function show(i) {
    si = (i + SERVICES.length) % SERVICES.length;
    const s = SERVICES[si];
    tb.forEach((b, k) => b.setAttribute('aria-selected', k === si));
    im.forEach((m, k) => m.classList.toggle('on', k === si));
    txt.innerHTML = `<h3>${s.t}</h3>` + (s.l ? `<ul class="ticks">${s.l.map(x => `<li>${x}</li>`).join('')}</ul>` : s.p.map(x => `<p>${x}</p>`).join('')) + (s.s ? `<p class="st">${s.s}</p>` : '');
    const active = tb[si];
    if (matchMedia('(max-width:900px)').matches) tabs.scrollTo({ left: active.offsetLeft - 16, behavior: 'smooth' });
    else tabs.scrollTo({ top: active.offsetTop - tabs.clientHeight / 2 + 30, behavior: 'smooth' });
    t0 = performance.now();
  }
  function tick(now) {
    if (running) {
      const p = Math.min((now - t0) / 7000, 1);
      bar.style.transform = `scaleX(${p})`;
      if (p >= 1) show(si + 1);
    }
    requestAnimationFrame(tick);
  }
  function autoplay(on) { running = on && !reduce; if (!on) bar.style.transform = 'scaleX(0)'; }
  show(0); requestAnimationFrame(tick);
  if (reduce) autoplay(false);

  // Revelação discreta ao rolar
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { threshold: .12 });
  $$('.rv').forEach(el => io.observe(el));

  // Formulário -> WhatsApp
  const sel = $('select[name=servico]');
  sel.innerHTML = '<option value="">Escolha uma opção</option>' + OPTIONS.map(o => `<option>${o}</option>`).join('');
  $('#y').textContent = new Date().getFullYear();
  $('#form').addEventListener('submit', e => {
    e.preventDefault();
    const f = Object.fromEntries(new FormData(e.target));
    const m = `Olá! Gostaria de um orçamento.\nNome: ${f.nome}\nE-mail: ${f.email}\nTelefone: ${f.tel}\nEmpresa: ${f.empresa || '-'}\nServiço: ${f.servico || '-'}\nMensagem: ${f.msg || '-'}`;
    window.open('https://wa.me/5519974069692?text=' + encodeURIComponent(m), '_blank', 'noopener');
    $('#note').textContent = 'Abrimos o WhatsApp com os seus dados. É só enviar a mensagem.';
  });
})();
