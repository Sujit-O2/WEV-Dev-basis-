let price=[250,645,300,900,50];
for(let i=0;i<price.length;i++){
    price[i]=price[i]-(price[i]*10/100);
}
for(i of price){
    console.log(i);
}