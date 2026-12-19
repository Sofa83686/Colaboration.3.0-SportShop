const Mbtn = document.querySelector('.m-btn');
const Kbtn = document.querySelector('.k-btn');
const Cbtn = document.querySelector('.c-btn');
const shpBasketbtn = document.querySelector('.shp-Basket-btn');

const sendBtn = document.querySelector('.send-btn');

const productinf = [
    {
    discount :["20"] ,
    imgs : [],
    name : [],
    imgs : [],
    price : []
},{
    discount :["5"] ,
    imgs : [],
    name : [],
    imgs : [],
    price : []
},{
    discount :["6"] ,
    imgs : [],
    name : [],
    imgs : [],
    price : []
},{
    discount :["12"] ,
    imgs : [],
    name : [],
    imgs : [],
    price : []
},{
    discount :["30"] ,
    imgs : [],
    name : [],
    imgs : [],
    price : []
}, {
    discount :[""] ,
    imgs : [],
    name : [],
    imgs : [],
    price : []
}, {
    discount :[""] ,
    imgs : [],
    name : [],
    imgs : [],
    price : []
}, {
    discount :[""] ,
    imgs : [],
    name : [],
    imgs : [],
    price : []
}, {
    discount :[""] ,
    imgs : [],
    name : [],
    imgs : [],
    price : []
}, {
    discount :[""] ,
    imgs : [],
    name : [],
    imgs : [],
    price : []
}, {
    discount :[""] ,
    imgs : [],
    name : [],
    imgs : [],
    price : []
}, {
    discount :[""] ,
    imgs : [],
    name : [],
    imgs : [],
    price : []
}, {
    discount :[""] ,
    imgs : [],
    name : [],
    imgs : [],
    price : []
}, {
    discount :[""] ,
    imgs : [],
    name : [],
    imgs : [],
    price : []
}, {
    discount :[""] ,
    imgs : [],
    name : [],
    imgs : [],
    price : []
}
];

function showPage (){

Mbtn.addEventListener('click', () => {
           startSection.classList.remove('invisible');
           startSection.classList.add('visible');
    
});
Kbtn.addEventListener('click', () => {
    mainPage.classList.remove('invisible');
    mainPage.classList.add('visible');
});
Cbtn.addEventListener('click', () => {
    contSection.classList.remove('invisible');
    contSection.classList.add('visible');
});
}

function showProduct() {
    for (let i = 0; i < productinf.length; i++) {
        document.querySelector('.price').textContent =
            productinf[i].price;

        document.querySelector('.length').textContent =
            productinf[i].length;

        document.querySelector('.img').src =
            productinf[i].img;
    }
}

function renderbasket (){
    showProduct();
    
}