import { User } from "../models/user.js";

const getUserFn = async (req, res) => {
  try {
    //1) using logical operator
    // const users = await User.find({age:{$eq:25}});

    //2 using comparison operator
    // const users = await User.find({
    //   $and:[{city:{$eq:"Delhi"}},{salary:{$gte:50000}}]
    // })

    // this is the simple aggregator where we just add the data
    // const users = await User.aggregate([
    //   {
    //     $lookup:{
    //           from: "orders",          // name of the orders collection
    // localField: "name",      // field from users
    // foreignField: "userName", // field from orders
    // as: "userOrders"         // name for joined data
    //     }
    //   }
    // ])

    const users = await User.aggregate([
      {
        $lookup: {
          from: "orders",
          let: { userName: "$name" }, // pass user name
          pipeline: [
            {
              $match: {
                $expr: {
                  $and: [
                    { $eq: ["$userName", "$$userName"] }, // match user
                    { $eq: ["$status", "Pending"] }, // match only pending orders
                  ],
                },
              },
            },
          ],
          as: "OrderData",
        },
      },
    ]);

    if (users.length > 0) {
      res.status(200).send({
        data: users,
        message: "Data retrieved successfully",
      });
    } else {
      res.status(404).send({
        message: "No Data Found",
      });
    }
  } catch (err) {
    console.log(err);
  }
};

export default getUserFn;
