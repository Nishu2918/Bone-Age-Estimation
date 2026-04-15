import React, { useRef } from "react";
import { RefreshCw, Download, Share2, AlertCircle } from "lucide-react";
import { toPng } from "html-to-image";

const ResultPage = ({ file, prediction, onReset, gender,confidence }) => {
  const resultRef = useRef(null);

  const handleDownload = () => {
    if (resultRef.current === null) return;

    toPng(resultRef.current, {
      cacheBust: true,
      useCORS: true,
    })
      .then((dataUrl) => {
        const link = document.createElement("a");
        link.download = "bone-age-result.png";
        link.href = dataUrl;
        link.click();
      })
      .catch((err) => {
        console.error("Download failed:", err);
      });
  };

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: "Bone Age Prediction",
          text: `Predicted Bone Age: ${prediction} years\nGender: ${gender}`,
          url: window.location.href,
        });
        alert("Result shared successfully!");
      } catch (err) {
        console.error("Share failed:", err);
      }
    } else {
      alert("Sharing is not supported in this browser.");
    }
  };

  return (
    <div className="max-w-5xl mx-auto space-y-8 pb-16" ref={resultRef}>
      <div className="text-center">
        <h1 className="text-3xl font-bold text-gray-900">Analysis Results</h1>
        <p className="mt-2 text-gray-600">
          AI-powered bone age prediction based on the provided X-ray image
        </p>
      </div>

      <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
        <div className="p-8">
          <div className="flex justify-between items-start">
            <div>
              <h2 className="text-2xl font-bold text-gray-900">
                Bone Age Analysis
              </h2>
              <p className="mt-2 text-gray-600">
                Analysis completed on {new Date().toLocaleDateString()}
              </p>
            </div>
            <div className="flex space-x-4">
              <button
                onClick={onReset}
                className="flex items-center space-x-2 text-blue-600 hover:text-blue-700 transition-colors cursor-pointer"
              >
                <RefreshCw className="h-5 w-5" />
                <span>New Analysis</span>
              </button>
              <button
                onClick={handleDownload}
                className="flex items-center space-x-2 text-gray-600 hover:text-blue-700 transition-colors cursor-pointer"
              >
                <Download className="h-5 w-5" />
                <span>Download</span>
              </button>
              <button
                onClick={handleShare}
                className="flex items-center space-x-2 text-gray-600 hover:text-blue-700 transition-colors cursor-pointer"
              >
                <Share2 className="h-5 w-5" />
                <span>Share</span>
              </button>
            </div>
          </div>

          <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-6">
              <div>
                <h3 className="text-lg font-medium text-gray-900">
                  X-ray Image
                </h3>
                {file && (
                  <div className="mt-4 border rounded-lg overflow-hidden bg-black">
                    <img
                      src={URL.createObjectURL(file)}
                      alt="Uploaded X-ray"
                      className="w-full h-auto"
                      crossOrigin="anonymous"
                    />
                  </div>
                )}
              </div>

              <div className="bg-blue-50 rounded-lg p-4">
                <h4 className="font-medium text-blue-900">Image Details</h4>
                <div className="mt-2 space-y-2 text-sm text-blue-800">
                  <div className="flex justify-between">
                    <span>File name:</span>
                    <span>{file?.name}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Upload date:</span>
                    <span>{new Date().toLocaleDateString()}</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="space-y-6">
              <div>
                <h3 className="text-lg font-medium text-gray-900">
                  AI Prediction
                </h3>
                <div className="mt-4 bg-gray-50 rounded-lg p-6 space-y-4">
                  <div className="text-5xl font-bold text-blue-600">
                    {prediction} years
                  </div>
                  <p className="text-gray-600">Estimated bone age</p>
                  <div className="text-sm text-gray-600">
                    <span className="font-medium text-gray-800">Gender:</span>{" "}
                    {gender == 1 ? "Male" : "Female"}
                  </div>
                </div>
              </div>

              <div>
                <h4 className="font-medium text-gray-900">
                  Analysis Confidence
                </h4>
                <div className="mt-4">
                  <div className="flex justify-between text-sm text-gray-600 mb-2">
                    <span>Confidence Level</span>
                    <span>{confidence}%</span>
                  </div>
                  <div className="h-4 bg-gray-200 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-blue-600 rounded-full"
                      style={{ width: `${confidence}%` }}
                    ></div>
                  </div>
                </div>
              </div>

              <div className="bg-yellow-50 rounded-lg p-4">
                <div className="flex items-start space-x-3">
                  <AlertCircle className="h-5 w-5 text-yellow-700 mt-0.5" />
                  <div>
                    <h4 className="font-medium text-yellow-900">
                      Important Note
                    </h4>
                    <p className="mt-1 text-sm text-yellow-800">
                      This AI prediction should be used as a supporting tool and
                      not as a replacement for professional medical evaluation.
                    </p>
                  </div>
                </div>
              </div>

              <div className="border rounded-lg p-4">
                <h4 className="font-medium text-gray-900 mb-3">
                  Additional Metrics
                </h4>
                <div className="space-y-3 text-sm">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Standard Deviation</span>
                    <span className="font-medium text-gray-900">
                      ±0.5 years
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Processing Time</span>
                    <span className="font-medium text-gray-900">
                      1.2 seconds
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Model Version</span>
                    <span className="font-medium text-gray-900">v2.1.0</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ResultPage;
