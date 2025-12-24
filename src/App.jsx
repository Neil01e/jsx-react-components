import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import { Card } from "react-bootstrap";
import "bootstrap/dist/css/bootstrap.min.css";

import Name from "./components/Name";
import Price from "./components/Price";
import Description from "./components/Description";
import Image from "./components/Image";
import "./App.css";

const firstName = "You";
function App() {
  const hasName = firstName && firstName.trim().length > 0;

  return (
    <div className="app">
      <Card className="card">
        <Image />
        <Card.Body className="card-body">
          <Name />
          <Price />
          <Description />
        </Card.Body>
      </Card>

      <div className="greeting">
        <h2>{hasName ? `Hello, ${firstName}!` : "Hello, there!"}</h2>
        {hasName && (
          <img
            src="https://i.pinimg.com/736x/a9/81/4b/a9814bca1a16599708c94a6f6312fea8.jpg"
            alt="Greeting"
            className="greeting-image"
          />
        )}
      </div>
    </div>
  );
}

export default App;
