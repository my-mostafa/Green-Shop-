import React, { useState, useEffect } from "react";

const PexelsSearch = () => {
  const [query, setQuery] = useState(""); // متن سرچ
  const [photos, setPhotos] = useState([]); // عکس‌ها
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchPhotos = async () => {
    if (!query) return;
    setLoading(true);
    setError(null);
    try {
      const res = await fetch(`https://api.pexels.com/v1/search?query=${query}&per_page=12`, {
        headers: {
          Authorization: "SDgrB9uBcXcI7Et3I0mPPgyzNxKgjhQ1YiNNCjhbiLcZTa1iN5kzJU2R",
        },
      });
      if (!res.ok) throw new Error("خطا در دریافت داده‌ها");
      const data = await res.json();
      setPhotos(data.photos);
    } catch (err) {
      console.error(err);
      setError("خطا در دریافت عکس‌ها");
    }
    setLoading(false);
  };

  // وقتی query تغییر کرد عکس‌ها رو بگیر
  useEffect(() => {
    fetchPhotos();
  }, [query]);

  return (
    <div className="p-4">
      <h1 className="text-2xl mb-4">جستجوی عکس با Pexels</h1>
      <input
        type="text"
        placeholder="کلمه مورد نظر را وارد کنید"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        className="border p-2 w-full mb-4"
      />

      {loading && <p>در حال بارگذاری...</p>}
      {error && <p className="text-red-500">{error}</p>}

      <div className="grid grid-cols-3 gap-4">
        {photos.map((photo) => (
          <div key={photo.id}>
            <img
              src={photo.src.medium}
              alt={photo.photographer}
              className="w-full h-48 object-cover rounded"
            />
            <p className="text-sm mt-1">{photo.photographer}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default PexelsSearch;
