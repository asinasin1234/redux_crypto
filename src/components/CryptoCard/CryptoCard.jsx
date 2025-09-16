import React from "react";
import {
  Badge,
  Button,
  Card,
  CardBody,
  CardHeader,
  Image,
  ListGroup,
} from "react-bootstrap";
import { useDispatch, useSelector } from "react-redux";
import {
  addFavourite,
  removeFavourite,
} from "../../redux/feature/favourite/favouriteSlice";

function CryptoCard({ coins, status }) {
  const favourite = useSelector((state) => state.favourite.list);
  const dispatch = useDispatch();

  return (
    <Card>
      <CardHeader>
        <h3>💹 Currencies</h3>
      </CardHeader>
      <CardBody>
        {status === "loading" ? (
          <h1>Loading</h1>
        ) : (
          <ListGroup>
            {coins.map((coin) => (
              <ListGroup.Item
                key={coin.id}
                className="d-flex justify-content-between align-items-center"
              >
                <div className="d-flex align-items-center">
                  <Image
                    src={coin.image}
                    alt="img"
                    width={24}
                    height={24}
                    className="me-2"
                    rounded
                  />
                  <span className="fw-medium">{coin.name}</span>
                </div>

                <Badge className="bg-success">{coin.current_price}</Badge>
                {favourite.includes(coin.id) ? (
                  <Button
                    onClick={() => dispatch(removeFavourite(coin.id))}
                    variant="primary"
                  >
                    remove
                  </Button>
                ) : (
                  <Button
                    onClick={() => dispatch(addFavourite(coin.id))}
                    variant="primary"
                  >
                    Add Favourite
                  </Button>
                )}
              </ListGroup.Item>
            ))}
          </ListGroup>
        )}
      </CardBody>
    </Card>
  );
}

export default CryptoCard;
