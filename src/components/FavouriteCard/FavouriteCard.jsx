import React from "react";
import {
  Badge,
  Card,
  CardBody,
  CardHeader,
  Image,
  ListGroup,
} from "react-bootstrap";
import { useSelector } from "react-redux";

const FavouriteCard = ({coins}) => {
  const favourites = useSelector((state) => state.favourite.list);

  return (
    <Card className="sticky-top shadow-sm border-0" style={{ top: "20px" , borderRadius: "10px"}}>
      <CardHeader className="bg-warning text-dark">
        <h4 className="mb-0"> ⭐Your Favourites</h4>
      </CardHeader>
      <CardBody>
        {favourites.length === 0 ? (
          <h4>You have no favourites</h4>
        ) : (
          <ListGroup variant="flush" className="border-0">
            {favourites.map((fav) => {
              const coin = coins.find((c) => c.id === fav);

              return coin ? (
                <ListGroup.Item className="border-0 px-0 d-flex justify-content-between align-items-center">
                  <div className="d-flex align-items-center">
                    <Image
                      src={coin.image}
                      alt="img"
                      width={24}
                      height={24}
                      className="me-2"
                      rounded
                    />
                    <span className="fw-medium"> {coin.name} </span>
                  </div>
                  <Badge className="bg-success"> {coin.current_price} </Badge>
                </ListGroup.Item>
              ) : null;
            })}
          </ListGroup>
        )}
      </CardBody>
    </Card>
  );
};

export default FavouriteCard;
