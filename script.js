/*
  PERSONALIZE SEU SITE AQUI
  1. Troque os links abaixo pelos seus links reais.
  2. Para adicionar projetos, duplique um <article class="project-card"> em index.html
     e altere título, descrição, tags e link.
*/
const links = {
  discord: "https://discord.com/",
  github: "https://github.com/"
};

document.querySelectorAll("[data-link]").forEach((element) => {
  const destination = links[element.dataset.link];
  if (destination) element.href = destination;
});

// Atualiza automaticamente o ano do rodapé, caso você queira adicionar um.
