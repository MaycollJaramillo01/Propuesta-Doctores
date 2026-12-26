"use strict";

const profiles = {
  alex: {
    name: "Dr. Alex Cardona",
    specialty: "Infectología",
    portrait: "media/cardona.webp",
    instagram: "https://www.instagram.com/dr._alex_cardona_infectologia_/",
    title: "Potenciando la visibilidad de su trayectoria médica",
    description: "Su formación internacional, su experiencia clínica y su participación en espacios científicos son el punto de partida para posicionarlo como referente en infectología entre pacientes, colegas y medios nacionales.",
    introduction: "Temas propuestos para abrir conversaciones desde la infectología.",
    topics: [
      ["Pandemias y enfermedades emergentes", "Dar contexto a noticias sobre COVID-19, brotes y otras enfermedades infecciosas de actualidad. Una pregunta para abrir la conversación es qué sabemos hasta ahora y qué sigue en estudio."],
      ["Mitos sobre virus, bacterias y antibióticos", "Partir de una duda frecuente en consulta para explicar las diferencias entre virus y bacterias. Dedicar una serie breve a la resistencia a los antibióticos."],
      ["Prevención, salud pública y consulta", "Llevar las preguntas cotidianas a una conversación con el especialista. Por ejemplo, dedicar un episodio a qué puede esperar una persona de su primera consulta de infectología."]
    ],
    session: "Para el Dr. Cardona, proponemos concentrar la grabación en ",
    emphasis: "tres horas al mes."
  },
  yeny: {
    name: "Dra. Yeny Maldonado",
    specialty: "Reumatología",
    portrait: "media/maldonado.webp",
    instagram: "https://www.instagram.com/dra.yenymaldonado/",
    title: "Transformando el conocimiento médico en confianza, alcance y nuevas oportunidades",
    description: "Muchas personas conviven con dolor articular o molestias musculares sin saber qué hace una reumatóloga. Proponemos acercarles su experiencia a través de las preguntas que surgen en la vida diaria y durante la consulta.",
    introduction: "Líneas editoriales sugeridas a partir de su visión para la reumatología.",
    topics: [
      ["Dolor articular en la vida cotidiana", "Dedicar una conversación a cómo describen las personas sus molestias, qué les cuesta hacer y qué preguntas les gustaría llevar al consultorio."],
      ["Preguntas para una reumatóloga", "Abrir una serie de videos breves con preguntas de la audiencia. Un primer episodio podría explicar qué hace la reumatóloga en una primera visita."],
      ["Reumatología y calidad de vida", "Proponer entrevistas sobre el impacto de las molestias musculares y articulares en la rutina, con espacio para escuchar inquietudes y explicar términos médicos."]
    ],
    session: "Para la Dra. Maldonado, proponemos definir los temas y la frecuencia de grabación ",
    emphasis: "según su agenda de consulta."
  }
};

const byId = id => document.getElementById(id);
const profileKeys = Object.keys(profiles);
const tabs = Array.from(document.querySelectorAll('[role="tab"]'));
const sectionPanel = byId("profile-panel");
const requestedProfile = new URL(location.href).searchParams.get("perfil");
let selected = profileKeys.includes(requestedProfile) ? requestedProfile : "alex";

function renderTopics(topics) {
  const content = document.createDocumentFragment();
  for (const [title, description] of topics) {
    const details = document.createElement("details");
    const summary = document.createElement("summary");
    summary.textContent = title;
    summary.insertAdjacentHTML("beforeend", '<svg aria-hidden="true" class="icon"><use href="#plus"></use></svg>');
    const paragraph = document.createElement("p");
    paragraph.textContent = description;
    details.append(summary, paragraph);
    content.append(details);
  }
  byId("topic-items").replaceChildren(content);
}

function selectProfile(key, updateUrl = true) {
  const profile = profiles[key];
  selected = key;
  const index = profileKeys.indexOf(key);
  const portrait = byId("hero-portrait");
  portrait.src = profile.portrait;
  portrait.alt = profile.name;
  byId("hero-name").textContent = profile.name;
  byId("hero-specialty").textContent = profile.specialty;
  byId("portrait-count").textContent = String(index + 1).padStart(2, "0");
  document.querySelectorAll("[data-portrait]").forEach(button => {
    button.setAttribute("aria-pressed", String(button.dataset.portrait === key));
  });
  byId("hero-social").href = profile.instagram;
  byId("hero-social").setAttribute("aria-label", "Abrir perfil de Instagram de " + profile.name);
  byId("panel-social").href = profile.instagram;
  byId("panel-specialty").textContent = profile.specialty;
  byId("panel-heading").textContent = profile.title;
  byId("panel-copy").textContent = profile.description;
  byId("topic-intro").textContent = profile.introduction;
  const emphasis = document.createElement("strong");
  emphasis.textContent = profile.emphasis;
  byId("session-text").replaceChildren(profile.session, emphasis);
  sectionPanel.setAttribute("aria-labelledby", "tab-" + key);
  tabs.forEach(tab => {
    const active = tab.dataset.profile === key;
    tab.setAttribute("aria-selected", String(active));
    tab.tabIndex = active ? 0 : -1;
  });
  renderTopics(profile.topics);
  if (updateUrl && ["https:", "http:"].includes(location.protocol)) {
    const url = new URL(location.href);
    url.searchParams.set("perfil", key);
    history.replaceState(null, "", url);
  }
}

selectProfile(selected, false);

document.querySelectorAll("[data-portrait]").forEach(button => {
  button.addEventListener("click", () => selectProfile(button.dataset.portrait));
});

tabs.forEach(tab => {
  tab.addEventListener("click", () => selectProfile(tab.dataset.profile));
  tab.addEventListener("keydown", event => {
    const index = tabs.indexOf(tab);
    const destinations = {
      ArrowRight: (index + 1) % tabs.length,
      ArrowLeft: (index + tabs.length - 1) % tabs.length,
      Home: 0,
      End: tabs.length - 1
    };
    if (Object.hasOwn(destinations, event.key)) {
      event.preventDefault();
      const next = tabs[destinations[event.key]];
      next.focus();
      selectProfile(next.dataset.profile);
    }
  });
});

const menuToggle = document.querySelector(".menu-toggle");
const navigation = byId("main-nav");
function setMenu(open) {
  navigation.classList.toggle("open", open);
  menuToggle.setAttribute("aria-expanded", String(open));
  menuToggle.setAttribute("aria-label", open ? "Cerrar menú" : "Abrir menú");
  menuToggle.querySelector("use").setAttribute("href", open ? "#close" : "#menu");
}
menuToggle.addEventListener("click", () => setMenu(menuToggle.getAttribute("aria-expanded") !== "true"));
document.addEventListener("click", event => {
  if (event.target.closest("a") || !event.target.closest(".header")) setMenu(false);
});
document.addEventListener("keydown", event => {
  if (event.key === "Escape" && navigation.classList.contains("open")) {
    setMenu(false);
    menuToggle.focus();
  }
});
matchMedia("(min-width:761px)").addEventListener("change", () => setMenu(false));

const credits = byId("credits");
document.querySelector(".credit-link").addEventListener("click", () => credits.showModal());
document.querySelector(".close-credits").addEventListener("click", () => credits.close());
credits.addEventListener("click", event => {
  const rect = credits.getBoundingClientRect();
  if (event.target === credits && (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom)) credits.close();
});

let previouslyClosed = [];
window.addEventListener("beforeprint", () => {
  previouslyClosed = Array.from(document.querySelectorAll("details:not([open])"));
  previouslyClosed.forEach(details => details.open = true);
});
window.addEventListener("afterprint", () => {
  previouslyClosed.forEach(details => details.open = false);
  previouslyClosed = [];
});
document.querySelector(".print-btn").addEventListener("click", () => window.print());
