import React from 'react'
import './TrackList.css'
import Track from '../track/Track'

export default function TrackList({listResults, remove, addTrack, removeTrack}) {

  return (
    <div className="TrackList">
        {/* You will add a map method that renders a set of Track components  */}
        {listResults?.map(track => // implicit return
          <Track 
            key = {track.id}
            track = {track} 
            remove = {remove} 
            addTrack = {addTrack}
            removeTrack={removeTrack}
          />
        )}
    </div>
  )
}
 