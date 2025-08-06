import React, { useRef, useState } from 'react';
import './css/NewPost.css';
import { toast } from 'react-toastify';
import { useNavigate } from 'react-router-dom';

export default function NewPost() {
  const [image, setImage] = useState(null);
  const [preview, setPreview] = useState(null);
  const [caption, setCaption] = useState('');
  const fileInputRef = useRef(null);
  const navigate = useNavigate();

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setImage(file);
      setPreview(URL.createObjectURL(file));
    }
  };

  const handleImageClick = () => {
    fileInputRef.current.click(); // Trigger hidden input
  };

  const handlePost = async () => {
    if (!image) return alert("Please select an image.");

    const formData = new FormData();
    formData.append('image', image);
    formData.append('caption', caption);

    try {
      const res = await fetch('/api/post', {
        method: 'POST',
        body: formData,
        credentials: 'include',
      });
      const data = await res.json();
      if (res.ok) {
        toast.success("Post uploaded successfully!");
        setImage(null);
        setPreview(null);
        setCaption('');
        navigate('/');
      } else {
        toast.error(data.error || "Failed to upload post.");
      }
    } catch (err) {
      console.error("Upload error:", err);
      toast.error("Something went wrong. Please try again.");
    }
  };

  return (
    <div className='new-post'>
      <h2>Create New Post</h2>

      <div className="image-preview">
        {preview ? (
          <>
            <img
              src={preview}
              alt="Preview"
              onClick={handleImageClick}
              style={{ cursor: 'pointer' }}
            />
            <input
              type="file"
              accept="image/*"
              onChange={handleImageChange}
              style={{ display: 'none' }}
              ref={fileInputRef}
            />
          </>
        ) : (
          <label className="upload-placeholder">
            <input type="file" accept="image/*" onChange={handleImageChange} />
            <span>Click to upload image</span>
          </label>
        )}
      </div>

      <textarea
        placeholder="Write a caption..."
        value={caption}
        onChange={(e) => setCaption(e.target.value)}
      />

      <button className="post-button" onClick={handlePost}>
        Share
      </button>
    </div>
  );
}
