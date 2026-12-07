/* =================== I18N (PT / EN) =================== */
/* Carregado antes de app.js. O português é o idioma base: os dados salvos
   (títulos, descrições) ficam sempre em PT e são traduzidos só na exibição. */

const LANG_KEY = 'aoh_lang';
const LANGS = ['pt', 'en'];

function getLang() {
    try {
        const saved = localStorage.getItem(LANG_KEY);
        return LANGS.includes(saved) ? saved : 'pt';
    } catch { return 'pt'; }
}

function setLang(lang) {
    if (!LANGS.includes(lang) || lang === getLang()) return;
    localStorage.setItem(LANG_KEY, lang);
    window.location.reload();
}

/* ---------- Textos da interface ---------- */

const UI_STRINGS = {
    pt: {
        'lang.label': 'Idioma',

        'title.home': 'Authors of Horror',
        'title.detail': 'Authors of Horror - Detalhe',
        'title.movies': 'Catálogo de Filmes - Authors of Horror',
        'title.books': 'Catálogo de Livros - Authors of Horror',
        'title.favorites': 'Favoritos - Authors of Horror',
        'title.profile': 'Perfil - Authors of Horror',
        'title.manage': 'Cadastro - Authors of Horror',

        'nav.menu': 'Abrir menu',
        'nav.profile': 'Perfil',
        'nav.books': 'Livros',
        'nav.movies': 'Filmes',
        'nav.favorites': 'Favoritos',
        'nav.manage': 'Cadastro',

        'search.placeholder': 'Buscar',
        'search.noResults': 'Nenhum resultado encontrado',

        'carousel.prev': 'Anterior',
        'carousel.next': 'Próximo',

        'home.movies': 'Principais Filmes',
        'home.books': 'Principais Livros',
        'home.about': 'Sobre o Autor',
        'home.works': 'Obras',
        'home.work': 'Obra',

        'student.student': 'Aluno:',
        'student.course': 'Curso:',
        'student.courseValue': 'Sistemas de Informação',
        'student.shift': 'Turno:',
        'student.shiftValue': 'Noite',
        'student.id': 'Matrícula:',

        'common.back': '← Voltar',
        'common.close': 'Fechar',

        'page.moviesCatalog': 'Catálogo de Filmes',
        'page.booksCatalog': 'Catálogo de Livros',
        'page.favorites': 'Meus Favoritos',
        'page.profile': 'Meu Perfil',
        'page.manage': 'Gerenciar itens',

        'catalog.moviesEmpty': 'Nenhum filme adicionado ao catálogo ainda.',
        'catalog.moviesNoResult': 'Nenhum filme encontrado para sua busca.',
        'catalog.booksEmpty': 'Nenhum livro adicionado ao catálogo ainda.',
        'catalog.booksNoResult': 'Nenhum livro encontrado para sua busca.',

        'type.movie': 'Filme',
        'type.book': 'Livro',
        'type.author': 'Autor',

        'fav.add': 'Adicionar aos favoritos',
        'fav.remove': 'Remover dos favoritos',
        'fav.empty': 'Você ainda não possui itens favoritos cadastrados.',

        'detail.notFound': 'Item não encontrado.',
        'detail.unknownType': 'Tipo desconhecido.',
        'detail.by': 'por',
        'detail.availableOn': 'Disponível em',
        'detail.availableToRead': 'Disponível para leitura em',
        'detail.gallery': 'Galeria',
        'detail.galleryImage': '{title} - imagem {n}',
        'detail.adaptations': 'Obras cinematográficas inspiradas',

        'author.country': 'País de origem',
        'author.birthDeath': 'Nascimento / Falecimento',
        'author.birth': 'Data de nascimento',
        'author.screenWorks': 'Obras Cinematográficas',
        'author.work': 'Obra',
        'author.mainWorks': 'Principais obras literárias',

        'header.login': 'Login',
        'header.subscribe': 'Subscribe',
        'header.logout': 'Sair',

        'login.tabLogin': 'Entrar',
        'login.tabRegister': 'Cadastrar',
        'login.welcome': 'Bem-vindo de volta',
        'login.welcomeSub': 'Entre com sua conta para continuar',
        'login.user': 'Usuário ou e-mail',
        'login.userPlaceholder': 'seu usuário ou e-mail',
        'login.password': 'Senha',
        'login.submit': 'Entrar',
        'login.error': 'Usuário ou senha incorretos. Cadastre-se se ainda não tem conta.',

        'register.title': 'Criar conta',
        'register.sub': 'Cadastre-se para acessar o site',
        'register.firstName': 'Nome',
        'register.firstNamePlaceholder': 'João',
        'register.lastName': 'Sobrenome',
        'register.lastNamePlaceholder': 'Silva',
        'register.phone': 'Telefone',
        'register.email': 'E-mail',
        'register.emailPlaceholder': 'joao@email.com',
        'register.submit': 'Cadastrar',
        'register.exists': 'Já existe uma conta com esse e-mail.',

        'avatar.chooseTitle': 'Escolha sua foto',
        'avatar.chooseSub': 'Selecione um avatar para finalizar o cadastro',
        'avatar.changeTitle': 'Trocar foto',
        'avatar.changeSub': 'Escolha um novo avatar',

        'profile.changePhoto': 'Trocar foto de perfil',
        'profile.login': 'Login',
        'profile.type': 'Tipo',
        'profile.admin': 'Administrador',
        'profile.regular': 'Usuário comum',

        'crud.restricted': 'Acesso restrito a administradores.',
        'crud.tab.movie': 'Filmes',
        'crud.tab.book': 'Livros',
        'crud.tab.author': 'Autores',
        'crud.tab.user': 'Usuários',
        'crud.singular.movie': 'filme',
        'crud.singular.book': 'livro',
        'crud.singular.author': 'autor',
        'crud.singular.user': 'usuário',
        'crud.addUser': 'Adicionar novo usuário',
        'crud.addItem': 'Adicionar novo {type}',
        'crud.emailLogin': 'E-mail (login)',
        'crud.markAdmin': 'Marcar como administrador',
        'crud.avatarOptional': 'Avatar (opcional)',
        'crud.noAvatar': 'Sem avatar',
        'crud.add': 'Adicionar',
        'crud.name': 'Nome',
        'crud.title': 'Título',
        'crud.imageUrl': 'URL da imagem',
        'crud.description': 'Descrição',
        'crud.edit': 'Editar',
        'crud.delete': 'Excluir',
        'crud.usersList': 'Usuários cadastrados',
        'crud.itemsList': 'Itens cadastrados',
        'crud.userExists': 'Já existe um usuário com esse e-mail.',
        'crud.itemExists': 'Já existe um item com esse identificador.',
        'crud.cantDeleteSelf': 'Você não pode excluir seu próprio usuário.',
        'crud.confirmDelete': 'Excluir este item?',
        'crud.promptFirstName': 'Nome:',
        'crud.promptLastName': 'Sobrenome:',
        'crud.promptPhone': 'Telefone:',
        'crud.promptAdmin': 'Este usuário deve ser ADMINISTRADOR?\n(OK = sim, Cancelar = não)',
        'crud.promptTitle': 'título:',
        'crud.promptName': 'nome:',
        'crud.promptImage': 'imagem (URL):',
        'crud.promptDescription': 'descrição:',

        'platform.googleLivros': 'Google Livros'
    },

    en: {
        'lang.label': 'Language',

        'title.home': 'Authors of Horror',
        'title.detail': 'Authors of Horror - Details',
        'title.movies': 'Movie Catalog - Authors of Horror',
        'title.books': 'Book Catalog - Authors of Horror',
        'title.favorites': 'Favorites - Authors of Horror',
        'title.profile': 'Profile - Authors of Horror',
        'title.manage': 'Manage - Authors of Horror',

        'nav.menu': 'Open menu',
        'nav.profile': 'Profile',
        'nav.books': 'Books',
        'nav.movies': 'Movies',
        'nav.favorites': 'Favorites',
        'nav.manage': 'Manage',

        'search.placeholder': 'Search',
        'search.noResults': 'No results found',

        'carousel.prev': 'Previous',
        'carousel.next': 'Next',

        'home.movies': 'Top Movies',
        'home.books': 'Top Books',
        'home.about': 'About the Author',
        'home.works': 'Works',
        'home.work': 'Work',

        'student.student': 'Student:',
        'student.course': 'Program:',
        'student.courseValue': 'Information Systems',
        'student.shift': 'Shift:',
        'student.shiftValue': 'Evening',
        'student.id': 'Student ID:',

        'common.back': '← Back',
        'common.close': 'Close',

        'page.moviesCatalog': 'Movie Catalog',
        'page.booksCatalog': 'Book Catalog',
        'page.favorites': 'My Favorites',
        'page.profile': 'My Profile',
        'page.manage': 'Manage items',

        'catalog.moviesEmpty': 'No movies in the catalog yet.',
        'catalog.moviesNoResult': 'No movies match your search.',
        'catalog.booksEmpty': 'No books in the catalog yet.',
        'catalog.booksNoResult': 'No books match your search.',

        'type.movie': 'Movie',
        'type.book': 'Book',
        'type.author': 'Author',

        'fav.add': 'Add to favorites',
        'fav.remove': 'Remove from favorites',
        'fav.empty': "You don't have any favorites yet.",

        'detail.notFound': 'Item not found.',
        'detail.unknownType': 'Unknown type.',
        'detail.by': 'by',
        'detail.availableOn': 'Available on',
        'detail.availableToRead': 'Available to read on',
        'detail.gallery': 'Gallery',
        'detail.galleryImage': '{title} - image {n}',
        'detail.adaptations': 'Film & TV adaptations',

        'author.country': 'Country of origin',
        'author.birthDeath': 'Born / Died',
        'author.birth': 'Date of birth',
        'author.screenWorks': 'Screen Adaptations',
        'author.work': 'Work',
        'author.mainWorks': 'Major literary works',

        'header.login': 'Login',
        'header.subscribe': 'Subscribe',
        'header.logout': 'Log out',

        'login.tabLogin': 'Log in',
        'login.tabRegister': 'Sign up',
        'login.welcome': 'Welcome back',
        'login.welcomeSub': 'Log in to your account to continue',
        'login.user': 'Username or email',
        'login.userPlaceholder': 'your username or email',
        'login.password': 'Password',
        'login.submit': 'Log in',
        'login.error': "Incorrect username or password. Sign up if you don't have an account yet.",

        'register.title': 'Create account',
        'register.sub': 'Sign up to access the site',
        'register.firstName': 'First name',
        'register.firstNamePlaceholder': 'John',
        'register.lastName': 'Last name',
        'register.lastNamePlaceholder': 'Smith',
        'register.phone': 'Phone',
        'register.email': 'Email',
        'register.emailPlaceholder': 'john@email.com',
        'register.submit': 'Sign up',
        'register.exists': 'An account with this email already exists.',

        'avatar.chooseTitle': 'Choose your picture',
        'avatar.chooseSub': 'Pick an avatar to finish signing up',
        'avatar.changeTitle': 'Change picture',
        'avatar.changeSub': 'Choose a new avatar',

        'profile.changePhoto': 'Change profile picture',
        'profile.login': 'Login',
        'profile.type': 'Type',
        'profile.admin': 'Administrator',
        'profile.regular': 'Regular user',

        'crud.restricted': 'Access restricted to administrators.',
        'crud.tab.movie': 'Movies',
        'crud.tab.book': 'Books',
        'crud.tab.author': 'Authors',
        'crud.tab.user': 'Users',
        'crud.singular.movie': 'movie',
        'crud.singular.book': 'book',
        'crud.singular.author': 'author',
        'crud.singular.user': 'user',
        'crud.addUser': 'Add new user',
        'crud.addItem': 'Add new {type}',
        'crud.emailLogin': 'Email (login)',
        'crud.markAdmin': 'Make administrator',
        'crud.avatarOptional': 'Avatar (optional)',
        'crud.noAvatar': 'No avatar',
        'crud.add': 'Add',
        'crud.name': 'Name',
        'crud.title': 'Title',
        'crud.imageUrl': 'Image URL',
        'crud.description': 'Description',
        'crud.edit': 'Edit',
        'crud.delete': 'Delete',
        'crud.usersList': 'Registered users',
        'crud.itemsList': 'Saved items',
        'crud.userExists': 'A user with this email already exists.',
        'crud.itemExists': 'An item with this identifier already exists.',
        'crud.cantDeleteSelf': "You can't delete your own user.",
        'crud.confirmDelete': 'Delete this item?',
        'crud.promptFirstName': 'First name:',
        'crud.promptLastName': 'Last name:',
        'crud.promptPhone': 'Phone:',
        'crud.promptAdmin': 'Should this user be an ADMINISTRATOR?\n(OK = yes, Cancel = no)',
        'crud.promptTitle': 'title:',
        'crud.promptName': 'name:',
        'crud.promptImage': 'image (URL):',
        'crud.promptDescription': 'description:',

        'platform.googleLivros': 'Google Books'
    }
};

function t(key, vars = {}) {
    const dict = UI_STRINGS[getLang()] || UI_STRINGS.pt;
    const text = dict[key] ?? UI_STRINGS.pt[key] ?? key;
    return text.replace(/\{(\w+)\}/g, (m, name) => (name in vars ? vars[name] : m));
}

/* Traduz o HTML estático: data-i18n (texto), data-i18n-placeholder e data-i18n-aria-label. */
function applyStaticTranslations(root = document) {
    document.documentElement.lang = getLang() === 'en' ? 'en' : 'pt-br';
    root.querySelectorAll('[data-i18n]').forEach(el => { el.textContent = t(el.dataset.i18n); });
    root.querySelectorAll('[data-i18n-placeholder]').forEach(el => { el.placeholder = t(el.dataset.i18nPlaceholder); });
    root.querySelectorAll('[data-i18n-aria-label]').forEach(el => { el.setAttribute('aria-label', t(el.dataset.i18nAriaLabel)); });
}

// Bandeiras: imagens PNG do Noto Emoji, do Google (Apache 2.0, https://github.com/googlefonts/noto-emoji).
// Ordem de exibição no botão: inglês primeiro, depois português.
const LANG_TOGGLE_ORDER = ['en', 'pt'];
const LANG_FLAGS = {
    pt: { name: 'Português', img: './images/icons/flags/br.png' },
    en: { name: 'English',   img: './images/icons/flags/us.png' }
};

function langToggleHTML() {
    const lang = getLang();
    return `
        <div class="lang-toggle" role="group" aria-label="${t('lang.label')}">
            ${LANG_TOGGLE_ORDER.map(l => `
                <button class="lang-option ${l === lang ? 'active' : ''}" type="button"
                        data-lang="${l}" aria-pressed="${l === lang}"
                        aria-label="${LANG_FLAGS[l].name}" title="${LANG_FLAGS[l].name}"><img class="lang-flag" src="${LANG_FLAGS[l].img}" alt=""></button>
            `).join('')}
        </div>
    `;
}

function bindLangToggle(root) {
    root.querySelectorAll('.lang-option').forEach(btn => {
        btn.addEventListener('click', () => setLang(btn.dataset.lang));
    });
}

/* ---------- Conteúdo (filmes, livros, autores) em inglês ---------- */

// Textos curtos: títulos, legendas, obras e países. Chave = texto original em PT.
const CONTENT_TEXT_EN = {
    // Filmes / séries
    'It: A Coisa': 'It',
    'A Maldição da Residência Hill': 'The Haunting of Hill House',
    'Doutor Sono': 'Doctor Sleep',
    'O Exorcista': 'The Exorcist',
    'O Iluminado': 'The Shining',

    // Galerias
    'Pennywise emerge do esgoto': 'Pennywise emerges from the sewer',
    'O Clube dos Otários reunido': "The Losers' Club together",
    'Confronto na casa de Neibolt': 'Showdown at the Neibolt house',
    'Georgie e o barquinho de papel': 'Georgie and the paper boat',
    'A fachada da Mansão Hill': 'The facade of Hill House',
    'Os irmãos Crain na infância': 'The Crain siblings as children',
    'A Dama do Pescoço Torto': 'The Bent-Neck Lady',
    'O Quarto Vermelho': 'The Red Room',
    'Danny Torrance adulto': 'Adult Danny Torrance',
    'Abra Stone usa a iluminação': 'Abra Stone uses the shining',
    'Rose, a Cartola, lidera o Nó Verdadeiro': 'Rose the Hat leads the True Knot',
    'De volta ao Hotel Overlook': 'Back to the Overlook Hotel',
    'Regan MacNeil possuída': 'Regan MacNeil possessed',
    'A chegada do Padre Merrin': 'Father Merrin arrives',
    'O ritual de exorcismo': 'The exorcism ritual',
    'Padre Karras em crise de fé': 'Father Karras in a crisis of faith',
    'A família Torrance chega ao Overlook': 'The Torrance family arrives at the Overlook',
    'Danny tem visões pelos corredores': 'Danny has visions in the hallways',
    'Jack enlouquece com a máquina de escrever': 'Jack loses his mind at the typewriter',
    'Fuga pelo labirinto de gelo': 'Escape through the frozen maze',

    // Livros
    'O Silêncio dos Inocentes': 'The Silence of the Lambs',
    'Assombração da Casa da Colina': 'The Haunting of Hill House',
    'O Bebê de Rosemary': "Rosemary's Baby",
    'Os Pássaros': 'The Birds',
    'A Mulher de Preto': 'The Woman in Black',

    // Adaptações
    'O Silêncio dos Inocentes (1991)': 'The Silence of the Lambs (1991)',
    'Dragão Vermelho (2002)': 'Red Dragon (2002)',
    'Caçador de Assassinos (1986)': 'Manhunter (1986)',
    'Desafio do Além (1963)': 'The Haunting (1963)',
    'A Casa Amaldiçoada (1999)': 'The Haunting (1999)',
    'A Maldição da Residência Hill (2018)': 'The Haunting of Hill House (2018)',
    'O Bebê de Rosemary (1968)': "Rosemary's Baby (1968)",
    'Apartamento 7A (2024)': 'Apartment 7A (2024)',
    'Os Pássaros (1963)': 'The Birds (1963)',
    'A Mulher de Preto (2012)': 'The Woman in Black (2012)',
    'A Mulher de Preto: Anjo da Morte (2015)': 'The Woman in Black 2: Angel of Death (2015)',

    // Principais obras dos autores
    'Carrie, a Estranha': 'Carrie',
    'Dragão Vermelho': 'Red Dragon',
    'Domingo Negro': 'Black Sunday',
    'Sempre Vivemos no Castelo': 'We Have Always Lived in the Castle',
    'A Loteria': 'The Lottery',
    'As Esposas de Stepford': 'The Stepford Wives',
    'Um Beijo Antes de Morrer': 'A Kiss Before Dying',
    'Os Meninos do Brasil': 'The Boys from Brazil',
    'Minha Prima Rachel': 'My Cousin Rachel',
    'A Estalagem Maldita': 'Jamaica Inn',
    'Eu Sou o Rei do Castelo': "I'm the King of the Castle",
    'A Bruma no Espelho': 'The Mist in the Mirror',

    // Países
    'Estados Unidos': 'United States',
    'Reino Unido': 'United Kingdom'
};

// Textos longos, por item (chave = título ou nome original).
const CONTENT_LONG_EN = {
    movie: {
        'It: A Coisa': {
            description: "In the quiet town of Derry, Maine, seven outcast kids who call themselves \"The Losers' Club\" discover that an ancient evil entity feeds on the deepest fears of the townspeople every 27 years. The creature, which usually appears as Pennywise the Dancing Clown, is behind the disappearance of several children, including Bill Denbrough's little brother, Georgie. Bound by friendship and the determination to end the terror, the group faces their own personal traumas as they venture into the sewers, tunnels and dark alleys of the town in search of It. The journey tests the children's courage and reveals that true horror often lies in the ordinary people around them."
        },
        'A Maldição da Residência Hill': {
            description: "The series follows five adult siblings, the Crains, whose childhood was marked by unexplained supernatural events at Hill House, a mansion the family was restoring to sell. Years later, a sudden tragedy forces the siblings to reunite and confront the literal and psychological ghosts that haunt their memories. Moving between the present and the fateful summer of their childhood, the story shows how trauma, guilt and the house's secrets shaped each of them in a different way. Little by little, they discover that Hill House never let go of them — and that to break free they may have to go back to where it all began."
        },
        'Doutor Sono': {
            description: "Decades after surviving the traumatic events at the Overlook Hotel, Danny Torrance is a man wrecked by alcohol, trying to bury the psychic gift known as \"the shining\" and the ghosts that still haunt him. After settling in a small town and finding a community that helps him get back on his feet, Danny begins using his powers to comfort patients at a hospice, earning the nickname \"Doctor Sleep\". His peace is shattered when he connects telepathically with Abra, a teenager whose abilities are even stronger than his, who is being hunted by a cult led by Rose the Hat that feeds on the psychic essence of gifted children. To protect her, Danny must face his past once and for all — including a return to the Overlook."
        },
        'O Exorcista': {
            description: "In Washington, D.C., actress Chris MacNeil notices increasingly bizarre changes in the behavior of her twelve-year-old daughter, Regan, who begins to show physical and psychological symptoms with no medical explanation. After tests, therapy and psychiatric treatment all fail, Chris desperately turns to the Church, convinced her daughter is possessed by a demonic entity. Father Karras, a Jesuit tormented by a crisis of faith after his mother's death, is called in to investigate and soon joins the experienced Father Merrin to perform an exorcism. The spiritual showdown tests not only the priests' faith but humanity's very ability to withstand absolute evil."
        },
        'O Iluminado': {
            description: "Struggling writer Jack Torrance takes a job as the winter caretaker of the isolated Overlook Hotel, high in the Colorado mountains, hoping the solitude will help him overcome writer's block and rebuild his relationship with his wife Wendy and son Danny. What he doesn't know is that the hotel hides a dark history of violence, and that little Danny has a psychic gift — \"the shining\" — that reveals the supernatural presences still lingering there. As the snow cuts the family off from the world, the Overlook begins to manipulate Jack's mind, feeding his worst instincts and slowly pushing him into madness. What was meant to be a refuge becomes a deadly trap from which mother and son must escape."
        }
    },

    book: {
        'O Silêncio dos Inocentes': {
            description: "Young FBI trainee Clarice Starling is sent to interview Dr. Hannibal Lecter, a brilliant psychiatrist and cannibal held in a maximum-security prison, in the hope of getting leads on Buffalo Bill, a serial killer who abducts women and skins his victims. Lecter, fascinated by Clarice's intelligence and traumatic past, agrees to help in exchange for intimate details of her personal life, starting a disturbing psychological game. As Clarice races against time to save Buffalo Bill's latest victim — a senator's daughter — she must decipher Lecter's riddles and face her own fears. A dense psychological thriller that explores the thin line between hunter and hunted, mind and monster."
        },
        'Assombração da Casa da Colina': {
            description: "Dr. Montague, a scholar obsessed with the supernatural, gathers a small group of people with supposed psychic sensitivities to spend a summer investigating Hill House, an isolated mansion reputed to be haunted. Among the guests is Eleanor Vance, a lonely and emotionally fragile woman who, for the first time in her life, feels seen and welcomed — even though the house seems to respond to her with particular intensity. As strange events begin to unfold — pounding on the walls, mysterious writing, unseen presences — it becomes ever harder to tell what comes from the house and what comes from Eleanor's troubled mind. A classic of psychological horror that set the modern template for haunted-house stories."
        },
        'O Bebê de Rosemary': {
            description: "Rosemary Woodhouse and her husband Guy, an actor chasing success, move into the Bramford, an old New York apartment building with a dark reputation. They soon befriend their eccentric elderly neighbors, Minnie and Roman Castevet, who seem far too interested in the couple's life — especially once Rosemary becomes pregnant. Suffering strange pains and disturbing dreams, and under the influence of teas and \"vitamins\" prepared by the neighbors, Rosemary begins to suspect she is surrounded by a satanic cult with plans for her child. A novel of urban paranoia that became an essential reference of modern horror and a symbol of the fear of motherhood controlled by outside forces."
        },
        'Os Pássaros': {
            description: "In a quiet coastal village in England, farmhand Nat Hocken begins to notice increasingly aggressive behavior from the local birds as the winter cold sets in. Before long, entire flocks start attacking people and animals in a coordinated way, with no apparent explanation, turning the sky into a constant threat. As the radio reports that the phenomenon is spreading across Britain, Nat shuts himself in at home with his family, struggling to board up doors and windows and shield his children from the relentless siege. A short, brutal novella of natural horror that inspired Alfred Hitchcock's famous film."
        },
        'A Mulher de Preto': {
            description: "Young solicitor Arthur Kipps is sent to an isolated village in the north of England to settle the papers and estate of the recently deceased Alice Drablow, owner of the sinister Eel Marsh House — a house reachable only by a causeway that vanishes at high tide. At the funeral, he glimpses a mysterious woman dressed in black, her face wasted by illness, and realizes that no one in town wants to talk about her. While working alone in the house amid fog, strange noises and apparitions, Arthur uncovers an old tragedy that still haunts the place and claims new victims each time the specter is seen. A contemporary Gothic novel that revives the tradition of Victorian ghost stories."
        }
    },

    author: {
        'Stephen King': {
            description: "American writer and one of the biggest names in modern horror, known for exploring the supernatural, the psychological and everyday fears.",
            biography: "Born in Portland, Maine, Stephen King began publishing short stories in pulp magazines as a teenager and broke through commercially with his first novel, \"Carrie\" (1974), launching a career that has sold more than 400 million copies worldwide. His work blends supernatural horror, science fiction, suspense and drama, usually set in small American towns where everyday evil merges with ancient forces. Unforgettable characters such as Pennywise, Jack Torrance, Annie Wilkes and Randall Flagg made King the definitive name in modern horror, and his long list of film and TV adaptations has influenced generations of filmmakers. Beyond his novels, he is also a sharp essayist on the craft of writing in works such as \"On Writing\", and is often cited as one of the most prolific and popular voices in contemporary literature."
        },
        'Thomas Harris': {
            description: "American novelist famous for creating Hannibal Lecter, one of fiction's most iconic villains, and for his meticulous style in psychological thrillers.",
            biography: "Born in Jackson, Tennessee, William Thomas Harris III began his career as a crime reporter for local newspapers and later for the Associated Press in New York, where he covered real crimes that would deeply influence his fiction. Famously private, he rarely gives interviews and prefers to spend years researching each new book — even shadowing FBI agents in training and studying serial killer cases to make his stories accurate. He is the creator of the cannibal psychiatrist Hannibal Lecter, one of the most influential villains in contemporary literature and the lead of four novels that became hugely successful films, including the Oscar winner \"The Silence of the Lambs\". Over five decades he has published only six books, but each one has secured his place as a master of the psychological thriller and a definitive name in crime horror."
        },
        'Shirley Jackson': {
            description: "American author and a landmark of Gothic and psychological horror, a master at building unsettling atmospheres out of everyday life.",
            biography: "Born in San Francisco and raised between California and upstate New York, Shirley Jackson built her career amid domestic life in a small Vermont town, where she raised four children while writing humorous essays about motherhood alongside increasingly dark novels. Her short story \"The Lottery\", published in The New Yorker in 1948, sparked one of the biggest waves of protest letters in the magazine's history and established her as a master of psychological horror, able to draw absolute terror out of seemingly ordinary settings. Novels such as \"The Haunting of Hill House\" and \"We Have Always Lived in the Castle\" set the modern template for haunted-house stories and explored in depth themes such as the oppression of women, social isolation, paranoia and the fragility of sanity. She died young, at 48, in 1965, but writers such as Stephen King, Neil Gaiman and Joyce Carol Oates cite her influence as one of the most important voices in 20th-century American literature."
        },
        'Ira Levin': {
            description: "American writer known for supernatural and satanic thrillers that blend urban paranoia with psychological horror.",
            biography: "Born in New York City to a middle-class Jewish family, Ira Levin studied at New York University and began his career writing scripts for television before his fiction debut with \"A Kiss Before Dying\" (1953), a thriller that won the Edgar Award and revealed his gift for precise twists and almost mathematical plotting. In a career of few novels, all of them huge successes, he created classics that shaped the imagery of urban horror: \"Rosemary's Baby\" brought satanism into the modern apartment, \"The Stepford Wives\" coined the term \"Stepford wife\" as a byword for programmed submission, and \"The Boys from Brazil\" speculated on the secret survival of Nazis. He was also a hugely successful Broadway playwright, author of \"Deathtrap\", the longest-running thriller in the history of American theater. He died in 2007, leaving a body of work small in volume but enormously influential on modern horror, film and pop culture."
        },
        'Daphne du Maurier': {
            description: "British author of suspense and mystery, celebrated for dark stories adapted for the screen by filmmakers such as Alfred Hitchcock.",
            biography: "Born in London in 1907 into a family of celebrated artists and actors, Daphne du Maurier developed an early passion for literature and for the brooding landscapes of the Cornish coast, where she spent much of her adult life and set several of her most memorable works. She debuted at 24 with \"The Loving Spirit\" and gained international fame in 1938 with \"Rebecca\", a Gothic novel that became a landmark of the genre and was adapted by Alfred Hitchcock into the film that won the Oscar for Best Picture in 1941. Hitchcock would also adapt her short story \"The Birds\" and the novel \"Jamaica Inn\", tying du Maurier's work firmly to the cinematic imagination of suspense. Over a career of more than fifty years she published more than forty books, including novels, short stories, biographies and essays, all marked by elegant prose, intense psychological tension and complex female protagonists. She was made a Dame Commander of the Order of the British Empire in 1969 and died in 1989, leaving a legacy that keeps being rediscovered and adapted for film and television."
        },
        'Susan Hill': {
            description: "Award-winning English writer, known for ghost stories that revive the tradition of Victorian Gothic horror.",
            biography: "Born in Scarborough, in the north of England, Susan Hill began writing as a teenager and published her first novel, \"The Enclosure\", at seventeen, before she had even started studying English Literature at King's College London. She has built a solid and versatile career across genres — from literary drama to historical fiction, from children's books to Gothic horror — with more than fifty books and major awards such as the Somerset Maugham, the Whitbread and the John Llewellyn Rhys prizes. Her best-known work, \"The Woman in Black\" (1983), revived the Victorian ghost-story tradition with contemporary sophistication and inspired one of the longest-running plays in the history of London's West End, as well as film and television adaptations. She also writes the crime series featuring detective Simon Serrailler, and was made a Dame Commander of the Order of the British Empire in 2020 for services to literature, establishing herself as one of the most respected voices in contemporary English fiction."
        }
    }
};

// Traduz um texto curto de conteúdo (título, legenda, país...). Sem tradução, devolve o original.
function tc(text) {
    if (getLang() !== 'en' || text == null) return text;
    return CONTENT_TEXT_EN[text] ?? text;
}

// Cópia do item com os campos de exibição traduzidos. A chave original (título/nome em PT)
// continua sendo usada em links e favoritos. Descrições editadas pelo admin não são
// substituídas: só traduz se o texto ainda for o original do site.
function localizeItem(type, item) {
    if (getLang() !== 'en' || !item) return item;
    const seeds = { movie: MOVIES, book: BOOKS, author: AUTHORS }[type] || [];
    const keyField = type === 'author' ? 'name' : 'title';
    const key = item[keyField];
    const seed = seeds.find(s => s[keyField] === key);
    const long = (CONTENT_LONG_EN[type] || {})[key] || {};

    const out = { ...item };
    if (type !== 'author') out.title = tc(item.title);
    if (item.alt) out.alt = tc(item.alt);
    if (item.country) out.country = tc(item.country);
    ['description', 'biography'].forEach(field => {
        if (long[field] && seed && seed[field] === item[field]) out[field] = long[field];
    });
    return out;
}

// Datas dos autores vêm como dd/mm/aaaa; em inglês viram "September 21, 1947".
function formatDate(value) {
    if (getLang() !== 'en' || !value) return value;
    const m = /^(\d{2})\/(\d{2})\/(\d{4})$/.exec(value);
    if (!m) return value;
    const date = new Date(Date.UTC(Number(m[3]), Number(m[2]) - 1, Number(m[1])));
    return date.toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC' });
}
