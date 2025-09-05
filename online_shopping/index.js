// let allitems=document.getElementById("allitems");

let items=[
    {
        id:1,
        name:"Laptop",
        price:50000,
    },
    {
        id:2,
        name:"Phone",
        price:20000,
    },
    {
        id:3,
        name:"Tablet",
        price:5000,
    },
    {
        id:4,
        name:"Smartwatch",
        price:1000,
    },
    {
        id:5,
        name:"Headphones",
        price:500,
    },
];

let mycart=[];

let allitems=document.getElementById("allitems");
let wishlist=document.getElementById("wishlist");
let feedback =document.getElementById("feedback");
for(let i=0;i<items.length;i++){
    
    let box=`<div class="items"><p>${items[i].name}-Rs.${items[i].price}</p>
    <button onclick="cart(${items[i].id})">Add to cart</button></div>`;       
    allitems.insertAdjacentHTML("beforeend",box); 
}

function cart(value){
  const available=mycart.some(function(product){
        return product.id===value;
    })
    if(available){
        callfeed(`Item already added to cart !`,"error");
        return;
    }
   let addcart=items.find(function(product){
      return  product.id===value;
    })
    mycart.push(addcart);

    favours();

    callfeed(`${addcart.name} is added to cart`,"success");

}

function favours(){ 
    wishlist.innerHTML="";
    for(let i=0;i<mycart.length;i++){
        let cartdiv=`<div class="items">
            <p>${mycart[i].name}-Rs.${mycart[i].price}</p>
            <button onclick="remove(${mycart[i].id})">Remove</button>
            </div>`;
    wishlist.insertAdjacentHTML("beforeend",cartdiv);
    }
    let sum=0;
    for(let i=0;i<mycart.length;i++){
        sum=sum+mycart[i].price;
    }
    document.getElementById("price").textContent=`Rs.${sum}`;
    
}

function remove(id){
    let index=mycart.findIndex((product)=>product.id===id)
mycart.splice(index,1);
favours();
}


let timer;
function callfeed(feed,type){
    clearTimeout(timer);
    feedback.style.display="block";
    if(type==="success"){
        feedback.style.backgroundColor=`green`;
    }
    if(type==="error"){
        feedback.style.backgroundColor=`red`;
    }
    feedback.textContent=feed;

    setTimeout(function(){
     timer=feedback.style.display="none";
    },3000)
}

function clearcart(){
 mycart=[];
wishlist.innerHTML="";
document.getElementById("price").textContent=`Rs.0`;
}

