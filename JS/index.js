var productNameInput = document.getElementById("productNameInput");
var productPriceInput = document.getElementById("productPriceInput");
var productCategoryInput = document.getElementById("productCategoryInput");
var productDescInput = document.getElementById("productDescInput");

var productList = [];

if(localStorage.getItem("productContainer"))
{
 productList=   JSON.parse(localStorage.getItem("productContainer"))
displayData()
}



function addProduct() {
  var product = {
    name: productNameInput.value,
    price: productPriceInput.value,
    category: productCategoryInput.value,
    desc: productDescInput.value,
  };

  productList.push(product)
  localStorage.setItem("productContainer",JSON.stringify (productList)  )
   displayData()
  clearInput();
 

  console.log(productList);

}

function clearInput() {
  productNameInput.value = null;
  productPriceInput.value = null;
  productCategoryInput.value = null;
  productDescInput.value = null;
}


function displayData(){
var cartona=``

for(var i=0;i<productList.length;i++)
{
    cartona+=`

      <tr>
                        <td>${[i]}</td>
                        <td>${productList[i].name}</td>
                        <td>${productList[i].price}</td>
                        <td>${productList[i].category}</td>
                        <td>${productList[i].desc}</td>
                        <td>
                            <button class="btn btn-outline-warning">Update</button>
                        </td>
                        <td>
                            <button onclick="clearData(${i})" class="btn btn-outline-danger">Delete</button>
                        </td>
                    </tr>
    
    `
}
document.getElementById("tBody").innerHTML=cartona

}


function clearData(index){
   productList.splice(index,1)
    localStorage.setItem("productContainer",JSON.stringify (productList)  )
   displayData()
}