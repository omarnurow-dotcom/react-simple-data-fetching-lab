import React, { useState, useEffect } from "react";

function App() {
  const [dogImage, setDogImage] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchDogImage = () => {
    setIsLoading(true);
    setError(null);
    fetch("https://dog.ceo/api/breeds/image/random")
      .then((response) => {
        if (!response.ok) {
          throw new Error("Failed to fetch dog image");
        }
        return response.json();
      })
      .then((data) => {
        setDogImage(data.message); // API gives the image in 'message'
        setIsLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setIsLoading(false);
      });
  };

  useEffect(() => {
    // Fetch data when the component first mounts
    fetchDogImage();
  }, []); // Empty array = run only once when component mounts

  return (
    <div>
      <h1>🐶 Random Dog Viewer</h1>
      <button onClick={fetchDogImage} disabled={isLoading}>
        {isLoading ? "Loading..." : "Get New Dog"}
      </button>
      {error && <p style={{ color: "red" }}>Error: {error}</p>}
      {isLoading ? (
        <p>Loading...</p>
      ) : (
        dogImage && <img src={dogImage} alt="A Random Dog" width="400" />
      )}
    </div>
  );
}

export default App;

