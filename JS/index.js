var productNameInput = document.getElementById("productNameInput");
var productPriceInput = document.getElementById("productPriceInput");
var productCategoryInput = document.getElementById("productCategoryInput");
var productDescInput = document.getElementById("productDescInput");
var searchInput=document.getElementById("searchInput");
var productList = [];
var currentIndex=0;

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


// function displayData(){
// var cartona=``

// for(var i=0;i<productList.length;i++)
// {
//     cartona+=`

//       <tr>
//                         <td>${[i]}</td>
//                         <td>${productList[i].name}</td>
//                         <td>${productList[i].price}</td>
//                         <td>${productList[i].category}</td>
//                         <td>${productList[i].desc}</td>
//                         <td>
//                             <button class="btn btn-outline-warning">Update</button>
//                         </td>
//                         <td>
//                             <button onclick="clearData(${i})" class="btn btn-outline-danger">Delete</button>
//                         </td>
//                     </tr>
    
//     `
// }
// document.getElementById("tBody").innerHTML=cartona

// }


function displayData(){
  var term=searchInput.value;

var cartona=""
for(var i=0;i<productList.length;i++)
{
  if(productList[i].name.toLowerCase().includes(term.toLowerCase()))
    cartona+=`

      <tr>
                        <td>${[i]}</td>
                        <td>${productList[i].name}</td>
                        <td>${productList[i].price}</td>
                        <td>${productList[i].category}</td>
                        <td>${productList[i].desc}</td>
                        <td>
                            <button onclick="setUpdateINfo(${i})" class="btn btn-outline-warning">Update</button>
                        </td>
                        <td>
                            <button onclick="clearData(${i})" class="btn btn-outline-danger">Delete</button>
                        </td>
                    </tr>
    
    `
}
document.getElementById("tBody").innerHTML=cartona;
}


function clearData(index){
   productList.splice(index,1)
    localStorage.setItem("productContainer",JSON.stringify (productList)  )
   displayData()
}
var btnAdd=document.getElementById("addBtn")
var btnUpdate=document.getElementById("updateBtn")
function setUpdateINfo(index){
  currentIndex=index;
  productDescInput.value=productList[index].desc

  productCategoryInput.value=productList[index].category
  productPriceInput.value=productList[index].price
  productNameInput.value=productList[index].name
  
btnAdd.classList.add("d-none")



}

function updateProduct(index){

  var product = {
    name: productNameInput.value,
    price: productPriceInput.value,
    category: productCategoryInput.value,
    desc: productDescInput.value,
  };
  

   productList.splice(currentIndex,1,product)
 btnUpdate.classList.add("d-none")
 btnAdd.classList.remove("d-none")

   displayData()
  clearInput();
   localStorage.setItem("productContainer",JSON.stringify (productList)  )
}