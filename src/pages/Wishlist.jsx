import { useContext } from "react";
import { MyContext } from "../context/MyContext";

const Wishlist = () => {
  const { wishlist } = useContext(MyContext);

  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold">
        My Wishlist
      </h1>

      {wishlist.map((item) => (
        <div key={item.id}>
          {item.title}
        </div>
      ))}
    </div>
  );
};

export default Wishlist;