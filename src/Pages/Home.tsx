import axios from "axios";
import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { HiOutlineCurrencyDollar } from "react-icons/hi2";
// import { motion } from "motion/react";

const Home = () => {
  const [data, setData] = useState<Product[]>([]);
  const navigate = useNavigate();
  console.log(navigate);

  interface Product {
    id: number;
    title: string;
    description: string;
    price: number;
    thumbnail: string;
  }

  interface ProductResponse {
    products: Product[];
  }

  const fetchData = async () => {
    return axios
      .get<ProductResponse>("https://dummyjson.com/products?limit=100")
      .then((res) => {
        console.log(res.data.products);
        setData(res.data.products);
      })
      .catch((err) => {
        console.log(err);
      });
  };

  useEffect(() => {
    fetchData();
  }, []);

  return (
    <div>
      <div className="grid grid-cols-1 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 p-5">
        {data.map((obj) => {
          return (
            <div
              //    whileHover={{ scale: 1.02 }}
              // whileTap={{ scale: 0.8 }}
              key={obj.id}
              className="bg-slate-200 flex flex-col justify-evenly rounded-2xl p-5"
            >
              <img
                src={obj.thumbnail}
                alt={obj.title}
                className="object-cover h-60"
              />
              <h2 className="text-2xl font-bold text-center">{obj.title}</h2>
              <p className="text-justify py-4">{obj.description}</p>

              <div className="flex items-center gap-2">
                <HiOutlineCurrencyDollar className="text-green-500 text-3xl" />
                <div>
                  <p className="text-2xl">{obj.price}</p>
                </div>
              </div>

              <div className="flex justify-center items-center py-2">
                {/* <Link
                  to={"#"}
                  className="bg-blue-500 px-4 py-3 text-white rounded-2xl cursor-pointer"
                >
                  View Detailes
                </Link> */}
                <div
                //     whileHover={{ scale: 1.02 }}
                // whileTap={{ scale: 0.8 }}
                >
                  <button
                    onClick={() => navigate("/view", { state: obj })}
                    type="submit"
                    className=" bg-blue-500 px-4 py-3  text-white font-medium rounded-2xl flex justify-center cursor-pointer"
                  >
                    View Detailes
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Home;
