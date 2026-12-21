const mongoose = require("mongoose");
  const {Schema} = mongoose;

   main()
   .then(()=>{console.log("Connection Successfull")})
   .catch((err)=>{console.log(err);});
        
  async function main(){
     await  mongoose.connect("mongodb://127.0.0.1:27017/relationDemo");
  }      

     const CustomerSchema = new Schema({
      name:String,
      orders : [{
         type: mongoose.Schema.Types.ObjectId,
         ref: "Order"
        }
      ],
   });
        

   const Customer = mongoose.model("Customer",CustomerSchema);

   const OrderSchema = new Schema({
    item: String,
    price: Number,
   });




      const Order = mongoose.model("Order",OrderSchema);

   const addOrders = async() =>{
        let res = await Order.insertMany([
            {item:"Choclate",price:10},
            {item:"Lado",price:15},
            {item:"Samosa",price:20}
         ]);
          console.log(res);
   };


   addOrders();



//  const addCustomer = async() =>{
//          let cust1 = new Customer ({
//             name:"Ganesh Machale"
//          });

//            let order1 = await Order.findOne({item:"Choclate"});
//            let order2 = await Order.findOne({item:"Lado"});

//             cust1.orders.push(order1);
//             cust1.orders.push(order2);

//         let res = await cust1.save();
//         console.log(res);
//     }
//      addCustomer();

          
                                                //  implementation of populate //

 const findCustomer = async() =>{
   let result = await Customer.find({}).populate("orders");
    console.log(result);
 } 

   findCustomer();

//    deleteOrders = async()=>{
//     let res = await Order.deleteMany({});
//     console.log(res);
//    }
// deleteOrders();