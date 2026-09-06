import AllDestinations from "../components/AllDestinations/AllDestinations";

const Offers = () => {
  return (
    <AllDestinations
      apiUrl="https://tfg-backend-production-78e0.up.railway.app/api/general/getDiscountTrips"
      showDiscount={true}
      showButton={false}
    />
  );
};

export default Offers;
