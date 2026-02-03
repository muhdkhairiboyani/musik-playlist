import React from 'react'
import './Playlist.css'
import TrackList from '../tracklist/TrackList'

export default function Playist({
  playlistTracks,
  removeTrack,
  playlistName,
  setPlaylistName,
  onSavePlayListTracks
}) {

  function handlePlaylistName(event) {
    setPlaylistName(event.target.value)
  }

  return (
    <div className="Playlist">
      <input value={playlistName} 
      placeholder='New Playlist' 
      onChange={handlePlaylistName} 
      />

      <button className="Playlist-save"
      onClick={onSavePlayListTracks}>
        SAVE PLAYLIST
        </button>

      {/* Add a TrackList component */}
      <TrackList
        listResults={playlistTracks}
        remove={true}
        removeTrack={removeTrack}
      />
      
    </div>
  )
}


