import React from "react";

const Home = () => {
  return (
    <>
      <style>
        {`
          .fade-in {
            animation: fadeIn 1s ease-in-out;
          }

          .slide-in {
            animation: slideIn 1.2s ease-in-out;
          }

          @keyframes fadeIn {
            from {
              opacity: 0;
              transform: translateY(-20px);
            }
            to {
              opacity: 1;
              transform: translateY(0);
            }
          }

          @keyframes slideIn {
            from {
              opacity: 0;
              transform: translateX(-30px);
            }
            to {
              opacity: 1;
              transform: translateX(0);
            }
          }
        `}
      </style>

      <div className="container text-center mt-5">
        <h1 className="fade-in text-danger fw-bold">
          Welcome to Saptashrungi Tours and Travels
        </h1>
        <p className="slide-in text-secondary fs-5">
          We are not on social media yet, but stay tuned for updates!
        </p>
      </div>
    </>
  );
};

export default Home;
