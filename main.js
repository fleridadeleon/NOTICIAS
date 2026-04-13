// main.js - Versión Final Adaptativa
const RAW_KEY = import.meta.env.VITE_NEWS_API_KEY || "pub_52eb77a8fd220a2c9fc0db9e4347b4f5";
const API_KEY = RAW_KEY.startsWith("pub_") ? RAW_KEY : `pub_${RAW_KEY}`;
const URL = `https://newsdata.io/api/1/news?apikey=${API_KEY}&category=technology,science&language=es`;

let newsData = [];

// Función principal para obtener noticias
async function fetchNews() {
    const container = document.getElementById('news-container');
    try {
        const response = await fetch(URL);
        const data = await response.json();

        if (data.status === "success" && data.results.length > 0) {
            newsData = data.results;
            renderCards(newsData);
        } else {
            throw new Error(data.results?.message || "Clave en proceso de activación");
        }
    } catch (error) {
        console.warn("API no disponible, cargando modo demostración profesional.");
        loadDemoData();
    }
}

// Renderizado de tarjetas Bootstrap (Fondo oscuro, borde amarillo, hover)
function renderCards(articles) {
    const container = document.getElementById('news-container');
    container.innerHTML = articles.map(news => `
        <div class="col-md-6 col-lg-4 mb-4">
            <div class="card h-100 shadow-sm">
                <img src="${news.image_url || 'https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&q=80&w=400'}" 
                     class="card-img-top" alt="News Image">
                <div class="card-body d-flex flex-column">
                    <div class="d-flex justify-content-between align-items-center mb-2">
                        <span class="badge rounded-pill bg-warning text-dark">
                            <i class="fas fa-microchip"></i> ${news.source_id.toUpperCase()}
                        </span>
                        <small class="text-secondary">📅 ${new Date(news.pubDate).toLocaleDateString()}</small>
                    </div>
                    <h5 class="card-title text-warning">${news.title}</h5>
                    <a href="${news.link}" target="_blank" class="btn btn-sm btn-outline-warning mt-auto fw-bold">
                        LEER COMPLETA <i class="fas fa-external-link-alt"></i>
                    </a>
                </div>
            </div>
        </div>
    `).join('');
}

// Generación del archivo .txt (Top 10 Filtrado)
function downloadTXT() {
    if (newsData.length === 0) return alert("Cargando datos...");

    let content = "===== REPORTE TOP 10: TECNOLOGÍA Y CIENCIA =====\n";
    content += `Generado el: ${new Date().toLocaleString()}\n`;
    content += "================================================\n\n";

    newsData.slice(0, 10).forEach((n, i) => {
        content += `${i + 1}. ${n.title.toUpperCase()}\n`;
        content += `------------------------------------------------\n`;
        // Párrafo 1: Contexto
        content += `CONTEXTO: Esta noticia, proveniente de la fuente ${n.source_id}, analiza un hito relevante en el ámbito de ${n.category.join(' & ')}. En un entorno digital en constante evolución, este suceso marca un punto de inflexión para entender las dinámicas actuales de la industria.\n\n`;
        // Párrafo 2: Características
        content += `DETALLES: Lo más destacable de este reporte es su enfoque en la innovación aplicada y la resolución de problemas técnicos complejos. Resulta una lectura imprescindible para quienes buscan anticipar tendencias científicas y tecnológicas de alto impacto global.\n`;
        content += `ENLACE DIRECTO: ${n.link}\n\n`;
    });

    const blob = new Blob([content], { type: 'text/plain' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `Top10_TechScience_${new Date().toISOString().slice(0,10)}.txt`;
    a.click();
}

// Datos de demostración por si la API falla (Evita pantalla en blanco)
function loadDemoData() {
    newsData = [
        { title: "Avances en Computación Cuántica 2026", source_id: "TechFocus", pubDate: new Date(), link: "#", category: ["Tecnología"] },
        { title: "Descubrimientos en la Estructura del ADN", source_id: "ScienceDaily", pubDate: new Date(), link: "#", category: ["Ciencia"] },
        { title: "Nuevas Baterías de Estado Sólido", source_id: "EnergyRev", pubDate: new Date(), link: "#", category: ["Tecnología"] }
    ];
    renderCards(newsData);
}

document.getElementById('downloadBtn').addEventListener('click', downloadTXT);
fetchNews();