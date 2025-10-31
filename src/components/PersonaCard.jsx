import { useState, useEffect } from 'react'
import './PersonaCard.css'

function PersonaCard({ persona }) {
  const [imageError, setImageError] = useState(false)

  useEffect(() => {
    setImageError(false)
  }, [persona.imageUrl])

  const handleImageError = () => {
    setImageError(true)
  }

  const displayName = persona.name.trim() || 'Persona Name'
  const displayAge = persona.age.trim() || 'Age'
  const displayRole = persona.role.trim() || 'Role'
  const displayGoals = persona.goals.trim() || 'Goals will appear here...'
  const displayFrustrations = persona.frustrations.trim() || 'Frustrations will appear here...'
  const displayBio = persona.bio.trim() || 'Bio will appear here...'

  // Split goals and frustrations into bullet points
  const goalsList = displayGoals.split('\n').filter(item => item.trim())
  const frustrationsList = displayFrustrations.split('\n').filter(item => item.trim())

  return (
    <div className="persona-card-wrapper">
      <div className="persona-card-left">
        {/* Profile Section */}
        <div className="persona-profile-card">
          <h1 className="persona-name-large">{displayName}</h1>
          
          <div className="persona-image-container-large">
            {persona.imageUrl && !imageError ? (
              <img
                src={persona.imageUrl}
                alt={displayName}
                onError={handleImageError}
                className="persona-image-large"
              />
            ) : (
              <div className="persona-placeholder-large">
                <svg width="120" height="120" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
                  <circle cx="12" cy="7" r="4"></circle>
                </svg>
              </div>
            )}
          </div>

          <div className="persona-details">
            <div className="detail-row">
              <span className="detail-label">Age</span>
              <span className="detail-value">{displayAge}</span>
            </div>
            <div className="detail-row">
              <span className="detail-label">Occupation</span>
              <span className="detail-value">{displayRole}</span>
            </div>
          </div>
        </div>
      </div>

      <div className="persona-card-right">
        {/* Bio Section */}
        <div className="persona-section-card">
          <h2 className="section-title">Bio</h2>
          <p className={persona.bio.trim() ? 'section-content' : 'section-content placeholder'}>
            {displayBio}
          </p>
        </div>

        {/* Core Needs Section */}
        <div className="persona-section-card">
          <h2 className="section-title">Core needs</h2>
          <div className="bullet-list">
            {goalsList.length > 0 ? (
              goalsList.map((goal, index) => (
                <div key={index} className="bullet-item">
                  <span className="bullet">•</span>
                  <p className="bullet-text">{goal.trim()}</p>
                </div>
              ))
            ) : (
              <div className="bullet-item">
                <span className="bullet">•</span>
                <p className="bullet-text placeholder">Goals will appear here...</p>
              </div>
            )}
          </div>
        </div>

        {/* Frustrations Section */}
        <div className="persona-section-card">
          <h2 className="section-title">Frustrations</h2>
          <div className="bullet-list">
            {frustrationsList.length > 0 ? (
              frustrationsList.map((frustration, index) => (
                <div key={index} className="bullet-item">
                  <span className="bullet">•</span>
                  <p className="bullet-text">{frustration.trim()}</p>
                </div>
              ))
            ) : (
              <div className="bullet-item">
                <span className="bullet">•</span>
                <p className="bullet-text placeholder">Frustrations will appear here...</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

export default PersonaCard
