import FavouriteCard from "../components/FavouriteCard";
import SearchSpot from "../components/SearchSpot";
import TopSpotCard from "../components/TopSpotCard";
import { useAuth } from "../context/AuthContext";

const Dashboard = () => {
  const { usuario } = useAuth();
  console.log("Usuario en MotraDatos:", usuario);

  return (
    <div>
      <SearchSpot />
      <TopSpotCard />
      <hr className="my-10 border-t border-gray-300 w-9/12 mx-auto" />
      <FavouriteCard />
    </div>
  );
};

export default Dashboard;
