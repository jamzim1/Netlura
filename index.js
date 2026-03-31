console.log("Tema inicializado.");

// Seleciona o botão de troca de tema pelo ID
const themeToggle = document.getElementById('themeToggle');

// Função para aplicar o tema atual no HTML e salvar no localStorage
const setTheme = (theme) => {
  // Adiciona atributo data-theme no <html> para permitir CSS dinâmico
  document.documentElement.setAttribute('data-theme', theme);

  // Persiste o tema no storage para manter após recarregar a página
  localStorage.setItem('netflixTheme', theme);

  // Atualiza o ícone do botão para Lua ou Sol e classe visual
  if (themeToggle) {
    themeToggle.textContent = theme === 'dark' ? '🌙' : '☀️';
    themeToggle.classList.toggle('active', theme === 'dark');
  }
};

// Função de inicialização para definir o tema de startup
const initTheme = () => {
  // Tenta ler um tema previamente salvo
  const savedTheme = localStorage.getItem('netflixTheme');

  // Detecta preferência do sistema (dark mode) caso não haja tema salvo
  const preferDark = window.matchMedia('(prefers-color-scheme: dark)').matches;

  // Usa o tema salvo ou o tema padrão com base na preferência do sistema
  const theme = savedTheme || (preferDark ? 'dark' : 'light');

  // Configura o tema escolhido
  setTheme(theme);
};

// Se o botão existe, adiciona o listener de clique para alternar os modos
if (themeToggle) {
  themeToggle.addEventListener('click', () => {
    // Lê o tema atual aplicado no HTML (ou assume 'light' se não estiver definido)
    const currentTheme = document.documentElement.getAttribute('data-theme') || 'light';

    // Alterna entre dark e light
    setTheme(currentTheme === 'dark' ? 'light' : 'dark');
  });
}

// Inicia o tema imediatamente ao carregar a página
initTheme();

// Salva perfil ativo no localStorage ao clicar em um card de perfil
const setupProfileSelection = () => {
  const profiles = document.querySelectorAll('.profile');

  profiles.forEach(profile => {
    profile.addEventListener('click', event => {
      const img = profile.querySelector('img');
      const nameEl = profile.querySelector('figcaption');

      if (!img || !nameEl) {
        return;
      }

      const profileName = nameEl.textContent.trim();
      const profileImage = img.src;

      localStorage.setItem('perfilAtivoNome', profileName);
      localStorage.setItem('perfilAtivoImagem', profileImage);

      // Mantém o comportamento de navegação natural para catalogo.html.
      // Se quiser, pode usar event.preventDefault() e window.location = 'catalogo/catalogo.html'.
    });
  });
};

setupProfileSelection();
