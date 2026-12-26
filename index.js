


const sendBtn = document.querySelector('.send-btn');

const productinf = [
    {
    discount :"20" ,
    imgs : "https://footballstyle.com.ua/ua/p214362-futbolniy-myach-adidas-trionda-world-cup-2026-league-box-chempionat-mira-fifa-quality-termoshov",
    name : "Футбольний м'яч",
    spindex : 0,
    price : 560
},{
    discount :"5" ,
    imgs : "https://www.google.com/imgres?q=%D0%BA%D0%B0%D1%80%D1%82%D0%B8%D0%BD%D0%BA%D0%B8%20%D0%B1%D0%B0%D1%81%D0%BA%D0%B5%D1%82%D0%B1%D0%BE%D0%BB%D1%8C%D0%BD%D0%BE%D0%B3%D0%BE%20%D0%BC%D1%8F%D1%87%D0%B0&imgurl=https%3A%2F%2Fonlyballs.com.ua%2Fimage%2Fcache%2Fcatalog%2F2025%2FNike%2FN.101.2522.512.07.01-800x800.jpg&imgrefurl=https%3A%2F%2Fonlyballs.com.ua%2Fbasketbolnye-myachi%2Fnike.everyday.all.court.k.bryant.n.101.2522.512.07%3Fsrsltid%3DAY6E9628lYLQsCxFzRpa6R101lBuVV23wbPkJ0gJAOyElyxP-pHe_meQ&docid=m-qtswi7rFCTsM&tbnid=eVdaPloItUPNIM&vet=12ahUKEwjypJ-KxPGYAxUPHxAIHT4-HyUQnPAOegQIZBAA..i&w=800&h=800&hcb=2&ved=2ahUKEwjypJ-KxPGYAxUPHxAIHT4-HyUQnPAOegQIZBAA",
    name : "Баскетбольний м'яч",
    spindex : 1,
    price : 531
},{
    discount :"6" ,
    imgs : "https://www.google.com/imgres?q=%D0%BC%D1%8F%D1%87%20%D0%B4%D0%BB%D1%8F%20%D0%B0%D0%BC%D0%B5%D1%80%D0%B8%D0%BA%D0%B0%D0%BD%D1%81%D0%BA%D0%BE%D0%B3%D0%BE%20%D1%84%D1%83%D1%82%D0%B1%D0%BE%D0%BB%D0%B0&imgurl=https%3A%2F%2Fcdn.27.ua%2Fsc--media--prod%2Fdefault%2F52%2F7e%2F02%2F527e02e0-8f87-4b61-9039-f0174c46ed47.jpg&imgrefurl=https%3A%2F%2Fepicentrk.ua%2Fshop%2Fmplc-m-ac-dla-amerikans-kogo-futbolu-wilson-nfl-ignition-pro-eco-r-9-corno-blakitnij-wf3011102xbof-1f18796f-9c0e-6efe-80d1-4b7605aab78f.html&docid=f7VcYRCd5VjXEM&tbnid=w2kxOCd29rcikM&vet=12ahUKEwiEib6axPGYAxVTUFUIHS6ENVwQnPAOegQIMxAA..i&w=1500&h=1500&hcb=2&ved=2ahUKEwiEib6axPGYAxVTUFUIHS6ENVwQnPAOegQIMxAA",
    name : "М'яч для американського футболу",
    spindex : 2,
    price : 670
},{
    discount :"12" ,
    imgs : "https://www.basketshop.ru/catalog/item/wilson-myach-bejsbolnyj-a1001-wta1001bfs/?srsltid=AY6E962OvcEcRmZidcMMBIndpqtyFlUkaM3bZGAW-YMCF4es_sgBFR-i",
    name : "Бейсбольний м'яч",
    spindex : 3,
    price : 79
},{
    discount :"30" ,
    imgs : "https://epicentrk.ua/shop/mplc-m-aci-dla-padel-tenisu-nox-pro-titanium-4-st-1f03b0cf-07cb-69ea-9290-d7837cd1cde6.html",
    name : "Тенісний м'яч",
    spindex : 4,
    price : 73
}, {
    discount :"" ,
    imgs : "https://www.google.com/aclk?sa=L&ai=DChsSEwjAxKPCxPGYAxVnD6IDHfTwJqQYACICCAEQMRoCbGU&co=1&ase=2&gclid=Cj0KCQiA6L3ZBhD_ARIsAPN7R7_Lfkcm5QqEMlyXfeZ-W0-6TFd-nW-MiHD0Idum03lbRE703FNVd5waApp3EALw_wcB&cid=CAAS3QHkaMjQJR4aIX3hgV5sND6tdSnKRFop09P8_VHvSXmlNYiRQ20S6Pua7KRfXm2rUYO1dHiQ78nTEPi9YurksUFjqAv8teCrVW8Ly_UU2Ylx0vnhbcse9VUAo9FJJrCzMtIONLVy64DOG70D9K-qppjJjanOsi1xLwtD7nZHIKQ4zC1xGDSDlE4SkIdB2Q7bS4sBvkYCChd7rc2-6dJ7LA3BCv8h73A_woEB4bkZf2F2Qn4kLKuLyNH922rD1ImNDlNEtSIF7-D_rf-vxvaywgILi28Bd_OjuTsoHbi3cg&cce=2&category=acrcp_v1_32&sig=AOD64_3PFxXbWPR8QQl79R2fkNwGhtFoGg&ctype=5&q=&nis=4&ved=2ahUKEwjr3aHCxPGYAxXlLRAIHUGLC0MQ8w4oAHoECE0QAQ&adurl=",
    name : "Тенісна ракетка",
    spindex : 5,
    price : 200
}, {
    discount :"" ,
    imgs : "https://www.google.com/aclk?sa=L&ai=DChsSEwjD1PTXxPGYAxXZxLEHHdnOJ2UYACICCAEQFRoCbHI&co=1&ase=2&gclid=Cj0KCQiA6L3ZBhD_ARIsAPN7R7-_S5XQpX7HggFwHykscTP0TqEZSvoM5f9fuKmtO5vEnsp0Wif_9lgaAtQXEALw_wcB&cid=CAAS3QHkaNB_WQmdDeY4WDB90Bei8AGxq6klPdycTyfIwSYptfnu9Xgbt-Y1BOIOfxReOvSITsVTvW4oe1FiQV1r2HNNAgHZ5BPV5E7OH3Yuay8dd8Zr-kWNrdngpgMDKPnmtJs80tUdv92DaR7RyQtSYBWVAatoIb6FlW7lR3TeAb3F0OuPj1n54_D4FQBW98TS3ogmWtslAx13f7iG4X4680tkj-LIpM2t8JFECopaYESCoB2lSq99zQ2iU7HeRs5bMan9Ml3PUgWKLs1HcY9i7qzNcKbfJa39ZuN94Mmb2g&cce=2&category=acrcp_v1_32&sig=AOD64_3LCR80PL5GhmVFI_MMLS95S7KAmQ&ctype=5&q=&nis=4&ved=2ahUKEwiG3PLXxPGYAxVEFhAIHYHAM4kQ8w4oAHoECE8QAQ&adurl=",
    name : "Волейбольний м'яч",
    spindex : 6,
    price : 603
}, {
    discount :"" ,
    imgs : "https://www.google.com/imgres?q=%D0%BA%D0%B0%D1%80%D1%82%D0%B8%D0%BD%D0%BA%D0%B0%20%D1%81%D0%BF%D0%BE%D1%80%D1%82%D0%B8%D0%B2%D0%BD%D0%B0%D1%8F%20%D0%B4%D0%B8%D1%81%D0%BA%D1%83%20%D1%87%D1%82%D0%BE%D0%B1%20%D0%BA%D0%B8%D0%B4%D0%B0%D1%82%D1%8C&imgurl=https%3A%2F%2Fimage.made-in-china.com%2F368f3j00KaOEMHmCrbfj%2F-.webp&imgrefurl=https%3A%2F%2Fru.made-in-china.com%2Fco_free-market01%2Fproduct_Outdoor-Throwing-Games-Flying-Disc-for-Adult-White-Sports-Flying-Disc-Customizable-Plastic-Flying-Disc-for-Adult-and-Children_uoergynusu.html&docid=nuP9OnuyXBBFeM&tbnid=nnUaCE2pfxq3zM&vet=12ahUKEwjRgsDyxPGYAxU4PhAIHQsuON4QnPAOegQILhAA..i&w=800&h=800&hcb=2&ved=2ahUKEwjRgsDyxPGYAxU4PhAIHQsuON4QnPAOegQILhAA",
    name : "Диск",
    spindex : 7,
    price : []
}, {
    discount :"" ,
    imgs : "https://www.google.com/imgres?q=%D0%BC%D1%8F%D1%87%D0%B8%D0%BA%20%D0%B4%D0%BB%D1%8F%20%D0%B1%D0%B8%D0%BB%D1%8C%D1%8F%D1%80%D0%B4%D1%83&imgurl=https%3A%2F%2Fabricol.com.ua%2Fimage%2Fcatalog%2Fproduct%2F2409%2Fshar_Pool_Standard_N8_%25C3%25B8572mm0.jpg&imgrefurl=https%3A%2F%2Fabricol.com.ua%2Fbilyardnye-shary%2Fbitki-i-shary-poshtuchno%2Fshar-dlya-pula-no8-standard-pool-o572mm%3Fsrsltid%3DAY6E962z4IzGtlxebLCvcOXHn7KheDEixZjf_EE308uY3vh0MPw965GW&docid=fQHuOueiGZ9sBM&tbnid=mu2hbixncLNmVM&vet=12ahUKEwj2nqSGxfGYAxX1DRAIHVxpH8sQnPAOegQILRAA..i&w=1600&h=1600&hcb=2&ved=2ahUKEwj2nqSGxfGYAxX1DRAIHVxpH8sQnPAOegQILRAA",
    name : "Шар для більярду",
    spindex : 8,
    price : 115
}, {
    discount :"" ,
    imgs : "https://sportano.ua/p/887546/gi-dlja-brazil-s-kogo-dzhiu-dzhitsu-venum-roger-gracie-academy-bjj-white",
    name : "Одяг для заняття Карате",
    spindex : 9,
    price : 2650
}, {
    discount :"" ,
    imgs : "https://www.google.com/imgres?q=%D1%84%D0%BE%D1%82%D0%BE%20%D0%BD%D0%B0%D0%B1%D0%BE%D1%80%D1%8B%20%D0%B4%D0%BB%D1%8F%20%D0%BD%D0%B0%D1%81%D1%82%D0%BE%D0%BB%D1%8C%D0%BD%D0%BE%D0%B3%D0%BE%20%D1%82%D0%B5%D0%BD%D0%BD%D0%B8%D1%81%D0%B0&imgurl=https%3A%2F%2Fi.moyo.ua%2Fimg%2Fproducts%2F6450%2F50_1500.jpg%3F1747743271&imgrefurl=https%3A%2F%2Fwww.moyo.ua%2Fnabor_dlya_nastolnogo_tennisa_joola_vivid_outdoor_2_raketki_3_myachika_51010_%2F645050.html%3Fsrsltid%3DAY6E963x6Wj79nTvQYf5oxD282nkj2RszjoxIeVAhBE1sDWW5UhH_uP6&docid=HyXs_3OyiboI0M&tbnid=yfjgBbpDo_wxQM&vet=12ahUKEwjHqNecxfGYAxUnOBAIHYVjFc4QnPAOegUImQEQAA..i&w=1500&h=1500&hcb=2&itg=1&ved=2ahUKEwjHqNecxfGYAxUnOBAIHYVjFc4QnPAOegUImQEQAA",
    name : "Набір ракетка + м'ячик для настольного тенісу",
    spindex : 10,
    price : 140
}, {
    discount :"" ,
    imgs : "https://www.google.com/imgres?q=%D0%BA%D0%B0%D1%80%D1%82%D0%B8%D0%BD%D0%BA%D0%B0%20%D1%80%D0%BE%D0%BB%D0%B8%D0%BA%D0%B8&imgurl=https%3A%2F%2Fi.pinimg.com%2Foriginals%2Fa4%2F53%2F32%2Fa4533237f82dcfd5dc16d03b5d026e7d.jpg&imgrefurl=https%3A%2F%2Fru.pinterest.com%2Fkomochek_spb%2F%25D1%2580%25D0%25BE%25D0%25BB%25D0%25B8%25D0%25BA%25D0%25B8%2F&docid=dVrYVLICApgclM&tbnid=74TRDkLztdLIqM&vet=12ahUKEwibvti1xfGYAxXgHBAIHTXxGZw4ChCc8A56BAgTEAA..i&w=1053&h=1280&hcb=2&ved=2ahUKEwibvti1xfGYAxXgHBAIHTXxGZw4ChCc8A56BAgTEAA",
    name : "Ролики",
    spindex : 11,
    price : 2060
}, {
    discount :"" ,
    imgs : "https://www.google.com/aclk?sa=L&ai=DChsSEwjh8LnBxfGYAxWBzLEHHTorDkgYACICCAEQTRoCbHI&co=1&ase=2&gclid=Cj0KCQiA6L3ZBhD_ARIsAPN7R7-Bc-uEcj5P47S2rxRFIrcSsfhq2vy7Ep047mdgYnGjd-hfjRp0qNkaAhhUEALw_wcB&cid=CAAS3QHkaIC9DVCTYln_ZgSrlgFjzLbmvrUMlRgMfTRi5HHptdvSP65ZJDulxEzPd74rh_M1Onqiob-KhKKR3enYTWN8t5d5j0X6YiWmSivX1h8QHNn0r8qfZNCsa5fj-0DeqUg_uLTUs3yINs_lBtk2x7jjXDoFXjO4Ry_hBCt_Dc8GaZgQWHY1t3vlZKZw1slMAOHuCwIfvDZ8OFexar11xgEnNzR0YeCxNsdQ1misBMpqBa7LOEZo6lvy21EMSiMZ4dk4VdZiiMpDdhbDrOOAU_MaTeIRzJ6Gy3Mn8nPFcA&cce=2&category=acrcp_v1_32&sig=AOD64_2V9_LOq-hfqX68r8Bg76I-4BtI0w&ctype=5&q=&nis=4&ved=2ahUKEwj9iLjBxfGYAxXPUXcKHTRxKIoQ8w4oAHoECHcQAQ&adurl=",
    name : "Ракетка для бадмінтону",
    spindex :12,
    price : []
}, {
    discount :"" ,
    imgs : "https://www.google.com/imgres?q=%D0%BA%D0%BB%D1%8E%D1%88%D0%BA%D0%B0%20%D0%B4%D0%BB%D1%8F%20%D1%85%D0%B3&imgurl=https%3A%2F%2Feurosport.in.ua%2Ffiles%2Fuploads%2Fccm-hockey-stick-jetspeed-460-grip-jr-inset8-800x600.jpg&imgrefurl=https%3A%2F%2Feurosport.in.ua%2Fcatalog%2Fklyushki-hokkejnye-podrostkovye%3Fsrsltid%3DAY6E9639iXJ_hlSiaudhEpbyBdAogDySIb4iVH_bZ7bcsMI_1U8rawTD&docid=1H0ErtmKHCcUfM&tbnid=ZaWPBpjJ1aemzM&vet=12ahUKEwjalY3WxfGYAxWsHxAIHXf8Ar4QnPAOegQIKRAA..i&w=600&h=600&hcb=2&ved=2ahUKEwjalY3WxfGYAxWsHxAIHXf8Ar4QnPAOegQIKRAA",
    name : "Ключка для хокею",
    spindex : 13,
    price : 670
}, {
    discount : "" ,
    imgs : "https://www.google.com/imgres?q=%D0%BA%D0%BE%D0%B2%D0%B7%D0%B0%D0%BD%D0%B8&imgurl=https%3A%2F%2Fprohockey.com.ua%2Fi%2Fproducts%2F6779583452820.jpg&imgrefurl=https%3A%2F%2Fprohockey.com.ua%2Fproducts%2Fkovzani-dlya-figurnogo-katannya-edea-overture-komplekt-rotation%3Fsrsltid%3DAY6E962O7CGPg09qwtnIiY-ucK0k6t4eZK-JVf3cIruzu723nHJcXl9G&docid=k8IKlydhvMQD8M&tbnid=Wk8QXAP-tUH9rM&vet=12ahUKEwiS8sHuxfGYAxWxFBAIHQ3oAaQQnPAOegQIYhAA..i&w=800&h=800&hcb=2&ved=2ahUKEwiS8sHuxfGYAxWxFBAIHQ3oAaQQnPAOegQIYhAA ",
    name : "Ковзани",
    spindex :14,
    price : 1960
}
];
const shpBasketbtn = document.querySelectorAll('.shp-Basket-btn');
const shpBasket = document.querySelector('.shp-Basket');
const card = document.querySelector('.popular-products');

function showProduct() {
    card.innerHTML = "";
    for (let i = 0; i < productinf.length; i++) {
        
         const pCard = document.createElement('div');
         pCard.classList.add('')
   
  pCard.innerHTML = `
         <p class="discount">${productinf[i].discount}</p>
        <img class="pr-img" src ="${productinf[i].imgs}" alt="">
         <h3 class="pr-name">${productinf[i].name}</h3>
         <p class="price">${productinf[i].price}</p>
         <button class="shp-Basket-btn">додати в кошик</button>
     `;

      card.appendChild(pCard);

    }
}

function renderbasket (){
   for (let i = 0; i < productinf.length; i++) {
    let spindexchek = productinf[i].spindex ;
       shpBasketbtn[i].addEventListener('click', function () {
           if (spindexchek === productinf[i].spindex) {
                


           } else {
               alert('нема картки');
           }
})};
  
   }
    
