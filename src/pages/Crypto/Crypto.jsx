import React from 'react'
import { Button, Col, Container, Row } from 'react-bootstrap';
import { useDispatch, useSelector } from 'react-redux';
import CryptoCard from '../../components/CryptoCard/CryptoCard';
import FavouriteCard from '../../components/FavouriteCard/FavouriteCard';
import { useEffect } from 'react';
import { clearCrypto, fetchCrypto } from '../../redux/feature/crypto/cryptoSlice';
import Cookies from 'js-cookie';

function Crypto({setLogin}) {
const dispatch = useDispatch();
  const { coin, status, error } = useSelector((state) => state.crypto);

  const userEmail = localStorage.getItem("email");
  console.log("userEmail", userEmail);

  const logout = () => {
    localStorage.clear("login");
    Cookies.remove("token");
    setLogin(false);
  }

  useEffect(() => {
    dispatch(fetchCrypto());
  }, [dispatch]);
  console.log("coin", coin);

  return (
    <>
      <Container>
        <Row className="mb-4">
          <Col>
          <h4> Welcome, {userEmail}</h4>
            <h1 className="display-4 text-center mb-4">Crypto price tracker</h1>
            <div className="d-flex justify-content-center gap-3 mb-4">
              <Button onClick={()=>dispatch(fetchCrypto())} variant="primary">Refresh</Button>
              <Button onClick={()=>dispatch(clearCrypto())} variant="secondary">Clear</Button>
              <Button onClick={logout} variant='danger'>Log out</Button>
            </div>
          </Col>
        </Row>
        <Row>
          {status === "failed" ? (
            <h1>{error}</h1>
          ) : (
            <Row>
              <Col lg={8}>
                <CryptoCard status={status} coins={coin} />
              </Col>
              <Col lg={4}>
                <FavouriteCard coins={coin} />
              </Col>
            </Row>
          )}
        </Row>
      </Container>
    </>
  );

}

export default Crypto