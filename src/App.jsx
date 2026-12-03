
// child componenet 
// props concept with destructuring

function Products({name,price,stock}){
  return (
    <>
     <div className="w-50 p-4  bg-white text-black rounded-xl shadow">
      <h1>Name: {name}</h1>
      <p>Price: {price > 50000 ? "Expensive" : price > 10000 ? "Affordable" : "Budget Friendly"}</p>
      <p>Stock:   {stock > 10 ? "Available" : stock > 0 ? "Low Stock": "Out of Stock"}</p>
      <button className="p-1 mt-1 bg-blue-600 text-white rounded-sm">View Details</button>
    </div>
  </>
  )
}



// parent component
function App() {
  return (
    <div className="flex gap-3 bg-blue-950 p-6 shadow-2xl justify-center">
      <Products name="Laptop" price={500000} stock={40} />
      <Products name="Mobile" price={10000} stock={5} />
      <Products name="Tablet" price={9000} stock={0} />
    </div>

 


   
   
  
  );
}

export default App;
