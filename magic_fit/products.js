
const products = [
    {
     id: 1,
    name: "Bar Fix parallèle",
    price: 2000,
    image: "picture.webp",
    images: ["picture.webp", "picture2.webp", "picture3.webp"],
    desc: "Barre parallèle pour vos exercices à la maison.",
    details: [
        "Installation facile sans perçage",
        "Supporte jusqu'à 150 kg",
        "Idéal pour dips, pompes et abdos"
    ]
    },
    {
        id: 2,
        name: "Autre produit",
        price: 1500,
        image: "picture.webp",
        desc: "Description de votre deuxième produit."
    }
];

const delivery = {
    "Alger":       { domicile: 600, bureau: 400 },
    "Oran":        { domicile: 800, bureau: 500 },
    "Constantine": { domicile: 800, bureau: 500 },
    "Blida":       { domicile: 650, bureau: 450 }
};