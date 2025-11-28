// import react from "react";
// import "./ExploreMenu.css";
// import { menu_list } from "../../assets/assets";

// const ExploreMenu = ({ category, setCategory }) => {
//   return (
//     <div className="explore-menu" id="explore-menu">
//       <h1>Explore our menu</h1>
//       <p className="explore-menu-text">
//         Choose from a diverse menu featuring a delectable array of dishes. our
//         mission is to satisfy your cravings and elevate your dining experience,
//         one delicious meal at a time.{" "}
//       </p>
//       <div className="explore-menu-list">
//         {menu_list.map((item, index) => {
//           return (
//             <div
//               onClick={() =>
//                 setCategory((prev) =>
//                   prev === item.menu_name ? "ALL" : item.menu_name
//                 )
//               }
//               key={index}
//               className="explore-menu-list-item"
//             >
//               <img
//                 className={category === item.menu_name ? "active" : ""}
//                 src={item.menu_image}
//               ></img>
//               <p>{item.menu_name}</p>
//             </div>
//           );
//         })}
//       </div>
//       <hr />
//     </div>
//   );
// };
// export default ExploreMenu;

import "./ExploreMenu.css";
import { menu_list } from "../../assets/assets";

const ExploreMenu = ({ category, setCategory }) => {
  return (
    <div className="explore-menu" id="explore-menu">
      <h1>Explore our menu</h1>
      <p className="explore-menu-text">
        Choose from a diverse menu featuring a delectable array of dishes. Our
        mission is to satisfy your cravings and elevate your dining experience,
        one delicious meal at a time.
      </p>

      {/* Animated Slider */}
      <div
        className="slider"
        style={{
          "--width": "120px",
          "--height": "140px",
          "--quantity": menu_list.length,
        }}
      >
        <div className="list">
          {menu_list.map((item, index) => (
            <div
              key={index}
              className="item"
              style={{ "--position": index + 1 }}
              onClick={() =>
                setCategory((prev) =>
                  prev === item.menu_name ? "ALL" : item.menu_name
                )
              }
            >
              <img
                src={item.menu_image}
                alt={item.menu_name}
                className={category === item.menu_name ? "active" : ""}
              />
              <p className="item-name">{item.menu_name}</p>
            </div>
          ))}
        </div>
      </div>

      <hr className="explore-menu-hr" />
    </div>
  );
};

export default ExploreMenu;
