import './index.css'

import {AiTwotoneDelete} from 'react-icons/ai'

const TrackItem = props => {
  const {trackItem, deleteTrack} = props

  const {id, imageUrl, name, genre, duration} = trackItem

  const onDeleteTrack = () => {
    deleteTrack(id)
  }

  return (
    <li className="list-item-card">
      <div className="track-img-heading-card">
        <img className="track-img" src={imageUrl} alt="track" />
        <div>
          <p className="track-title">{name}</p>
          <p className="track-genre">{genre}</p>
        </div>
      </div>
      <div className="track-duration-icon-card">
        <p className="duration-style">{duration}</p>
        <button
          onClick={onDeleteTrack}
          data-testid="delete"
          className="delete-btn"
          type="button"
        >
          <AiTwotoneDelete className="delete-icon" aria-label="deleteIcon" />
        </button>
      </div>
    </li>
  )
}

export default TrackItem
