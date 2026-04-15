import React, { useState, useCallback } from "react";
import { Upload, FileImage, AlertCircle } from "lucide-react";

const UploadPage = ({ onFileSelect,error }) => {
  const [isDragging, setIsDragging] = useState(false);
  const [localerror, setLocalError] = useState("");
  const [gender, setGender] = useState("");

  const handleDrag = useCallback((e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setIsDragging(true);
    } else if (e.type === "dragleave") {
      setIsDragging(false);
    }
  }, []);

  const handleDrop = useCallback(
    (e) => {
      e.preventDefault();
      e.stopPropagation();
      setIsDragging(false);

      const files = Array.from(e.dataTransfer.files);
      const file = files[0];

      if (!file.type.startsWith("image/")) {
        setLocalError("Please upload an image file");
        return;
      }
      if (file.size > 10 * 1024 * 1024) {
        setLocalError("File size must be less than 10MB");
        return;
      }
      if (!gender) {
        setLocalError("Please select gender");
        return;
      }

       setLocalError(null);
      onFileSelect(file, gender);
    },
    [onFileSelect, gender]
  );

  const handleFileInput = (e) => {
    const file = e.target.files[0];

    if (!file.type.startsWith("image/")) {
       setLocalError("Please upload an image file");
      return;
    }
    if (file.size > 10 * 1024 * 1024) {
      setLocalError("File size must be less than 10MB");
      return;
    }
    if (!gender) {
       setLocalError("Please select gender");
      return;
    }

     setLocalError(null);
    onFileSelect(file, gender);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8 pb-16">
      <div className="text-center space-y-4">
        <h1 className="text-3xl font-bold text-gray-900">Upload X-ray Image</h1>
        <p className="text-gray-600">
          Upload a hand and wrist X-ray image for bone age analysis
        </p>
      </div>

      <div className="bg-white p-8 rounded-2xl shadow-sm">
        {/* Gender Input */}
        <div className="mb-8">
          <label className="block text-gray-700 font-medium mb-2">
            Select Gender
          </label>
          <div className="flex items-center space-x-6 text-sm text-gray-700">
            <label className="flex items-center space-x-2">
              <input
                type="radio"
                name="gender"
                value="1"
                checked={gender === "1"}
                onChange={(e) => setGender(e.target.value)}
              />
              <span>Male</span>
            </label>
            <label className="flex items-center space-x-2">
              <input
                type="radio"
                name="gender"
                value="0"
                checked={gender === "0"}
                onChange={(e) => setGender(e.target.value)}
              />
              <span>Female</span>
            </label>
          </div>
        </div>

        {/* Upload Box */}
        <div
          className={`border-2 border-dashed rounded-lg p-12 text-center transition-all duration-200 ${
            isDragging
              ? "border-blue-500 bg-blue-50"
              : "border-gray-300 hover:border-blue-400"
          }`}
          onDragEnter={handleDrag}
          onDragLeave={handleDrag}
          onDragOver={handleDrag}
          onDrop={handleDrop}
        >
          <Upload className="mx-auto h-16 w-16 text-gray-400" />
          <h2 className="mt-4 text-xl font-medium text-gray-700">
            Upload X-ray Image
          </h2>
          <p className="mt-2 text-gray-500">
            Drag and drop your file here, or click to select
          </p>
          <input
            type="file"
            onChange={handleFileInput}
            accept="image/*"
            className="hidden"
            id="file-upload"
          />
          <label
            htmlFor="file-upload"
            className="mt-6 inline-flex items-center px-6 py-3 border border-transparent text-base font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700 cursor-pointer transition-colors"
          >
            <FileImage className="h-5 w-5 mr-2" />
            Select File
          </label>

           {(localerror || error) && (
            <div className="mt-4 flex items-center justify-center text-red-600">
              <AlertCircle className="h-5 w-5 mr-2" />
              <span>{localerror || error}</span>
            </div>
          )}
        </div>

        {/* Requirements */}
        <div className="mt-8 border-t pt-6">
          <h3 className="text-lg font-medium text-gray-900 mb-4">
            Requirements
          </h3>
          <ul className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-gray-600">
            <li className="flex items-center space-x-2">
              <span className="h-2 w-2 bg-blue-600 rounded-full"></span>
              <span>Hand and wrist X-ray images only</span>
            </li>
            <li className="flex items-center space-x-2">
              <span className="h-2 w-2 bg-blue-600 rounded-full"></span>
              <span>Maximum file size: 10MB</span>
            </li>
            <li className="flex items-center space-x-2">
              <span className="h-2 w-2 bg-blue-600 rounded-full"></span>
              <span>Supported formats: JPEG, PNG</span>
            </li>
            <li className="flex items-center space-x-2">
              <span className="h-2 w-2 bg-blue-600 rounded-full"></span>
              <span>Clear, high-resolution images</span>
            </li>
          </ul>
        </div>
      </div>

      {/* Pro Tips */}
      <div className="bg-blue-50 rounded-xl p-6">
        <h3 className="text-lg font-medium text-blue-900 mb-2">Pro Tips</h3>
        <ul className="space-y-2 text-blue-800">
          <li className="flex items-start space-x-2">
            <span className="text-xl leading-none">•</span>
            <span>
              Ensure proper positioning of hand and wrist in the X-ray
            </span>
          </li>
          <li className="flex items-start space-x-2">
            <span className="text-xl leading-none">•</span>
            <span>Avoid blurry or overexposed images for best results</span>
          </li>
          <li className="flex items-start space-x-2">
            <span className="text-xl leading-none">•</span>
            <span>Include all fingers and wrist bones in the frame</span>
          </li>
        </ul>
      </div>
    </div>
  );
};

export default UploadPage;
