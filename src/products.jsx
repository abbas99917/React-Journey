const products = [
  { 
    id: 1, name: "Laptop", price: 50000,stock: 33 
},
  {
     id: 2, name: "Mobile", price: 30000,stock: 33 

  },
  {
     id: 3, name: "Keyboard", price: 6000,stock: 9 
    }
];




function Products() {
  return (
   <>
   {products.map((item)=>(
      <div key={item.id} className="bg-green-950 mt-3 w-50 p-3 justify-center  text-white flex gap-3 items-center" >
          <h1>{item.name}</h1>
          <p>{item.price}</p>
          <p>{item.stock >=10 ? "Instock" : "outOfStock"}</p>
    </div>
   ))}
   </>
  )
}

export default Products;