import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { getAllPlaces } from "../API/parkPlaceApi";
import echo from "../echo";
import "../styles/Places.css";

function Places() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [places, setPlaces] = useState([]);

  useEffect(() => {
    const fetchPlaces = async () => {
      try {
        const res = await getAllPlaces();

        const filteredPlaces = res.data.data.filter(
          (place) => place.parking_id == id
        );

        setPlaces(filteredPlaces);

        filteredPlaces.forEach((place) => {
          echo
            .channel(`parking.place.${place.id}`)
            .listen("ParkingPlaceUpdated", (e) => {
              setPlaces((prev) =>
                prev.map((p) =>
                  p.id === e.place.id ? e.place : p
                )
              );
            });
        });

      } catch (err) {
        console.log(err);
      }
    };

    fetchPlaces();

    return () => {
      places.forEach((place) => {
        echo.leave(`parking.place.${place.id}`);
      });
    };
  }, [id]);

  return (
    <div className="places-page">
      <div className="places-header">
        <h1>Places du Parking #{id}</h1>

        <button onClick={() => navigate("/parks")}>
          Retour
        </button>
      </div>

      <div className="places-table-wrapper">
        <table className="places-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Numero</th>
              <th>Status</th>
              <th>Parking ID</th>
            </tr>
          </thead>

          <tbody>
            {places.length > 0 ? (
              places.map((place) => (
                <tr key={place.id}>
                  <td>{place.id}</td>
                  <td>{place.number}</td>
                  <td>
                    <span
                      className={
                        place.status === "free"
                          ? "status free"
                          : "status occupied"
                      }
                    >
                      {place.status}
                    </span>
                  </td>
                  <td>{place.parking_id}</td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="4">Aucune place trouvée</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default Places;