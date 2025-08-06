import React, { useState } from 'react';

const UserProfile = ({ user, onUpdateUser }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState(user);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Bug 5: Not converting age back to number when updating
    onUpdateUser(formData);
    setIsEditing(false);
  };

  const handleCancel = () => {
    setFormData(user);
    setIsEditing(false);
  };

  return (
    <div className="user-profile">
      <h2>User Profile</h2>
      
      {!isEditing ? (
        <div>
          <div className="user-info">
            <strong>Name:</strong> {user.name}
          </div>
          <div className="user-info">
            <strong>Email:</strong> {user.email}
          </div>
          <div className="user-info">
            {/* Bug 6: Age calculation will be wrong due to string type */}
            <strong>Age:</strong> {user.age} (Born in {2024 - user.age})
          </div>
          <button 
            className="btn-primary" 
            onClick={() => setIsEditing(true)}
          >
            Edit Profile
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit}>
          <div className="user-info">
            <label>Name:</label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleInputChange}
            />
          </div>
          <div className="user-info">
            <label>Email:</label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleInputChange}
            />
          </div>
          <div className="user-info">
            <label>Age:</label>
            <input
              type="number"
              name="age"
              value={formData.age}
              onChange={handleInputChange}
            />
          </div>
          <div>
            <button type="submit" className="btn-success">
              Save
            </button>
            <button 
              type="button" 
              className="btn-danger" 
              onClick={handleCancel}
              style={{marginLeft: '10px'}}
            >
              Cancel
            </button>
          </div>
        </form>
      )}
    </div>
  );
};

export default UserProfile;
