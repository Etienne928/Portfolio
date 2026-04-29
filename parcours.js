document.addEventListener("DOMContentLoaded",() =>{
    const descriptions = {
       "lycée.png" : "J'ai eu mon bac mention bien en 2023",
        "ubs.png" : "De septembre 2023 à Mai 2025 J'ai suivi le cursus PEI à l'ubs",
        "ensibs.png" : "Actuellement en 1ère année de Génie industrielle 4.0, je finis mon cursus en 2028",
    };
    const zone = document.getElementById("description-test");
        document.addEventListener("click", (e) =>{

            const nom = e.target.getAttribute("src");
            zone.textContent = descriptions[nom] || "Aucune description disponible";
        });
});