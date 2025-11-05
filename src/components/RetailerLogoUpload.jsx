import React, { useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";

const RetailerLogoUpload = () => {
  const [image, setImage] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleUpload = async (e) => {
    e.preventDefault();
    if (!image) {
      toast.error("Please select an image to upload");
      return;
    }

    try {
      setIsLoading(true);
      const token = localStorage.getItem("accessToken");
      const retailerEmail =
        JSON.parse(localStorage.getItem("userData"))?.companyEmail || "retailer@test.com";

      const formData = new FormData();
      formData.append("image", image);
      formData.append("retailer_email", retailerEmail);

      const res = await axios.post(
        "https://logicx.premierlam.com/api/retailer-company-logo-upload",
        formData,
        {
          headers: {
            authorization: token,
            "Content-Type": "multipart/form-data",
          },
        }
      );

      if (res.data) {
        console.log(res.data)
        window.dispatchEvent(new Event("retailerLogoUpdated"));
        toast.success("Logo uploaded successfully!");
        setImage(null);
      }
    } catch (err) {
      console.error("Upload error:", err);
      toast.error("Failed to upload logo");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="mt-10 border-t pt-6">
      <h2 className="text-lg font-semibold text-gray-800 mb-4">
        Retailer: Update Company Logo
      </h2>
      <form onSubmit={handleUpload} className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Upload Logo
          </label>
          <input
            type="file"
            accept="image/*"
            onChange={(e) => setImage(e.target.files[0])}
            className="block w-full text-sm text-gray-700 border border-gray-300 rounded-lg p-2"
          />
        </div>

        <button
          type="submit"
          disabled={isLoading}
          className={`px-6 py-2 rounded-lg text-white transition-colors ${
            isLoading
              ? "bg-gray-400 cursor-not-allowed"
              : "bg-orange-500 hover:bg-orange-600"
          }`}
        >
          {isLoading ? "Uploading..." : "Upload"}
        </button>
      </form>
    </div>
  );
};

export default RetailerLogoUpload;
