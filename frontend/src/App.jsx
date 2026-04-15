import React, { useState } from "react";
import NavBar from "./components/Navbar";
import HomePage from "./pages/HomePage";
import UploadPage from "./pages/UploadPage";
import ResultPage from "./pages/ResultPage";
import AboutPage from "./pages/AboutPage";

function App() {
  const [currentPage, setCurrentPage] = useState("home");
  const [selectedFile, setSelectedFile] = useState(null);
  const [prediction, setPrediction] = useState(null);
  const [gender, setGender] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null); // NEW
  const [confidence,setConfidence] = useState(null); // NEW

  const handleFileSelect = (file, selectedGender) => {
    setSelectedFile(file);
    setGender(selectedGender);
    setIsLoading(true);
    setError(null);
    setConfidence(null);// Clear previous error

    const formData = new FormData();
    formData.append("image", file);
    formData.append("gender", selectedGender);

    fetch("http://127.0.0.1:5000/predict", {
      method: "POST",
      body: formData,
    })
      .then((response) => response.json())
      .then((data) => {
        if (data.age === "No" || data.age === "Error") {
          // Non-Xray image uploaded
          setError("Invalid X-ray image. Please upload a valid hand/wrist X-ray.");
          setPrediction(null);
          setIsLoading(false);
        } else {
          // Valid Xray image
          setPrediction(data.age);
          setIsLoading(false);
          setConfidence(data.confidence); // NEW
          setCurrentPage("result");
        }
      })
      .catch((error) => {
        console.error("Prediction error:", error);
        setError("Something went wrong. Please try again.");
        setIsLoading(false);
      });
  };

  const handleReset = () => {
    setSelectedFile(null);
    setPrediction(null);
    setGender(null);
    setError(null);
    setCurrentPage("upload");
  };

  const renderPage = () => {
    switch (currentPage) {
      case "home":
        return <HomePage onNavigate={() => setCurrentPage("upload")} />;

      case "upload":
        return isLoading ? (
          <div className="text-center text-xl font-semibold text-blue-500">
            Predicting age, please wait...
          </div>
        ) : (
          <UploadPage onFileSelect={handleFileSelect} error={error} />
        );

      case "result":
        return (
          <ResultPage
            file={selectedFile}
            prediction={prediction}
            gender={gender}
            confidence={confidence} // NEW
            onReset={handleReset}
          />
        );

      case "about":
        return <AboutPage />;

      default:
        return <HomePage onNavigate={() => setCurrentPage("upload")} />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <NavBar currentPage={currentPage} onNavigate={setCurrentPage} />
      <div className="overflow-y-auto">
        <main className="container mx-auto px-4 py-8">{renderPage()}</main>
      </div>
    </div>
  );
}

export default App;
