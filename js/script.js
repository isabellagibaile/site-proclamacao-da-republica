// ===============================
// 📜 script.js
// ===============================
document.addEventListener('DOMContentLoaded', () => {

  /* ======================================================
     🔹 ATIVA O ITEM DE MENU DA PÁGINA ATUAL
  ====================================================== */
  const path = location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.menu a').forEach(a => {
    const href = a.getAttribute('href');
    if (href === path) a.classList.add('active');
  });

  /* ======================================================
     🔹 MENU MOBILE ACESSÍVEL
  ====================================================== */
  const nav = document.querySelector('nav');
  if (nav) {
    // Cria o botão de menu (hambúrguer)
    const toggle = document.createElement('button');
    toggle.classList.add('menu-toggle');
    toggle.setAttribute('aria-expanded', 'false');
    toggle.setAttribute('aria-label', 'Abrir menu de navegação');
    toggle.textContent = '☰ Menu';

    // Insere o botão antes da lista do menu
    nav.prepend(toggle);

    toggle.addEventListener('click', () => {
      const menu = document.querySelector('.menu');
      const expanded = toggle.getAttribute('aria-expanded') === 'true';
      toggle.setAttribute('aria-expanded', String(!expanded));
      menu.classList.toggle('menu--open');
    });
  }

  /* ======================================================
     🔹 ROLAGEM SUAVE ENTRE SEÇÕES INTERNAS
  ====================================================== */
  document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', e => {
      const destino = document.querySelector(link.getAttribute('href'));
      if (destino) {
        e.preventDefault();
        destino.scrollIntoView({ behavior: 'smooth' });
      }
    });
  });

  /* ======================================================
     🔹 FORMULÁRIO DE CONTATO (Feedback + Acessibilidade)
  ====================================================== */
  const form = document.querySelector('form');
  if (form) {
    form.addEventListener('submit', e => {
      e.preventDefault();

      // Cria mensagem de sucesso
      const msg = document.createElement('p');
      msg.textContent = '✅ Mensagem enviada com sucesso!';
      msg.style.color = 'green';
      msg.setAttribute('role', 'status');
      msg.setAttribute('aria-live', 'polite');
      msg.style.fontWeight = '600';
      msg.style.textAlign = 'center';
      msg.style.marginTop = '10px';

      // Remove mensagem anterior se já existir
      const anterior = form.querySelector('.msg-sucesso');
      if (anterior) anterior.remove();
      msg.classList.add('msg-sucesso');
      form.appendChild(msg);

      // Limpa campos após 4 segundos
      setTimeout(() => msg.remove(), 4000);
      form.reset();
    });
  }

});
// === Animação da Linha do Tempo ===
document.addEventListener('DOMContentLoaded', () => {
  const observerOptions = {
    threshold: 0.2 // ativa quando 20% do elemento aparece na tela
  };

  const observer = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('show');
        observer.unobserve(entry.target); // ativa uma vez
      }
    });
  }, observerOptions);

  // Seleciona os elementos a animar
  const targets = document.querySelectorAll('.timeline-item, .subtitulo-timeline, .descricao-timeline');
  targets.forEach(target => observer.observe(target));
});

function toggleTexto(id) {
  const el = document.getElementById(id);
  el.style.display = (el.style.display === 'block') ? 'none' : 'block';
}
// =====================
// GALERIA INTERATIVA
// =====================
document.addEventListener("DOMContentLoaded", () => {
  const modal = document.getElementById("modalGaleria");
  const modalImg = document.getElementById("imgAmpliada");
  const descricao = document.getElementById("descricao");
  const fechar = document.getElementById("fecharModal");

  // Seleciona todas as imagens da galeria
  const imagens = document.querySelectorAll(".galeria-grid figure");

  imagens.forEach((item) => {
    item.addEventListener("click", () => {
      const img = item.querySelector("img");
      const caption = item.querySelector("figcaption");

      modal.style.display = "block";
      modalImg.src = img.src;
      descricao.innerHTML = caption.innerHTML;
    });
  });

  // Fechar modal ao clicar no "X"
  fechar.addEventListener("click", () => {
    modal.style.display = "none";
  });

  // Fechar modal ao clicar fora da imagem
  modal.addEventListener("click", (e) => {
    if (e.target === modal) modal.style.display = "none";
  });
});

