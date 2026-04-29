
function projet(type){
    var image;
    if (type==1){
        image="robot1.jpeg"
        texte = "Lors de ma première année à l'Ensibs j'ai pu particicper à un projet de construction de robot."
    }
    else if (type==2){
        image="TH.png"
        texte="Construction de deux maquettes permettant de visualiser l'impact de la végétation sur l'érosion liée aux pluies"
    }
    else if (type==3){
        image="Kosovo.png"
        texte="Projet solidaire au Kosovo avec une association en lien avec l'environnement"
    }
    document.getElementById('monImage').src=image;
    document.getElementById('description-test').textContent = texte;
}