let dinkSize = "Medium";
let drinkPrice;


switch(drinkPrice){
    case `Small`:
       drinkPrice = 300;
       break;
    case `Medium`:
        drinkPrice = 400;
        break;

    case `Large`:
        drinkPrice = 500;
    default :
      drinkPrice = 0;
      console.log(`Invalid Choice try Again`);
}

if (drinkPrice > 0){
    console.log(`A ${drinkSize} drink costs ${drinkPrice}`);
}else {
    console.log(`Please select a valid size (Small , Medium , Large).`);
}