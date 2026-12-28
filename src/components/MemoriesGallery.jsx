import { useEffect, useState } from "react";

export default function MemoriesGallery({ memories, recipientName }) {
  // Local object URLs so empty slots can be previewed interactively before saving to public/photos/
  const [previews, setPreviews] = useState({});
  const [lightboxIndex, setLightboxIndex] = useState(null);

  useEffect(() => {
    return () => {
      Object.values(previews).forEach((url) => URL.revokeObjectURL(url));
    };
  }, [previews]);

  useEffect(() => {
    if (lightboxIndex === null) return undefined;
    const onKeyDown = (e) => {
      if (e.key === "Escape") setLightboxIndex(null);
      if (e.key === "ArrowRight") {
        setLightboxIndex((prev) => (prev + 1) % memories.length);
      }
      if (e.key === "ArrowLeft") {
        setLightboxIndex((prev) => (prev - 1 + memories.length) % memories.length);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [lightboxIndex, memories.length]);

  const handleFileChange = (id, file) => {
    if (!file) return;
    setPreviews((prev) => {
      if (prev[id]) URL.revokeObjectURL(prev[id]);
      return { ...prev, [id]: URL.createObjectURL(file) };
    });
  };

  const getImageSrc = (item) => previews[item.id] || item.image;
  const activeItem = lightboxIndex !== null ? memories[lightboxIndex] : null;
  const activeSrc = activeItem ? getImageSrc(activeItem) : "";

  return (
    <div className="memories-container">
      <header className="memories-header">
        <p className="memories-eyebrow">Keepsake Album</p>
        <h2 className="memories-title">Memories for {recipientName}</h2>
        <p className="memories-subtitle">
          A small collection of moments, framed and captioned to keep.
        </p>
      </header>

      <div className="memories-grid">
        {memories.map((item, idx) => {
          const src = getImageSrc(item);
          return (
            <figure key={item.id} className="memory-frame">
              {/* Antique brass photo-corner mounts */}
              <span className="photo-mount pm-tl" aria-hidden="true" />
              <span className="photo-mount pm-tr" aria-hidden="true" />
              <span className="photo-mount pm-bl" aria-hidden="true" />
              <span className="photo-mount pm-br" aria-hidden="true" />

              <div className="memory-photo-slot">
                {src ? (
                  <button
                    type="button"
                    className="memory-photo-btn"
                    onClick={() => setLightboxIndex(idx)}
                    aria-label={`View photo: ${item.caption}`}
                  >
                    <img
                      src={src}
                      alt={item.caption}
                      className="memory-photo-img"
                      loading="lazy"
                    />
                    <span className="memory-photo-vignette" aria-hidden="true" />
                  </button>
                ) : (
                  <label className="memory-empty-slot">
                    <input
                      type="file"
                      accept="image/*"
                      className="memory-file-input"
                      onChange={(e) => handleFileChange(item.id, e.target.files?.[0])}
                    />
                    <svg viewBox="0 0 64 64" className="empty-slot-icon" aria-hidden="true">
                      <rect
                        x="8"
                        y="14"
                        width="48"
                        height="36"
                        rx="3"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.2"
                      />
                      <path
                        d="M14 44 L26 31 L35 40 L43 33 L50 44"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                      <circle cx="42" cy="24" r="3" fill="currentColor" opacity="0.7" />
                    </svg>
                    <span className="empty-slot-label">Add photograph</span>
                    <span className="empty-slot-hint">
                      Click to preview or set in birthdayConfig.js
                    </span>
                  </label>
                )}

                {src && (
                  <label className="memory-swap-btn" title="Change photo preview">
                    <input
                      type="file"
                      accept="image/*"
                      className="memory-file-input"
                      onChange={(e) => handleFileChange(item.id, e.target.files?.[0])}
                    />
                    Swap
                  </label>
                )}
              </div>

              <figcaption className="memory-caption-block">
                {item.tag ? <p className="memory-tag">{item.tag}</p> : null}
                <p className="memory-caption">{item.caption}</p>
                {item.note ? <p className="memory-note">{item.note}</p> : null}
              </figcaption>
            </figure>
          );
        })}
      </div>

      {activeItem && activeSrc && (
        <div
          className="memory-lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={activeItem.caption}
          onClick={() => setLightboxIndex(null)}
        >
          <div
            className="memory-lightbox-panel"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              className="lightbox-close"
              onClick={() => setLightboxIndex(null)}
              aria-label="Close photo"
            >
              ✕
            </button>
            <img
              src={activeSrc}
              alt={activeItem.caption}
              className="lightbox-img"
            />
            <div className="lightbox-meta">
              {activeItem.tag ? <p className="memory-tag">{activeItem.tag}</p> : null}
              <p className="lightbox-caption">{activeItem.caption}</p>
              {activeItem.note ? <p className="lightbox-note">{activeItem.note}</p> : null}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
