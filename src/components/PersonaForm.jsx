import './PersonaForm.css'

function PersonaForm({ persona, onChange }) {
  return (
    <form className="persona-form">
      <div className="form-group">
        <label htmlFor="name">Name</label>
        <input
          type="text"
          id="name"
          name="name"
          value={persona.name}
          onChange={(e) => onChange('name', e.target.value)}
          placeholder="e.g., Kristin Watson"
        />
      </div>

      <div className="form-group">
        <label htmlFor="age">Age</label>
        <input
          type="number"
          id="age"
          name="age"
          value={persona.age}
          onChange={(e) => onChange('age', e.target.value)}
          placeholder="e.g., 27"
          min="1"
          max="120"
        />
      </div>

      <div className="form-group">
        <label htmlFor="role">Occupation</label>
        <input
          type="text"
          id="role"
          name="role"
          value={persona.role}
          onChange={(e) => onChange('role', e.target.value)}
          placeholder="e.g., Sales Manager"
        />
      </div>

      <div className="form-group">
        <label htmlFor="bio">Bio</label>
        <textarea
          id="bio"
          name="bio"
          value={persona.bio}
          onChange={(e) => onChange('bio', e.target.value)}
          rows="4"
          placeholder="Tell us about this persona..."
        />
      </div>

      <div className="form-group">
        <label htmlFor="goals">Goals (one per line)</label>
        <textarea
          id="goals"
          name="goals"
          value={persona.goals}
          onChange={(e) => onChange('goals', e.target.value)}
          rows="4"
          placeholder="What are their main objectives? (Enter each goal on a new line)"
        />
      </div>

      <div className="form-group">
        <label htmlFor="frustrations">Frustrations (one per line)</label>
        <textarea
          id="frustrations"
          name="frustrations"
          value={persona.frustrations}
          onChange={(e) => onChange('frustrations', e.target.value)}
          rows="4"
          placeholder="What challenges do they face? (Enter each frustration on a new line)"
        />
      </div>

      <div className="form-group">
        <label htmlFor="imageUrl">Image URL</label>
        <input
          type="url"
          id="imageUrl"
          name="imageUrl"
          value={persona.imageUrl}
          onChange={(e) => onChange('imageUrl', e.target.value)}
          placeholder="https://example.com/persona-image.jpg"
        />
      </div>
    </form>
  )
}

export default PersonaForm
