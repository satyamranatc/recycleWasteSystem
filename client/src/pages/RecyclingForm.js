import React, { useState } from "react";
import "./RecyclingForm.css";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";

export default function RecyclingForm() {
  const navigate = useNavigate();
  const [selectedType, setSelectedType] = useState("");
  const [quantity, setQuantity] = useState("");
  const [address, setAddress] = useState("");
  const [latitude, setLatitude] = useState(null);
  const [longitude, setLongitude] = useState(null);
  const [pickupDate, setPickupDate] = useState("");
  const [notes, setNotes] = useState("");
  const [image, setImage] = useState(null);
  const [isGettingLocation, setIsGettingLocation] = useState(false);

  const wasteTypes = [
    { id: "plastic", label: "Plastic", desc: "Bottles, containers", icon: "🗑️" },
    { id: "paper", label: "Paper", desc: "Newspapers, cardboard", icon: "📄" },
    { id: "metal", label: "Metal", desc: "Cans, aluminum", icon: "🔩" },
    { id: "ewaste", label: "E-Waste", desc: "Electronics, batteries", icon: "⚡" }
  ];

  const handleImageUpload = (e) => {
    setImage(e.target.files[0]);
  };

  // Get current location from browser and convert to address
  const getCurrentLocation = () => {
    if (!navigator.geolocation) {
      alert("❌ Geolocation is not supported by your browser");
      return;
    }

    setIsGettingLocation(true);

    navigator.geolocation.getCurrentPosition(
      async (position) => {
        const { latitude, longitude } = position.coords;

        // Store the exact coordinates
        setLatitude(latitude);
        setLongitude(longitude);

        try {
          // Use OpenStreetMap Nominatim for reverse geocoding (free, no API key needed)
          // Note: Nominatim requires a User-Agent header and has rate limits (1 req/sec)
          const response = await fetch(
            `https://nominatim.openstreetmap.org/reverse?format=json&lat=${latitude}&lon=${longitude}&zoom=18&addressdetails=1`,
            {
              headers: {
                'User-Agent': 'RecycleWasteApp/1.0' // Required by Nominatim usage policy
              }
            }
          );

          if (!response.ok) {
            throw new Error("Failed to fetch address");
          }

          const data = await response.json();

          if (data && data.display_name) {
            // Format the address nicely
            const formattedAddress = formatAddress(data);
            setAddress(formattedAddress);
            alert(`✅ Location detected!\n📍 Coordinates: ${latitude.toFixed(6)}, ${longitude.toFixed(6)}\n📮 Address filled automatically.`);
          } else {
            throw new Error("Could not determine address");
          }
        } catch (error) {
          console.error("Geocoding error:", error);
          // Fallback: use coordinates if geocoding fails
          setAddress(`${latitude.toFixed(6)}, ${longitude.toFixed(6)}`);
          alert("⚠️ Could not get full address, but exact coordinates are saved.\nYou can edit the address manually if needed.");
        } finally {
          setIsGettingLocation(false);
        }
      },
      (error) => {
        setIsGettingLocation(false);
        let errorMessage = "❌ Could not get your location.\n\n";

        switch (error.code) {
          case error.PERMISSION_DENIED:
            errorMessage += "🔒 Location access was denied.\n\nTo fix this:\n1. Click the location icon in your browser's address bar\n2. Allow location access for this site\n3. Try again";
            break;
          case error.POSITION_UNAVAILABLE:
            errorMessage += "📡 Location information is unavailable.\n\nPlease check:\n• Your device's location services are enabled\n• You have a stable internet connection";
            break;
          case error.TIMEOUT:
            errorMessage += "⏱️ Location request timed out.\n\nPlease try again in a moment.";
            break;
          default:
            errorMessage += "❓ An unknown error occurred.\n\nPlease try again or enter your address manually.";
            break;
        }

        alert(errorMessage);
      },
      {
        enableHighAccuracy: true, // Use GPS for better accuracy
        timeout: 15000, // Increased timeout to 15 seconds
        maximumAge: 0 // Don't use cached position
      }
    );
  };

  // Format address from Nominatim response - Proper street address format
  const formatAddress = (data) => {
    if (!data.address) {
      return data.display_name || "";
    }

    const addr = data.address;
    const parts = [];

    // Build proper street address format
    // 1. Building/House number + Street name (most important)
    if (addr.house_number && addr.road) {
      parts.push(`${addr.house_number}, ${addr.road}`);
    } else if (addr.road) {
      parts.push(addr.road);
    } else if (addr.pedestrian) {
      parts.push(addr.pedestrian);
    }

    // 2. Area/Neighborhood/Suburb
    if (addr.neighbourhood) {
      parts.push(addr.neighbourhood);
    } else if (addr.suburb) {
      parts.push(addr.suburb);
    } else if (addr.quarter) {
      parts.push(addr.quarter);
    }

    // 3. Landmark or locality (if available)
    if (addr.amenity) {
      parts.push(`Near ${addr.amenity}`);
    }

    // 4. City/Town/Village
    if (addr.city) {
      parts.push(addr.city);
    } else if (addr.town) {
      parts.push(addr.town);
    } else if (addr.village) {
      parts.push(addr.village);
    } else if (addr.municipality) {
      parts.push(addr.municipality);
    }

    // 5. State/Province
    if (addr.state) {
      parts.push(addr.state);
    } else if (addr.state_district) {
      parts.push(addr.state_district);
    }

    // 6. Postal Code
    if (addr.postcode) {
      parts.push(addr.postcode);
    }

    // If we have parts, join them with commas, otherwise use full display_name
    if (parts.length > 0) {
      return parts.join(", ");
    }

    // Fallback to display_name if no structured address
    return data.display_name;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const getUser = () => {
      try {
        const userStr = localStorage.getItem("user");
        if (!userStr || userStr === "undefined" || userStr === "null") return null;
        return JSON.parse(userStr);
      } catch (e) {
        return null;
      }
    };
    const user = getUser();
    if (!user) return alert("❌ You must login first!");

    if (!selectedType) return alert("⚠️ Please select a waste type.");

    const formData = new FormData();
    formData.append("user_id", user.id);
    formData.append("item_type", selectedType);
    formData.append("quantity", quantity);
    formData.append("address", address);
    if (latitude !== null) formData.append("latitude", latitude);
    if (longitude !== null) formData.append("longitude", longitude);
    formData.append("pickup_date", pickupDate);
    formData.append("notes", notes);
    if (image) formData.append("image", image);

    try {
      const response = await fetch("http://localhost:5000/api/requests/create", {
        method: "POST",
        body: formData,
      });

      const data = await response.json();
      console.log(data);

      if (data.success) {
        alert("✅ Request Submitted Successfully!");
        navigate("/user-dashboard");
      } else {
        alert("❌ " + (data.message || "Failed to submit request"));
      }
    } catch (error) {
      console.error("UPLOAD ERROR:", error);
      alert("❌ Server Error — Check backend console.");
    }
  };

  return (
    <>
      <Navbar />
      <div className="recycle-container">
        <h1>Submit Recycling Request</h1>
        <p className="subtitle">Fill the form to schedule pickup</p>

        <form onSubmit={handleSubmit}>
          <h3>Select Waste Type</h3>

          <div className="waste-grid">
            {wasteTypes.map((w) => (
              <div
                key={w.id}
                className={`waste-card ${selectedType === w.id ? "active" : ""}`}
                onClick={() => setSelectedType(w.id)}
              >
                <div className="icon">{w.icon}</div>
                <h4>{w.label}</h4>
                <p>{w.desc}</p>
              </div>
            ))}
          </div>

          <label>Quantity / Weight</label>
          <input
            type="text"
            placeholder="e.g., 5 kg"
            value={quantity}
            onChange={(e) => setQuantity(e.target.value)}
            required
          />

          <label>Upload Photo (Optional)</label>
          <label className="upload-box">
            <input type="file" accept="image/*" onChange={handleImageUpload} hidden />
            <span>📤</span>
            <p>{image ? image.name : "Click to upload image"}</p>
          </label>

          <label>
            Pickup Location
            <button
              type="button"
              onClick={getCurrentLocation}
              disabled={isGettingLocation}
              className="location-btn"
              title="Use your current location"
            >
              {isGettingLocation ? "📍 Getting location..." : "📍 Use Current Location"}
            </button>
          </label>
          <input
            type="text"
            placeholder="Enter complete address or click button to use current location"
            value={address}
            onChange={(e) => setAddress(e.target.value)}
            required
          />

          {/* Show coordinates and map preview when location is detected */}
          {latitude !== null && longitude !== null && (
            <>
              <div className="coordinates-display">
                📍 Exact Location: {latitude.toFixed(6)}, {longitude.toFixed(6)}
              </div>
              <div className="map-preview">
                <iframe
                  title="Location Preview"
                  width="100%"
                  height="300"
                  frameBorder="0"
                  style={{ border: 0, borderRadius: '12px' }}
                  src={`https://maps.google.com/maps?q=${latitude},${longitude}&t=&z=15&ie=UTF8&iwloc=&output=embed`}
                  allowFullScreen
                ></iframe>
              </div>
            </>
          )}

          <label>Preferred Pickup Date & Time</label>
          <input
            type="datetime-local"
            value={pickupDate}
            onChange={(e) => setPickupDate(e.target.value)}
          />

          <label>Additional Notes</label>
          <textarea
            placeholder="Any special instructions..."
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
          />

          <button type="submit" className="submit-btn">Submit Request</button>
        </form>
      </div>
    </>
  );
}
